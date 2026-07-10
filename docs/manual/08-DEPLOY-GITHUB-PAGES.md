# 08 — Deploy GitHub Pages

## Configuração do projeto

| Item | Valor |
|------|-------|
| Repositório | `siftedblue-site` (nome recomendado) |
| URL | `https://SEU_USUARIO.github.io/siftedblue-site/` |
| Branch do código | `main` |
| Pasta publicada | `dist/` (via GitHub Actions — **não** commitar) |
| Branch `gh-pages` | **Não usada** |

Substitua `SEU_USUARIO` pelo login GitHub em `site.config.json` e `astro.config.mjs`.

## Pré-requisitos

- Node.js 20+
- `npm run build` sem erros localmente
- Repositório público no GitHub

## Config Astro (`astro.config.mjs`)

```js
const siteUrl = 'https://SEU_USUARIO.github.io';
const base = '/siftedblue-site';
```

`base` deve coincidir com o nome do repositório.

## Stack para o CI

O workflow usa as mesmas versões do `package.json`:

- Astro `^5.7.10`
- `@astrojs/tailwind` `^6.0.2`
- Tailwind `^3.4.17`

## GitHub Actions (já no repo)

Arquivo: `.github/workflows/deploy.yml`

- Dispara em push na `main`
- Roda `npm ci` + `npm run build`
- Publica conteúdo de `dist/` no GitHub Pages

Não é necessário criar branch `gh-pages` nem commitar `dist/`.

## Habilitar Pages (uma vez)

1. Repositório → **Settings** → **Pages**
2. **Build and deployment → Source** → **GitHub Actions**
3. Push na `main` → aguardar ✓ em **Actions**

## Build local

```bash
npm install
npm run build    # gera dist/
npm run preview  # testa dist/ localmente
```

## Domínio custom (opcional)

1. `public/CNAME` com seu domínio
2. DNS no registrador
3. Atualizar `site_url` em `site.config.json`
4. `base: '/'` se usar apex domain

## Troubleshooting

| Problema | Solução |
|----------|---------|
| CSS 404 | `base: '/siftedblue-site'` em `astro.config.mjs` |
| Rotas 404 | Acessar URL com `/siftedblue-site/` |
| Build falha no Actions | Reproduzir com `npm run build` local; ver logs |
| `postcss` undefined | Não usar Astro 7 + tailwind v2 — ver [11-PROJECT-STATUS.md](./11-PROJECT-STATUS.md) |
| Manifest vazio | Rodar `npm run sync`; Lab Note seed deve existir |

Guia passo a passo no [README.md](../../README.md#deploy--manual-completo-do-zero-ao-site-online).
