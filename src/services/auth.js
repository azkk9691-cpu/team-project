async function request(action, data) {
  const options = data === undefined
    ? { cache: "no-store" }
    : {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      };
  let res;
  try {
    res = await fetch("/api/account/" + action, options);
  } catch {
    throw new Error("Account server is unavailable.");
  }
  if (!res.headers.get("content-type")?.includes("application/json"))
    throw new Error("Account server is unavailable.");
  const result = await res.json();
  if (!res.ok) throw new Error(result.error);
  return result;
}
export const session = () => request("session");
export const register = (username, password) =>
  request("register", { username, password });
export const login = (username, password) => request("login", { username, password });
export const reset = (username, code, password) =>
  request("reset", { username, code, password });
export const logout = () => request("logout", {});
