# POST /api/v3/topics

Cria um tópico. É a única rota de escrita documentada e a única com versão no caminho (`v3`). O comportamento abaixo foi mapeado por validação, sem publicar tópicos durante a documentação.

## Request

```bash
CSRF=$(curl -s 'https://forum.mush.com.br/api/config' \
  -H 'accept: application/json' -H "cookie: $COOKIE" | jq -r .csrf_token)

curl -s -X POST 'https://forum.mush.com.br/api/v3/topics' \
  -H 'accept: application/json' \
  -H 'content-type: application/json' \
  -H "user-agent: $UA" \
  -H "cookie: $COOKIE" \
  -H "origin: https://forum.mush.com.br" \
  -H "x-csrf-token: $CSRF" \
  -d '{"cid":17,"title":"título do tópico","content":"corpo do tópico"}'
```

| Campo | O que é |
| --- | --- |
| `cid` | categoria de destino, obrigatório |
| `title` | título, obrigatório |
| `content` | corpo do primeiro post, obrigatório |
| `tags` | lista opcional, respeitando `maximumTagsPerTopic` |

Headers obrigatórios além do cookie: `x-csrf-token` e `content-type: application/json`. Sem o token a resposta é `403` do próprio NodeBB.

## Response

`200` com o tópico criado resumido:

```json
{
  "status": {"code": "ok", "message": "ok"},
  "response": {
    "tid": 391400,
    "uid": 12345,
    "cid": 17,
    "title": "título do tópico",
    "slug": "391400/titulo-do-topico",
    "mainPid": 813999,
    "timestamp": 1796969240633
  }
}
```

O `tid` e o `slug` montam a URL: `https://forum.mush.com.br/topic/{tid}/{slug}`.

## Limites

Vêm do `/api/config`:

| Regra | Valor |
| --- | --- |
| título mínimo / máximo | 3 / 255 caracteres |
| corpo mínimo / máximo | 3 / 32767 caracteres |
| tags por tópico | 0 a 5 |

## Erros

**400** quando o corpo é válido mas um parâmetro falha na validação (título curto demais, categoria inexistente). A mensagem vem no formato padrão:

```json
{"status":{"code":"invalid-data","message":"..."},"response":{}}
```

**401** quando a sessão não vale. **403** quando falta o CSRF ou ele não bate com a sessão.

Um detalhe útil: `400` significa que a autenticação passou e só o parâmetro falhou. É como dá para testar a sessão sem escrever nada de verdade.
