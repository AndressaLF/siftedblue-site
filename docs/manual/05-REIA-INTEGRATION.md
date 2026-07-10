# 05 — Integração RE-IA

## Dois projetos, uma ponte de arquivos

O **RE-IA** e o **siftedblue-site** são repositórios **independentes**. A ligação é somente por leitura de pastas no disco — o site nunca executa código Python do RE-IA.

<table>
<tr>
<th width="50%">RE-IA (laboratório privado)</th>
<th width="50%">siftedblue-site (site público)</th>
</tr>
<tr>
<td valign="top">

**Local:** pasta do RE-IA na sua máquina (não versionada)

- Pesquisa de oportunidades
- Geração de artigos (`produce`)
- Scores e exports
- Secrets (`.env`, API keys)

</td>
<td valign="top">

**Local:** clone deste repositório

- Copia artigos via `npm run sync`
- Exibe resumos no GitHub Pages
- Páginas legais (FTC)
- Sem secrets do RE-IA

</td>
</tr>
</table>

```
RE-IA                          PASTA COMPARTILHADA              SITE
─────                          ───────────────────              ────

produce ──▶ output/slug.md  ──┐
          output/slug.meta.json │
export  ──▶ exports/id.json  ──┼──▶  npm run sync
                               │
                               └──▶  src/content/{categoria}/
                                     content_manifest.json
                                            │
                                            ▼
                                     git push → GitHub Pages
```

## Caminhos do RE-IA (somente local)

**Não commite** paths absolutos da sua máquina no `site.config.json` ou na documentação pública.

| Variável | Descrição |
|----------|-----------|
| `REIA_CONTENT_DIR` | Pasta `modules/digital_affiliate/output` do RE-IA |
| `REIA_EXPORTS_DIR` | Pasta `storage/exports` do RE-IA |

Configure no `.env` (copie de `.env.example`):

```bash
REIA_CONTENT_DIR=/caminho/absoluto/para/reia/modules/digital_affiliate/output
REIA_EXPORTS_DIR=/caminho/absoluto/para/reia/storage/exports
```

O `site.config.json` versionado mantém `reia.content_dir` e `reia.exports_dir` como `null`. O script de sync prioriza `.env`.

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

1. Lista `*.meta.json` em `REIA_CONTENT_DIR` (se `.env` configurado)
2. Copia `.md` + `.meta.json` → `src/content/{category}/`
3. Cruza com `REIA_EXPORTS_DIR/{opportunity_id}.json`
4. Inclui itens manuais em `src/content/`; lê `.meta.json` local se existir (ex.: Lab Notes + `medium_url`)
5. Gera `src/data/content_manifest.json`

**Category default:** `the-verdict` (override via campo `category` no meta).

## O que cada projeto publica

| Conteúdo | RE-IA | Site | Medium |
|----------|-------|------|--------|
| Artigo completo | Gera `.md` | Resumo + pros/cons | Publicação manual |
| Hoplink afiliado | No `.meta.json` | CTA sponsored | No artigo |
| Scores / EPC | `exports/` | Só no manifest (interno) | Não |
| Metodologia | — | Lab Notes | Opcional |

## Segurança

**Nunca** commitar no siftedblue-site:

- `.env` com paths locais
- `.env` do RE-IA
- `GEMINI_API_KEY`
- `local_cache.db`

O sync só **lê** arquivos de output — não copia secrets.

## Build com RE-IA vazio

O site builda mesmo sem arquivos no output RE-IA. O Lab Note seed e empty states nas categorias cobrem esse caso.

## Comandos ponta a ponta

```bash
# 1. No RE-IA
python -m modules.opportunity_finder.cli export --id <ID>
python -m modules.digital_affiliate.cli produce --id <ID>

# 2. No siftedblue-site
npm run sync
npm run build
git add . && git commit -m "sync: new content" && git push

# 3. Medium — ver 12-MEDIUM-PUBLISH.md
```

Ver também: [06-WORKFLOW.md](./06-WORKFLOW.md) · [12-MEDIUM-PUBLISH.md](./12-MEDIUM-PUBLISH.md) · [RESUMO-VIRTUAL.md](../RESUMO-VIRTUAL.md)
