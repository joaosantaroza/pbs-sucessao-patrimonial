# PBS Sucessão Patrimonial — Site Institucional

Site institucional *one-page* da **PBS Sucessão Patrimonial**, sociedade de advogado + contador especializada em identificar e extinguir judicialmente dívidas fiscais federais prescritas (prescrição intercorrente — art. 40 da LEF).

Construído em **Next.js 14 (App Router)** + **TypeScript** + **Tailwind CSS** + **shadcn/ui** + **Framer Motion**.

---

## Sumário

- [Requisitos](#requisitos)
- [Instalação](#instalação)
- [Rodar localmente](#rodar-localmente)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Como editar o conteúdo](#como-editar-o-conteúdo)
- [Deploy na Vercel](#deploy-na-vercel)
- [Identidade visual](#identidade-visual)
- [Conformidade OAB](#conformidade-oab)

---

## Requisitos

- Node.js **18.17** ou superior (recomendado: 20+)
- npm 9+

## Instalação

```bash
git clone <URL-DO-REPO>
cd pbs-sucessao-patrimonial
npm install
```

## Rodar localmente

```bash
cp .env.example .env.local   # ajuste os valores
npm run dev
```

Acesse <http://localhost:3000>. A página `/obrigado` fica em <http://localhost:3000/obrigado>.

### Scripts disponíveis

| Script          | Descrição                                       |
| --------------- | ----------------------------------------------- |
| `npm run dev`   | Sobe o servidor de desenvolvimento (porta 3000) |
| `npm run build` | Gera a build de produção                        |
| `npm start`     | Sobe a build de produção                        |
| `npm run lint`  | Roda o ESLint                                   |

## Variáveis de ambiente

O arquivo `.env.example` lista todas as variáveis necessárias. Copie para `.env.local` e ajuste:

```bash
NEXT_PUBLIC_WHATSAPP=5544XXXXXXXXX                              # número E.164 sem '+', usado no wa.me
NEXT_PUBLIC_EMAIL=contato@exemplo.com.br                        # e-mail institucional exibido no rodapé
NEXT_PUBLIC_SITE_URL=https://www.pbssucessaopatrimonial.com.br  # URL canônica de produção
```

Todas têm o prefixo `NEXT_PUBLIC_` porque são consumidas no client.

## Como editar o conteúdo

Cada seção é um componente isolado em `components/sections/`. Para trocar textos, basta editar a seção correspondente:

| Seção do site       | Arquivo                                |
| ------------------- | -------------------------------------- |
| Cabeçalho / menu    | `components/sections/Header.tsx`       |
| Hero                | `components/sections/Hero.tsx`         |
| O Problema          | `components/sections/Problema.tsx`     |
| As duas fases       | `components/sections/Fases.tsx`        |
| Fundamentos legais  | `components/sections/Fundamentos.tsx`  |
| Equipe              | `components/sections/Equipe.tsx`       |
| Fluxo operacional   | `components/sections/Fluxo.tsx`        |
| FAQ                 | `components/sections/FAQ.tsx`          |
| CTA + Formulário    | `components/sections/ContatoForm.tsx`  |
| Rodapé              | `components/sections/Footer.tsx`       |

Metadados de SEO, JSON-LD (`LegalService`) e fonte Montserrat: `app/layout.tsx`.
Página de agradecimento pós-submissão: `app/obrigado/page.tsx`.
Imagem Open Graph dinâmica (1200×630): `app/opengraph-image.tsx`.
`robots.txt` e `sitemap.xml`: `app/robots.ts` e `app/sitemap.ts`.

### Validações do formulário

Schema Zod em `lib/validations/contato.ts`. Máscaras de telefone e CNPJ em `lib/utils.ts`.

## Deploy na Vercel

1. Crie um projeto novo em <https://vercel.com/new> apontando para este repositório.
2. Em **Environment Variables**, cadastre as três variáveis listadas acima (tanto em *Production* quanto em *Preview*).
3. Build command padrão: `next build`. Output: padrão (Next.js).
4. Clique em **Deploy**.

Para domínio customizado, configure `www.pbssucessaopatrimonial.com.br` em **Domains** e atualize `NEXT_PUBLIC_SITE_URL`.

## Identidade visual

Paleta institucional PBS (CSS variables em `app/globals.css`):

| Token                    | Valor      |
| ------------------------ | ---------- |
| `--pbs-vinho`            | `#6B1232`  |
| `--pbs-vinho-dark`       | `#521220`  |
| `--pbs-dourado`          | `#C9956A`  |
| `--pbs-dourado-claro`    | `#D4A96A`  |
| `--pbs-bg`               | `#f9f8f6`  |
| `--pbs-surface`          | `#ffffff`  |

Tipografia: **Montserrat** (400/500/600/700/800) via `next/font/google`.

## Conformidade OAB

Em conformidade com o **Provimento 205/2021 do CFOAB**, o site:

- Não promete resultado, êxito ou extinção garantida.
- Não compara favoravelmente a outros escritórios (sem "melhor", "líder", "100% de êxito").
- Não exibe depoimentos nem captação de causa.
- Exibe disclaimer institucional no rodapé.

Qualquer alteração de cópia deve preservar esse tom técnico e sóbrio.
