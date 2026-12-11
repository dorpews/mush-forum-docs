const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const paths = [
  "/api/categories/17",
  "/api/foo",
  "/api/session/current.json",
  "/api/posts.json",
  "/posts.json",
  "/session/current.json",
  "/categories.json",
  "/c/17/latest.json",
  "/topic-list-components/topics.json",
  "/api/v1/categories",
  "/login",
  "/assets/application.js",
];

for (const p of paths) {
  try {
    const r = await fetch("https://forum.mush.com.br" + p, {
      headers: { "user-agent": UA, accept: "*/*" },
      redirect: "manual",
    });
    const body = await r.text();
    const cf = r.headers.get("cf-mitigated") || "";
    const ct = (r.headers.get("content-type") || "").slice(0, 30);
    console.log(String(r.status).padEnd(4), cf.padEnd(10), ct.padEnd(30), p, "|", body.slice(0, 90).replace(/\s+/g, " "));
  } catch (e) {
    console.log("ERR", p, String(e));
  }
}
