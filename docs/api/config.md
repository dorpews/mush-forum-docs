# GET /api/config

Configuração geral do fórum na visão da sua sessão. É a primeira chamada que um cliente deveria fazer: entrega o CSRF, diz se a sessão vale e traz todos os limites de postagem.

## Request

```bash
curl -s 'https://forum.mush.com.br/api/config' \
  -H 'accept: application/json' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
  -H 'cookie: express.sid=...'
```

Sem parâmetros. Funciona sem cookie, com `loggedIn: false`.

## Response

`200`, `application/json`, em torno de 5,9 KB. Os campos que interessam:

```json
{
  "url": "https://forum.mush.com.br",
  "siteTitle": "Fórum Mush",
  "description": "Fórum do servidor MushMC de Minecraft.",
  "minimumTitleLength": 3,
  "maximumTitleLength": 255,
  "minimumPostLength": 3,
  "maximumPostLength": 32767,
  "minimumTagsPerTopic": 0,
  "maximumTagsPerTopic": 5,
  "topicsPerPage": 20,
  "postsPerPage": 20,
  "maximumFileSize": 2048,
  "theme:id": "nodebb-theme-harmony",
  "defaultLang": "pt-BR",
  "userLang": "pt-BR",
  "loggedIn": true,
  "uid": 12345,
  "csrf_token": "<128 caracteres hexadecimais>",
  "searchEnabled": true,
  "usePagination": true,
  "socketioTransports": ["polling", "websocket"]
}
```

O resto das quase 140 chaves é configuração de plugin: `markdown`, `poll`, `spam-be-gone` com a chave pública do hCaptcha, `recentCards`, `question-and-answer`, `google-analytics`. Não muda de uma chamada para a outra.

## Campos

| Campo | Tipo | Observação |
| --- | --- | --- |
| `loggedIn` | boolean | `true` só com sessão válida |
| `uid` | número | id da conta logada, `0` ou ausente para visitante |
| `csrf_token` | string (128 hex) | vai no header `x-csrf-token` de qualquer escrita |
| `minimumTitleLength` / `maximumTitleLength` | número | 3 e 255, valem para `POST /api/v3/topics` |
| `minimumPostLength` / `maximumPostLength` | número | 3 e 32767 |
| `minimumTagsPerTopic` / `maximumTagsPerTopic` | número | 0 e 5 |
| `topicsPerPage` | número | 20 |
| `searchEnabled` | boolean | habilita `/api/search` |
| `topicSearchEnabled` | boolean | `false` aqui: não tem busca restrita a tópico |
| `maintenanceMode` | boolean | `false` |
| `postQueue` | número | `0`, sem fila de moderação |
| `upload_url` | string | `/assets/uploads` |
| `theme:id` | string | `nodebb-theme-harmony` |

## Erros

Não vi erro nenhum. Responde `200` com ou sem cookie. É o endpoint mais estável do fórum: serve como health check e como fonte de limites.

## Uso típico

```bash
CFG=$(curl -s 'https://forum.mush.com.br/api/config' \
  -H 'accept: application/json' -H "cookie: $COOKIE")

echo "$CFG" | jq -r '.loggedIn, .uid'
CSRF=$(echo "$CFG" | jq -r '.csrf_token')
```
