# GET /api/category/{cid}/{page}

Lista os tópicos de uma categoria, uma página por vez. É o espelho de `/category/{cid}/{page}` em JSON e a rota natural para acompanhar o que entra numa área específica, como a 17 (Denúncias Gerais).

## Request

```bash
curl -s 'https://forum.mush.com.br/api/category/17/1' \
  -H 'accept: application/json' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
  -H 'cookie: express.sid=...'
```

| Parâmetro | Onde | O que é |
| --- | --- | --- |
| `cid` | segmento da rota | id da categoria, o mesmo de `/api/categories` |
| `page` | segmento da rota | página começando em `1` |

Funciona sem cookie para categoria pública. Com cookie, o `unread` de cada tópico passa a refletir a sua conta.

## Response

`200`, `application/json`, em torno de 42 KB com 12 tópicos na página 1 da categoria 17. Além dos tópicos, vem o próprio objeto da categoria no topo:

```json
{
  "cid": 17,
  "name": "Denúncias Gerais",
  "slug": "17/denúncias-gerais",
  "parentCid": 16,
  "topic_count": 13,
  "post_count": 17,
  "topics": [
    {
      "tid": 391034,
      "title": "Título do tópico",
      "slug": "391034/slug-do-topico",
      "cid": 17,
      "uid": 12345,
      "postcount": 1,
      "viewcount": 73,
      "timestamp": 1796691740779,
      "lastposttime": 1796691740779,
      "mainPid": 812710,
      "postercount": 1,
      "deleted": 0,
      "locked": 0,
      "pinned": 0,
      "downvotes": 0,
      "upvotes": 0,
      "followercount": 0,
      "teaser": {
        "url": "/post/812710",
        "pid": 812710,
        "tid": 391034,
        "index": 1,
        "user": {"uid": 12345, "username": "example", "userslug": "example"},
        "topic": {"tid": 391034, "slug": "391034/slug-do-topico", "title": "Título do tópico"}
      },
      "user": {"uid": 12345, "username": "example", "userslug": "example", "icon:text": "E"},
      "category": {"cid": 17, "name": "Denúncias Gerais", "slug": "17/denúncias-gerais"},
      "unread": false,
      "unread-class": ""
    }
  ],
  "pagination": {
    "currentPage": 1,
    "pageCount": 1,
    "prev": {"page": 1, "active": false},
    "next": {"page": 1, "active": false},
    "first": {"page": 1, "active": true},
    "last": {"page": 1, "active": true},
    "rel": [],
    "pages": []
  },
  "title": "Denúncias Gerais",
  "breadcrumbs": [
    {"text": "[[global:home]]", "url": "https://forum.mush.com.br"},
    {"text": "[[pages:categories]]"},
    {"text": "Denúncias", "url": "/category/16/denúncias"},
    {"text": "Denúncias Gerais"}
  ],
  "template": {"name": "category", "categories": true},
  "loggedIn": true
}
```

As mensagens do povo real foram trocadas por valores genéricos (`example`, uid `12345`, título genérico) na hora de documentar. Os campos são os de verdade.

## Campos

| Campo | Observação |
| --- | --- |
| `topics[].tid` | id do tópico, vai em `/api/topic/{tid}` |
| `topics[].uid` | autor do primeiro post |
| `topics[].postcount` / `viewcount` | respostas e visualizações |
| `topics[].pinned` / `locked` / `deleted` | `0` ou `1` |
| `topics[].teaser` | último post, com autor resumido |
| `topics[].unread` | `true` se tem post novo desde a última visita |
| `pagination.pageCount` | total de páginas |
| `topic_count` / `post_count` | contagem da categoria |

## Paginação

A página é segmento de rota, não query string: `/api/category/17/2`. O `pagination.pageCount` diz quando parar. Uma categoria com 13 tópicos e 20 por página tem `pageCount: 1`.

## Erros

**404** para `cid` inexistente: `text/plain` com o corpo `Not found`. Não vi 401: mesmo sem sessão a listagem de categoria pública responde.
