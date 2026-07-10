# 08 — Deploy GitHub Pages

## Pré-requisitos

- Repositório GitHub: `siftedblue-site` (ou nome do seu usuário)
- Node.js 20+
- `site.config.json` com `site_url` correto

## Config Astro

Em `astro.config.mjs`:

```js
site: 'https://YOUR_GITHUB_USER.github.io',
base: '/siftedblue-site',
```

Se o repo for `USERNAME.github.io` (user site), use `base: '/'`.

## GitHub Actions (recomendado)

Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

## Habilitar Pages no GitHub

1. Settings → Pages
2. Source: **GitHub Actions**
3. Após primeiro push na `main`, URL: `https://USER.github.io/siftedblue-site/`

## Build local

```bash
npm install
npm run build
npm run preview
```

Saída em `dist/`.

## Domínio custom (opcional)

1. Adicione `CNAME` em `public/CNAME` com seu domínio
2. Configure DNS no registrador
3. Atualize `site_url` em `site.config.json`
4. Ajuste `base` para `/` se usar apex domain

## Troubleshooting

| Problema | Solução |
|----------|---------|
| CSS 404 | Verifique `base` no astro.config |
| Rotas 404 | GitHub Pages precisa de `trailingSlash` — Astro default ok |
| Manifest vazio | Rode `npm run sync`; Lab Note seed deve existir |
