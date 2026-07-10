# 06 — Workflow do operador

Fluxo ponta a ponta, do research à publicação.

> **Publicar no Medium (detalhado):** [12-MEDIUM-PUBLISH.md](./12-MEDIUM-PUBLISH.md)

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

Configure paths do RE-IA no `.env` (não commite). Ver [05-REIA-INTEGRATION.md](./05-REIA-INTEGRATION.md).

## 5. Preview local

```bash
npm run dev
```

Abra `http://localhost:4321/siftedblue-site/`

## 6. Deploy do resumo no site

```bash
npm run build
git add .
git commit -m "sync: new content"
git push
```

GitHub Actions publica em GitHub Pages (ver [08-DEPLOY-GITHUB-PAGES.md](./08-DEPLOY-GITHUB-PAGES.md)).

## 7. Publicar no Medium

Siga o guia **[12-MEDIUM-PUBLISH.md](./12-MEDIUM-PUBLISH.md)** — Fases B e C.

Resumo:

1. Cole ou importe o `.md` completo no Medium
2. Hoplinks do `affiliate_url` no artigo (se monetizado)
3. FTC no topo; até 5 Topics; link de volta para o site no rodapé
4. Publique e copie a URL do post

## 8. Atualizar `medium_url` e sincronizar

| Origem | Onde editar |
|--------|-------------|
| RE-IA | `output/{slug}.meta.json` |
| Lab Note manual | `src/content/lab-notes/{slug}.meta.json` |

```json
{
  "medium_url": "https://medium.com/@handle/seu-post-id"
}
```

Depois:

```bash
npm run sync
npm run build
git add .
git commit -m "sync: link slug to Medium"
git push
```

## 9. Marketplace

Cadastre a URL estável:

`https://SEU_USUARIO.github.io/siftedblue-site`

Páginas que revisores costumam checar: `/about`, `/disclosure`, `/contact`, `/lab-notes/`.

## Checklist rápido por artigo

- [ ] FTC no topo do `.md`
- [ ] Duas limitações honestas (monetizado)
- [ ] `category` correto
- [ ] Sync + push — resumo no site
- [ ] Medium publicado (artigo completo)
- [ ] `medium_url` no `.meta.json`
- [ ] Sync + push — CTA Medium no site
- [ ] Build sem erros
