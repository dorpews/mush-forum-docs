const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const paths = ["/api/session/current.json", "/api/site.json", "/api/categories/17"];
const accepts = ["*/*", "application/json", "text/html,application/xhtml+xml"];

for (const p of paths) {
  for (const a of accepts) {
    try {
      const r = await fetch("https://forum.mush.com.br" + p, {
        headers: { "user-agent": UA, accept: a },
        redirect: "manual",
      });
      const body = await r.text();
      const ct = (r.headers.get("content-type") || "").slice(0, 28);
      console.log(
        `accept=${a.padEnd(36)} ${String(r.status).padEnd(4)} ${ct.padEnd(30)} ${p.padEnd(30)} ${body.slice(0, 110).replace(/\s+/g, " ")}`
      );
    } catch (e) {
      console.log("ERR", p, String(e));
    }
  }
  console.log("");
}
