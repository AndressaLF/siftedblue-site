# 12 — Publicar no Medium e sincronizar com o site

Guia passo a passo para publicar um artigo no Medium e atualizar **todas as outras fontes** (manifest, site, deploy). Use sempre na ordem abaixo.

## O que acontece em cada canal

| Canal | Papel | O que o leitor vê |
|-------|-------|-------------------|
| **Medium** | Artigo completo + hoplinks de afiliado | Texto longo, disclosure, links de compra |
| **GitHub Pages (site)** | Arquivo oficial, resumo, FTC, legal | Excerpt + CTA *Read full story on Medium* |
| **RE-IA / meta** | Metadados da publicação | `medium_url`, `affiliate_url`, categoria |

O site **não** duplica o artigo inteiro — ele envia tráfego para o Medium via `MediumCta`.

```
RE-IA produce (ou Lab Note manual)
        ↓
   npm run sync  →  src/content/ + content_manifest.json
        ↓
   git push  →  GitHub Pages (resumo online)
        ↓
   Publicar no Medium (manual)
        ↓
   medium_url no .meta.json  →  npm run sync  →  git push
        ↓
   Site exibe botão para o post no Medium
```

---

## Pré-requisitos

Antes de publicar no Medium, confira:

- [ ] Artigo existe em `src/content/{categoria}/{slug}.md` (via sync ou escrito à mão)
- [ ] `npm run build` passa sem erros
- [ ] Perfil Medium configurado (bio ≤ 160 caracteres, foto, handle em `site.config.json`)
- [ ] Site já no ar (ou pelo menos pronto para `git push` após o sync)

---

## Fase A — Site pronto (antes do Medium)

### A1 · Gerar ou revisar o `.md`

**Artigo do RE-IA:**

```bash
# No RE-IA
python -m modules.digital_affiliate.cli produce --id <ID>
```

**Lab Note manual:** edite diretamente `src/content/lab-notes/{slug}.md`.

### A2 · Sync no site

```bash
cd siftedblue-site
npm run sync
npm run build
```

Revise:

- `src/content/{categoria}/{slug}.md` — corpo do artigo
- `src/data/content_manifest.json` — entrada com `slug`, `title`, `excerpt`

### A3 · Deploy do resumo (primeira vez ou artigo novo)

```bash
git add src/content/ src/data/content_manifest.json
git commit -m "sync: add {slug}"
git push
```

Aguarde o workflow **Deploy to GitHub Pages** (Actions → ✓ verde).

**URL do artigo no site:**

```
https://SEU_USUARIO.github.io/siftedblue-site/{categoria}/{slug}
```

Substitua `SEU_USUARIO` pelo login do GitHub configurado em `site.config.json`.

---

## Fase B — Publicar no Medium

### B1 · Criar o post

