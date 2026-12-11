# GET /api/user/{userslug}

Perfil público de um usuário. Traz contagens, grupos, avatar e o status da conta. É o espelho de `/user/{userslug}`.

## Request

```bash
curl -s 'https://forum.mush.com.br/api/user/example' \
  -H 'accept: application/json' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
  -H 'cookie: express.sid=...'
```

| Parâmetro | Onde | O que é |
| --- | --- | --- |
| `userslug` | segmento da rota | slug da conta, o mesmo valor que `/api/me` devolve depois de `/user/` |

Funciona sem cookie, com menos campos pessoais preenchidos.

## Response

`200`, `application/json`, dezenas de KB no perfil de um usuário ativo por causa do histórico. Os campos que importam:

```json
{
  "uid": 12345,
  "username": "example",
  "userslug": "example",
  "fullname": "",
  "displayname": "example",
  "picture": "/assets/uploads/profile/uid-12345/12345-profileavatar.png",
  "icon:bgColor": "#e65100",
  "icon:text": "E",
  "status": "online",
  "joindate": 1796957003860,
  "lastonline": 1796969240633,
  "postcount": 0,
  "topiccount": 0,
  "reputation": 0,
  "profileviews": 1,
  "followerCount": 0,
  "followingCount": 0,
  "banned": false,
  "banned:expire": 0,
  "aboutme": "",
  "signature": "",
  "groups": [
    {
      "name": "administrators",
      "slug": "administrators",
      "userTitle": "Admin",
      "icon": "fa-user-tie fa-solid",
      "labelColor": "#d31212",
      "textColor": "#ffffff"
    }
  ]
}
```

O `groups` é o campo que denuncia patente: `administrators`, `Global Moderators`, grupos de criador de conteúdo e por aí. `userTitle` é o que aparece embaixo do nome no fórum.

## Campos

| Campo | Observação |
| --- | --- |
| `uid` | id numérico da conta |
| `userslug` | usado em toda URL de perfil |
| `picture` / `uploadedpicture` | caminho do avatar, relativo ao domínio |
| `icon:bgColor` / `icon:text` | avatar gerado quando não há upload |
| `postcount` / `topiccount` / `reputation` | contagens públicas |
| `status` | `online`, `away`, `dnd`, `offline` |
| `banned` / `banned:expire` | estado de banimento |
| `groups` | lista de grupos com título, cor e ícone |

## Erros

**404** com `Not found` para userslug que não existe. Perfil é público: sem cookie também responde `200`.
