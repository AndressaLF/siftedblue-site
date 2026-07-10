# Resumo virtual — SiftedBlue Site

> Última atualização: 09/07/2026 · Status do projeto e relação com o RE-IA.

---

## O que é este projeto

**siftedblue-site** é o site editorial público da marca SiftedBlue — Astro estático em inglês, hospedado no GitHub Pages. Ele **não substitui** o Medium nem o laboratório RE-IA; complementa ambos com arquivo organizado, páginas legais (FTC) e resumos indexáveis.

**URL:** valor de `site_url` em `site.config.json` (ex.: `https://SEU_USUARIO.github.io/siftedblue-site/`).

---

## Conexão com o outro projeto (RE-IA)

Os dois projetos são **repositórios separados**, conectados apenas por **pastas de arquivos** — sem API, sem banco compartilhado, sem deploy conjunto.

<table>
<tr>
<td width="50%" valign="top" bgcolor="#ecfdf5">

### RE-IA (Python, privado)

**Local:** pasta do RE-IA na sua máquina (não versionada neste repo)

| Módulo | Função |
|--------|--------|
| `opportunity_finder` | Descobre e exporta oportunidades |
| `digital_affiliate` | Gera artigos (`produce`) |

**Saídas usadas pelo site:**

| Path relativo ao RE-IA | Arquivos |
|------------------------|----------|
| `modules/digital_affiliate/output/` | `{slug}.md`, `{slug}.meta.json` |
| `storage/exports/` | `{id}.json` (scores, EPC, keyword) |

**Nunca vai para o site público:** `.env`, API keys, `local_cache.db`

</td>
<td width="50%" valign="top" bgcolor="#dbeafe">

### siftedblue-site (Astro, público)

**Local:** clone deste repositório

| Após `npm run sync` | Destino |
|---------------------|---------|
| `.md` + `.meta.json` | `src/content/{categoria}/` |
| Índice unificado | `src/data/content_manifest.json` |

**Deploy:** `git push` na `main` → GitHub Actions → `dist/` → Pages

**Conteúdo manual:** Lab Notes em `src/content/lab-notes/` (+ `.meta.json` para `medium_url`)

</td>
</tr>
</table>

### Fluxo entre os projetos

```
RE-IA (Python)                         siftedblue-site (Node/Astro)
────────────────                       ──────────────────────────

1. opportunity_finder export  ──┐
2. digital_affiliate produce  ──┼──▶  output/  (pasta local RE-IA)
                                  │
                                  └──▶  npm run sync  (lê .env)
                                           │
                                           ▼
                                        src/content/
                                        content_manifest.json
                                           │
                                           ▼
                                        npm run build → dist/
                                           │
                                           ▼
                                        git push → GitHub Pages

Paralelo (manual):
  mesmo .md  ──▶  Medium (artigo completo + hoplinks)
                    │
                    └──▶  medium_url no .meta.json → sync → push
```

### Comandos que ligam os dois

| Onde | Comando |
|------|---------|
| **RE-IA** | `python -m modules.digital_affiliate.cli produce --id <ID>` |
| **Site** | `npm run sync` |
| **Site** | `npm run build && git push` |
| **Operador** | Medium — ver [12-MEDIUM-PUBLISH.md](./manual/12-MEDIUM-PUBLISH.md) |

### Configuração dos caminhos

| Arquivo | Campos |
|---------|--------|
| `.env` (local, não commitar) | `REIA_CONTENT_DIR`, `REIA_EXPORTS_DIR` |
| `site.config.json` | `reia.content_dir: null` — paths só no `.env` |

---

## Stack atual (versões fixadas)

| Pacote | Versão |
|--------|--------|
| `astro` | ^5.7.10 |
| `@astrojs/tailwind` | ^6.0.2 |
| `tailwindcss` | ^3.4.17 |

> Não usar Astro 7 com `@astrojs/tailwind` v2 — incompatível.

---

## Status por área

| Área | Status |
|------|--------|
| Código do site | ✅ Completo |
| `npm run build` local | ✅ Funciona |
| `npm run dev` local | ✅ Após `npm install` |
| GitHub Pages | Depende de `git push` + Settings → Actions |
| Sync RE-IA | Requer `.env` com paths locais |
| Medium por artigo | Guia [12-MEDIUM-PUBLISH.md](./manual/12-MEDIUM-PUBLISH.md) |

---

## Papéis dos três canais

| Canal | Projeto | Papel |
|-------|---------|-------|
| **Site** | siftedblue-site | Resumo, categorias, FTC, About — URL para marketplace |
| **Medium** | Conta da marca | Artigo longo + hoplinks de afiliado |
| **RE-IA** | Repo privado | Pesquisa, scores, geração de `.md` |

---

## Próximos passos

1. Confirmar GitHub Pages ativo (Settings → Pages → GitHub Actions)
2. Configurar `.env` com paths do RE-IA (local)
3. Por artigo: sync → push → Medium → `medium_url` → sync → push ([guia](./manual/12-MEDIUM-PUBLISH.md))
4. Cadastrar `site_url` em marketplaces (`/about`, `/disclosure`, `/lab-notes/`)

---

## Documentação relacionada

| Doc | Conteúdo |
|-----|----------|
| [README.md](../README.md) | Entrada principal + deploy |
| [manual/12-MEDIUM-PUBLISH.md](./manual/12-MEDIUM-PUBLISH.md) | Publicar no Medium + sync |
| [manual/05-REIA-INTEGRATION.md](./manual/05-REIA-INTEGRATION.md) | Contrato RE-IA |
| [manual/11-PROJECT-STATUS.md](./manual/11-PROJECT-STATUS.md) | Status técnico |
