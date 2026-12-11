# Listas: /api/recent, /api/popular, /api/unread, /api/tags, /api/notifications, /api/chats

As rotas de lista seguem todas o mesmo molde: um array de tópicos (ou de itens) e metadados de paginação no topo. Documento as seis juntas porque mudam só o filtro.

## /api/recent

Tópicos recentes do fórum inteiro. É a versão JSON da home.

```bash
curl -s 'https://forum.mush.com.br/api/recent' \
  -H 'accept: application/json' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
  -H 'cookie: express.sid=...'
```

`200`, em torno de 56 KB com 20 tópicos. Cada item tem o mesmo formato dos tópicos de `/api/category`: `tid`, `title`, `slug`, `cid`, `uid`, `postcount`, `viewcount`, `timestamp`, `teaser` e por aí.

```json
{
  "nextStart": 20,
  "topicCount": 198,
  "topics": [
    {
      "tid": 391366,
      "title": "Título do tópico",
      "slug": "391366/slug-do-topico",
      "cid": 8,
      "uid": 12345,
      "postcount": 1,
      "viewcount": 3,
      "timestamp": 1796969240633,
      "teaser": {"pid": 813384, "tid": 391366, "index": 1}
    }
  ],
  "tids": [391366],
  "pagination": {"currentPage": 1, "pageCount": 10}
}
```

A paginação aqui aparece de dois jeitos: `nextStart` (deslocamento, 20 por página) e `pagination`. `?page=2` também funciona nessas rotas.

## /api/popular

Mesmo formato de `/api/recent`, filtrado por popularidade. O dump trouxe `topicCount: 2` e dois tópicos, então o filtro é bem mais restrito que o de recentes.

## /api/unread

Tópicos com novidade para a conta logada. Exige sessão: sem cookie cai em `401`. O dump trouxe `topicCount: 194`, `pageCount: 10` e 20 tópicos na primeira página.

## /api/tags

Lista as tags usadas no fórum com a contagem de uso.

```json
{
  "tags": [
    {"value": "appeal", "score": 10, "valueEncoded": "appeal", "class": "appeal"},
    {"value": "ban injusto", "score": 8, "valueEncoded": "ban%20injusto", "class": "ban-injusto"}
  ],
  "displayTagSearch": true,
  "nextStart": 0
}
```

`valueEncoded` é o valor pronto para a query string. 51 tags no dump.

## /api/notifications

Notificações da conta logada. Exige sessão.

```json
{
  "notifications": [
    {
      "nid": 123456,
      "bodyShort": "alguém upvotou seu post",
      "path": "/post/812710",
      "importance": "",
      "datetime": "há 5 minutos",
      "read": false,
      "readClass": "unread",
      "image": "/assets/uploads/profile/uid-12345/12345-profileavatar.png"
    }
  ],
  "unreadNids": [123456],
  "pagination": {"currentPage": 1, "pageCount": 1}
}
```

`unreadNids` é a lista curta de ids não lidos, útil para badge.

## /api/chats

Lista salas de chat da conta logada. No dump respondeu `200` com a string `"/user"` (18 bytes), o que indica que sem os headers de XHR completos o NodeBB manda para a página de login. Com sessão de navegador de verdade deve devolver o array de salas. Trate string como resposta inválida e cai para login.

## Erros

**401** nas rotas que exigem conta (`/api/unread`, `/api/notifications`, `/api/chats`) quando o `express.sid` não vale. As públicas (`/api/recent`, `/api/popular`, `/api/tags`) respondem sem cookie.
