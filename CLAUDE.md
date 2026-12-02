# CLAUDE.md — Site MERVA

## Visão

Landing page da MERVA (automação e IA para escritórios de contabilidade de Brasília/DF).
Público: sócios de escritórios contábeis. Objetivo único: gerar pedidos de **diagnóstico gratuito**.
Site estático publicado na Vercel. Referência completa: `docs/PLANO_SITE_MERVA.md`.

## Stack

Vite + React + TypeScript (strict, `noUncheckedIndexedAccess`), Tailwind CSS v4 (`@tailwindcss/vite`),
ESLint (flat config) + Prettier, Vitest + Testing Library + jsdom. Node: ver `.nvmrc`.
Alias `@/` → `src/`.

## Comandos

| Comando                | O que faz                    |
| ---------------------- | ---------------------------- |
| `npm run dev`          | Servidor de desenvolvimento  |
| `npm run build`        | `typecheck` + `vite build`   |
| `npm run preview`      | Serve o build localmente     |
| `npm run typecheck`    | Checagem de tipos (`tsc -b`) |
| `npm run lint`         | ESLint                       |
| `npm run format`       | Prettier (escreve)           |
| `npm run format:check` | Prettier (só verifica)       |
| `npm run test`         | Vitest (execução única)      |

## Fluxo de trabalho (toda tarefa)

1. Ler este arquivo e `docs/PLANO_SITE_MERVA.md`.
2. Apresentar um plano curto.
3. Implementar.
4. Rodar `typecheck`, `lint`, `test` e `build` — todos devem passar.
5. Só então fazer commit em **Conventional Commits, em português** (ex.: `feat: adiciona seção de serviços`).

## Organização

- `src/app` — `App.tsx` e providers.
- `src/sections` — uma pasta por seção da página.
- `src/components/ui` — primitivos (botão, selo, etc.); `src/components/common` — compostos reutilizáveis.
- `src/content` — **todo** texto e dado. Componentes **não** contêm texto de interface fixo.
- `src/hooks`, `src/lib`, `src/styles`, `src/types`; `public/brand` — logo e marca; `docs/` — documentação.

## Regras de conteúdo (obrigatórias)

- Nenhum número sem fonte com link. Simulações e exemplos têm **selo visível**.
- Cada número existe em **um só** arquivo de `src/content`.
- Empresas da seção Experiência são da **equipe**, nunca "clientes MERVA", e só aparecem com autorização registrada.
- **Proibido:** preço, garantia, depoimento, vídeo, certificação, logos de clientes não autorizados.
- Dados de demonstração são fictícios; CNPJs fictícios com **dígito verificador inválido**.
- Texto provisório usa o marcador `[PENDENTE: descrição]`.

## Acessibilidade

HTML semântico; **um único `h1`**; hierarquia de títulos correta; foco visível; navegação por teclado;
contraste AA; `prefers-reduced-motion` respeitado; nenhuma informação transmitida só por cor.

## Desempenho

- Sem bibliotecas pesadas: nada de bibliotecas de gráfico ou animação — usar SVG, CSS e `IntersectionObserver`.
- Imagens em WebP/SVG, sempre com `width` e `height`.
- Fontes self-hosted.

## Não fazer

- Boot loader / tela de carregamento.
- Formulário com coleta de dados.
- Chamadas a serviços externos.
- Alterar as regras de conteúdo sem pedido explícito.
