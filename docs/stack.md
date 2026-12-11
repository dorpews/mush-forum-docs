# O que o fórum é por baixo

## NodeBB

`forum.mush.com.br` roda NodeBB, um fórum em Node.js. Dá para confirmar em dois minutos sem contar com nada de fora: o `GET /api/config` devolve `theme:id: "nodebb-theme-harmony"`, `siteTitle: "Fórum Mush"` e um monte de chave de configuração que só existe no NodeBB (`minimumTitleLength`, `topicsPerPage`, `socketioTransports`, `csrf_token`).

As rotas também denunciam o software. Toda página tem um espelho em `/api/` que devolve os mesmos dados em JSON: `/category/17/1` vira `/api/category/17/1`, `/recent` vira `/api/recent`, `/user/example` vira `/api/user/example`. O JSON ainda traz os campos da renderização da página, `template`, `bodyClass`, `_header` e `widgets`, o que confirma que é a mesma resposta da página só que serializada.

Configurações relevantes que saíram do `/api/config`:

| Campo | Valor |
| --- | --- |
| `theme:id` | `nodebb-theme-harmony` |
| `bootswatchSkin` | `cyborg` |
| `defaultLang` / `userLang` | `pt-BR` |
| `minimumTitleLength` / `maximumTitleLength` | 3 / 255 |
| `minimumPostLength` / `maximumPostLength` | 3 / 32767 |
| `topicsPerPage` / `postsPerPage` | 20 / 20 |
| `maximumFileSize` | 2048 (KB) |
| `searchEnabled` | `true` |
| `topicSearchEnabled` | `false` |
| `socketioTransports` | `polling`, `websocket` |
| `socketioOrigins` | `https://forum.mush.com.br:*` |

Os plugins visíveis na configuração incluem `poll` (v3.2.7), `markdown`, `question-and-answer`, `spam-be-gone` com hCaptcha, `recentCards` e `support-forum`. `activitypub` está desligado. Não há como listar plugins pela API: `GET /api/plugins.json` não existe aqui.

Idioma, tema e limites de postagem saem todos do `/api/config`, então não vale hardcodar nada disso num cliente.

## Cloudflare

O fórum fica atrás do Cloudflare e a regra que importa é simples: requisição só passa para o origin se for para uma rota `/api/*` **e** trouxer `Accept: application/json`. Falta um dos dois e o Cloudflare responde o desafio, o HTML que começa com `<title>Just a moment...</title>`.

Na prática isso dá três comportamentos:

| O que você pede | O que volta |
| --- | --- |
| `GET /api/categories` com `Accept: application/json` | `200` com JSON, sem precisar de cookie nenhum |
| `GET /` ou `/category/17/1` sem cookie de desafio | `403` com o HTML do desafio |
| `GET /api/categories` com `Accept: text/html` | `403` com o HTML do desafio |

A primeira linha é o que torna a API utilizável: leitura anônima funciona. A segunda só funciona com um cookie `cf_clearance` válido, que é emitido depois que o navegador passa no desafio. Em `test-session.mjs` estão os testes de user-agent contra a página HTML: nenhuma combinação de UA escapou do desafio sem `cf_clearance`.

Um cliente HTTP que queira se proteger trata a resposta contendo `Just a moment` como erro `503` e manda renovar o `cf_clearance`, que é exatamente o que se deve fazer.

Vale notar que o domínio do fornecedor da extensão descrita abaixo também está atrás do Cloudflare e também bloqueia `/openapi.json` (o detalhe está em [probes.md](reverse-engineering/probes.md)).

## Extensão de terceiros

Existe uma extensão de navegador (versão 3.2.3) que lê os cookies da sessão e devolve um token criptografado para a área de transferência. Ela é o caminho de login por extensão; o caminho humano é copiar o header `Cookie` no DevTools. Os dois estão em [auth.md](auth.md).

## Onde isso foi levantado

Sondas de leitura entre 11 e 12 de dezembro de 2026, com a conta `example` (uid `12345`) e também sem cookie. Os scripts estão em [research/](../research/) e o raciocínio em [probes.md](reverse-engineering/probes.md).
