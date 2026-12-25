# Segurança

O repositório é público. Nada aqui depende de segredo estar escondido no código.

## Segredos

- Todas as credenciais vêm de variáveis de ambiente, validadas por Zod em `lib/env.ts`.
- `.gitignore` bloqueia `.env*` (exceto `.env.example`), chaves, dumps e o acervo privado de receitas (`/seed-private`).
- **gitleaks** roda no pre-commit (se instalado) e é obrigatório no CI.
- No GitHub: ative **secret scanning** e **push protection** (Settings → Code security).

## Autenticação (Better Auth)

| Controle                          | Onde                                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------- |
| Verificação de e-mail             | `lib/auth/server.ts` → obrigatória com `RESEND_API_KEY`; sem a chave, desligada (D-030)           |
| Senha ≥ 10 caracteres, sem comuns | `lib/auth/password-policy.ts` (cliente e hook no servidor)                                        |
| Recuperação sem enumeração        | resposta idêntica exista ou não a conta                                                           |
| Sessões revogadas ao trocar senha | `revokeSessionsOnPasswordReset`                                                                   |
| Rate limit persistido em banco    | tabela `rate_limit`, regras mais duras em login, cadastro, recuperação, troca de senha e exclusão |
| IP confiável                      | `x-vercel-forwarded-for` (reescrito pela plataforma)                                              |
| Cookies                           | `httpOnly`, `secure` em produção, `sameSite=lax`                                                  |
| Origem                            | `trustedOrigins` restrito à URL do app                                                            |
| Open redirect                     | `lib/auth/safe-next.ts` (testado; recusa barra invertida e caractere de controle)                 |
| Troca de senha e outros aparelhos | `/perfil/seguranca`; pede a senha atual e encerra as outras sessões (D-038)                       |
| Saída                             | apaga as páginas guardadas no aparelho e as sessões do modo cozinha                               |
| Modo visitante                    | conta temporária sem senha, com limite por IP; domínio reservado e recusado no cadastro (D-040)   |
| Exclusão de conta                 | confirmação por e-mail; sem envio, pela senha                                                     |

## Aplicação

- Toda leitura de usuário passa por `lib/auth/session.ts`. O `proxy.ts` só faz checagem otimista.
- Queries apenas via Drizzle (parametrizadas). Funções de dados recebem `userId` já validado no servidor.
- Cabeçalhos: CSP, HSTS (2 anos, preload), `nosniff`, `Referrer-Policy`, `Permissions-Policy` (câmera, microfone e localização
  fechados), `Cross-Origin-Opener-Policy`, `X-Frame-Options`.
  Ver decisão D-004 sobre CSP.
- Logs sem dados pessoais nem de saúde.

## Banco (Neon)

- Usuário do app com permissões mínimas (sem `CREATE`/`DROP`); migrations rodam com outro papel via
  `DATABASE_URL_UNPOOLED`.
- Branches do Neon para preview e testes. Nunca dados reais em seeds, testes ou fixtures.
- Backups: o Neon mantém histórico para restauração pontual conforme o plano; confirme a janela do seu plano e
  registre aqui antes do lançamento.

## Primeiro admin

`pnpm admin:promote pessoa@exemplo.com` rodado localmente com a env do ambiente alvo. Não existe rota nem e-mail
fixo no código para isso.

## Reportar vulnerabilidade

Abra um _security advisory_ privado no GitHub (aba **Security → Report a vulnerability**). Não abra issue pública.
