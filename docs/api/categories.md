# GET /api/categories

Lista as categorias do fórum com as filhas aninhadas. É a rota de onde sai o `cid` para qualquer coisa que escreva num tópico.

## Request

```bash
curl -s 'https://forum.mush.com.br/api/categories' \
  -H 'accept: application/json' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
  -H 'cookie: express.sid=...'
```

Sem parâmetros. Funciona sem cookie: a chamada foi testada sem `express.sid` e respondeu `200` com a mesma lista.

`GET /api/` é o mesmo conteúdo, com dois detalhes a menos: não traz `breadcrumbs` e o `title` é `[[pages:home]]` em vez de `[[pages:categories]]`. Os `cid` são idênticos nas duas.

## Response

`200`, `application/json`, cerca de 84 KB. Em torno de 9 categorias de raiz, cada uma com `children`.

```json
{
  "title": "[[pages:categories]]",
  "categories": [
    {
      "cid": 7,
      "name": "Regras e diretrizes",
      "slug": "7/regras-e-diretrizes",
      "parentCid": 0,
      "icon": "fa-shield-halved fa-solid",
      "bgColor": "#ff5252",
      "topic_count": 4,
      "post_count": 5,
      "totalTopicCount": 4,
      "disabled": 0,
      "children": []
    },
    {
      "cid": 16,
      "name": "Denúncias",
      "slug": "16/denúncias",
      "parentCid": 0,
      "icon": "fa-warning",
      "bgColor": "#bd0000",
      "topic_count": 1,
      "post_count": 1,
      "totalTopicCount": 108,
      "disabled": 0,
      "children": [
        {"cid": 15, "name": "Denúncias de Hackers", "slug": "15/denúncias-de-hackers", "topic_count": 11},
        {"cid": 17, "name": "Denúncias Gerais", "slug": "17/denúncias-gerais", "topic_count": 13},
        {"cid": 58, "name": "Denúncias de Eventos", "slug": "58/denúncias-de-eventos", "topic_count": 0},
        {"cid": 103, "name": "Denúncias ACEITAS ", "slug": "103/denúncias-aceitas", "topic_count": 48},
        {"cid": 104, "name": "Denúncias NEGADAS", "slug": "104/denúncias-negadas", "topic_count": 35}
      ]
    }
  ],
  "pagination": {"currentPage": 1, "pageCount": 1},
  "loggedIn": true,
  "template": {"name": "categories", "categories": true}
}
```

O objeto de cada categoria também traz `description`, `descriptionParsed` (HTML), `url`, `handle`, `order`, `minTags`, `maxTags`, `tagWhitelist` e o array `posts` com a última resposta de cada tópico. O `posts` é o que pesa: é metade do tamanho da resposta.

## Campos

| Campo | Observação |
| --- | --- |
| `cid` | id numérico, é o que vai no `POST /api/v3/topics` |
| `slug` | `17/denúncias-gerais`, serve de caminho em `/category/` e `/topic/` |
| `parentCid` | `0` para raiz, id da mãe nas filhas |
| `topic_count` / `post_count` | contagem direta da categoria |
| `totalTopicCount` / `totalPostCount` | inclui o que está nas filhas |
| `disabled` | `0` = categoria ativa |
| `children` | lista com o mesmo formato, um nível só |

No dump atual as 9 raízes são: Regras e diretrizes (7), Loja (99), Anúncios (1), Informações (60), Área de Atendimento (69), Appeal (8), Denúncias (16), Bug Report (5) e Solicitação para Criação de Conteúdo (78).

## Achando uma categoria

O `cid` não é estável entre fóruns, então o certo é procurar por slug ou nome:

```bash
curl -s 'https://forum.mush.com.br/api/categories' \
  -H 'accept: application/json' -H "cookie: $COOKIE" |
jq -r '[.categories[] | .. | objects | select(.cid? == 17)] | .[0] | {cid, name, slug}'
```

Ou percorra os dois níveis: para cada item, leia o `cid` e desça em `children` até achar o que procura.

## Erros

Não vi erro. Nem com cookie, nem sem.
