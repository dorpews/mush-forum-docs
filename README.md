# mush-forum-docs

Documentação da API pública do fórum `forum.mush.com.br` e do que foi descoberto por engenharia reversa para chegar nela.

O fórum é um NodeBB com tema Harmony atrás do Cloudflare. Não existe documentação oficial do que roda ali, então o que está aqui veio de sondas de leitura contra o próprio fórum e da extração de uma extensão de navegador de terceiros que conversa com ele. Tudo foi levantado em dezembro de 2026.

Isto é projeto de estudo. Não tem relação com a equipe do Mush, não é endosso e não deve ser usado para perturbar ninguém. Só leitura: nada aqui faz escrita no fórum sem você pedir.

## O que tem aqui

- [docs/stack.md](docs/stack.md) — o que o fórum é por baixo.
- [docs/auth.md](docs/auth.md) — sessão, CSRF, `cf_clearance` e o JWE de uma extensão de terceiros.
- [docs/api/overview.md](docs/api/overview.md) — convenções gerais e a tabela de endpoints testados.
- `docs/api/*.md` — um arquivo por endpoint, com request e response reais.
- [docs/reverse-engineering/probes.md](docs/reverse-engineering/probes.md) — como os scripts de sonda funcionam, o que cada um descobriu e como a extensão foi extraída.

## Um exemplo de ponta a ponta

```bash
COOKIE='express.sid=...'
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

curl -s 'https://forum.mush.com.br/api/config' \
  -H "accept: application/json" \
  -H "user-agent: $UA" \
  -H "cookie: $COOKIE"
```

A resposta traz `loggedIn`, `uid` e `csrf_token`. Com esses três campos um cliente já sabe se a sessão vale e tem o token para escrever. Detalhe de cada chamada está em [docs/api/](docs/api/).

## Sobre segredos

Nenhum cookie de sessão foi para este repositório. O placeholder nos scripts é `SEU_COOKIE_AQUI`, e o `.gitignore` cobre arquivos de sessão. No `research/api-dump.json` dois blocos foram trocados por valores genéricos antes de parar aqui: o perfil da conta usada nas sondas e o valor do `csrf_token`.

## Licença

MIT. Veja [LICENSE](LICENSE).
