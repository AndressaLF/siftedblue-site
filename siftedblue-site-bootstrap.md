# Prompt — Bootstrap do site SiftedBlue (copiar no projeto do site)

> **Como usar:** crie uma pasta nova (ex.: `y:\repositorios_github\siftedblue-site\`), abra no Cursor, cole **todo o bloco abaixo** como primeira mensagem ao agente.

---

## Bloco para copiar (início)

```markdown
# Projeto: SiftedBlue — editorial de produtos e tecnologia (EN)

## Contexto e objetivo

Você está criando um **site público separado** do laboratório RE-IA (Python, privado). O site **não** substitui o Medium — ele cumpre quatro papéis:

1. **Aprovação em marketplaces** (Digistore24, ClickBank, etc.) — URL profissional com About, Disclosure, Privacy e conteúdo editorial real.
2. **Cartão de visita da marca** — tom humano, primeira pessoa, inglês americano (USD), posicionamento de autoridade editorial.
3. **Hub de descoberta** — índice organizado em quatro categorias editoriais (Blueprints, The Verdict, Signals, Lab Notes).
4. **Ponte para conversão** — resumo no site + **artigo completo no Medium** (canal principal de conversão e hoplinks).

O operador é afiliado digital (Digistore24 + ClickBank). Payout em USD via Nomad. Mercado **EN-US**. Nicho inicial: ferramentas digitais, SaaS, infoprodutos e tecnologia — com expansão futura para hardware.

**Custo do projeto: 100% gratuito no MVP** — Astro + GitHub Pages + Carrd (fallback) + Medium (plano gratuito). Sem CMS pago, sem backend, sem builders pagos.

---

## Marca SiftedBlue (usar em todo o site e no manual)

| Elemento | Conteúdo |
|----------|----------|
| **Nome** | SiftedBlue |
| **Slogan** | *Filter the noise. Commit with clarity.* |
| **Tagline curta** | *Data-backed picks for serious buyers.* |
| **Posicionamento estratégico** | SiftedBlue é um laboratório editorial independente que **peneira** hype de mercado (sift) e entrega **clareza** (blue) antes da compra. Não somos loja nem agência: somos analistas que publicam guias, vereditos e sinais de tendência com metodologia transparente. Público: compradores e criadores que pesquisam em inglês antes de gastar em SaaS, hardware ou infoprodutos. |
| **Brand bio (About / meta)** | SiftedBlue is an independent research desk for products and technology. I test offers, compare competitors, and publish what survives our filters—honest drawbacks included. Full stories live on Medium; this site is the editorial home: who I am, how I review, and an organized archive of Blueprints, Verdicts, Signals, and Lab Notes. |
| **Tom de voz** | Inglês americano, primeira pessoa (I / my). Direto, sem promessa de renda fácil. Duas limitações honestas em todo conteúdo de produto. Sem hype. |
| **O que NÃO somos** | Loja, curso de marketing, portal de notícias genérico, site de spam de afiliado. |

---

## Arquitetura editorial — 4 categorias internas (obrigatório)

Toda publicação pertence a **exatamente uma** categoria. URLs, navegação, cards e manifest JSON devem refletir isso.

### 1. Blueprints — Guias de compra e listas "Best"

| Campo | Valor |
|-------|-------|
| **Slug URL** | `/blueprints/` e `/blueprints/[slug]` |
| **Propósito** | Arquivo central de guias definitivos de produtos físicos e tecnologia, estruturados sob **matrizes de dados claras** (preço, EPC, refund, use case, persona). |
| **Formato** | Listas ranqueadas, guias "how to choose", comparativos leves (tabela), atualizações anuais. |
| **Exemplo de título** | *Best AI Productivity Tools of 2026* |
| **Origem RE-IA** | `produce` com `content_type: blueprint` ou tag manual no frontmatter; exports com `persona_tag` e scores. |

### 2. The Verdict — Análises profundas e comparativos

| Campo | Valor |
|-------|-------|
| **Slug URL** | `/the-verdict/` e `/the-verdict/[slug]` |
| **Propósito** | Reviews individuais exaustivos e **testes de estresse** comparando dois ou mais competidores (hardware ou SaaS). |
| **Formato** | Review longo (resumo no site, completo no Medium), duelos A vs B, seções Pros/Cons/Verdict. |
| **Exemplo de título** | *Notion AI vs. Linear: The Workflow Verdict* |
| **Origem RE-IA** | Saída principal de `digital_affiliate produce` — mapear automaticamente para esta categoria quando não houver override. |

### 3. Signals — Tendências e descobertas

| Campo | Valor |
|-------|-------|
| **Slug URL** | `/signals/` e `/signals/[slug]` |
| **Propósito** | Conteúdo macro: inovações de mercado, novos modelos de negócio, e-books emergentes e ideias **antes** do mainstream. |
| **Formato** | Ensaios curtos, threads editorializadas, "what to watch", ligação com dor do Reddit (pain signals). |
| **Exemplo de título** | *Micro-SaaS Trends Reshaping the Creative Industry* |
| **Origem RE-IA** | Notas de scout + pain RSS; pode ser `produce` com ângulo trend ou conteúdo manual em Markdown. |

### 4. Lab Notes — Metodologia e bastidores

| Campo | Valor |
|-------|-------|
| **Slug URL** | `/lab-notes/` e `/lab-notes/[slug]` |
| **Propósito** | Transparência: critérios de teste, dados brutos resumidos, changelogs de metodologia, comunicados à comunidade. |
| **Formato** | Posts técnicos leves, "how we score", atualizações de software do pipeline, política de afiliados explicada. |
| **Exemplo de título** | *How We Score Affiliate Offers in 2026 (Transparent Rubric)* |
| **Origem** | Escrito no site (estático ou Markdown local); pode referenciar RE-IA sem expor secrets. |

### Navegação principal (header)

```
Home | Blueprints | The Verdict | Signals | Lab Notes | About
```

Footer global: Privacy · Disclosure · Contact · Medium

---

## Integração com RE-IA (pasta compartilhada — obrigatório)

O conteúdo promocional **não é escrito do zero no site**. Ele vem do projeto RE-IA via **pasta compartilhada** (file-based, sem API).

### Caminhos no Windows (ajuste se necessário)

| Variável | Caminho padrão |
|----------|----------------|
| `REIA_ROOT` | `Y:\repositorios_github\como_minerar\New folder` |
| `REIA_CONTENT_DIR` | `{REIA_ROOT}\modules\digital_affiliate\output` |
| `REIA_EXPORTS_DIR` | `{REIA_ROOT}\storage\exports` |

### Contrato de arquivos do RE-IA

Após `python -m modules.digital_affiliate.cli produce --id <ID>`:

| Arquivo | Conteúdo |
|---------|----------|
| `{slug}.md` | Artigo em Markdown (inglês, FTC no topo) |
| `{slug}.html` | Mesmo artigo em HTML |
| `{slug}.meta.json` | `opportunity_id`, `affiliate_url`, `platform`, `channel_primary`, checklist |

Após `python -m modules.opportunity_finder.cli export --id <ID>`:

| Arquivo | Conteúdo |
|---------|----------|
| `storage/exports/{id}.json` | Scores, keyword, persona, EPC, product_name |

### Script de sync (obrigatório)

`scripts/sync-from-reia.mjs` deve:

1. Listar `*.meta.json` em `REIA_CONTENT_DIR`
2. Copiar `.md` + `.meta.json` para `src/content/{category}/` conforme campo `category` (default: `the-verdict`)
3. Cruzar com `REIA_EXPORTS_DIR/{opportunity_id}.json`
4. Gerar `src/data/content_manifest.json` com índice unificado e filtro por categoria

**Nunca** commitar `.env` do RE-IA, `GEMINI_API_KEY`, `local_cache.db` ou secrets.

---

## Carrd + Medium — papéis distintos (documentar no README e no manual)

### Medium — canal principal de conversão

| Papel | Detalhe |
|-------|---------|
| **Artigo completo** | O `.md` do RE-IA é publicado no Medium pelo operador (import ou colar). |
| **Hoplinks** | `affiliate_url` do `.meta.json` **no Medium** e no CTA final do site — nunca link cru em Reddit. |
| **Canonical long-form** | Medium = leitura completa; site = resumo indexável + compliance. |
| **URL** | Campo `medium_url` no manifest; placeholder até publicar. |
| **Custo** | Plano gratuito do Medium. |

### Carrd — fallback de aprovação rápida (1 página)

| Papel | Detalhe |
|-------|---------|
| **Quando usar** | Marketplace pede URL **hoje** e o build Astro ainda não está no ar. |
| **O que é** | [Carrd](https://carrd.co) — uma landing page gratuita (plano free: 3 sites, 50 elementos). |
| **Conteúdo mínimo** | Logo/nome SiftedBlue, slogan, 2 frases About, links: Medium, Disclosure (pode ser seção na própria página), Contact email, 1–2 links de artigo. |
| **Relação com Astro** | Carrd é **temporário** ou **espelho mínimo**; Astro + GitHub Pages é o site oficial de longo prazo. |
| **Documentar** | `docs/manual/08-DEPLOY-CARRD.md` com passo a passo e checklist FTC. |
| **Custo** | $0 no tier free. |

### Site Astro (oficial)

| Papel | Detalhe |
|-------|---------|
| **Resumo + CTA** | Título, excerpt ~150 palavras, pros/cons, botão *Read full story on Medium*. |
| **Arquivo editorial** | Quatro categorias, Lab Notes, páginas legais. |
| **Marketplace** | URL estável para Digistore24 / ClickBank (About, Disclosure, Privacy, Contact). |
| **Hosting** | GitHub Pages — $0. |

Fluxo:

```
RE-IA produce → sync-from-reia → site build → GitHub Pages
                     ↓
              operador publica .md no Medium
                     ↓
              atualiza medium_url no manifest
                     ↓
     (opcional) Carrd aponta para Medium + GitHub Pages até domínio custom
```

---

## Stack — somente ferramentas gratuitas

| Camada | Ferramenta | Custo |
|--------|------------|-------|
| Framework | **Astro** (preferido) ou **Eleventy (11ty)** | $0 |
| Hosting | **GitHub Pages** | $0 |
| Domínio | `*.github.io` no MVP; custom domain opcional depois | $0 no MVP |
| CSS | Tailwind via Astro ou CSS simples | $0 |
| Ícones | Lucide ou SVG inline | $0 |
| Analytics | Omitir no MVP ou Plausible self-hosted depois | $0 |
| CMS | **Proibido** — só Markdown + manifest JSON | — |
| Backend | **Proibido** — site 100% estático | — |
| Fallback URL | **Carrd** free tier | $0 |

**Não usar:** WordPress pago, Vercel Pro, Supabase, banco de dados, login, Stripe, builders pagos.

---

## Mapa de páginas do site

```
/                          Home
/about                     About the editor + brand bio
/blueprints                Índice Blueprints
/blueprints/[slug]         Guia / lista
/the-verdict               Índice The Verdict
/the-verdict/[slug]        Review / comparativo
/signals                   Índice Signals
/signals/[slug]            Tendência / descoberta
/lab-notes                 Índice Lab Notes
/lab-notes/[slug]          Metodologia / bastidores
/disclosure                Affiliate Disclosure (FTC)
/privacy                   Privacy Policy
/contact                   Contact
```

Redirect opcional: `/reviews` → `/the-verdict` (compatibilidade).

---

## Textos das páginas estáticas (criar em inglês)

### Home (`/`)

**Title:** SiftedBlue — Filter the Noise. Commit with Clarity.

**H1:** Data-backed picks for serious buyers

**Lead:**
I sift through SaaS, digital products, and tech offers so you do not have to wade through hype. Every Blueprint, Verdict, and Signal on SiftedBlue is tied to clear criteria—refund terms, real use cases, and honest drawbacks.

**Secondary:**
Full stories live on Medium. This site is my editorial home: organized archives, transparent methodology in Lab Notes, and everything affiliates need to know upfront.

**CTAs:**
- Primary: *Explore The Verdict* → `/the-verdict`
- Secondary: *Read on Medium* → `https://medium.com/@YOUR_MEDIUM_HANDLE`

**Section "Four rooms" (4 cards linking to categorias):**
1. **Blueprints** — Definitive buying guides and Best lists.
2. **The Verdict** — Deep reviews and head-to-head comparisons.
3. **Signals** — Trends and discoveries before they go mainstream.
4. **Lab Notes** — How we test, score, and update our rubric.

**Affiliate transparency:**
I earn commissions through affiliate links. That does not change my verdict. [Affiliate Disclosure](/disclosure).

**Footer:** © 2026 SiftedBlue · [Privacy](/privacy) · [Disclosure](/disclosure) · [Contact](/contact)

---

### About (`/about`)

**H1:** Hi, I am Andressa — I sift before I recommend

**Body:** Use a **Brand bio** da tabela de marca acima, expandida com:
- Independent affiliate publisher, US digital market, USD payouts via Nomad
- Digistore24 + ClickBank; disclosure on every monetized page
- What I will not do: guaranteed income promises, unresearched picks, spammy link drops

---

### Disclosure, Privacy, Contact

Mesma estrutura FTC do projeto Discoverly anterior, substituindo **Discoverly** → **SiftedBlue** e e-mail configurável em `site.config.json` (`zunawebstore@gmail.com` como default).

Privacy: referenciar `siftedblue.github.io` ou domínio custom.

---

### Páginas de categoria (índices)

Cada índice (`/blueprints`, `/the-verdict`, `/signals`, `/lab-notes`) tem:
- H1 com nome da categoria
- Parágrafo de 2–3 frases explicando o propósito (usar tabela de arquitetura editorial)
- Grid de cards do manifest filtrado por `category`
- Empty state amigável + link Medium

### Página de artigo (`/[category]/[slug]`)

1. Badge de categoria
2. FTC disclosure box
3. H1
4. Botão *Read full story on Medium* (topo)
5. Excerpt / primeiro parágrafo do `.md`
6. Pros / Cons (se aplicável)
7. Verdict ou key takeaway
8. CTA: *See official offer page* com `rel="nofollow sponsored"` quando houver `affiliate_url`
9. Nota: *I earn a commission if you buy—at no extra cost to you.*

---

## Documentação oficial do site — pasta `docs/manual/` (OBRIGATÓRIO)

Crie um **manual completo** do projeto — não apenas README solto. O agente deve gerar **todos** os arquivos abaixo com conteúdo real (não placeholders vazios):

```
docs/manual/
├── README.md                      # Índice do manual com sumário
├── 00-OBJECTIVE.md                # Objetivo do site, papéis, o que NÃO é
├── 01-BRAND.md                    # Nome, slogan, posicionamento, bio, tom de voz
├── 02-CONTENT-ARCHITECTURE.md     # As 4 categorias, exemplos, regras de URL
├── 03-FOLDER-STRUCTURE.md         # Árvore do repositório explicada linha a linha
├── 04-WHAT-WE-PUBLISH.md          # Tipos de conteúdo, frequência, origem (RE-IA vs manual)
├── 05-REIA-INTEGRATION.md         # Contrato de arquivos, sync, manifest
├── 06-WORKFLOW.md                 # Fluxo operador ponta a ponta
├── 07-MEDIUM-AND-CARRD.md         # Papéis Medium vs Carrd vs Astro (detalhado)
├── 08-DEPLOY-GITHUB-PAGES.md      # Deploy Astro estático
├── 09-DEPLOY-CARRD.md             # Fallback 1 página gratuita
└── 10-CONTENT-CONTRACT.md         # Schema JSON do manifest
```

### Conteúdo mínimo de cada manual

**00-OBJECTIVE.md** — Três objetivos de negócio (aprovação marketplace, arquivo editorial, conversão Medium) + critérios de sucesso.

**01-BRAND.md** — Tabela completa da marca SiftedBlue + uso em SEO/OG + exemplos de headline por categoria.

**02-CONTENT-ARCHITECTURE.md** — As 4 categorias com tabela (URL, propósito, formato, exemplo, origem RE-IA) + diagrama mermaid de fluxo editorial.

**03-FOLDER-STRUCTURE.md** — Árvore completa do repo `siftedblue-site/` com explicação de cada pasta.

**04-WHAT-WE-PUBLISH.md** — Matriz: o que vai em cada categoria; o que fica só no Medium; o que é estático legal; cadência sugerida (ex.: 1 Verdict/semana no MVP).

**07-MEDIUM-AND-CARRD.md** — Seções:
- *Why Medium* (SEO secundário, distribuição, leitura longa)
- *Why Carrd* (URL rápida para aprovação)
- *When to sunset Carrd* (quando GitHub Pages estiver estável)
- Tabela comparativa Astro vs Carrd vs Medium

---

## Estrutura do repositório `siftedblue-site/`

```
siftedblue-site/
├── README.md                      # README principal com emoticons e sumário (ver spec abaixo)
├── site.config.json
├── .env.example                   # REIA_CONTENT_DIR, REIA_EXPORTS_DIR apenas
├── .gitignore
├── astro.config.mjs
├── package.json
├── docs/
│   └── manual/                    # Manual oficial (11 arquivos listados acima)
├── scripts/
│   └── sync-from-reia.mjs
├── src/
│   ├── content/
│   │   ├── blueprints/
│   │   ├── the-verdict/           # populado pelo sync (default)
│   │   ├── signals/
│   │   └── lab-notes/
│   ├── data/
│   │   └── content_manifest.json
│   ├── layouts/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── disclosure.astro
│   │   ├── privacy.astro
│   │   ├── contact.astro
│   │   ├── blueprints/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── the-verdict/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── signals/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   └── lab-notes/
│   │       ├── index.astro
│   │       └── [slug].astro
│   └── components/
│       ├── FtcDisclosure.astro
│       ├── CategoryBadge.astro
│       ├── ContentCard.astro
│       ├── MediumCta.astro
│       └── CategoryNav.astro
└── public/
    ├── favicon.svg
    └── og-default.png             # opcional SVG/PNG simples
```

---

## README.md principal — spec obrigatória (emoticons + sumário)

O `README.md` na raiz do site **deve** seguir esta estrutura:

```markdown
# 🔵 SiftedBlue

> *Filter the noise. Commit with clarity.*

📑 **Sumário**
- [O que é](#-o-que-é)
- [Por que existe](#-por-que-existe)
- [Stack 100% gratuita](#-stack-100-gratuita)
- [Carrd + Medium + Site](#-carrd--medium--site)
- [Relação com RE-IA](#-relação-com-re-ia)
- [Categorias editoriais](#-categorias-editoriais)
- [Setup rápido](#-setup-rápido)
- [Sync de conteúdo](#-sync-de-conteúdo)
- [Deploy](#-deploy)
- [Manual oficial](#-manual-oficial)
- [Marketplace URL](#-marketplace-url)
- [Segurança](#-segurança)

## 🌐 O que é
(parágrafo SiftedBlue + link para docs/manual/)

## 🎯 Por que existe
(aprovação marketplace, arquivo editorial, conversão)

## 💸 Stack 100% gratuita
(tabela Astro, GitHub Pages, Carrd free, Medium free — $0 total MVP)

## 🔀 Carrd + Medium + Site
(diagrama ou tabela dos três papéis — reutilizar 07-MEDIUM-AND-CARRD.md resumido)

## 🧠 Relação com RE-IA
(caminhos, produce, export, sync — sem secrets)

## 📂 Categorias editoriais
(4 bullets: Blueprints, The Verdict, Signals, Lab Notes)

## ⚡ Setup rápido
(Node 20+, npm install, npm run dev)

## 🔄 Sync de conteúdo
(npm run sync, env vars)

## 🚀 Deploy
(GitHub Pages + link para 08-DEPLOY; mencionar Carrd fallback)

## 📖 Manual oficial
(link para docs/manual/README.md)

## ✅ Marketplace URL
(URL para cadastrar em Digistore24 / ClickBank)

## 🔒 Segurança
(nunca commitar .env do RE-IA)
```

---

## Schema `content_manifest.json`

```json
{
  "generated_at": "ISO8601",
  "site": "SiftedBlue",
  "items": [
    {
      "slug": "string",
      "category": "blueprints|the-verdict|signals|lab-notes",
      "opportunity_id": "string|null",
      "title": "string",
      "platform": "digistore24|clickbank|manual|null",
      "keyword": "string|null",
      "product_name": "string|null",
      "affiliate_url": "string|null",
      "medium_url": "string|null",
      "epc": "number|null",
      "opportunity_score": "number|null",
      "excerpt": "string",
      "source_md": "path",
      "published_on_medium": false
    }
  ]
}
```

---

## `site.config.json` exemplo

```json
{
  "site_name": "SiftedBlue",
  "tagline": "Filter the noise. Commit with clarity.",
  "tagline_short": "Data-backed picks for serious buyers.",
  "site_url": "https://YOUR_GITHUB_USER.github.io/siftedblue-site",
  "medium_handle": "YOUR_MEDIUM_HANDLE",
  "medium_base_url": "https://medium.com/@YOUR_MEDIUM_HANDLE",
  "contact_email": "zunawebstore@gmail.com",
  "carrd_url": null,
  "reia": {
    "content_dir": "Y:/repositorios_github/como_minerar/New folder/modules/digital_affiliate/output",
    "exports_dir": "Y:/repositorios_github/como_minerar/New folder/storage/exports"
  },
  "default_category": "the-verdict",
  "ftc_short": "This page contains affiliate links. I may earn a commission at no extra cost to you."
}
```

---

## Diagrama mermaid (incluir em 05-REIA-INTEGRATION.md e ARCHITECTURE)

```mermaid
flowchart LR
  REIA[RE-IA produce]
  SHARED[shared folder output]
  SYNC[sync-from-reia]
  SITE[SiftedBlue Astro]
  MEDIUM[Medium long-form]
  CARRD[Carrd fallback URL]
  MP[Marketplace approval]
  REIA --> SHARED --> SYNC --> SITE
  SHARED --> MEDIUM
  SITE --> MP
  CARRD -.->|optional quick URL| MP
  MEDIUM --> CONV[Affiliate conversion]
  SITE -->|excerpt + CTA| MEDIUM
```

---

## Diretivas de implementação para o agente

1. **Implementar** projeto Astro completo — não só documentação.
2. **Criar** pasta `docs/manual/` com os **11 arquivos** listados, conteúdo completo em português ou inglês (manual pode ser PT-BR para operador; site público em EN).
3. **Criar** README raiz com emoticons e sumário conforme spec.
4. **Implementar** `sync-from-reia.mjs` com suporte a `category`.
5. **Seed** 1 artigo estático em `lab-notes/` (*How We Score Affiliate Offers*) para marketplace não ver site vazio.
6. **Estilo:** limpo, mobile-first, paleta azul-confiança + fundo claro; tipografia Inter ou system-ui; sem stock photos pagas.
7. **SEO:** title, meta description, OG tags por página.
8. **Empty states** em todas as categorias quando RE-IA vazio.
9. **Testar** `npm run build` e corrigir erros.
10. **Não** inventar reviews de produtos reais sem dados do RE-IA.
11. **Commit inicial** só se o usuário pedir.

Ordem de trabalho: manual + estrutura → site.config → páginas estáticas → sync → páginas dinâmicas por categoria → Lab Note seed → README → deploy docs.

---

## Checklist de aceite

- [ ] `docs/manual/` com 11 arquivos e README índice
- [ ] README raiz com emoticons e sumário completo
- [ ] 4 categorias navegáveis com índice + slug
- [ ] Carrd e Medium documentados em `07-MEDIUM-AND-CARRD.md`
- [ ] Stack 100% gratuita documentada
- [ ] `npm run sync` funcional com RE-IA
- [ ] Site builda com pasta RE-IA vazia
- [ ] FTC em artigos monetizados + footer
- [ ] Nenhum secret do RE-IA no repo
- [ ] Marca SiftedBlue consistente (slogan, bio, posicionamento)

Comece agora pela pasta `docs/manual/` e pela estrutura base do Astro.
```

## Bloco para copiar (fim)

---

## Notas para o operador (RE-IA)

| Passo | Comando RE-IA |
|-------|----------------|
| Validar produto | `python -m modules.opportunity_finder.cli run-week --vertical digital` |
| Exportar | `python -m modules.opportunity_finder.cli export --id ID` |
| Gerar artigo | `python -m modules.digital_affiliate.cli produce --id ID` |
| Sync no site | `cd siftedblue-site && npm run sync` |
| Publicar | Medium (artigo completo) + `git push` (GitHub Pages) |
| URL rápida | Carrd free → cadastrar no marketplace → depois trocar para GitHub Pages |

Ajuste os caminhos em `site.config.json` se a pasta RE-IA estiver em outro drive.
