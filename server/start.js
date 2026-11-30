import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { resolve, extname } from "node:path";
import { accounts } from "./accounts.js";
const root = resolve("dist");
if (!existsSync(resolve(root, "index.html")))
  throw new Error("Build the site with npm run build first.");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".webp": "image/webp",
};
createServer((req, res) =>
  accounts(req, res, () => {
    const path = req.url.split("?")[0];
    if (!["GET", "HEAD"].includes(req.method)) {
      res.writeHead(405);
      return res.end();
    }
    const page = path === "/" || /^\/products\/[a-z0-9-]+\/?$/.test(path);
    if (!page && !/^\/(art|assets)\/[\w-]+\.(webp|js|css)$/.test(path)) {
      res.writeHead(404);
      return res.end();
    }
    const file = resolve(root, page ? "index.html" : path.slice(1));
    if (!existsSync(file)) {
      res.writeHead(404);
      return res.end();
    }
    res.writeHead(200, {
      "Content-Type": types[extname(file)],
      "Content-Length": statSync(file).size,
      "X-Content-Type-Options": "nosniff",
    });
    if (req.method === "HEAD") res.end();
    else
      createReadStream(file)
        .on("error", () => res.destroy())
        .pipe(res);
  }),
).listen(
  Number(process.env.PORT || 5184),
  process.env.HOST || "127.0.0.1",
  () =>
    console.log("Local Face listening on port " + (process.env.PORT || 5184)),
);
