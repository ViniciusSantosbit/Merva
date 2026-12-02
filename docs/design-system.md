# Design system — MERVA

Versão mínima criada junto com a navbar (o Prompt 1 ainda não foi executado).
Tokens definidos em `src/styles/index.css` (`@theme` do Tailwind v4).

## Cores

| Token        | Valor                   | Uso                               |
| ------------ | ----------------------- | --------------------------------- |
| `bg`         | `#05080A`               | Fundo da página; texto sobre lima |
| `surface`    | `#0B1210`               | Superfícies elevadas              |
| `line`       | `rgb(255 255 255 / .1)` | Bordas sutis                      |
| `text`       | `#F2F5F3`               | Texto principal                   |
| `muted`      | `#A9B4AE`               | Texto secundário (AA sobre `bg`)  |
| `green-deep` | `#0A5A4B`               | Início do degradê da marca        |
| `green-mid`  | `#5FAA4A`               | Meio do degradê                   |
| `lime`       | `#B4F84C`               | Destaques, CTA, anel de foco      |

Degradê oficial: `green-deep → green-mid → lime` (de baixo/esquerda para cima/direita).

## Tipografia

- Títulos: **Plus Jakarta Sans** 700/800 (`font-display`), subset latin, self-hosted via `@fontsource`.
- Corpo: **Inter** 400/500 (`font-sans`).
- Logotipo: Chakra Petch — [PENDENTE: logo horizontal oficial em SVG].

## Foco e movimento

- Anel de foco: 2px `lime`, deslocamento 3px, em todo elemento com `:focus-visible`.
- `scroll-behavior: smooth` somente sem `prefers-reduced-motion`.

## Layout

- Container 1200px; gutter 16px no celular, 32px a partir de `lg`.
- Altura da navbar: `--spacing-nav` (72px), usada em `scroll-padding-top`.
