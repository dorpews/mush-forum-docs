# Autenticação

Três coisas precisam estar certas para uma requisição passar: o cookie de sessão do NodeBB, o header `Accept: application/json` e, quando for escrita, o token CSRF. O `cf_clearance` só entra se você quiser página HTML.

## Os cookies

| Cookie | O que é | Precisa? |
| --- | --- | --- |
| `express.sid` | sessão do NodeBB, valor assinado no formato `s%3A<id>.<assinatura>` | sempre, para tudo que depende de conta |
| `cf_clearance` | desafio do Cloudflare, emitido pelo navegador | só para HTML em rotas fora de `/api/*` |
| `_ga`, `_ga_*` | analytics do Google | não faz falta |

O teste direto está em [research/probe-extra.mjs](../research/probe-extra.mjs): chamadas a `/api/users`, `/api/recent`, `/api/topic/391365` e companhia passaram só com `express.sid`. Não vi nenhuma leitura de `/api/*` que exigisse `cf_clearance`.

## Como pegar o cookie

1. Abre o fórum logado no navegador.
2. F12, aba Network, recarrega a página.
3. Clica em qualquer request para `forum.mush.com.br`.
4. Em Request Headers, copia o valor inteiro de `Cookie`.

Cola isso numa variável e manda no header `cookie` de cada requisição. Guarde o valor num arquivo fora do git e releia esse arquivo a cada requisição: assim dá para trocar de sessão sem reiniciar nada.

Dica de sobrevivência: manda sempre um `user-agent` de navegador de verdade. No `research/test-session.mjs` quatro user-agents diferentes foram testados contra a página HTML, e nenhum escapou do desafio sem `cf_clearance`, o que sugere que o Cloudflare olha mais do que o UA.

## Sessão ruim

Sessão expirada ou inventada responde `401` com isto:

```json
{
  "status": {
    "code": "not-authorised",
    "message": "Não foi encontrada uma sessão válida. Faça login e tente novamente."
  },
  "response": {}
}
```

O mesmo `401` sai em `GET /api/me` quando o `express.sid` não vale. É o sinal mais rápido de que a sessão expirou e o cookie precisa ser renovado.

Leitura anônima não cai nisso. `GET /api/categories` sem cookie nenhum responde `200`.

## CSRF

O token sai do `GET /api/config`, no campo `csrf_token`: 128 caracteres hexadecimais. Nas requisições de escrita ele vai no header `x-csrf-token`, junto com `content-type: application/json` e `origin`/`referer` apontando para o fórum.

```bash
CSRF=$(curl -s 'https://forum.mush.com.br/api/config' \
  -H 'accept: application/json' -H "cookie: $COOKIE" | jq -r .csrf_token)

curl -s -X POST 'https://forum.mush.com.br/api/v3/topics' \
  -H 'accept: application/json' \
  -H 'content-type: application/json' \
  -H "cookie: $COOKIE" \
  -H "x-csrf-token: $CSRF" \
  -d '{"cid":17,"title":"título do tópico","content":"corpo do tópico"}'
```

O token é da sessão. Pegue uma vez por execução, não guarde em arquivo.

Quem estiver numa página do fórum pode ler o mesmo valor em `window.config.csrf_token` — é o que a extensão de terceiros faz, sem bater em `/api/config`.

## O que o `/api/config` te dá de graça

```json
{
  "loggedIn": true,
  "uid": 12345,
  "csrf_token": "…",
  "minimumTitleLength": 3,
  "maximumTitleLength": 255,
  "minimumPostLength": 3,
  "maximumPostLength": 32767
}
```

`loggedIn` e `uid` são o jeito barato de conferir se a sessão vale antes de tentar escrever. Os limites de título e corpo vêm daí também, então não precisa duplicar essa regra no cliente. Detalhe em [api/config.md](api/config.md).

## Caminho da extensão

A extensão de terceiros não loga por você. Ela lê `express.sid` e `cf_clearance`, monta um JSON com isso, com o CSRF e com o user-agent, criptografa com a chave pública do domínio do fornecedor (JWE, algoritmos `RSA-OAEP-256` + `A256GCM`) e copia o resultado para a área de transferência. Como é JWE com chave pública, só quem tem a chave privada consegue ler: dá para gerar, não dá para decodificar localmente.

Na prática isso quer dizer que a extensão só serve para passar credencial adiante. Quem usa a API diretamente não precisa dela: o caminho é copiar o header `Cookie` no DevTools, como está acima. O resto do que se sabe sobre a extração da extensão está em [probes.md](reverse-engineering/probes.md).
