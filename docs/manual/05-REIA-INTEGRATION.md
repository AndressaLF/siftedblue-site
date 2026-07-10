# 05 — Integração RE-IA

## Caminhos padrão (Windows)

| Variável | Caminho |
|----------|---------|
| `REIA_ROOT` | `Y:\repositorios_github\como_minerar\New folder` |
| `REIA_CONTENT_DIR` | `{REIA_ROOT}\modules\digital_affiliate\output` |
| `REIA_EXPORTS_DIR` | `{REIA_ROOT}\storage\exports` |

Configure em `site.config.json` ou `.env` (copie de `.env.example`).

## Contrato após `produce`

| Arquivo | Conteúdo |
|---------|----------|
| `{slug}.md` | Artigo Markdown (EN, FTC no topo) |
| `{slug}.html` | Mesmo artigo em HTML (não usado pelo sync) |
| `{slug}.meta.json` | `opportunity_id`, `affiliate_url`, `platform`, `category?`, `medium_url?` |

## Contrato após `export`

| Arquivo | Conteúdo |
|---------|----------|
| `{id}.json` | Scores, keyword, persona, EPC, product_name |

## Script `npm run sync`

Executa `scripts/sync-from-reia.mjs`:

1. Lista `*.meta.json` em `REIA_CONTENT_DIR`
2. Copia `.md` + `.meta.json` → `src/content/{category}/`
3. Cruza com `REIA_EXPORTS_DIR/{opportunity_id}.json`
4. Preserva itens manuais (`.md` sem `.meta.json`)
5. Gera `src/data/content_manifest.json`

**Category default:** `the-verdict` (override via campo `category` no meta).

## Diagrama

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

## Segurança

**Nunca** commitar:

- `.env` do RE-IA
- `GEMINI_API_KEY`
- `local_cache.db`

O sync só **lê** arquivos de output — não copia secrets.

## Build com RE-IA vazio

O site deve buildar mesmo sem arquivos no output RE-IA. Itens manuais em `lab-notes/` e empty states nas categorias cobrem esse caso.
