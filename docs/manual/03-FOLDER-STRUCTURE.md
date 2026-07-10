# 03 — Estrutura de pastas

```
siftedblue-site/
├── README.md                 # README principal (emoticons + sumário)
├── site.config.json          # Config global: URLs, e-mail, Medium (paths RE-IA: null — use .env)
├── .env.example              # Override de paths RE-IA (não commitar .env)
├── .gitignore
├── astro.config.mjs          # Astro + Tailwind + base GitHub Pages
├── package.json
├── tailwind.config.mjs
├── tsconfig.json
│
├── docs/
│   ├── RESUMO-VIRTUAL.md       # Resumo executivo + conexão RE-IA
│   └── manual/                 # Manual oficial (13 arquivos, incl. 12-MEDIUM-PUBLISH)
│
├── scripts/
│   └── sync-from-reia.mjs    # Copia output RE-IA → src/content + manifest
│
├── public/
│   ├── favicon.svg
│   └── og-default.svg          # Imagem OG padrão (redes sociais)
│
└── src/
    ├── content/              # Markdown + .meta.json por categoria
    │   ├── README.md         # Guia das pastas de conteúdo
    │   ├── blueprints/       # .gitkeep mantém pasta no Git quando vazia
    │   ├── the-verdict/      # Populado pelo sync (default)
    │   ├── signals/
    │   └── lab-notes/        # Seed manual + futuros posts
    │
    ├── data/
    │   └── content_manifest.json   # Índice unificado (gerado pelo sync)
    │
    ├── lib/
    │   ├── content.ts        # Tipos, categorias, helpers
    │   └── paths.ts          # getStaticPaths para artigos
    │
    ├── layouts/
    │   └── BaseLayout.astro  # HTML shell, header, footer, OG
    │
    ├── pages/                # Rotas Astro
    │   ├── index.astro
    │   ├── about.astro
    │   ├── disclosure.astro
    │   ├── privacy.astro
    │   ├── contact.astro
    │   ├── blueprints/
    │   ├── the-verdict/
    │   ├── signals/
    │   └── lab-notes/
    │
    ├── components/
    │   ├── ArticlePage.astro
    │   ├── CategoryIndex.astro
    │   ├── CategoryBadge.astro
    │   ├── CategoryNav.astro
    │   ├── ContentCard.astro
    │   ├── FtcDisclosure.astro
    │   └── MediumCta.astro
    │
    └── styles/
        └── global.css        # Tailwind + utilitários
```

## Pastas que o operador toca com frequência

| Pasta / arquivo | Quando |
|-----------------|--------|
| `site.config.json` | Trocar URL, e-mail, Medium handle |
| `src/content/lab-notes/` | Posts de metodologia manuais |
| `scripts/sync-from-reia.mjs` | Raramente — só se mudar lógica |
| `src/data/content_manifest.json` | **Não editar à mão** — gerado pelo sync |

## O que nunca commitar

- `.env` com paths locais sensíveis
- `GEMINI_API_KEY`, `local_cache.db` do RE-IA
- Secrets de qualquer API
