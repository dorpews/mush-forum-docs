# GET /api/topic/{tid}

Um tópico inteiro: metadados, categoria, posts e ferramentas da sessão. É o espelho de `/topic/{tid}/{slug}`.

## Request

```bash
curl -s 'https://forum.mush.com.br/api/topic/391034' \
  -H 'accept: application/json' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
  -H 'cookie: express.sid=...'
```

| Parâmetro | Onde | O que é |
| --- | --- | --- |
| `tid` | segmento da rota | id do tópico, o mesmo dos itens de `/api/category` e `/api/recent` |

O slug é opcional na API: `/api/topic/391034` basta.

## Response

`200`, `application/json`, em torno de 11 KB para um tópico com um post. Estrutura:

```json
{
  "tid": 391034,
  "title": "Título do tópico",
  "slug": "391034/slug-do-topico",
  "cid": 17,
  "uid": 12345,
  "mainPid": 812710,
  "postcount": 1,
  "postercount": 1,
  "viewcount": 73,
  "timestamp": 1796691740779,
  "lastposttime": 1796691740779,
  "deleted": 0,
  "locked": 0,
  "pinned": 0,
  "downvotes": 0,
  "upvotes": 0,
  "followercount": 0,
  "posts": [
    {
      "pid": 812710,
      "tid": 391034,
      "uid": 12345,
      "timestamp": 1796691740779,
      "content": "<p dir=\"auto\">corpo do post</p>",
      "sourceContent": null,
      "edited": 0,
      "deleted": 0,
      "upvotes": 0,
      "downvotes": 0,
      "replies": 0,
      "uploads": [],
      "votes": 0
    }
  ],
  "category": {"cid": 17, "name": "Denúncias Gerais", "slug": "17/denúncias-gerais"},
  "isFollowing": false,
  "isNotFollowing": true,
  "isIgnoring": false,
  "bookmark": null,
  "thread_tools": [],
  "tags": [],
  "minTags": 0,
  "maxTags": 5
}
```

## Campos

| Campo | Observação |
| --- | --- |
| `posts[]` | posts completos, em ordem |
| `posts[].content` | HTML já renderizado |
| `posts[].sourceContent` | markdown original, quando existe |
| `thread_tools` | ações que a sua conta pode fazer no tópico |
| `isFollowing` / `bookmark` | estado pessoal, muda com a sessão |
| `locked` / `pinned` / `deleted` | flags do tópico |

## Erros

**404** com `Not found` para `tid` inexistente ou removido. Tópico apagado também cai no 404.
