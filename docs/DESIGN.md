# Design system — “cozinha ilustrada”

Formas arredondadas, **contorno de 2 px**, **sombra deslocada sólida** (`4px 4px 0`), cores quentes e muito respiro.
Referência: livro de receitas ilustrado moderno, não app infantil. O tema claro é bege e suave; o escuro tem contraste forte.

## Marca

- **Logo:** o Dedê (panelinha com tampa-chapéu) dentro de um quadrado arredondado coral, com a tampa levantada
  soltando um “check”: a decisão tomada. Fonte única: `app/icon.svg` e `components/brand/logo.tsx`.
- **Wordmark:** “Decide” em tinta + “You” em terracota, Baloo 2 ExtraBold.
- **Bordão:** “Menos dúvida, mais panela.” · **Promessa:** “Abre, decide, cozinha.”
- Arquivos gerados (`pnpm brand:assets`): `public/brand/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`,
  `logo.png`, `og-image.png` e `app/apple-icon.png`.

## Tokens (`app/globals.css`)

| Token           | Claro     | Escuro    | Uso                                      |
| --------------- | --------- | --------- | ---------------------------------------- |
| `--bg`          | `#F6EDE1` | `#1E1914` | fundo                                    |
| `--surface`     | `#FFFAF3` | `#2A231C` | cartões                                  |
| `--surface-2`   | `#EEE2D3` | `#352C23` | avisos, item sob o cursor                |
| `--ink`         | `#3D3029` | `#F5E9DA` | texto                                    |
| `--muted`       | `#675A50` | `#B9A99A` | texto secundário                         |
| `--line`        | `#8C7767` | `#F5E9DA` | contornos                                |
| `--shadow`      | `#DFCDB9` | `#F5E9DA` | sombra deslocada                         |
| `--primary`     | `#F5A188` | `#FF7A55` | fundo do botão principal                 |
| `--primary-ink` | `#3D2118` | `#1E1914` | texto sobre o primário                   |
| `--brand`       | `#A8402A` | `#FF7A55` | links, ícones e foco                     |
| `--secondary`   | `#336E3A` | `#6FCF75` | selos positivos                          |
| `--accent`      | `#F8DC9C` | `#FFC145` | item escolhido (sempre com texto escuro) |
| `--accent-ink`  | `#2B2118` | `#2B2118` | texto sobre o destaque, nos dois temas   |

Sem escolha salva, o tema segue o aparelho. O botão sol/lua guarda a escolha no aparelho e, com conta, no perfil. Um
script curto no `<head>` aplica o tema antes da primeira pintura, para a página não piscar (`lib/theme.ts`).

### Contraste (WCAG AA, conferido)

Razões calculadas pela fórmula de luminância relativa do WCAG.

| Combinação                                   | Razão  |
| -------------------------------------------- | ------ |
| `--ink` sobre `--bg`                         | 11,0:1 |
| `--muted` sobre `--surface-2` (pior caso)    | 5,2:1  |
| `--brand` sobre `--surface-2` (pior caso)    | 4,8:1  |
| `--primary-ink` sobre `--primary`            | 7,2:1  |
| `--line` sobre `--surface-2` (contorno, 3:1) | 3,3:1  |
| `--ink` escuro sobre `--bg` escuro           | 14,6:1 |
| `--muted` escuro sobre `--surface-2` escuro  | 6,0:1  |
| `#1E1914` sobre primário escuro              | 6,8:1  |

O axe roda no CI em todas as páginas públicas, em viewport de celular e de desktop.

## Tipografia

Títulos **Baloo 2** (600–800), texto **Nunito**. Ambas via `next/font` (sem requisição externa em runtime).
Base 16 px; modo cozinha 22–28 px.

## Movimento

Micro-interações entre 150 e 400 ms. Com `prefers-reduced-motion`, tudo vira instantâneo (regra global).

## Layout

- **Celular primeiro, sem rolagem lateral.** Filtros e abas usam grade de colunas iguais (`components/ui/tabs-nav.tsx`).
- **Cartões de receita iguais:** cada linha (título, descrição, selo, rodapé) tem altura reservada. No celular, a foto
  fica ao lado do texto.
- **Listas longas viram gavetas:** despensa e perfil abrem por seção, com o resumo à vista.

## Componentes de base (`components/ui/`)

Use estes antes de criar outro. Contorno e sombra deslocada vêm da classe `cartoon`.

| Componente                    | Para quê                                                |
| ----------------------------- | ------------------------------------------------------- |
| `PageHeader`, `BackLink`      | título da tela e volta                                  |
| `Panel`                       | bloco com título e ícone                                |
| `Button`, `IconButton`        | ações; o de ícone sempre tem rótulo para leitor de tela |
| `ConfirmButton`               | apagar ou desfazer algo, em dois toques (D-036)         |
| `Field`, `Labeled`, `control` | campos com o mesmo contorno, altura e foco              |
| `Chip`                        | escolha ligada ou desligada                             |
| `Alert`                       | retorno de sucesso ou erro                              |
| `EmptyState`, `Skeleton`      | tela vazia, com o próximo passo, e carregamento         |
