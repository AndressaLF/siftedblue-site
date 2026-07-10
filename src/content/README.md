# Conteúdo editorial (`src/content/`)

Artigos sincronizados do RE-IA ou escritos à mão. Cada publicação vive em **uma** pasta de categoria.

| Pasta | Categoria | Origem típica |
|-------|-----------|---------------|
| `blueprints/` | Guias "Best" e listas de compra | RE-IA `category: blueprints` |
| `the-verdict/` | Reviews e comparativos | RE-IA produce (default) |
| `signals/` | Tendências e descobertas | RE-IA ou manual |
| `lab-notes/` | Metodologia e transparência | Manual no site |

## Arquivos por artigo

| Arquivo | Obrigatório | Descrição |
|---------|-------------|-----------|
| `{slug}.md` | Sim | Corpo do artigo (inglês) |
| `{slug}.meta.json` | RE-IA ou manual | `affiliate_url`, `platform`, `medium_url`, `category` |

Lab Notes manuais podem ter `{slug}.meta.json` só com `medium_url` após publicar no Medium. Ver [12-MEDIUM-PUBLISH.md](../../docs/manual/12-MEDIUM-PUBLISH.md).

## Sync

```bash
npm run sync
```

Copia de `REIA_CONTENT_DIR` (definido no `.env`) → pasta da categoria e regenera `src/data/content_manifest.json`.

Não edite o manifest à mão em produção.
