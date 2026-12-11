const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const COOKIE = "SEU_COOKIE_AQUI";

const paths = process.argv.slice(2);

for (const p of paths) {
  try {
    const r = await fetch("https://forum.mush.com.br" + p, {
      headers: { "user-agent": UA, accept: "application/json", cookie: COOKIE },
      redirect: "manual",
    });
    const text = await r.text();
    const ct = (r.headers.get("content-type") || "").slice(0, 30);
    const cf = r.headers.get("cf-mitigated") || "";
    console.log(`==== ${p}\nstatus=${r.status} cf=${cf} ct=${ct} len=${text.length}`);
    console.log(text.slice(0, 700).replace(/\s+/g, " "));
  } catch (e) {
    console.log(`==== ${p}\nERR ${String(e)}`);
  }
  console.log("");
  await new Promise((r) => setTimeout(r, 400));
}
