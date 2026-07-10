# 06 — Workflow do operador

Fluxo ponta a ponta, do research à publicação.

## 1. Descobrir oportunidade (RE-IA)

```bash
python -m modules.opportunity_finder.cli run-week --vertical digital
```

## 2. Exportar scores

```bash
python -m modules.opportunity_finder.cli export --id <ID>
```

## 3. Gerar artigo

```bash
python -m modules.digital_affiliate.cli produce --id <ID>
```

Verifique em `modules/digital_affiliate/output/`:

- `{slug}.md`
- `{slug}.meta.json`

Opcional: adicione `"category": "blueprints"` ou `"signals"` no meta.

## 4. Sync no site

```bash
cd siftedblue-site
npm run sync
```

Revise `src/data/content_manifest.json` e arquivos em `src/content/`.

## 5. Preview local

```bash
npm run dev
```

Abra `http://localhost:4321/siftedblue-site/`

## 6. Publicar no Medium

- Importe ou cole o `.md` completo
- Hoplinks do `affiliate_url` no artigo Medium
- Copie URL do post publicado

## 7. Atualizar medium_url

Adicione `medium_url` no `.meta.json` do RE-IA (ou re-sync após editar meta copiado) e rode `npm run sync` de novo.

## 8. Build e deploy

```bash
npm run build
git add .
git commit -m "sync: new verdict ..."
git push
```

GitHub Actions publica em GitHub Pages (ver 08-DEPLOY).

## 9. Marketplace

Cadastre a URL estável:

`https://YOUR_GITHUB_USER.github.io/siftedblue-site`

Páginas que revisores costumam checar: `/about`, `/disclosure`, `/contact`, `/lab-notes/`.

## Checklist rápido por artigo

- [ ] FTC no topo do `.md`
- [ ] Duas limitações honestas
- [ ] `category` correto
- [ ] Sync executado
- [ ] Medium publicado
- [ ] `medium_url` atualizado
- [ ] Build sem erros
