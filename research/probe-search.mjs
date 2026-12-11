const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const COOKIE = "SEU_COOKIE_AQUI";

const get = async (path) => {
  const r = await fetch("https://forum.mush.com.br" + path, {
    headers: { "user-agent": UA, accept: "application/json", cookie: COOKIE },
    redirect: "manual",
  });
  return { status: r.status, text: await r.text() };
};

const probes = [
  "/api/search?term=example&in=titles&cids=17",
  "/api/search?term=%5B&in=titles&cids=17",
  "/api/topics?uid=12345",
  "/api/user/example/postcount",
  "/api/users/example",
  "/api/category/17/1&sort=oldest_to_newest",
  "/api/category/17/1?sort=oldest_to_newest",
];

for (const p of probes) {
  const { status, text } = await get(p);
  console.log("====", p, status, text.length);
  console.log(text.slice(0, 500).replace(/\s+/g, " "));
  console.log("");
}
