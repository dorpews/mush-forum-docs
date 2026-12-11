const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const COOKIE = "SEU_COOKIE_AQUI";

const get = async (path) => {
  const r = await fetch("https://forum.mush.com.br" + path, {
    headers: { "user-agent": UA, accept: "application/json", cookie: COOKIE },
    redirect: "manual",
  });
  return { status: r.status, text: await r.text() };
};

for (const p of ["/api/category/17/1", "/api/category/16/1"]) {
  const { status, text } = await get(p);
  console.log("====", p, status, text.length);
  if (status !== 200) {
    console.log(text.slice(0, 300));
    continue;
  }
  const j = JSON.parse(text);
  console.log("category:", j.category && j.category.cid, j.category && j.category.name);
  const topics = (j.topics || []).map((t) => ({
    tid: t.tid,
    title: t.title,
    uid: t.uid,
    user: t.user && t.user.username,
    slug: t.slug,
    timestamp: t.timestampISO,
  }));
  console.log(JSON.stringify(topics, null, 1).slice(0, 4000));
  console.log("pagination:", JSON.stringify(j.pagination || {}));
}
