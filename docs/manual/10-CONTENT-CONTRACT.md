# 10 — Contrato `content_manifest.json`

Arquivo gerado por `npm run sync` em `src/data/content_manifest.json`.

## Schema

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
      "published_on_medium": false,
      "pros": ["string"],
      "cons": ["string"],
      "verdict": "string"
    }
  ]
}
```

## Campos

| Campo | Origem | Uso no site |
|-------|--------|-------------|
| `slug` | Nome do arquivo | URL `/category/slug` |
| `category` | meta ou default | Roteamento e filtros |
| `opportunity_id` | `.meta.json` | Cruzamento com export |
| `title` | H1 do `.md` ou export | H1, cards, `<title>` |
| `platform` | `.meta.json` | Metadata |
| `keyword` | export JSON | Metadata |
| `product_name` | export JSON | Cards |
| `affiliate_url` | `.meta.json` | CTA sponsored |
| `medium_url` | `.meta.json` | MediumCta |
| `epc` | export JSON | Interno / futuro |
| `opportunity_score` | export JSON | Interno / futuro |
| `excerpt` | Primeiras ~150 palavras | Cards, meta description |
| `source_md` | Path relativo | Leitura no build |
| `published_on_medium` | `Boolean(medium_url)` | Badge futuro |
| `pros`, `cons`, `verdict` | Seções `##` do `.md` | ArticlePage |

## Categorias válidas

- `blueprints`
- `the-verdict`
- `signals`
- `lab-notes`

Qualquer outro valor no meta → fallback para `site.config.json` → `default_category`.

## Edição manual

**Não edite** o manifest à mão em produção — rode `npm run sync`.

Exceção: primeiro clone antes de qualquer sync pode usar seed commitado com 1 Lab Note.

## `medium_url` após publicar no Medium

1. Salve a URL do post em `{slug}.meta.json` (RE-IA `output/` ou `src/content/lab-notes/` para manuais).
2. Rode `npm run sync` — o manifest recebe `medium_url` e `published_on_medium: true`.
3. `git push` — o componente `MediumCta` no site aponta para o post.

Guia completo: [12-MEDIUM-PUBLISH.md](./12-MEDIUM-PUBLISH.md).

## Exemplo mínimo (seed)

```json
{
  "slug": "how-we-score-affiliate-offers-2026",
  "category": "lab-notes",
  "title": "How We Score Affiliate Offers in 2026 (Transparent Rubric)",
  "platform": "manual",
  "excerpt": "Every product I recommend passes through the same rubric...",
  "source_md": "src/content/lab-notes/how-we-score-affiliate-offers-2026.md",
  "published_on_medium": false
}
```
