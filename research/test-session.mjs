const COOKIE = "SEU_COOKIE_AQUI";

const UAS = [
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36",
];

const paths = ["/session/current.json", "/"];

for (const ua of UAS) {
  for (const p of paths) {
    try {
      const r = await fetch("https://forum.mush.com.br" + p, {
        headers: {
          cookie: COOKIE,
          "user-agent": ua,
          accept: p.endsWith(".json") ? "application/json" : "text/html,application/xhtml+xml",
          "accept-language": "pt-BR,pt;q=0.9,en;q=0.8",
          referer: "https://forum.mush.com.br/",
        },
        redirect: "manual",
      });
      const body = await r.text();
      const snippet = body.slice(0, 220).replace(/\s+/g, " ");
      console.log(`UA=${ua.match(/Chrome\/[\d.]+/)[0]} ${ua.match(/Android|Windows|X11/) ? "" : ""} ${p} -> ${r.status} ${r.headers.get("cf-mitigated") || ""}`);
      console.log("   ", snippet);
    } catch (e) {
      console.log("ERR", p, String(e));
    }
  }
}
