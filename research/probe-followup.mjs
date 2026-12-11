const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const COOKIE = "SEU_COOKIE_AQUI";

const jobs = [
  ["search-users", "/api/search?term=mush&in=users"],
  ["cat-sort", "/api/category/17/1?sort=oldest_to_newest"],
  ["cat-page2", "/api/category/17/2"],
  ["user-missing", "/api/user/nao-existe-xyz"],
];

for (const [name, p] of jobs) {
  const r = await fetch("https://forum.mush.com.br" + p, {
    headers: { "user-agent": UA, accept: "application/json", cookie: COOKIE },
    redirect: "manual",
  });
  const text = await r.text();
  let out = text;
  try {
    const j = JSON.parse(text);
    if (name === "search-users") {
      out = JSON.stringify({ keys: Object.keys(j), matchCount: j.matchCount, matches: (j.matches || []).slice(0, 3) }, null, 2);
    } else if (name === "cat-sort") {
      out = JSON.stringify({ sortOption: j.sortOption, sortOptionLabel: j.sortOptionLabel, first3: (j.topics || []).slice(0, 3).map((t) => [t.tid, t.timestampISO, t.lastposttimeISO]) }, null, 2);
    } else if (name === "cat-page2") {
      out = JSON.stringify({ topics: (j.topics || []).length, pagination: j.pagination, nextStart: j.nextStart }, null, 2);
    }
  } catch {}
  console.log("====", name, p, r.status, text.length);
  console.log(String(out).slice(0, 1200));
  console.log("");
  await new Promise((res) => setTimeout(res, 600));
}
