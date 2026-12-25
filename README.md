<p align="center">
  <img src="public/brand/og-image.png" alt="DecideYou — Menos dúvida, mais panela." width="720" />
</p>

<p align="center">
  <a href="https://github.com/RDEsley/decideyou/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/RDEsley/decideyou/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/RDEsley/decideyou/actions/workflows/codeql.yml"><img alt="CodeQL" src="https://github.com/RDEsley/decideyou/actions/workflows/codeql.yml/badge.svg" /></a>
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white" />
  <img alt="WCAG 2.1 AA" src="https://img.shields.io/badge/WCAG%202.1-AA-2E7D32" />
  <img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-C93A17" />
</p>

<p align="center">
  <a href="https://decide-you.vercel.app"><strong>Ver o app no ar → decide-you.vercel.app</strong></a>
</p>

# DecideYou

**Abre, decide, cozinha.** Um app web progressivo (PWA) que sugere a sua **próxima refeição** com o que você
já tem em casa e guia o preparo passo a passo — do “nunca fritei um ovo” ao prato que impressiona.

> _English summary:_ DecideYou is a Brazilian-Portuguese meal decision PWA. Instead of an endless recipe catalog,
> it shows 3 suggestions for your next meal based on your pantry, diet and skill level, and solves missing
> ingredients with a curated substitution engine. Built with Next.js 16 (App Router, Cache Components),
> TypeScript strict, Drizzle + Neon Postgres, Better Auth, Tailwind CSS v4 and a full test pipeline.

## Por que existe

Todo dia a mesma pergunta: _“o que eu faço hoje?”_. Apps de receita entregam milhares de opções (o que piora a
indecisão), quantidades que não batem e passos que assumem que você já sabe cozinhar. O DecideYou aposta no
contrário:

| Problema comum                      | Como o DecideYou resolve                                                             |
| ----------------------------------- | ------------------------------------------------------------------------------------ |
| Catálogo infinito, paralisia        | **3 sugestões** por vez e o botão **“Decide pra mim”** (decisão em 1 toque)          |
| Falta um ingrediente, receita morre | **Motor de faltas e trocas** com hierarquia: opcional nunca derruba o prato          |
| Passo a passo para quem já sabe     | **Duas listas de passos** (Iniciante completo / Já cozinho) com técnicas em acordeão |
| Mudei as porções, o resto não mudou | **Porções que se propagam**: receita, lista de compras e nutrição juntas             |
| Nutrição “de cabeça”                | **Nutrição com fonte** (TACO/TBCA), sinalizada como estimativa                       |
| Receitas sem padrão                 | **87 receitas no mesmo formato**, com selo honesto enquanto ninguém cozinhou         |

## Telas

| Entrar (desktop)                                                                             | Cadastro (celular)                                                                                | Tema escuro                                                                                          |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| <img src="docs/screenshots/entrar-desktop.png" width="420" alt="Tela de login no desktop" /> | <img src="docs/screenshots/cadastrar-mobile.png" width="200" alt="Tela de cadastro no celular" /> | <img src="docs/screenshots/entrar-mobile-dark.png" width="200" alt="Tela de login no tema escuro" /> |

<details>
<summary>Página inicial</summary>
<img src="docs/screenshots/landing-desktop.png" width="820" alt="Página inicial do DecideYou" />
</details>

## Stack

| Camada    | Escolha                                                                    |
| --------- | -------------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Cache Components, Partial Prerendering) + React 19 |
| Linguagem | TypeScript `strict` + `noUncheckedIndexedAccess`                           |
| Estilo    | Tailwind CSS v4 com tokens próprios (CSS variables, claro/escuro)          |
| Banco     | Neon (Postgres serverless) + Drizzle ORM / Drizzle Kit                     |
| Auth      | Better Auth (e-mail com verificação, Google, rate limit em banco)          |
| Validação | Zod em toda entrada (formulários, ações, env)                              |
| E-mail    | Resend                                                                     |
| Testes    | Vitest + Testing Library, Playwright + axe-core                            |
| Qualidade | ESLint, Prettier, Husky + lint-staged, gitleaks, CodeQL, Dependabot        |

## Arquitetura

```
app/
  (marketing)/      landing, receitas e página da receita (públicas), termos, privacidade
  (auth)/           entrar, cadastrar, recuperar e redefinir senha
  (app)/            área logada (hoje, perfil, privacidade, curadoria admin…)
  api/              handler do Better Auth e exportação de dados (LGPD)
components/         brand/, ui/, auth/, preferences/, recipe/, admin/
lib/
  auth/             servidor (server-only), cliente, política de senha, sessão
  catalog/          consultas do catálogo com cache por tag (invalidado ao publicar)
  db/               schema Drizzle, cliente Neon, uuidv7
  preferences/      perfil, consentimentos e próxima refeição
  engine/           regras puras e testadas: porções e medidas caseiras, nutrição, selos, checagem de publicação
  validators/       schemas Zod
drizzle/            migrations SQL versionadas
seed/               153 ingredientes, 49 técnicas, 117 trocas e 87 receitas
docs/               decisões, segurança, design, acessibilidade, curadoria
tests/              unit/ (Vitest) e e2e/ (Playwright + axe)
```

