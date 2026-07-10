# 🔵 SiftedBlue

> *Filter the noise. Commit with clarity.*

Site editorial estático em inglês (EN-US) para compradores de SaaS, produtos digitais e tecnologia. Resumos e páginas legais ficam aqui; artigos completos e hoplinks, no Medium.

📑 **Sumário**

| Tópico | Seção |
|--------|-------|
| Contexto | [Visão geral](#visão-geral) · [Conexão RE-IA](#conexão-com-o-re-ia) · [Fluxos](#fluxos) |
| Técnico | [Stack](#stack) · [Resumo virtual](docs/RESUMO-VIRTUAL.md) |
| Publicação | [**Deploy**](#deploy--manual-completo-do-zero-ao-site-online) · [**Medium + sync**](./docs/manual/12-MEDIUM-PUBLISH.md) · [Operação contínua](#operação-contínua) |
| Referência | [Comandos](#comandos) · [Troubleshooting](#troubleshooting) · [Marketplace](#marketplace) |
| Docs | [Manual oficial](#manual-oficial) · [Segurança](#segurança) |

---

## Visão geral

**SiftedBlue** peneira hype de mercado e publica o que passa em critérios claros — refund, use case e limitações honestas. Este repositório é o site oficial (Astro estático, $0).

| Papel | Onde |
|-------|------|
| Site (este repo) | Arquivo editorial, resumos, About/Disclosure/Privacy |
| [Medium](https://medium.com) | Artigo completo + hoplinks de afiliado |
| [Carrd](https://carrd.co) | URL temporária se marketplace pedir link antes do deploy ([guia](./docs/manual/09-DEPLOY-CARRD.md)) |
| RE-IA (Python, privado) | Gera `.md` + `.meta.json` — sync via pasta compartilhada |

Manual completo: [docs/manual/README.md](./docs/manual/README.md) · Resumo e status: [docs/RESUMO-VIRTUAL.md](./docs/RESUMO-VIRTUAL.md)

---

## Conexão com o RE-IA

Dois projetos no mesmo drive, **sem API** — o site lê arquivos que o RE-IA grava no disco.

| Projeto | Pasta | Papel |
|---------|-------|-------|
| **RE-IA** (Python, privado) | Pasta local do RE-IA (não versionada) | Pesquisa, `produce`, scores |
| **siftedblue-site** (este repo) | Clone deste repositório | Site público, sync, GitHub Pages |

```
RE-IA produce  →  output/*.md + *.meta.json
                        ↓
                 npm run sync  →  src/content/
                        ↓
                 git push  →  GitHub Pages (resumo + legal)

Mesmo .md  →  Medium (artigo completo + hoplinks) — manual
```

| RE-IA escreve em | Site copia para |
|------------------|-----------------|
| `modules/digital_affiliate/output/` | `src/content/{categoria}/` |
| `storage/exports/{id}.json` | `content_manifest.json` (scores) |

```bash
# RE-IA
python -m modules.digital_affiliate.cli produce --id <ID>

# Site
npm run sync && npm run build && git push
```

Detalhes: [docs/RESUMO-VIRTUAL.md](./docs/RESUMO-VIRTUAL.md) · [05-REIA-INTEGRATION.md](./docs/manual/05-REIA-INTEGRATION.md)

---

## Fluxos

<table>
<tr>
<td align="center" width="25%" bgcolor="#dbeafe"><b>🔵 Site</b><br/><sub>Astro · GitHub Pages</sub></td>
<td align="center" width="25%" bgcolor="#fef3c7"><b>📝 Medium</b><br/><sub>Artigo + hoplinks</sub></td>
<td align="center" width="25%" bgcolor="#ecfdf5"><b>🧪 RE-IA</b><br/><sub>Produce · export</sub></td>
<td align="center" width="25%" bgcolor="#f3e8ff"><b>⚡ Carrd</b><br/><sub>URL temporária</sub></td>
</tr>
</table>

<sub>Diagramas em <b>HTML</b> — carregam no preview do Cursor/VS Code e no GitHub, sem extensão Mermaid.</sub>

---

### 1 · Ecossistema — quem faz o quê

<table>
<tr>
<td width="50%" valign="top">

**Público acessa**
| Canal | Entrega |
|-------|---------|
| 🔵 GitHub Pages | Resumo, categorias, legal |
| 📝 Medium | Review completo |
| ⚡ Carrd | Landing mínima (opcional) |

</td>
<td width="50%" valign="top">

**Você opera**
| Ferramenta | Ação |
|------------|------|
| 🧪 RE-IA | `produce` → `.md` |
| 🔵 Astro | `npm run sync` → `git push` |
| 📝 Medium | Publica o `.md` manualmente |

</td>
</tr>
</table>

<table width="100%">
<tr>
<td colspan="3" align="center" bgcolor="#f8fafc"><b>👤 PÚBLICO</b> — Leitor · Marketplace</td>
</tr>
<tr>
<td align="center" width="33%">⬇️</td>
<td align="center" width="33%">⬇️</td>
<td align="center" width="33%">⬇️</td>
</tr>
<tr>
<td align="center" bgcolor="#dbeafe" width="33%"><b>🔵 GitHub Pages</b><br/><sub>resumo · FTC · arquivo</sub></td>
<td align="center" bgcolor="#fef3c7" width="33%"><b>📝 Medium</b><br/><sub>artigo longo · hoplinks</sub></td>
<td align="center" bgcolor="#f3e8ff" width="33%"><b>⚡ Carrd</b><br/><sub>fallback rápido</sub></td>
</tr>
<tr>
<td align="center">⬆️ <sub>git push · CI</sub></td>
<td align="center">⬆️ <sub>você publica o .md</sub></td>
<td align="center">—</td>
</tr>
<tr>
<td colspan="3" align="center" bgcolor="#ecfdf5"><b>🔒 SEU PIPELINE</b></td>
</tr>
<tr>
<td align="center" bgcolor="#ecfdf5" width="33%"><b>🧪 RE-IA</b><br/><sub>produce</sub></td>
<td align="center" width="33%">➡️ <b>sync</b> ➡️</td>
<td align="center" bgcolor="#ecfdf5" width="33%"><b>🔵 Astro</b><br/><sub>build estático</sub></td>
</tr>
</table>

---

### 2 · Armazenamento — sem banco de dados

> Publicações da semana passada ficam em **arquivos no Git** — o histórico do repositório é o arquivo.

<table>
<tr>
<td align="center" bgcolor="#ecfdf5" width="33%"><b>🧪 RE-IA</b><br/><code>output/</code><br/><code>exports/</code></td>
<td align="center" width="33%">➡️ <b>sync</b> ➡️</td>
<td align="center" bgcolor="#dbeafe" width="33%"><b>🔵 Git</b><br/><code>src/content/</code><br/><code>manifest.json</code></td>
</tr>
<tr>
<td colspan="3" align="center" bgcolor="#f8fafc">⬇️ <b>build</b> ⬇️ &nbsp;&nbsp; 🔵 <b>GitHub Pages</b> &nbsp;·&nbsp; 📝 <b>Medium</b> (artigo completo)</td>
</tr>
</table>

<table width="100%">
<tr>
<td align="center" bgcolor="#ecfdf5" width="22%"><b>🧪 RE-IA</b><br/><code>produce</code><br/>↓<br/><code>slug.md</code><br/><code>slug.meta.json</code><br/><code>id.json</code></td>
<td align="center" width="10%">➡️<br/><b>sync</b><br/>➡️</td>
<td align="center" bgcolor="#dbeafe" width="22%"><b>🔵 Git</b><br/><code>src/content/</code><br/><code>manifest.json</code></td>
<td align="center" width="10%">➡️<br/><b>push</b><br/>➡️</td>
<td align="center" bgcolor="#f1f5f9" width="22%"><b>🌐 GitHub Pages</b><br/><code>/categoria/slug</code></td>
</tr>
<tr>
<td colspan="5" align="center" bgcolor="#fef3c7">📝 <b>Medium</b> (manual) ← mesmo <code>slug.md</code> · artigo completo + hoplinks</td>
</tr>
</table>

---

| Camada | Onde | Persiste |
|--------|------|----------|
| 🧪 Origem | `RE-IA/.../output/` | `.md` + `.meta.json` |
| 🔵 Site | `src/content/{categoria}/` | Versionado no Git |
| 📋 Índice | `src/data/content_manifest.json` | Gerado pelo sync |
| 📝 Long-form | Medium | Artigo + afiliado |

---

### 3 · Deploy — visão geral

> **Manual passo a passo (texto completo):** [Deploy — manual completo](#deploy--manual-completo-do-zero-ao-site-online)

O deploy transforma os arquivos deste repositório em um site público gratuito no GitHub Pages. Você faz o trabalho **uma vez** no computador; depois disso, cada `git push` atualiza o site automaticamente.

<table>
<tr>
<td align="center" bgcolor="#f1f5f9" width="33%"><b>FASE 1</b><br/>Preparar<br/><sub>etapas 0–4 · seu PC</sub></td>
<td align="center" bgcolor="#dbeafe" width="33%"><b>FASE 2</b><br/>Publicar<br/><sub>etapas 5–7 · GitHub</sub></td>
<td align="center" bgcolor="#dcfce7" width="33%"><b>FASE 3</b><br/>Live<br/><sub>etapa 8 · validar</sub></td>
</tr>
</table>

<table width="100%">
<tr>
<td align="center" valign="top" width="33%" bgcolor="#f1f5f9">
<b>FASE 1 · PREPARAR</b><br/><br/>
<b>0</b> Node + Git<br/>↓<br/>
<b>1</b> Config<br/>↓<br/>
<b>2</b> npm install<br/>↓<br/>
<b>3</b> npm run dev<br/>↓<br/>
<b>4</b> npm run build
</td>
<td align="center" valign="top" width="33%" bgcolor="#dbeafe">
<b>FASE 2 · PUBLICAR</b><br/><br/>
<b>5</b> Repo GitHub<br/>↓<br/>
<b>6</b> git push<br/>↓<br/>
<b>7</b> Pages ON
</td>
<td align="center" valign="top" width="33%" bgcolor="#dcfce7">
<b>FASE 3 · LIVE</b><br/><br/>
<b>8</b> ✅ Site online<br/><br/>
<code>github.io/siftedblue-site</code>
</td>
</tr>
<tr>
<td align="center">build OK ➡️</td>
<td align="center">CI ✓ ➡️</td>
<td align="center">validar URL</td>
</tr>
</table>

| Etapa | Ação | Detalhe |
|-------|------|---------|
| 0–4 | Preparar | [FASE 1 do manual](#fase-1--preparar-no-seu-computador) |
| 5–7 | Publicar | [FASE 2 do manual](#fase-2--publicar-no-github) |
| 8 | Live | [FASE 3 do manual](#fase-3--confirmar-que-está-online) |

---

### 4 · Operação — nova publicação na semana

<table>
<tr>
<td align="center" bgcolor="#ecfdf5" width="50%"><b>Pipeline automático</b><br/>RE-IA → sync → push → site</td>
<td align="center" bgcolor="#fef3c7" width="50%"><b>Pipeline manual</b><br/>Medium → medium_url → sync</td>
</tr>
</table>

**Pipeline automático (site)**

| # | De | Para | Ação |
|---|-----|------|------|
| 1 | RE-IA | sync | `produce` → `.md` + `.meta.json` |
| 2 | sync | Git | `npm run sync` → `src/content/` + manifest |
| 3 | Git | GitHub Pages | `git push` → Actions build |
| 4 | — | Site | Resumo + CTA exibidos online |

**Pipeline manual (Medium)** — detalhes em [12-MEDIUM-PUBLISH.md](./docs/manual/12-MEDIUM-PUBLISH.md)

| # | De | Para | Ação |
|---|-----|------|------|
| 1 | Site | GitHub Pages | `sync` + `push` — resumo online |
| 2 | `.md` | Medium | Publicar completo + hoplinks + Topics |
| 3 | Medium | `.meta.json` | Colar `medium_url` |
| 4 | meta | Site | `npm run sync` → `git push` — CTA Medium |

<table width="100%">
<tr>
<td align="center" bgcolor="#ecfdf5" width="50%">
<b>Automático</b><br/>
produce ➡️ sync ➡️ push ➡️ <b>Site ✓</b>
</td>
<td align="center" bgcolor="#fef3c7" width="50%">
<b>Manual</b><br/>
Medium ➡️ medium_url ➡️ sync + push
</td>
</tr>
</table>

---

## Categorias editoriais

Cada publicação pertence a **uma** categoria. Rotas: `/blueprints`, `/the-verdict`, `/signals`, `/lab-notes`.

| Categoria | Conteúdo |
|-----------|----------|
| **Blueprints** | Guias "Best" e listas de compra |
| **The Verdict** | Reviews profundos e comparativos A vs B |
| **Signals** | Tendências antes do mainstream |
| **Lab Notes** | Metodologia e transparência (ex.: rubrica de scoring) |

---

## Stack

Site 100% estático — sem banco, backend ou CMS pago.

| Ferramenta | Versão | Função |
|------------|--------|--------|
| [Astro](https://astro.build) | ^5.7.10 | HTML estático |
| [@astrojs/tailwind](https://docs.astro.build/en/guides/integrations-guide/tailwind/) | ^6.0.2 | Integração Tailwind |
| [Tailwind CSS](https://tailwindcss.com) | ^3.4.17 | Estilo mobile-first |
| Node.js | 20+ | Build local e CI |
| Markdown + manifest | — | Conteúdo editorial |
| [GitHub Pages](https://pages.github.com) | — | Hospedagem (`dist/` via Actions) |
| `sync-from-reia.mjs` | — | Ponte com RE-IA |

Status e versões: [docs/manual/11-PROJECT-STATUS.md](./docs/manual/11-PROJECT-STATUS.md)

---

## Deploy — manual completo (do zero ao site online)

Este guia assume que você **nunca publicou** este projeto. Siga na ordem. Não pule a validação local (Passos 3 e 4) — se o build falhar no seu PC, também falhará no GitHub.

**Navegação rápida**

| Fase | Passos | Link |
|------|--------|------|
| Preparar (seu PC) | 0–4 | [FASE 1](#fase-1--preparar-no-seu-computador) |
| Publicar (GitHub) | 5–7 | [FASE 2](#fase-2--publicar-no-github) |
| Validar (online) | 8 | [FASE 3](#fase-3--confirmar-que-está-online) |
| Depois | — | [Pós-deploy](#depois-do-primeiro-deploy) · [Problemas](#problemas-comuns-no-deploy) |

### Resultado final

Ao concluir, qualquer pessoa poderá acessar:

```
https://SEU_USUARIO.github.io/siftedblue-site/
```

Substitua `SEU_USUARIO` pelo seu login do GitHub (ex.: `andressa` → `https://andressa.github.io/siftedblue-site/`).

### O que é o deploy, em uma frase

O Astro **compila** os arquivos do projeto em HTML estático (pasta `dist/`). O GitHub **hospeda** essa pasta de graça no GitHub Pages. O arquivo `.github/workflows/deploy.yml` **automatiza** isso a cada `git push`.

### Checklist antes de começar

| Item | Como verificar | Se não tiver |
|------|----------------|--------------|
| Node.js 20+ | `node -v` no terminal | Instale em [nodejs.org](https://nodejs.org) e reinicie o terminal |
| npm | `npm -v` | Vem com o Node.js |
| Git | `git --version` | Instale em [git-scm.com](https://git-scm.com) |
| Conta GitHub | Login em [github.com](https://github.com) | Crie conta gratuita |
| Pasta do projeto | Você está em `siftedblue-site/` | Abra esta pasta no terminal |

> **Não precisa** do RE-IA, Medium ou Carrd para o primeiro deploy. O site já inclui 1 Lab Note para não ficar vazio.

---

### FASE 1 — Preparar no seu computador

#### Passo 0 · Abrir o terminal na pasta do projeto

**Windows (PowerShell):**

```powershell
cd caminho\para\siftedblue-site
```

**O que esperar:** o prompt mostra o caminho da pasta. Todos os comandos abaixo rodam aqui.

---

#### Passo 1 · Configurar URLs e identidade do site

**Por quê:** o Astro precisa saber seu usuário GitHub para gerar links corretos. Sem isso, CSS e páginas podem quebrar online.

**1.1 — Edite `site.config.json`** (na raiz do projeto):

```json
{
  "site_url": "https://SEU_USUARIO.github.io/siftedblue-site",
  "medium_handle": "seu_handle_medium",
  "medium_base_url": "https://medium.com/@seu_handle_medium",
  "contact_email": "seu-email-de-contato@exemplo.com"
}
```

| Campo | O que colocar | Exemplo |
|-------|---------------|---------|
| `site_url` | URL pública final do site | `https://andressa.github.io/siftedblue-site` |
| `medium_handle` | Seu @ no Medium (sem @) | `andressa_writes` |
| `medium_base_url` | URL do perfil Medium | `https://medium.com/@andressa_writes` |
| `contact_email` | E-mail de contato/FTC (público no site) | `contato@sua-marca.com` |

**1.2 — Edite `astro.config.mjs`** (na raiz do projeto):

```js
const siteUrl = 'https://SEU_USUARIO.github.io';  // ← seu login GitHub
const base = '/siftedblue-site';                   // ← nome do repositório
```

| Regra | Detalhe |
|-------|---------|
| `siteUrl` | `https://LOGIN.github.io` — **sem** `/siftedblue-site` no final |
| `base` | Deve ser **igual** ao nome do repositório que você vai criar no GitHub |
| Repo com outro nome? | Se criar `meu-blog`, mude `base` para `'/meu-blog'` e `site_url` também |

**1.3 — RE-IA (opcional, pode pular agora):**

```powershell
copy .env.example .env
```

Edite `.env` só se já tiver o RE-IA rodando. **Nunca** commite o `.env`.

**Como saber que está certo:** `SEU_USUARIO` é o mesmo em `site.config.json` e `astro.config.mjs`.

---

#### Passo 2 · Instalar dependências

```powershell
npm install
```

| | |
|---|---|
| **O que faz** | Baixa Astro, Tailwind e pacotes do `package.json` |
| **Quanto tempo** | 1–3 minutos na primeira vez |
| **Sucesso** | Termina sem `ERR!`; pasta `node_modules/` aparece |
| **Erro comum** | `npm não é reconhecido` → instale Node.js e reinicie o terminal |

---

#### Passo 3 · Ver o site no navegador (modo desenvolvimento)

```powershell
npm run dev
```

| | |
|---|---|
| **O que faz** | Sobe servidor local com recarga automática ao editar arquivos |
| **Abra no navegador** | [http://localhost:4321/siftedblue-site/](http://localhost:4321/siftedblue-site/) |
| **Para parar** | `Ctrl + C` no terminal |

**Confira estas páginas:**

| Página | URL local | O que deve aparecer |
|--------|-----------|---------------------|
| Home | `/siftedblue-site/` | Slogan + 4 categorias |
| About | `/siftedblue-site/about` | Página About |
| Lab Note | `/siftedblue-site/lab-notes/how-we-score-affiliate-offers-2026` | Artigo sobre rubrica |
| Disclosure | `/siftedblue-site/disclosure` | Texto FTC |

Se alguma página der erro aqui, **corrija antes de continuar** — não adianta publicar no GitHub.

---

#### Passo 4 · Simular o build de produção

Pare o `npm run dev` (`Ctrl + C`) e rode:

```powershell
npm run build
```

| | |
|---|---|
| **O que faz** | Gera a pasta `dist/` — mesmo output que vai para o GitHub Pages |
| **Sucesso** | Última linha algo como `Complete!` sem erros vermelhos |
| **Opcional** | `npm run preview` → abre `dist/` no navegador para conferir |

> **Importante:** o GitHub Actions roda `npm run build`. Se falhar aqui, falhará online. Resolva localmente primeiro.

**Fim da Fase 1** — seu site funciona no PC. Próximo: enviar para o GitHub.

---

### FASE 2 — Publicar no GitHub

#### Passo 5 · Criar o repositório no GitHub

1. Abra [github.com/new](https://github.com/new)
2. Preencha:

| Campo | Valor |
|-------|-------|
| Repository name | `siftedblue-site` (recomendado — combina com `base` no Astro) |
| Visibility | **Public** (obrigatório para Pages gratuito) |
| Add README | **Desmarcado** — o projeto já tem README |
| .gitignore | Nenhum |
| License | Opcional |

3. Clique **Create repository**
4. Na tela seguinte, **copie a URL** do repositório (ex.: `https://github.com/andressa/siftedblue-site.git`)

---

#### Passo 6 · Enviar o código (primeiro push)

No terminal, ainda na pasta do projeto:

```powershell
git init
git add .
git commit -m "feat: bootstrap SiftedBlue site"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/siftedblue-site.git
git push -u origin main
```

Substitua `SEU_USUARIO` pelo seu login.

| Etapa | O que acontece |
|-------|----------------|
| `git init` | Inicia controle de versão nesta pasta |
| `git add .` | Prepara todos os arquivos (`.env` é ignorado pelo `.gitignore`) |
| `git commit` | Cria o primeiro snapshot |
| `git push` | Envia para o GitHub — pode pedir login ou token |

**Primeiro push no GitHub?** O site pode pedir autenticação. Use [Personal Access Token](https://github.com/settings/tokens) como senha, ou o GitHub Desktop.

**Sucesso:** no GitHub, ao atualizar a página do repositório, você vê os arquivos (`src/`, `package.json`, etc.).

---

#### Passo 7 · Ativar o GitHub Pages

O arquivo `.github/workflows/deploy.yml` **já está no projeto**, mas o Pages precisa ser habilitado manualmente **uma vez**:

1. No GitHub, abra o repositório `siftedblue-site`
2. Clique **Settings** (engrenagem)
3. Menu lateral → **Pages**
4. Em **Build and deployment → Source**, escolha **GitHub Actions**
5. Salve (se houver botão Save)

**O que acontece agora:** o push do Passo 6 (ou qualquer push futuro na `main`) dispara o workflow "Deploy to GitHub Pages".

**Acompanhar o deploy:**

1. Aba **Actions** no repositório
2. Clique no workflow em execução
3. Aguarde ✓ verde em **build** e **deploy** (1–3 minutos)

| Status | Significado |
|--------|-------------|
| 🟡 Amarelo | Em andamento — aguarde |
| ✅ Verde | Site publicado |
| ❌ Vermelho | Build falhou — clique e leia o log; rode `npm run build` local |

---

### FASE 3 — Confirmar que está online

#### Passo 8 · Abrir o site público e validar

**URL:**

```
https://SEU_USUARIO.github.io/siftedblue-site/
```

**Checklist pós-deploy:**

- [ ] Home carrega com layout azul (CSS ok)
- [ ] Menu: Blueprints, The Verdict, Signals, Lab Notes, About
- [ ] `/about` — bio
- [ ] `/disclosure` — FTC
- [ ] `/privacy` e `/contact`
- [ ] `/lab-notes/how-we-score-affiliate-offers-2026` — artigo seed

**Deploy concluído.** Esta URL pode ser cadastrada em Digistore24, ClickBank, etc. ([Marketplace](#marketplace)).

---

### Depois do primeiro deploy

| Quando você… | O que acontece |
|--------------|----------------|
| Edita arquivos e dá `git push` na `main` | GitHub Actions rebuilda e atualiza o site em ~2 min |
| Gera artigo no RE-IA | `npm run sync` → commit → push ([Operação contínua](#operação-contínua)) |
| Publica no Medium | Atualize `medium_url` no meta e sync de novo |

Não precisa repetir os Passos 5–7. Só o push.

---

### Problemas comuns no deploy

| Sintoma | Causa | Solução |
|---------|-------|---------|
| Página 404 | `base` errado no Astro | `base: '/siftedblue-site'` deve igualar o nome do repo |
| Site sem CSS / feio | URL incompleta | Use `...github.io/siftedblue-site/` com o path |
| `npm` não encontrado | Node não instalado | Instale Node 20+ e reinicie o terminal |
| Build vermelho no Actions | Erro no código | Leia o log; reproduza com `npm run build` local |
| `git push` rejeitado | Auth ou remote errado | Confira URL do `git remote`; use token PAT |
| Pages não aparece | Source não é Actions | Settings → Pages → Source → **GitHub Actions** |
| Site vazio (sem posts) | Normal no início | Lab Note seed deve existir; sync RE-IA depois |

Mais detalhes: [docs/manual/08-DEPLOY-GITHUB-PAGES.md](./docs/manual/08-DEPLOY-GITHUB-PAGES.md)

Visão gráfica: [3 · Deploy — visão geral](#3--deploy--visão-geral)

---

## Operação contínua

Fluxo visual: [4 · Operação](#4--operação--nova-publicação-na-semana) · Deploy já feito? Pule para aqui.

### Sync RE-IA

| Pasta RE-IA | Arquivos |
|-------------|----------|
| `modules/digital_affiliate/output/` | `{slug}.md`, `{slug}.meta.json` |
| `storage/exports/` | `{id}.json` (scores, keyword, EPC) |

```bash
# RE-IA
python -m modules.digital_affiliate.cli produce --id <ID>

# Site
npm run sync && npm run build && git push
```

Categoria default: `the-verdict` (override no `.meta.json`).

Detalhes: [05-REIA-INTEGRATION](./docs/manual/05-REIA-INTEGRATION.md) · [06-WORKFLOW](./docs/manual/06-WORKFLOW.md)

### Medium

Guia completo: **[12-MEDIUM-PUBLISH.md](./docs/manual/12-MEDIUM-PUBLISH.md)** — publicar no Medium e atualizar site, manifest e deploy.

Resumo:

1. `npm run sync` + `git push` — resumo do artigo no site
2. Publicar `.md` completo no Medium (hoplinks + FTC + Topics)
3. Copiar URL do post → `medium_url` no `.meta.json` (RE-IA ou `src/content/lab-notes/`)
4. `npm run sync` → `git push` — botão *Read full story on Medium* no site
5. Link de volta no rodapé do Medium para o GitHub Pages


### Atualizações no site

Push na `main` → GitHub Actions rebuild automático.

---

## Comandos

Referência rápida após o [deploy inicial](#deploy--manual-completo-do-zero-ao-site-online).

```bash
npm install              # uma vez (ou quando package.json mudar)
npm run dev              # servidor local com hot-reload
npm run build            # gera dist/ (validar antes do push)
npm run preview          # serve dist/ localmente
npm run sync             # importa conteúdo do RE-IA
```

**Primeiro push** — passo a passo completo no [Passo 6](#passo-6--enviar-o-código-primeiro-push).

```bash
git init && git add . && git commit -m "feat: bootstrap SiftedBlue site"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/siftedblue-site.git
git push -u origin main
```

---

## Troubleshooting

Problemas de deploy: [Problemas comuns no deploy](#problemas-comuns-no-deploy). Outros:

| Sintoma | Solução |
|---------|---------|
| 404 no GitHub Pages | `base: '/siftedblue-site'` em `astro.config.mjs` |
| CSS ausente | URL com `/siftedblue-site/` no path |
| Build falha no Actions | Logs em Actions; `npm run build` local |
| `npm` não encontrado | [Node.js 20+](https://nodejs.org) + reiniciar terminal |

**Validar após deploy:** `/` · `/about` · `/disclosure` · `/lab-notes/how-we-score-affiliate-offers-2026`

---

## Marketplace

```
https://SEU_USUARIO.github.io/siftedblue-site
```

Revisores costumam ver: `/about`, `/disclosure`, `/privacy`, `/contact`, `/lab-notes/how-we-score-affiliate-offers-2026`.

URL urgente? [Carrd](./docs/manual/09-DEPLOY-CARRD.md)

---

## Manual oficial

| Doc | Conteúdo |
|-----|----------|
| [README](./docs/manual/README.md) | Índice |
| [00-OBJECTIVE](./docs/manual/00-OBJECTIVE.md) | Objetivos |
| [07-MEDIUM-AND-CARRD](./docs/manual/07-MEDIUM-AND-CARRD.md) | Medium vs Carrd vs Astro |
| [12-MEDIUM-PUBLISH](./docs/manual/12-MEDIUM-PUBLISH.md) | **Publicar no Medium + sync** |
| [08-DEPLOY-GITHUB-PAGES](./docs/manual/08-DEPLOY-GITHUB-PAGES.md) | Deploy (GitHub Actions) |
| [11-PROJECT-STATUS](./docs/manual/11-PROJECT-STATUS.md) | Status técnico |
| [RESUMO-VIRTUAL](./docs/RESUMO-VIRTUAL.md) | Resumo + conexão RE-IA |
| [10-CONTENT-CONTRACT](./docs/manual/10-CONTENT-CONTRACT.md) | Schema do manifest |

---

## Segurança

### O que pode ficar público (proposital)

Estes dados aparecem no site e em `site.config.json` — são identidade da marca, não segredos:

- `site_url`, `medium_handle`, `medium_base_url`
- `contact_email` (página Contact e FTC)
- Nome editorial na página About (se você escolheu usar)

### O que **não** deve ir para o GitHub

| Item | Onde configurar |
|------|-----------------|
| Paths do RE-IA na sua máquina | `.env` (copie de `.env.example`) — **nunca** commite `.env` |
| API keys, tokens, `GEMINI_API_KEY` | Apenas no RE-IA (privado) |
| `local_cache.db` do RE-IA | RE-IA local |
| Exports de sessão Cursor | `cursor_siftedblue_site_construction.md` está no `.gitignore` |

**Regra:** documentação usa `SEU_USUARIO`, exemplos genéricos e variáveis — não paths absolutos do Windows (`Y:\...`) nem e-mails pessoais que não sejam o contato público da marca.

### FTC e links

- Não commitar `.env`, `GEMINI_API_KEY` ou `local_cache.db` do RE-IA
- Hoplinks com `rel="nofollow sponsored"`
- FTC em toda página monetizada