1. Abra [medium.com/new-story](https://medium.com/new-story)
2. **Import** (se o Medium aceitar o `.md`) **ou** cole o conteúdo de `src/content/{categoria}/{slug}.md`
3. Remova ou adapte links internos do site (`/contact` → URL absoluta do GitHub Pages, se necessário)
4. Mantenha o **FTC Disclosure** no topo (obrigatório em artigos monetizados)

### B2 · Hoplinks e disclosure (artigos monetizados)

| Item | Onde |
|------|------|
| Disclosure FTC | Topo do artigo Medium |
| `affiliate_url` | No corpo do artigo (botão ou link de texto) |
| Link para o site | Rodapé — ver modelo abaixo |

**Rodapé sugerido (copiar e adaptar):**

```markdown
---
*Full archive and legal pages: [SiftedBlue on GitHub Pages](https://SEU_USUARIO.github.io/siftedblue-site)*
```

### B3 · Topics (tags) no Medium

Adicione até **5 Topics** que ajudem leitores a encontrar o post. Exemplo para a rubrica de scoring:

| Topic |
|-------|
| Affiliate Marketing |
| Entrepreneurship |
| Technology |
| Marketing |
| Startup |

### B4 · Publicar e copiar a URL

1. Clique **Publish**
2. Copie a URL canônica do post (ex.: `https://medium.com/@handle/slug-hash`)
3. Guarde essa URL — ela vai no `medium_url`

---

## Fase C — Atualizar as outras fontes

Depois de publicar no Medium, **não pare no Medium**. O site só mostra o botão correto quando `medium_url` está no meta e o manifest foi regenerado.

### C1 · Onde colocar o `medium_url`

| Origem do artigo | Arquivo para editar |
|------------------|---------------------|
| **RE-IA** (`produce`) | `{REIA_ROOT}/modules/digital_affiliate/output/{slug}.meta.json` |
| **Lab Note manual** | `src/content/lab-notes/{slug}.meta.json` |
| **Outro manual** (futuro) | `src/content/{categoria}/{slug}.meta.json` |

**Exemplo de `.meta.json`:**

```json
{
  "category": "lab-notes",
  "medium_url": "https://medium.com/@seu_handle/como-seu-post-abc123"
}
```

Para artigos do RE-IA com afiliado, o meta já pode ter `affiliate_url`, `platform`, `opportunity_id` — só **adicione** ou atualize `medium_url`.

### C2 · Sync de novo

```bash
npm run sync
```

O script:

1. Lê `medium_url` do `.meta.json`
2. Define `published_on_medium: true` no manifest
3. Preserva Lab Notes manuais com meta local

### C3 · Conferir o manifest

Abra `src/data/content_manifest.json` e verifique o item:

```json
{
  "slug": "seu-slug",
  "medium_url": "https://medium.com/@handle/...",
  "published_on_medium": true
}
```

**Não edite o manifest à mão** em rotina — use o sync. Edição manual só em emergência.

### C4 · Build, commit e deploy

```bash
npm run build
git add src/content/ src/data/content_manifest.json
git commit -m "sync: link {slug} to Medium"
git push
```

### C5 · Validar no ar

| Onde | O que testar |
|------|----------------|
| Site | `/{categoria}/{slug}` — botão *Read full story on Medium* abre o post certo |
| Medium | Rodapé com link para o GitHub Pages |
| Perfil Medium | Post visível; opcional: fixar no perfil se for conteúdo âncora |

---

## Checklist completo por artigo

### Antes do Medium

- [ ] FTC no topo do `.md`
- [ ] Pelo menos duas limitações honestas (artigos monetizados)
- [ ] `category` correta no meta ou frontmatter
- [ ] `npm run sync` executado
- [ ] `npm run build` sem erros
- [ ] `git push` — resumo visível no site

### No Medium

- [ ] Artigo completo publicado
- [ ] Hoplinks no corpo (se monetizado)
- [ ] Até 5 Topics relevantes
- [ ] Link de volta para o site no rodapé
- [ ] URL do post copiada

### Depois do Medium

- [ ] `medium_url` salvo no `.meta.json` correto
- [ ] `npm run sync` executado de novo
- [ ] `published_on_medium: true` no manifest
- [ ] `git push` — CTA no site atualizado
- [ ] Teste manual do botão Medium no artigo do site

---

## Perfil Medium (uma vez)

| Campo | Onde configurar | Notas |
|-------|-----------------|-------|
| Bio | Settings → Profile | Máx. **160 caracteres**; referência em `site.config.json` → `medium_bio` (uso local, não exibido no site) |
| Foto | Profile | Aumenta confiança em revisões de marketplace |
| Handle | Account | Deve bater com `medium_handle` / `medium_base_url` em `site.config.json` |
| Primeiro post | Publications | Lab Note de metodologia é bom candidato para fixar no perfil |

---

## O que **não** commitar no GitHub

| Item | Motivo |
|------|--------|
| `.env` | Paths locais do RE-IA na sua máquina |
| `site.config.local.json` | Overrides pessoais (ver `.gitignore`) |
| API keys, `GEMINI_API_KEY`, `local_cache.db` | Segredos do RE-IA |
| Exports de sessão do Cursor | Podem conter paths e dados da máquina |

Paths do RE-IA ficam **somente** no `.env` local (copie de `.env.example`). O `site.config.json` versionado usa `reia.content_dir: null` — o sync lê o `.env`.

---

## Referências

- [06-WORKFLOW.md](./06-WORKFLOW.md) — fluxo geral do operador
- [07-MEDIUM-AND-CARRD.md](./07-MEDIUM-AND-CARRD.md) — Medium vs site vs Carrd
- [10-CONTENT-CONTRACT.md](./10-CONTENT-CONTRACT.md) — campos do manifest (`medium_url`, `published_on_medium`)
- [05-REIA-INTEGRATION.md](./05-REIA-INTEGRATION.md) — contrato `.meta.json` do RE-IA