Princípios que guiam o código:

- **Autorização no servidor, sempre.** O `proxy.ts` faz só a checagem otimista do cookie; cada página e ação
  revalida a sessão em `lib/auth/session.ts`. Nenhum `userId` vem do cliente.
- **Segredos só no ambiente.** `lib/env.ts` valida tudo com Zod e falha cedo; o repositório só tem `.env.example`.
- **Acessibilidade não é opcional.** Contraste AA, foco visível, `prefers-reduced-motion`, e axe rodando no CI.

## Segurança

- Senhas com no mínimo 10 caracteres e bloqueio de senhas comuns (no cliente **e** no servidor).
- Verificação de e-mail obrigatória quando há envio de e-mail configurado (D-030), recuperação sem revelar se a conta existe, sessões revogadas ao trocar a senha.
- Rate limit persistido no banco (o padrão em memória não funciona em serverless), com regras mais duras em login,
  cadastro, recuperação, troca de senha e exclusão. IP lido de cabeçalho que a plataforma reescreve.
- Proteção contra _open redirect_ no parâmetro `next`.
- Cabeçalhos: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`.
- gitleaks no pre-commit e no CI, CodeQL semanal e em PRs, Dependabot.

Detalhes e decisões em [docs/SEGURANCA.md](docs/SEGURANCA.md) e [docs/DECISOES.md](docs/DECISOES.md).

## Rodando localmente

Pré-requisitos: Node 22+, pnpm (via `corepack enable`) e um banco Postgres (recomendado: um branch do Neon).

```bash
pnpm install
cp .env.example .env.local     # preencha DATABASE_URL e BETTER_AUTH_SECRET
pnpm db:migrate                # cria as tabelas
pnpm db:seed                   # ingredientes, técnicas e receitas (entram "em revisão")
pnpm db:publish                # publica as que estão em revisão, com o selo "Ainda não testada"
pnpm dev                       # http://localhost:3000
```

Sem `RESEND_API_KEY`, em desenvolvimento os links de confirmação e de recuperação de senha aparecem no terminal.

| Script               | O que faz                                             |
| -------------------- | ----------------------------------------------------- |
| `pnpm lint`          | ESLint sem avisos                                     |
| `pnpm typecheck`     | tipos de rotas + `tsc --noEmit`                       |
| `pnpm test`          | testes unitários (Vitest)                             |
| `pnpm test:e2e`      | E2E + acessibilidade (Playwright + axe)               |
| `pnpm db:generate`   | gera migration a partir do schema                     |
| `pnpm db:seed`       | carrega o catálogo de exemplo (idempotente)           |
| `pnpm admin:promote` | promove um usuário a admin (só local)                 |
| `pnpm brand:assets`  | gera ícones PWA, logo e imagem social a partir do SVG |
| `pnpm images:build`  | converte as fotos originais em WebP leve (~50 KB)     |

## Roadmap

- [x] **Fase 0 — Fundação:** Next.js + TS strict, tokens do design system, CI, segurança de repositório
- [x] **Fase 1 (parte 1) — Autenticação:** entrar, cadastrar, verificação de e-mail, recuperação de senha, Google
- [x] **Fase 1 (parte 2) — Onboarding e perfil:** nível, refeições, dieta, alergias com consentimento LGPD, privacidade (exportar, revogar, excluir)
- [x] **Fase 2 — Catálogo e receita:** schema do catálogo, admin de curadoria, densidade, porções, técnicas, nutrição
      (87 receitas publicadas; o selo “Ainda não testada” sai quando alguém cozinha e confirma)
- [x] **Fase 3 (parte 1) — Despensa e decisão:** despensa com validade, motor de faltas e trocas, sugestões do dia, “Decide pra mim”
- [x] **Fase 3 (parte 2) — Na cozinha:** cartas com gesto, favoritos, histórico, modo cozinha com timers e tela acesa, uso offline
- [x] **Fase 4 (parte 1) — Planejamento:** plano da semana com sobras, lista de compras que funciona no mercado sem sinal, diário de metas
- [x] **Revisão geral:** alergia e validade corrigidas na despensa, telas que não travam sem internet, senha e acesso no
      perfil, metas do dia no Hoje, filtro de dieta
- [x] **Modo visitante:** experimentar sem conta, com despensa de exemplo
- [ ] **Fase 4 (parte 2) — Alcance:** avisos opcionais por push
- [ ] **Fase 5 — IA (opcional):** variações a partir da despensa, sempre rotuladas e validadas no servidor

## Licença

Código sob licença [MIT](LICENSE). Textos de receitas, fotos e a marca DecideYou não estão cobertos pela licença do
código.

---

<div align="center">

<a href="https://github.com/RDEsley"><img src="https://github.com/RDEsley.png?size=200" width="100" alt="Richard Oliveira"></a>

**Richard Oliveira**<br>
Full Stack Developer · Fundador da [Fate Eight Tech](https://fateeight.com.br)

[GitHub](https://github.com/RDEsley) · [LinkedIn](https://linkedin.com/in/richardesley) · [Portfólio](https://richardesley.dev)

<sub>Feito em Brasília, DF</sub>

</div>
