import { writeFile } from "node:fs/promises";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const COOKIE = "SEU_COOKIE_AQUI";

const get = async (path) => {
  const r = await fetch("https://forum.mush.com.br" + path, {
    headers: { "user-agent": UA, accept: "application/json", cookie: COOKIE },
    redirect: "manual",
  });
  const text = await r.text();
  return { status: r.status, text };
};

const paths = ["/api/", "/api/categories", "/api/config", "/api/me"];
const dump = {};
for (const p of paths) {
  const { status, text } = await get(p);
  dump[p] = { status, body: text };
  console.log("====", p, status, text.length, "bytes");
}
await writeFile("api-dump.json", JSON.stringify(dump, null, 2));
console.log("saved");
