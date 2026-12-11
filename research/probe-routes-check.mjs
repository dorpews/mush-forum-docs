const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const COOKIE = "SEU_COOKIE_AQUI";

const jsonPaths = [
  "/api/site.json",
  "/api/about.json",
  "/api/categories.json",
  "/api/c/17/latest.json",
  "/api/session/csrf.json",
  "/api/session/current.json",
  "/api/users/by-username/mush.json",
  "/api/topics.json",
  "/api/admin/users/list/active.json",
  "/api/categories/17",
  "/api/posts.json",
  "/api/health",
  "/api/version",
  "/api/swagger.json",
];

for (const p of jsonPaths) {
  const r = await fetch("https://forum.mush.com.br" + p, {
    headers: { "user-agent": UA, accept: "application/json", cookie: COOKIE },
    redirect: "manual",
  });
  const text = await r.text();
  const ct = (r.headers.get("content-type") || "").slice(0, 24);
  console.log(String(r.status).padEnd(4), p.padEnd(44), ct.padEnd(26), text.slice(0, 70).replace(/\s+/g, " "));
  await new Promise((res) => setTimeout(res, 350));
}

const html = await fetch("https://forum.mush.com.br/", {
  headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml" },
  redirect: "manual",
});
const htmlText = await html.text();
console.log(String(html.status).padEnd(4), "/ (accept text/html)".padEnd(44), (html.headers.get("content-type") || "").slice(0, 24).padEnd(26), htmlText.slice(0, 60).replace(/\s+/g, " "), "| cf-mitigated:", html.headers.get("cf-mitigated"));

const challenge = await fetch("https://forum.mush.com.br/api/categories", {
  headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml" },
  redirect: "manual",
});
const challengeText = await challenge.text();
console.log(String(challenge.status).padEnd(4), "/api/categories (accept text/html)".padEnd(44), (challenge.headers.get("content-type") || "").slice(0, 24).padEnd(26), challengeText.slice(0, 60).replace(/\s+/g, " "), "| cf-mitigated:", challenge.headers.get("cf-mitigated"));
