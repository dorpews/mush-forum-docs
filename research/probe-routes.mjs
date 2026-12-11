const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const COOKIE = "SEU_COOKIE_AQUI";

const paths = [
  "/api/",
  "/api/health",
  "/api/status",
  "/api/me",
  "/api/user",
  "/api/users/me",
  "/api/session",
  "/api/session/me",
  "/api/login",
  "/api/auth",
  "/api/csrf",
  "/api/config",
  "/api/version",
  "/api/categories",
  "/api/category",
  "/api/topics",
  "/api/topic",
  "/api/posts",
  "/api/reports",
  "/api/report",
  "/api/docs",
  "/api/openapi.json",
  "/api/swagger.json",
];

const run = async (withCookies) => {
  console.log("### cookies=" + withCookies);
  for (const p of paths) {
    try {
      const r = await fetch("https://forum.mush.com.br" + p, {
        headers: {
          "user-agent": UA,
          accept: "application/json",
          ...(withCookies ? { cookie: COOKIE } : {}),
        },
        redirect: "manual",
      });
      const body = await r.text();
      const ct = (r.headers.get("content-type") || "").slice(0, 24);
      console.log(String(r.status).padEnd(4), p.padEnd(26), ct.padEnd(26), body.slice(0, 130).replace(/\s+/g, " "));
    } catch (e) {
      console.log("ERR", p, String(e));
    }
  }
};

await run(false);
console.log("");
await run(true);
