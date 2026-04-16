# PBS Sucessão Patrimonial — Site Institucional

Site institucional *one-page* da **PBS Sucessão Patrimonial**, sociedade de advogado + contador especializada em identificar e extinguir judicialmente dívidas fiscais federais prescritas (prescrição intercorrente — art. 40 da LEF).

Construído em **Vite + React 18** + **TypeScript** + **React Router 6** + **Tailwind CSS** + **shadcn/ui** + **Framer Motion** + **react-helmet-async**.

> Stack compatível com **[Lovable.dev](https://lovable.dev)** — o projeto pode ser conectado via GitHub e editado lá com domínio customizado.

---

## Sumário

- [Requisitos](#requisitos)
- [Instalação](#instalação)
- [Rodar localmente](#rodar-localmente)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Como editar o conteúdo](#como-editar-o-conteúdo)
- [Deploy](#deploy)
- [Conectar ao Lovable](#conectar-ao-lovable)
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

| Script            | Descrição                                       |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Sobe o servidor de desenvolvimento (porta 3000) |
| `npm run build`   | Gera a build de produção em `dist/`             |
| `npm run preview` | Serve localmente a build gerada                 |

## Variáveis de ambiente

O arquivo `.env.example` lista todas as variáveis necessárias. Copie para `.env.local` e ajuste:

```bash
VITE_WHATSAPP=5544XXXXXXXXX                              # número E.164 sem '+', usado no wa.me
VITE_EMAIL=contato@exemplo.com.br                        # e-mail institucional exibido no rodapé
VITE_SITE_URL=https://www.pbssucessaopatrimonial.com.br  # URL canônica de produção
```

Todas têm o prefixo `VITE_` porque são consumidas no client (padrão do Vite).

## Como editar o conteúdo

Cada seção é um componente isolado em `src/components/sections/`. Para trocar textos, basta editar a seção correspondente:

| Seção do site       | Arquivo                                    |
| ------------------- | ------------------------------------------ |
| Cabeçalho / menu    | `src/components/sections/Header.tsx`       |
| Hero                | `src/components/sections/Hero.tsx`         |
| O Problema          | `src/components/sections/Problema.tsx`     |
| As duas fases       | `src/components/sections/Fases.tsx`        |
| Fundamentos legais  | `src/components/sections/Fundamentos.tsx`  |
| Equipe              | `src/components/sections/Equipe.tsx`       |
| Fluxo operacional   | `src/components/sections/Fluxo.tsx`        |
| FAQ                 | `src/components/sections/FAQ.tsx`          |
| CTA + Formulário    | `src/components/sections/ContatoForm.tsx`  |
| Rodapé              | `src/components/sections/Footer.tsx`       |

Metadados de SEO e título: `src/pages/Home.tsx` (via `<Helmet>`).
JSON-LD (`LegalService`): `src/components/shared/SchemaOrg.tsx`.
Página de agradecimento: `src/pages/Obrigado.tsx`.
Imagem Open Graph (1200×630): substitua `public/og-image.png` pelo arquivo final.
`robots.txt` e `sitemap.xml`: arquivos estáticos em `public/`.

### Validações do formulário

Schema Zod em `src/lib/validations/contato.ts`. Máscaras de telefone e CNPJ em `src/lib/utils.ts`.

## Deploy

Este projeto é uma **SPA estática** (Vite). Publica em qualquer host de sites estáticos: Vercel, Netlify, Cloudflare Pages, Lovable, GitHub Pages etc.

Configuração padrão:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** 20.x

Para que o React Router funcione em rotas profundas (ex.: `/obrigado`), configure o host para fazer *fallback* do `404` para `index.html` (SPA rewrite).

### Vercel

1. `vercel deploy` ou conecte o repositório em <https://vercel.com/new>.
2. Framework preset: **Vite**.
3. Em **Environment Variables**, cadastre `VITE_WHATSAPP`, `VITE_EMAIL`, `VITE_SITE_URL`.
4. O rewrite de SPA já vem configurado pelo preset Vite.

### Netlify

Crie `public/_redirects` com:

```
/*    /index.html   200
```

## Conectar ao Lovable

[Lovable.dev](https://lovable.dev) permite editar este projeto via chat de IA e publicar com domínio próprio.

**Passo a passo:**

1. **Suba o repositório para o GitHub** (já está em `claude/create-pbs-website-EDNJ8`):
   ```bash
   git push -u origin claude/create-pbs-website-EDNJ8
   ```
2. **Acesse <https://lovable.dev>** e faça login (com a conta Google/GitHub).
3. No dashboard, clique em **“New Project” → “Import from GitHub”** (ou em *Settings → GitHub* para autorizar o app do Lovable na organização).
4. Selecione `joaosantaroza/pbs-sucessao-patrimonial` e a branch desejada.
5. O Lovable detecta que é um projeto **Vite + React + Tailwind** e abre o editor.
6. Em **Project → Environment Variables**, cadastre:
   - `VITE_WHATSAPP`
   - `VITE_EMAIL`
   - `VITE_SITE_URL`
7. Clique em **Publish** para gerar uma URL `*.lovable.app`.
8. Em **Settings → Domain**, clique em **Connect domain** e digite `www.pbssucessaopatrimonial.com.br`. O Lovable mostrará os registros DNS (CNAME/A) para apontar no seu registrar (Registro.br / Cloudflare / GoDaddy).
9. Aguarde a propagação DNS (pode levar até 48h, geralmente <1h). O HTTPS é provisionado automaticamente.

> Edições feitas pelo Lovable viram commits automáticos no GitHub — você pode revisar e continuar editando localmente a qualquer momento.

## Identidade visual

Paleta institucional PBS (CSS variables em `src/index.css`):

| Token                    | Valor      |
| ------------------------ | ---------- |
| `--pbs-vinho`            | `#6B1232`  |
| `--pbs-vinho-dark`       | `#521220`  |
| `--pbs-dourado`          | `#C9956A`  |
| `--pbs-dourado-claro`    | `#D4A96A`  |
| `--pbs-bg`               | `#f9f8f6`  |
| `--pbs-surface`          | `#ffffff`  |

Tipografia: **Montserrat** (400/500/600/700/800) via Google Fonts (`index.html`).

## Conformidade OAB

Em conformidade com o **Provimento 205/2021 do CFOAB**, o site:

- Não promete resultado, êxito ou extinção garantida.
- Não compara favoravelmente a outros escritórios (sem "melhor", "líder", "100% de êxito").
- Não exibe depoimentos nem captação de causa.
- Exibe disclaimer institucional no rodapé.

Qualquer alteração de cópia deve preservar esse tom técnico e sóbrio.
