const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const COOKIE = "SEU_COOKIE_AQUI";

const jobs = [
  "/api/search?term=denuncia&in=titles",
  "/api/search?term=denuncia&in=titlesposts",
  "/api/search?term=mush&in=users",
  "/api/search?term=denuncia&in=tags",
];

for (const p of jobs) {
  const r = await fetch("https://forum.mush.com.br" + p, {
    headers: { "user-agent": UA, accept: "application/json", cookie: COOKIE },
    redirect: "manual",
  });
  const j = JSON.parse(await r.text());
  const arrays = Object.keys(j).filter((k) => Array.isArray(j[k]));
  console.log(p, "=>", r.status, "| searchDefaultIn:", j.searchDefaultIn, "| showAsPosts:", j.showAsPosts, "| showAsTopics:", j.showAsTopics, "| arrays:", arrays.join(","), "| matchCount:", j.matchCount, "| pageCount:", j.pageCount);
  await new Promise((res) => setTimeout(res, 600));
}
