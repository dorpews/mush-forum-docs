const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const paths = [
  "/api/site.json",
  "/api/about.json",
  "/api/categories.json",
  "/api/c/17/latest.json",
  "/api/session/csrf.json",
  "/api/session/current.json",
  "/api/users/by-username/mush.json",
  "/api/topics.json",
  "/api/plugins.json",
  "/api/admin/users/list/active.json",
];

for (const p of paths) {
  try {
    const r = await fetch("https://forum.mush.com.br" + p, {
      headers: { "user-agent": UA, accept: "application/json" },
      redirect: "manual",
    });
    const body = await r.text();
    console.log(String(r.status).padEnd(4), p.padEnd(42), body.slice(0, 200).replace(/\s+/g, " "));
  } catch (e) {
    console.log("ERR", p, String(e));
  }
}
