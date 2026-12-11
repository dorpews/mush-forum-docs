const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const COOKIE = "SEU_COOKIE_AQUI";

const csrf = process.argv[2] || "";
const base = "https://forum.mush.com.br";

const req = async (method, path, body) => {
  const r = await fetch(base + path, {
    method,
    headers: {
      "user-agent": UA,
      accept: "application/json",
      cookie: COOKIE,
      ...(body ? { "content-type": "application/json" } : {}),
      ...(csrf ? { "x-csrf-token": csrf } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    redirect: "manual",
  });
  const text = await r.text();
  return { status: r.status, allow: r.headers.get("allow"), text: text.slice(0, 300).replace(/\s+/g, " ") };
};

const targets = ["/api/v3/topics", "/api/topics", "/topics", "/api/posts", "/posts", "/api/v3/posts"];

for (const t of targets) {
  const opt = await req("OPTIONS", t);
  console.log("OPTIONS", t.padEnd(20), opt.status, "allow=" + opt.allow, "|", opt.text);
}
console.log("");

for (const t of targets) {
  const post = await req("POST", t, {});
  console.log("POST   ", t.padEnd(20), post.status, "|", post.text);
}
