import { mkdir, writeFile } from "node:fs/promises";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const COOKIE = "SEU_COOKIE_AQUI";
const OUT = "responses";

const jobs = [
  ["home", "/api/"],
  ["category-17", "/api/category/17/1"],
  ["topic-391365", "/api/topic/391365"],
  ["users", "/api/users"],
  ["recent", "/api/recent"],
  ["popular", "/api/popular"],
  ["tags", "/api/tags"],
  ["search", "/api/search?term=denuncia&in=titles"],
  ["user-example", "/api/user/example"],
  ["notifications", "/api/notifications"],
];

await mkdir(OUT, { recursive: true });

for (const [name, path] of jobs) {
  const r = await fetch("https://forum.mush.com.br" + path, {
    headers: { "user-agent": UA, accept: "application/json", cookie: COOKIE },
    redirect: "manual",
  });
  const text = await r.text();
  await writeFile(`${OUT}/${name}.json`, JSON.stringify({ path, status: r.status, contentType: r.headers.get("content-type"), body: JSON.parse(text) }, null, 2));
  console.log(name, r.status, text.length);
  await new Promise((res) => setTimeout(res, 500));
}
