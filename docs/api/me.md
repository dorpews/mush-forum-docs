# GET /api/me

Devolve o caminho da conta logada, em JSON string. Serve para confirmar a sessão e descobrir o userslug sem adivinhar.

## Request

```bash
curl -s 'https://forum.mush.com.br/api/me' \
  -H 'accept: application/json' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
  -H 'cookie: express.sid=...'
```

Sem parâmetros. Exige sessão.

## Response

`200`, `application/json`, corpo de 14 bytes:

```json
"/user/example"
```

É uma string de verdade, não um objeto. Para virar userslug, corte o prefixo:

```bash
curl -s ... | jq -r . | sed 's#.*/##'
# example
```

O caminho é sempre `/user/<userslug>`, porque o NodeBB usa o userslug na URL. Aqui o exemplo é `example` (uid `12345`); numa conta real sai o userslug dela.

## Erros

**401** quando o `express.sid` está ausente, expirado ou inválido:

```json
{
  "status": {
    "code": "not-authorised",
    "message": "Não foi encontrada uma sessão válida. Faça login e tente novamente."
  },
  "response": {}
}
```

Essa é a forma mais limpa de checar sessão no fórum: um corpo de 14 bytes contra 133 bytes de erro, ou `200` contra `401`. O `GET /api/config` também serve (`loggedIn`), mas aí você processa 5,9 KB para a mesma resposta.

## Uso típico

Chame `/api/me` antes de tudo e falhe rápido se o corpo não for um caminho de usuário. Depois use o `uid` do `/api/config` para contar os próprios tópicos numa categoria.
