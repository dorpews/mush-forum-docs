# GET /api/users

Lista paginada de usuários do fórum, ordenada pela entrada mais recente. Serve para descobrir userslug por uid ou simplesmente ver quem andou se cadastrando.

## Request

```bash
curl -s 'https://forum.mush.com.br/api/users' \
  -H 'accept: application/json' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
  -H 'cookie: express.sid=...'
```

A página vai na query string: `?page=2`. Funciona sem cookie.

## Response

`200`, `application/json`, em torno de 15 KB por página. O dump de dezembro de 2026 trazia `userCount: 271085` e `pageCount: 11296`, ou seja, 24 usuários por página.

```json
{
  "users": [
    {
      "uid": 12345,
      "username": "example",
      "userslug": "example",
      "displayname": "example",
      "picture": null,
      "icon:bgColor": "#009688",
      "status": "offline",
      "postcount": 0,
      "reputation": 0,
      "email:confirmed": 1,
      "lastonline": 1796969240633,
      "banned": false,
      "joindate": 1796957003860
    }
  ],
  "pagination": {"currentPage": 1, "pageCount": 11296},
  "userCount": 271085,
  "title": "[[pages:users]]",
  "template": {"name": "users"}
}
```

## Campos

| Campo | Observação |
| --- | --- |
| `users[]` | mesmo formato resumido do perfil |
| `userCount` | total de contas |
| `pagination.pageCount` | páginas com a ordenação atual |
| `isAdminOrGlobalMod` / `isAdmin` | privilégios da sessão que consultou |

## Erros

Não vi erro. Sem cookie responde `200` com a mesma lista.
