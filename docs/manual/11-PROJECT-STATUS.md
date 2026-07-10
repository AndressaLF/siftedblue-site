# 11 — Status do projeto

> Atualizado em 09/07/2026. Resumo executivo: [RESUMO-VIRTUAL.md](../RESUMO-VIRTUAL.md)

## Identidade configurada

Valores em `site.config.json` e `astro.config.mjs` (públicos por design — URL do site, Medium, contato FTC).

| Item | Campo / nota |
|------|----------------|
| Repositório GitHub | `SEU_USUARIO/siftedblue-site` |
| URL pública | `site_url` em `site.config.json` |
| Medium | `medium_base_url` |
| Contato | `contact_email` (exibido em `/contact`) |

## Stack (versões testadas)

```json
{
  "astro": "^5.7.10",
  "@astrojs/tailwind": "^6.0.2",
  "tailwindcss": "^3.4.17"
}
```

**Importante:** Astro 7 + `@astrojs/tailwind` v2 causam erro `postcss undefined`. Manter Astro 5 + integração v6.

## O que está pronto

- [x] Site Astro estático (4 categorias + páginas legais)
- [x] Lab Note seed para marketplace
- [x] `scripts/sync-from-reia.mjs` (inclui `medium_url` em Lab Notes manuais)
- [x] GitHub Actions deploy (`dist/` → Pages)
- [x] `npm run build` validado localmente
- [x] Manual completo (`docs/manual/`, incl. [12-MEDIUM-PUBLISH](./12-MEDIUM-PUBLISH.md))
- [x] `.gitkeep` nas pastas de conteúdo vazias
- [x] `public/og-default.svg`

## O que falta (operador)

- [ ] Confirmar site online após cada `git push` relevante
- [ ] `.env` local com paths do RE-IA (não commitar)
- [ ] Primeiro `npm run sync` com output RE-IA (quando houver `produce`)
- [ ] Fluxo Medium completo por artigo — ver [12-MEDIUM-PUBLISH.md](./12-MEDIUM-PUBLISH.md)

## Relação com RE-IA

| | RE-IA | siftedblue-site |
|---|-------|-----------------|
| **Tipo** | Python, privado | Astro, público |
| **Local** | Pasta na sua máquina | Este repositório |
| **Conexão** | Escreve em `output/` e `exports/` | Lê via `npm run sync` + `.env` |
| **Deploy** | Não tem site | GitHub Pages |

Detalhes: [05-REIA-INTEGRATION.md](./05-REIA-INTEGRATION.md)

## Correções aplicadas em 09/07/2026

1. **package.json** — downgrade Astro 7 → 5; upgrade `@astrojs/tailwind` 2 → 6
2. **Imports** — `src/components/CategoryIndex.astro`, `ArticlePage.astro`
3. **README** — fluxos HTML, manual de deploy, stack documentada
4. **Layout** — `og:image` apontando para `og-default.svg`
5. **Docs** — [12-MEDIUM-PUBLISH.md](./12-MEDIUM-PUBLISH.md); paths RE-IA só em `.env`

## Scripts npm disponíveis

| Script | Função |
|--------|--------|
| `npm run dev` | Servidor local |
| `npm run build` | Gera `dist/` |
| `npm run preview` | Serve `dist/` |
| `npm run sync` | Importa RE-IA + manifest |

Não existe `npm run fix`.

## Deploy — branch e pasta

| Pergunta | Resposta |
|----------|----------|
| Branch do código | `main` |
| Branch `gh-pages`? | **Não** — deploy via GitHub Actions |
| Pasta publicada | `dist/` (gerada no CI, não commitada) |
| Workflow | `.github/workflows/deploy.yml` |
