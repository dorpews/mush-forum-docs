# Visão geral da API

Base: `https://forum.mush.com.br`. Não existe um domínio de API separado nem um prefixo de versão: `/api` é o espelho JSON das rotas de página do NodeBB, com a exceção de `POST /api/v3/topics`, que é a única rota com versão.

## Headers

```bash
curl -s 'https://forum.mush.com.br/api/categories' \
  -H 'accept: application/json' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
  -H 'cookie: express.sid=...'
```

| Header | Papel |
| --- | --- |
| `accept: application/json` | sem ele o Cloudflare devolve o desafio, mesmo em `/api/*` |
| `user-agent` | de navegador; é o sinal que o Cloudflare olha |
| `cookie` | `express.sid` para tudo que depende de conta |
| `x-csrf-token` | só em escrita, valor do `csrf_token` de `/api/config` |
| `content-type: application/json` | só em escrita |

## Formato de erro

O NodeBB não tem um formato único de erro. São quatro respostas distintas, e convém tratar todas:

**401 — sessão inválida.** JSON em `status`:

```json
{"status":{"code":"not-authorised","message":"Não foi encontrada uma sessão válida. Faça login e tente novamente."},"response":{}}
```

**403 — rota existe, você não pode ver.** JSON no formato da página:

```json
{"path":"/flags","loggedIn":true,"title":"[[global:403.title]]","bodyClass":"page-flags page-status-403 theme-harmony user-loggedin"}
```

O `path` diz para qual rota de página a permissão negada aponta, e `bodyClass` confirma `page-status-403`.

**404 — rota não existe.** `text/plain`, corpo de nove bytes: `Not found`. É o 404 padrão do Express, sem JSON.

**400 — parâmetro inválido.** Só aparece em escrita, quando a sessão já passou. Em `POST /api/v3/topics` com título de 2 caracteres, por exemplo.

Fora isso tem o desafio do Cloudflare: `403` com HTML de `Just a moment...`. Dá para detectar pelo conteúdo: `text.contains("Just a moment")`.

## Paginação

Duas formas convivem.

A primeira é o objeto `pagination`, que vem nas páginas de categoria, lista de usuários, notificações e home:

```json
{
  "currentPage": 1,
  "pageCount": 11296,
  "pages": [{"page": 1, "active": true, "qs": "page=1"}],
  "prev": {"page": 1, "active": false, "qs": "page=1"},
  "next": {"page": 2, "active": true, "qs": "page=2"},
  "first": {"page": 1, "active": true, "qs": "page=1"},
  "last": {"page": 11296, "active": false, "qs": "page=11296"},
  "rel": [{"rel": "next", "href": "?page=2"}]
}
```

A página vem na query string: `?page=2`. O campo `qs` de cada item já é a query pronta para montar a URL.

A segunda é o par `nextStart`/`topicCount` das listas de tópico (`/api/recent`, `/api/popular`, `/api/unread`): 20 itens por resposta, `nextStart` é o deslocamento para a próxima chamada. `/api/recent?page=2` devolveu `nextStart: 40`, então o `?page=` também funciona nessas rotas.

Na categoria o controle de página é o segmento da rota: `/api/category/17/1`, `/api/category/17/2`.

## Campos que vêm em toda resposta de página

`title`, `template`, `bodyClass`, `url`, `relative_path`, `loggedIn`, `loggedInUser`, `breadcrumbs`, `_header`, `widgets` aparecem em quase tudo. Não são lixo: `loggedIn` e `loggedInUser` dizem quem é o dono da sessão, e `template.name` identifica a página (`categories`, `topic`, `category`). Podem ser ignorados, mas vale saber que estão lá.

## Endpoints testados

Somente leitura, dezembro de 2026, com a conta `example` e também sem cookie.

| Método | Rota | Status | Documentado em |
| --- | --- | --- | --- |
| GET | `/api/config` | 200 | [config.md](config.md) |
| GET | `/api/me` | 200 / 401 | [me.md](me.md) |
| GET | `/api/` | 200 | [categories.md](categories.md) |
| GET | `/api/categories` | 200 | [categories.md](categories.md) |
| GET | `/api/category/{cid}/{page}` | 200 | [category.md](category.md) |
| GET | `/api/user/{userslug}` | 200 | [user.md](user.md) |
| GET | `/api/users` | 200 | [users.md](users.md) |
| GET | `/api/search` | 200 | [search.md](search.md) |
| GET | `/api/topic/{tid}` | 200 | [topic.md](topic.md) |
| GET | `/api/recent` | 200 | [recent.md](recent.md) |
| GET | `/api/popular` | 200 | [recent.md](recent.md) |
| GET | `/api/unread` | 200 | [recent.md](recent.md) |
| GET | `/api/tags` | 200 | [recent.md](recent.md) |
| GET | `/api/notifications` | 200 | [recent.md](recent.md) |
| GET | `/api/chats` | 200 | [recent.md](recent.md) |
| POST | `/api/v3/topics` | 200 / 400 / 401 | [topics-v3.md](topics-v3.md) |
| GET | `/api/flags` | 403 | — |
| GET | `/api/groups` | 403 | — |
| GET | `/api/topics/{tid}` | 404 | — |
| GET | `/api/blacklist` | 404 | — |
| GET | `/api/sso` | 404 | — |
| GET | `/api/plugins.json` | 404 | — |
| GET | `/api/site.json` | 404 | — |

`403` em `/api/flags` e `/api/groups` significa que a rota existe e o NodeBB negou a permissão para a conta `example`: essas páginas são de administração. `404` nas outras é rota inexistente, inclusive nas que são padrão de outros fóruns (Discourse responde em `/site.json` e `/session/current.json`; aqui não há).

Rotas de escrita foram só mapeadas, não executadas durante a escrita desta documentação. O que se sabe delas está em [topics-v3.md](topics-v3.md).
