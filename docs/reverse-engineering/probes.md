# Sondas e engenharia reversa

Este arquivo explica como a documentação foi levantada: os scripts de `research/`, o que cada um testa e o que a extração de uma extensão de navegador de terceiros revelou.

## Como os scripts funcionam

Todos os scripts são Node puro, sem dependência, e rodam com `node arquivo.mjs`. O molde é sempre o mesmo:

```js
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ...";
const COOKIE = "SEU_COOKIE_AQUI";

const r = await fetch("https://forum.mush.com.br" + path, {
  headers: { "user-agent": UA, accept: "application/json", cookie: COOKIE },
});
```

O cookie fica como placeholder no repositório de propósito. Para reproduzir, copie o header `Cookie` do DevTools, como está em [../auth.md](../auth.md).

## O que cada script faz

| Script | O que testa | O que rendeu |
| --- | --- | --- |
| `probe-api.mjs` | `/api/`, `/api/categories`, `/api/config`, `/api/me` | as primeiras respostas JSON e a confirmação de que `/api/*` passa pelo Cloudflare |
| `probe-paths.mjs` | rotas de página (`/`, `/categories`, `/user/...`) e o mesmo caminho com `/api/` na frente | o espelho JSON de cada página |
| `probe-accept.mjs` | a mesma rota com `Accept: application/json`, `text/html` e sem header | a regra do Cloudflare: só `/api/*` + JSON passa |
| `probe-cat.mjs` | `/api/category/17/1` e páginas seguintes | o formato da categoria e do `pagination` |
| `probe-routes.mjs` | dezenas de rotas `/api/*` candidatas | a lista de endpoints que existem, os 403 e os 404 |
| `probe-post.mjs` | `POST /api/v3/topics` com corpo inválido | que `400` de validação indica sessão válida, sem publicar nada |
| `probe-search.mjs` | `/api/search` com termo, `in=titles` e `cids` | o formato do resultado de busca |
| `probe-extra.mjs` | `/api/users`, `/api/recent`, `/api/topic/{tid}` e outras só com `express.sid` | que `cf_clearance` não é necessário em `/api/*` |
| `test-session.mjs` | página HTML com quatro user-agents diferentes | que nenhum UA escapa do desafio sem `cf_clearance` |
| `dump-api.mjs` / `save-responses.mjs` | coleta das respostas principais em `api-dump.json` | o dump usado como base dos exemplos |

## O que deu 403, 404 ou desafio

- `/api/flags` e `/api/groups`: `403`. A rota existe, mas é de administração.
- `/api/topics/{tid}` (com `s`), `/api/blacklist`, `/api/sso`, `/api/plugins.json`, `/api/site.json`: `404`. Não existem aqui, mesmo sendo padrão em outros fóruns.
- Páginas HTML (`/`, `/category/17/1`) sem `cf_clearance`: `403` com o HTML do desafio.
- O domínio do fornecedor da extensão também está atrás do Cloudflare e bloqueia `/openapi.json`, então a documentação dela veio do próprio código extraído, não de uma API.

## A extensão de terceiros

Uma extensão de navegador (versão 3.2.3) foi extraída do dispositivo. Os arquivos relevantes são `cookies.js` e `crypto.js`. O que ela faz:

1. Lê `express.sid` e `cf_clearance` do cookie jar do navegador.
2. Lê o `csrf_token` de `window.config.csrf_token` na página aberta.
3. Monta um JSON com cookies, CSRF e user-agent.
4. Criptografa esse JSON com a chave pública do domínio do fornecedor: JWE com `RSA-OAEP-256` (key management) e `A256GCM` (conteúdo).
5. Copia o JWE resultante para a área de transferência.

Como a chave usada é a pública do servidor, o token só pode ser aberto por quem tem a privada. Dá para gerar, não para decodificar localmente. Na prática a extensão serve para entregar a credencial ao fornecedor, e não para logar no fórum. O caminho que não depende de ninguém é copiar o cookie no DevTools.

## Regras que resumem tudo

1. `/api/*` com `Accept: application/json` é o que passa pelo Cloudflare.
2. `express.sid` autentica; `cf_clearance` só faz falta para HTML.
3. `csrf_token` do `/api/config` vai em `x-csrf-token` em qualquer escrita.
4. `400` em escrita = autenticou e o parâmetro falhou; `401` = sessão inválida; `403` = sem CSRF ou sem permissão.
