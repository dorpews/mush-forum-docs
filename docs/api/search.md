# GET /api/search

Busca posts por termo. É o espelho de `/search` e responde em JSON com o mesmo índice que a página usa.

## Request

```bash
curl -s 'https://forum.mush.com.br/api/search?term=denuncia&in=titles' \
  -H 'accept: application/json' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
  -H 'cookie: express.sid=...'
```

| Parâmetro | O que é |
| --- | --- |
| `term` | texto buscado, obrigatório |
| `in` | onde procurar: `titles`, `posts` ou os dois |
| `cids` | limita a categorias, ex.: `cids=17` |
| `by` | filtra por autor (`userslug`) |
| `page` | página do resultado |

A busca só existe porque `searchEnabled: true` no `/api/config`. Neste fórum `topicSearchEnabled` é `false`, então a busca é global.

## Response

`200`, `application/json`. Com `in=titles` e o termo `denuncia` o dump trouxe `matchCount: 7` em `0.40` segundo:

```json
{
  "matchCount": 7,
  "pageCount": 1,
  "time": "0.40",
  "term": "denuncia",
  "search_query": {"term": "denuncia", "in": "titles", "sortBy": "", "searchOnly": ""},
  "showAsPosts": true,
  "showAsTopics": false,
  "posts": [
    {
      "pid": 812710,
      "tid": 391034,
      "url": "/post/812710",
      "content": "trecho do post onde o termo aparece",
      "uid": 12345,
      "timestamp": 1796691740779,
      "replies": 0,
      "votes": 0
    }
  ],
  "pagination": {"currentPage": 1, "pageCount": 1}
}
```

`showAsPosts` e `showAsTopics` dizem como a interface vai renderizar o resultado. Os itens de `posts` trazem `pid` e `tid`, então dá para pular direto para `/api/topic/{tid}`.

## Erros

Busca sem `term` volta a página de busca vazia em vez de erro. Termo sem resultado devolve `matchCount: 0` e `posts: []`.
