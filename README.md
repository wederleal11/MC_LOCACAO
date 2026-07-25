# MC Locações e Serviços — Site institucional

Site institucional da **MC Locações e Serviços** (Ituiutaba – MG): bombas
submersas, poços artesianos, bombeamento solar, hidrômetros, perfuração e
assistência técnica. O objetivo do site é gerar contato pelo WhatsApp
(orçamentos, consultas e assistência) — **não é um e-commerce**.

- **Telefone / WhatsApp:** (34) 9 9973-3499
- **Local:** Ituiutaba – MG, Brasil

## Tecnologia

- [Next.js 16](https://nextjs.org) (App Router) + React 19
- TypeScript
- Tailwind CSS v4 (tokens de design em `src/app/globals.css`)
- [lucide-react](https://lucide.dev) (ícones)
- `next/image`, `next/font` (Barlow Condensed + Inter)
- 100% de páginas estáticas (SSG) — pronto para deploy na Vercel

---

## Executar localmente

Pré-requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev
```

Abra <http://localhost:3000>.

Scripts disponíveis:

| Script              | O que faz                                  |
| ------------------- | ------------------------------------------ |
| `npm run dev`       | Servidor de desenvolvimento                |
| `npm run build`     | Build de produção                          |
| `npm run start`     | Sobe o build de produção                   |
| `npm run lint`      | ESLint                                     |
| `npm run typecheck` | Checagem de tipos TypeScript (`tsc`)       |

---

## Estrutura do projeto

```
src/
  app/
    layout.tsx                 # Layout raiz: fontes, header, footer, WhatsApp, JSON-LD
    page.tsx                   # Página inicial
    bombas-e-equipamentos/     # Catálogo de bombas e equipamentos
    pocos-artesianos/          # Perfuração e assistência em poços
    bombeamento-solar/         # Bombeamento solar + formulário de dimensionamento
    assistencia-tecnica/       # Assistência técnica
    sobre/                     # Sobre a empresa
    contato/                   # Contato + formulário de orçamento
    politica-de-privacidade/   # Política de privacidade
    not-found.tsx              # Página 404 personalizada
    sitemap.ts                 # sitemap.xml
    robots.ts                  # robots.txt
  components/
    layout/    # Header, Footer, Logo, WhatsappFloat
    sections/  # Seções de página (Hero, Gallery, FAQ, catálogo, etc.)
    cards/     # SolutionCard, ProductCard
    forms/     # QuoteForm, SolarSizingForm, campos
    ui/        # Button, Container, SectionHeading, Reveal, Notice, Breadcrumbs, JsonLd
  data/        # Conteúdo administrável (produtos, serviços, FAQ, navegação, imagens)
  lib/         # site.ts, whatsapp.ts, seo.ts, utils.ts
  types/       # Tipos TypeScript
public/
  images/      # Fotografias (placeholders SVG por enquanto)
  logo/        # Logomarca (placeholder SVG por enquanto)
scripts/
  generate-placeholders.mjs    # Gera os placeholders SVG (uso único)
```

---

## Como trocar as imagens (fotos reais)

O hero da página inicial já usa a **foto real** da perfuração
(`public/images/hero-perfuracao-fazenda.webp`). As demais imagens em
`public/images` (exceto o hero) e a logo em `public/logo` ainda são
**placeholders SVG** institucionais. Para usar as fotos e a logo reais:

1. Coloque cada foto em `public/images/` com **o mesmo nome de arquivo** do
   placeholder correspondente (de preferência em `.webp` para melhor
   performance):

   | Arquivo                                   | Uso                                    |
   | ----------------------------------------- | -------------------------------------- |
   | `hero-perfuracao-fazenda.webp`            | Imagem principal do hero (já é real)   |
   | `bombas-submersas-mc-locacoes.*`          | Seção e cards de bombas                 |
   | `assistencia-poco-artesiano.*`            | Assistência / poços                     |
   | `perfuracao-poco-artesiano.*`             | Perfuração                              |
   | `painel-solar-bombeamento-agua.*`         | Bombeamento solar                       |
   | `og-mc-locacoes.*`                        | Imagem de compartilhamento (1200×630)   |

   > Dica: para converter uma foto grande em `.webp` otimizado, use
   > `npx sharp-cli` ou o script de exemplo em `scripts/`. O hero foi gerado
   > assim (2 MB PNG → ~168 KB WebP).

2. Se mudar a **extensão** (ex.: de `.svg` para `.webp`), atualize o caminho
   em **`src/data/images.ts`** — é o único arquivo que precisa mudar. Todas as
   seções e a galeria usam esse registro central.

3. **Logomarca:** substitua os arquivos abaixo pela logo original, mantendo os
   nomes. Não é necessário editar código:
   - `public/logo/mc-locacoes-logo.svg` (fundo claro)
   - `public/logo/mc-locacoes-logo-branca.svg` (fundo escuro, se desejar uma
     versão específica)

> Depois de adicionar SVGs próprios não é problema; se todas as imagens
> passarem a ser `.webp/.jpg/.png`, você pode remover a opção
> `dangerouslyAllowSVG` do `next.config.ts` (ela só é necessária para exibir
> SVGs via `next/image`).

---

## Como adicionar produtos ao catálogo

Todo o catálogo é administrável em **`src/data/products.ts`**.

- Para **adicionar um produto**, copie um bloco existente, defina um `id`
  único, escolha uma `category` válida (o `id` de uma categoria) e ajuste os
  textos, aplicações e a imagem.
- Para **adicionar/editar categorias**, edite `productCategories` no mesmo
  arquivo. Os filtros do front-end se atualizam automaticamente.

Não há preços, marcas nem estoque — por decisão de projeto, a indicação
depende de avaliação técnica.

---

## Como alterar telefone, WhatsApp e dados da empresa

Tudo fica centralizado em **`src/lib/site.ts`**:

- `phoneDisplay` — telefone exibido, ex.: `(34) 9 9973-3499`
- `phoneDigits` / `whatsappNumber` — número com DDI para `tel:` e `wa.me`
- `city`, `state`, `location`, `geo` — localização e coordenadas
- `openingHours` — horário de atendimento (usado no site e no schema)
- `url` — **atualize com o domínio final após o deploy** (usado em canonical,
  Open Graph, sitemap e robots)

As **mensagens do WhatsApp** por contexto ficam em
**`src/lib/whatsapp.ts`** (`whatsappMessages`). Todos os links são gerados com
`encodeURIComponent`.

---

## Formulários

Os formulários **não usam backend**. Ao enviar, os dados são organizados em uma
mensagem e o WhatsApp da empresa é aberto já preenchido:

- **Orçamento:** `src/components/forms/QuoteForm.tsx` (página de contato)
- **Dimensionamento solar:** `src/components/forms/SolarSizingForm.tsx`
  (página de bombeamento solar)

---

## SEO

- Metadata por página (title/description únicos), canonical, Open Graph e
  Twitter Cards — via `src/lib/seo.ts`.
- Dados estruturados: `LocalBusiness`, `Service`, `FAQPage` e `BreadcrumbList`.
- `sitemap.xml` e `robots.txt` gerados automaticamente.

Antes de publicar, defina o domínio final em `site.url` (`src/lib/site.ts`).

---

## Publicar na Vercel

1. Suba o projeto para um repositório Git (GitHub/GitLab/Bitbucket).
2. Em <https://vercel.com/new>, importe o repositório. A Vercel detecta o
   Next.js automaticamente — não é preciso configurar build.
3. Deploy. Depois, aponte o domínio da empresa nas configurações do projeto.
4. Atualize `site.url` em `src/lib/site.ts` com o domínio final e faça um novo
   deploy (para canonical/OG/sitemap ficarem corretos).

Alternativa via CLI:

```bash
npm i -g vercel
vercel        # deploy de preview
vercel --prod # deploy de produção
```

---

## Qualidade

- `npm run typecheck` — sem erros de tipos.
- `npm run lint` — sem erros de lint.
- `npm run build` — build de produção funcionando (13 rotas estáticas).
