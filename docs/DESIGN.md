# Design system — “cozinha ilustrada”

Formas arredondadas, **contorno escuro de 2 px**, **sombra deslocada sólida** (`4px 4px 0`), cores quentes e muito
respiro. Referência: livro de receitas ilustrado moderno, não app infantil.

## Marca

- **Logo:** o Dedê (panelinha com tampa-chapéu) dentro de um quadrado arredondado cor de tomate; o vapor forma um
  “check” — a decisão tomada. Fonte única: `app/icon.svg` e `components/brand/logo.tsx`.
- **Wordmark:** “Decide” em tinta + “You” em tomate, Baloo 2 ExtraBold.
- **Bordão:** “Menos dúvida, mais panela.” · **Promessa:** “Abre, decide, cozinha.”
- Arquivos gerados (`pnpm brand:assets`): `public/brand/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`,
  `logo.png`, `og-image.png` e `app/apple-icon.png`.

## Tokens (`app/globals.css`)

| Token           | Claro     | Escuro    | Uso                                               |
| --------------- | --------- | --------- | ------------------------------------------------- |
| `--bg`          | `#FFF8EE` | `#1E1914` | fundo                                             |
| `--surface`     | `#FFFFFF` | `#2A231C` | cards                                             |
| `--ink`         | `#2B2118` | `#F5E9DA` | texto, contornos, sombras                         |
| `--muted`       | `#6B5D51` | `#B9A99A` | texto secundário                                  |
| `--primary`     | `#C93A17` | `#FF7A55` | botões e links                                    |
| `--primary-ink` | `#FFFFFF` | `#1E1914` | texto sobre o primário                            |
| `--secondary`   | `#2E7D32` | `#6FCF75` | selos positivos                                   |
| `--accent`      | `#FFC145` | `#FFC145` | destaques e foco (sempre com texto `--ink` claro) |

### Contraste (WCAG AA, conferido)

Razões calculadas pela fórmula de luminância relativa do WCAG.

| Combinação                                | Razão  |
| ----------------------------------------- | ------ |
| `--ink` sobre `--bg`                      | 14,9:1 |
| `--muted` sobre `--bg`                    | 6,0:1  |
| branco sobre `--primary`                  | 5,1:1  |
| `--primary` sobre `--bg` (links)          | 4,9:1  |
| `#2B2118` sobre `--accent`                | 9,7:1  |
| branco sobre `--secondary`                | 5,1:1  |
| `--ink` escuro sobre `--bg` escuro        | 14,6:1 |
| `--muted` escuro sobre `--surface` escuro | 6,8:1  |
| `#1E1914` sobre primário escuro           | 6,8:1  |

> `--accent` (gema) sobre `--primary` dá só 3,2:1: nunca usar como texto. Por isso o selo “Abre, decide,
> cozinha.” do painel vermelho é uma pílula amarela com texto escuro.

O axe roda no CI em todas as páginas públicas, em viewport de celular e de desktop.

## Tipografia

Títulos **Baloo 2** (600–800), texto **Nunito**. Ambas via `next/font` (sem requisição externa em runtime).
Base 16 px; modo cozinha 22–28 px.

## Movimento

Micro-interações entre 150 e 400 ms. Com `prefers-reduced-motion`, tudo vira instantâneo (regra global).
