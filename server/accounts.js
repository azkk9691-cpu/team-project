import { DatabaseSync } from "node:sqlite";
import { randomBytes, createHash, scrypt, timingSafeEqual } from "node:crypto";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { promisify } from "node:util";

const derive = promisify(scrypt);
const digest = (value) => createHash("sha256").update(value).digest("hex");
const ttl = 7 * 86400000;
const attempts = new Map();
let database;
function db() {
  if (database) return database;
  const directory = process.env.LOCAL_FACE_DATA || ".local-face";
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const connection = new DatabaseSync(resolve(directory, "accounts.sqlite"));
  try {
    connection.exec(`PRAGMA busy_timeout=5000;
    PRAGMA journal_mode=WAL;
    BEGIN IMMEDIATE;
    CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY,salt TEXT NOT NULL,hash TEXT NOT NULL,recovery TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,email TEXT NOT NULL,expires INTEGER NOT NULL);`);
    const columns = connection.prepare("PRAGMA table_info(users)").all();
    if (!columns.some((column) => column.name === "display_name"))
      connection.exec("ALTER TABLE users ADD COLUMN display_name TEXT");
    connection.exec("COMMIT");
  } catch (error) {
    connection.close();
    throw error;
  }
  database = connection;
  return database;
}
function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}
function limit(ip) {
  const now = Date.now();
  for (const [key, entry] of attempts)
    if (entry.end <= now) attempts.delete(key);
  const record = attempts.get(ip) || { count: 0, end: now + 600000 };
  if (++record.count > 40)
    fail(429, "Too many attempts. Try again in ten minutes.");
  attempts.set(ip, record);
}
async function readBody(req) {
  let length = 0;
  const chunks = [];
  for await (const chunk of req) {
    length += chunk.length;
    if (length > 4096) fail(413, "Form is too large.");
    chunks.push(chunk);
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString());
    if (data && typeof data === "object") return data;
  } catch {}
  fail(400, "Invalid form.");
}
function cookie(token, age, req) {
  const secure = req.socket.encrypted || process.env.NODE_ENV === "production";
  return (
    "lf_session=" +
    token +
    "; Path=/; HttpOnly; SameSite=Strict; Max-Age=" +
    age +
    (secure ? "; Secure" : "")
  );
}
export async function accounts(req, res, next) {
  const path = req.url.split("?")[0];
  if (!path.startsWith("/api/account/")) return next();
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  try {
    const action = path.slice("/api/account/".length);
    const token = digest(
      (req.headers.cookie || "").match(
        /(?:^|;\s*)lf_session=([a-f0-9]{64})(?:;|$)/,
      )?.[1] || "",
    );
    if (action === "session" && req.method === "GET") {
      const user = db()
        .prepare(`SELECT COALESCE(users.display_name, users.email) AS username
          FROM sessions JOIN users ON users.email=sessions.email
          WHERE sessions.token=? AND sessions.expires>?`)
        .get(token, Date.now());
      return res.end(JSON.stringify(user || null));
    }
    if (
      req.method !== "POST" ||
      !["register", "login", "reset", "logout"].includes(action)
    )
      fail(404, "Unknown action.");
    if (
      !req.headers.origin ||
      new URL(req.headers.origin).host !== req.headers.host ||
      !req.headers["content-type"]?.startsWith("application/json")
    )
      fail(403, "Request was not accepted.");
    if (action === "logout") {
      db().prepare("DELETE FROM sessions WHERE token=?").run(token);
      res.setHeader("Set-Cookie", cookie("", 0, req));
      return res.end("{}");
    }
    limit(req.socket.remoteAddress);
    const data = await readBody(req);
    const input = data.username ?? data.email;
    // The original SQLite email column is the unique account identifier.
    // Existing accounts can continue using their original identifier.
    const name = typeof input === "string" ? input.trim() : "";
    const email = name.toLowerCase();
    const { password, code } = data;
    if (!name || name.length > 254)
      fail(400, "Enter a name of up to 254 characters.");
    if (
      typeof password !== "string" ||
      password.length === 0 ||
      password.length > 128
    )
      fail(400, "Enter a password of up to 128 characters.");
    const current = db()
      .prepare("SELECT * FROM users WHERE email=?")
      .get(email);
    let recovery;
    if (action === "login") {
      const key = await derive(
        password,
        current?.salt || "unknown-account",
        64,
      );
      if (!current || !timingSafeEqual(key, Buffer.from(current.hash, "hex")))
        fail(401, "Username or password is incorrect.");
    } else {
      if (
        action === "reset" &&
        (!current ||
          typeof code !== "string" ||
          digest(code.trim()) !== current.recovery)
      )
        fail(400, "Check your username and recovery code.");
      const salt = randomBytes(24).toString("hex"),
        hash = (await derive(password, salt, 64)).toString("hex");
      recovery = randomBytes(20).toString("hex");
      if (action === "register") {
        const result = db()
          .prepare("INSERT OR IGNORE INTO users(email,salt,hash,recovery,display_name) VALUES(?,?,?,?,?)")
          .run(email, salt, hash, digest(recovery), name);
        if (!result.changes)
          fail(409, "This username is taken.");
      } else {
        const changed = db()
          .prepare(
            "UPDATE users SET salt=?,hash=?,recovery=? WHERE email=? AND recovery=?",
          )
          .run(salt, hash, digest(recovery), email, current.recovery);
        if (!changed.changes) fail(409, "Recovery code already used.");
        db().prepare("DELETE FROM sessions WHERE email=?").run(email);
      }
    }
    const session = randomBytes(32).toString("hex");
    db()
      .prepare("DELETE FROM sessions WHERE expires<=? OR token=?")
      .run(Date.now(), token);
    db()
      .prepare("INSERT INTO sessions VALUES(?,?,?)")
      .run(digest(session), email, Date.now() + ttl);
    res.setHeader("Set-Cookie", cookie(session, ttl / 1000, req));
    const username = action === "register" ? name : current.display_name ?? email;
    res.end(JSON.stringify({ username, recovery }));
  } catch (error) {
    res.statusCode = error.status || 500;
    res.end(
      JSON.stringify({
        error: error.status ? error.message : "Account service unavailable.",
      }),
    );
  }
}
