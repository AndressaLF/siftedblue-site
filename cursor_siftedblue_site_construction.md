# Siftedblue site construction
_Exported on 09/07/2026 at 20:40:53 BRT from Cursor (3.10.20)_

---

**User**

Leia o documento siftedblue-site e comece a construção de acordo com o documento

---

**Cursor**

Vou localizar e ler o documento do projeto para entender o escopo e começar a construção.


Vou montar o projeto Astro completo conforme o documento — começando pela estrutura base, manual e páginas principais.


Vou corrigir a exportação de rotas e criar a documentação do manual.


O site **SiftedBlue** foi estruturado conforme o documento `siftedblue-site-bootstrap.md`. Resumo do que está pronto:

## O que foi criado

### Site Astro (stack gratuita)
- **Páginas estáticas:** Home, About, Disclosure, Privacy, Contact
- **4 categorias editoriais:** Blueprints, The Verdict, Signals, Lab Notes (índice + `[slug]`)
- **Redirect:** `/reviews` → `/the-verdict`
- **Componentes:** FTC disclosure, cards, badges, CTAs Medium, navegação
- **Estilo:** mobile-first, azul-confiança, fonte Inter

### Conteúdo seed
- Lab Note: *How We Score Affiliate Offers in 2026* em `/lab-notes/how-we-score-affiliate-offers-2026`
- `content_manifest.json` com 1 item (site não fica vazio para marketplaces)

### Integração RE-IA
- `scripts/sync-from-reia.mjs` — copia output do RE-IA, cruza exports e gera o manifest
- `npm run sync` configurado no `package.json`

### Documentação
- **Manual completo:** `docs/manual/` com os 11 arquivos
- **README** raiz com emoticons e sumário conforme a spec
- **GitHub Actions:** `.github/workflows/deploy.yml` para GitHub Pages

## Próximos passos (no seu ambiente)

Node.js não está disponível neste terminal. Com Node 20+ instalado:

```powershell
cd y:\repositorios_github\como_minerar\siftedblue-site
npm install
npm run dev
```

Antes do deploy, ajuste em `site.config.json`:
- `site_url`
- `medium_handle`

E em `astro.config.mjs`:
- `site` e `base` para seu usuário GitHub

Depois:

```powershell
npm run sync    # quando houver output do RE-IA
npm run build
```

## Estrutura principal

```
siftedblue-site/
├── src/pages/          # Todas as rotas
├── src/components/     # UI reutilizável
├── src/content/        # Markdown por categoria
├── scripts/sync-from-reia.mjs
├── docs/manual/        # Manual operacional (11 arquivos)
└── site.config.json
```

Quer que eu faça o **commit inicial**, configure o **deploy no GitHub**, ou ajuste algo (handle do Medium, URL do GitHub, paths do RE-IA)?

---

**User**

NO readme do projeto deixe claro quais ferramentas está sendo usadas para construir esse site, faça uma descrição breve sobre elas, e como ver ele funcionando online. 

---

**Cursor**

Vou expandir o README com uma seção clara sobre as ferramentas e como visualizar o site online.


Atualizei o `README.md` com duas seções novas:

### 🛠 Ferramentas de construção
Tabela com cada ferramenta usada no projeto e uma descrição breve:
- **Astro** — framework que gera o HTML estático
- **Tailwind CSS** — estilização e layout responsivo
- **Node.js + npm** — ambiente de build e servidor local
- **Markdown** — conteúdo editorial sem CMS
- **`content_manifest.json`** — índice de artigos
- **GitHub Pages** — hospedagem gratuita online
- **GitHub Actions** — deploy automático a cada push
- **Script sync RE-IA** — integração com o laboratório de conteúdo

Também lista **Medium** e **Carrd** como ferramentas complementares do ecossistema.

### 👀 Como ver funcionando
Três cenários explicados passo a passo:
1. **Local (dev)** — `npm run dev` → `http://localhost:4321/siftedblue-site/`
2. **Local (produção simulada)** — `npm run build` + `npm run preview`
3. **Online** — push no GitHub → GitHub Actions → `https://SEU_USUARIO.github.io/siftedblue-site/`

Inclui o que configurar antes do deploy e uma tabela de páginas para testar após subir.

---

**User**

faça um fluxo explicando o que deve ser feito primeiro e as etapas necessarias para o site funcionar online. Deixe o passo a passo bem explicado no readme

---

**Cursor**

Vou reorganizar o README com um passo a passo completo do zero até o site online, incluindo diagrama de fluxo.


Atualizei o `README.md` com a seção **🗺 Passo a passo: do zero ao site online**, que agora é o guia principal do projeto.

### O que foi adicionado

**Diagrama de fluxo** (Mermaid) mostrando a ordem das etapas, da instalação até Medium/marketplace.

**9 etapas numeradas**, cada uma com o que fazer, por quê e como validar:

| Etapa | Conteúdo |
|-------|----------|
| **0** | Pré-requisitos — Node 20+, Git, conta GitHub |
| **1** | Configurar `site.config.json` e `astro.config.mjs` (antes de qualquer comando) |
| **2** | `npm install` |
| **3** | Testar local (`npm run dev` + `npm run build`) |
| **4** | Criar repositório no GitHub |
| **5** | Ativar GitHub Pages (Source → GitHub Actions) |
| **6** | Verificar site online + checklist e troubleshooting |
| **7** | Sync RE-IA (opcional, quando houver artigos) |
| **8** | Medium + cadastro em marketplaces |

Também incluí:
- **Resumo rápido** no final da seção (comandos para colar no terminal)
- Tabelas de páginas para testar e problemas comuns (404, CSS quebrado)
- Links cruzados para as etapas seguintes (marketplace aponta para a Etapa 6)

Seções duplicadas (`Setup rápido`, `Deploy`, `Como ver funcionando`) foram removidas e consolidadas nesse fluxo único.

---

**User**

Organize o readme por topico, evite ficar repetindo texto

---

**Cursor**

Reorganizando o README por tópicos e eliminando repetições.


Reorganizei o `README.md` por tópicos e cortei as repetições. A estrutura ficou assim:

| Seção | Conteúdo |
|-------|----------|
| **Sumário** | Tabela com links agrupados por tema |
| **Visão geral** | O que é + papéis (Site, Medium, Carrd, RE-IA) em um só lugar |
| **Categorias editoriais** | Tabela compacta das 4 salas |
| **Stack** | Ferramentas, sem repetir o fluxo de deploy |
| **Configuração** | `site.config.json`, `astro.config.mjs`, `.env` — referência única |
| **Deploy passo a passo** | Tabela numerada (0–8) + diagrama; sem blocos longos duplicados |
| **Operação contínua** | Sync RE-IA, Medium e atualizações — tudo que vem **depois** do deploy |
| **Comandos** | Cheat sheet único (dev, build, sync, primeiro push) |
| **Troubleshooting** | Problemas comuns + páginas para validar |
| **Marketplace** | URL e páginas para revisores (sem repetir a Etapa 8) |
| **Manual / Segurança** | Links e regras essenciais |

**O que saiu ou foi fundido:**
- "Por que existe" (já coberto na visão geral)
- "Resumo rápido" duplicando o passo a passo
- Seções separadas de Carrd, RE-IA e Sync com o mesmo conteúdo
- Marketplace URL como seção isolada repetindo URLs e paths
- Textos longos explicando cada ferramenta duas vezes

Cada informação aparece **uma vez**, no tópico certo. O passo a passo aponta para Configuração, Comandos e Troubleshooting em vez de reescrever.

---

**User**

coloque no .gitignore tudo que não pode ser compartilhado e nem precisa estar visivel para o site funcionar

---

**Cursor**

Removendo `siftedblue-site-bootstrap.md` do `.gitignore` — é documentação do projeto, não um segredo.


Atualizei o `.gitignore` com entradas agrupadas por tipo:

| Grupo | O que ignora |
|-------|----------------|
| **Dependências** | `node_modules/` |
| **Build / cache** | `dist/`, `.astro/`, `.cache/`, `*.tsbuildinfo` |
| **Segredos** | `.env` e variantes (mantém `.env.example`), padrões de API keys, tokens, `credentials.*`, `.pem`, `.key`, `local_cache.db` |
| **Config local** | `site.config.local.json` (override da máquina sem commitar paths pessoais) |
| **Logs / temp** | `*.log`, `*.tmp`, `*.swp` |
| **Sistema** | `.DS_Store`, `Thumbs.db`, `Desktop.ini`, etc. |
| **IDEs** | `.vscode/`, `.idea/`, `.cursor/` |
| **Deploy local** | `.vercel/`, `.netlify/` |
| **Testes** | `coverage/` |

**O que continua no repo** (necessário para o site buildar no GitHub Actions):

- `site.config.json`, `package.json`, `src/`, `public/`, `content_manifest.json`, conteúdo em `src/content/`

**Dica:** se quiser paths do RE-IA só na sua máquina, crie `site.config.local.json` ou use `.env` — os dois ficam fora do Git. O `.env.example` permanece como modelo seguro para commitar.

---

**User**

se o site não tem banco de dados, onde ficarão as publicações feitas na semana passada dos produtos?

---

**Cursor**

Boa pergunta — no modelo deste projeto, o “arquivo” das publicações é em arquivos versionados no Git, não em banco. Vou resumir onde cada coisa fica.


Sem banco de dados, as publicações ficam em **arquivos** — o Git é o “arquivo” e o Astro só lê esses arquivos na hora do build.

## Onde cada coisa fica

```mermaid
flowchart LR
  REIA[RE-IA produce] --> OUT[output do RE-IA]
  OUT --> SYNC[npm run sync]
  SYNC --> MD[src/content/categoria/slug.md]
  SYNC --> META[src/content/categoria/slug.meta.json]
  SYNC --> MAN[content_manifest.json]
  MD --> GIT[Git / GitHub]
  META --> GIT
  MAN --> GIT
  GIT --> BUILD[npm run build]
  BUILD --> PAGES[GitHub Pages]
  OUT --> MEDIUM[Medium - artigo completo]
```

| Camada | Onde fica | O que guarda |
|--------|-----------|--------------|
| **Origem** | `RE-IA/.../digital_affiliate/output/` | `.md`, `.meta.json` (hoplink, plataforma, categoria) |
| **Site (após sync)** | `src/content/the-verdict/`, `blueprints/`, etc. | Cópia dos artigos por categoria |
| **Índice** | `src/data/content_manifest.json` | Lista de tudo: título, excerpt, slug, `medium_url`, scores |
| **Histórico** | **Git** (commits no GitHub) | Publicações da semana passada, do mês passado, etc. |
| **Leitura longa** | **Medium** | Artigo completo + hoplinks de afiliado |

## Exemplo: review da semana passada

1. RE-IA gera `notion-ai-vs-linear.md` + `notion-ai-vs-linear.meta.json`
2. Você roda `npm run sync` → arquivos vão para `src/content/the-verdict/`
3. O manifest ganha uma entrada nova
4. `git commit` + `git push` → fica no histórico do repositório
5. GitHub Actions faz build → a página `/the-verdict/notion-ai-vs-linear` fica online

A publicação da semana passada **não some**: ela continua em `src/content/` e no histórico do Git. O site não “apaga” posts antigos — cada sync **acrescenta** (ou atualiza) arquivos.

## O que o site mostra vs. o Medium

| Onde | Conteúdo |
|------|----------|
| **Site** | Resumo, pros/cons, CTA “Read on Medium”, páginas legais |
| **Medium** | Artigo completo (canal principal de conversão) |

## Por que não precisa de banco?

O Astro gera **HTML estático** na build. Não há login, comentários nem busca dinâmica no MVP — só arquivos Markdown + JSON que viram páginas. É o mesmo modelo de blog estático (Jekyll, Hugo, etc.).

## Resumo prático

- **Arquivo editorial do site** → pasta `src/content/` + `content_manifest.json` no Git  
- **Artigo completo para o leitor** → Medium  
- **Dados de pesquisa (scores, EPC)** → `storage/exports/` no RE-IA (privado, não vai pro site público)

Se quiser, posso acrescentar essa explicação no README ou no manual (`04-WHAT-WE-PUBLISH.md`) para ficar documentado no projeto.

---

**User**

melhore o layout dos fluxos presentes do readme quando visto o .md

---

**Cursor**

Melhorando os fluxos do README com diagramas ASCII legíveis em qualquer visualizador de Markdown e Mermaid otimizado para o GitHub.


Atualizei o README com uma seção **Fluxos** dedicada. As mudanças principais:

### O que mudou

1. **Diagramas ASCII** em blocos de código — legíveis no Cursor, VS Code e qualquer leitor `.md`, mesmo sem renderizar Mermaid.

2. **Quatro fluxos organizados:**
   - **Ecossistema** — Site, Medium, Carrd e RE-IA
   - **Onde ficam as publicações** — arquivo sem banco (resposta à sua pergunta anterior)
   - **Deploy** — pipeline vertical numerado (0→8)
   - **Operação semanal** — produce → sync → push → Medium

3. **Mermaid em complemento** — fluxos `TB` (top-down), mais legíveis no GitHub; o ASCII continua como fallback.

4. **Links cruzados** — Deploy e Operação apontam para o diagrama correspondente, sem repetir o desenho.

5. **Tabela resumo** no fluxo de armazenamento — origem, site, índice e Medium em uma linha cada.

No GitHub você vê gráficos Mermaid; no editor `.md` você vê os diagramas em texto com caixas e setas alinhadas.

---

**User**

o astro é o mesmo modelo do medium

---

**Cursor**

Não — são modelos bem diferentes. No SiftedBlue eles **se complementam**, não se substituem.

## Comparação rápida

| | **Astro (este site)** | **Medium** |
|---|------------------------|------------|
| **O que é** | Gerador de site estático (framework) | Plataforma de publicação hospedada |
| **Onde vive** | Seu repositório Git → GitHub Pages | Servidores do Medium (`medium.com`) |
| **Como publica** | Edita arquivos → `git push` → build automático | Escreve/importa no editor do Medium → Publicar |
| **Conteúdo** | Resumos, categorias, About, Disclosure | Artigo completo + hoplinks de afiliado |
| **Banco de dados** | Nenhum — só arquivos `.md` + JSON | Sim (interno, você não vê) |
| **URL** | `seu-usuario.github.io/siftedblue-site` | `medium.com/@seu-handle/...` |
| **Custo MVP** | $0 | $0 (plano gratuito) |
| **Controle** | Total — você é dono do código e do layout | Limitado — regras e layout do Medium |

## Analogia simples

- **Astro** = você constrói e hospeda sua **vitrine/editorial** (como um jornal com capa, seções e páginas legais).
- **Medium** = você publica o **artigo longo** numa plataforma que já tem leitores e distribuição.

## No fluxo SiftedBlue

```
RE-IA gera o .md
       │
       ├──▶ npm run sync ──▶ Astro (site)     → resumo + CTA "Read on Medium"
       │
       └──▶ você cola no Medium              → artigo completo + link de afiliado
```

O mesmo texto pode nascer no RE-IA, mas **cada canal mostra uma parte diferente**:

| Canal | O leitor vê |
|-------|-------------|
| **Site (Astro)** | Título, excerpt, pros/cons, botão para o Medium, páginas FTC |
| **Medium** | Review completo, contexto, hoplink para compra |

## Por que não usar só o Medium?

Marketplaces (Digistore24, ClickBank) pedem **seu** site com About, Privacy e Disclosure — o Medium sozinho não substitui isso.

## Por que não usar só o Astro?

Leitura longa, distribuição no feed do Medium e hoplinks no artigo completo — o site estático não precisa (nem deve) replicar tudo isso no MVP.

**Resumo:** Astro não é um “Medium seu”. É o **site oficial estático**; Medium é o **canal de artigo longo e conversão**. Os dois trabalham juntos no mesmo projeto.

---

**User**

preciso que os fluxogramas sejam mais visuals com melhor design no markdown

---

**Cursor**

Redesenhando a seção de fluxos com Mermaid estilizado, tabelas visuais em HTML e diagramas de sequência.


Redesenhei a seção **Fluxos** com um visual mais rico. Mudanças principais:

### Design novo

1. **Legenda colorida** no topo — tabela HTML com as 4 cores do ecossistema (Site, Medium, RE-IA, Carrd).

2. **Cada fluxo tem duas camadas:**
   - **Tabela HTML** com fundo colorido — funciona mesmo sem Mermaid
   - **Mermaid estilizado** — cores, subgraphs, ícones e `classDef` por tipo

3. **Quatro fluxos numerados:**
   | # | Tipo de diagrama |
   |---|------------------|
   | 1 · Ecossistema | Flowchart em camadas (Público → Canais → Pipeline) |
   | 2 · Armazenamento | Flowchart LR com 4 colunas coloridas |
   | 3 · Deploy | Flowchart em 3 fases + **timeline** Mermaid |
   | 4 · Operação | **Sequence diagram** numerado + flowchart paralelo |

4. **ASCII removido** — substituído por HTML + Mermaid mais limpos.

### Onde fica melhor

- **GitHub** → Mermaid renderiza gráficos coloridos + tabelas HTML
- **Editor (.md)** → tabelas coloridas e legendas permanecem legíveis; Mermaid precisa de preview com suporte (extensão Mermaid no VS Code/Cursor)

Abra o preview do README no GitHub após o push para ver o resultado completo dos gráficos.

---

**User**

o topico de deploy do zero não está auto explicativo, está confuso para entender, melhore a comunicação do documento deixando ele mais detalhado quase cmo um manual

---

**Cursor**

Vou reescrever a seção de deploy como um manual detalhado e autoexplicativo.


Corrigindo o arquivo quebrado e reescrevendo a seção de deploy.


Reescrevi a seção de deploy como um **manual completo**. Principais mudanças:

### Nova estrutura

**`Deploy — manual completo (do zero ao site online)`** com:

1. **Navegação rápida** — tabela com links para cada fase
2. **Resultado final** — URL exata com exemplo (`andressa` → URL completa)
3. **Explicação em uma frase** — o que Astro, GitHub Pages e Actions fazem
4. **Checklist pré-deploy** — o que ter antes de começar

### 3 fases, 9 passos detalhados

Cada passo inclui:
- **Por quê** (quando relevante)
- **Comandos** (PowerShell no Windows)
- **Tabelas** com o que esperar, sucesso, erros comuns
- **Como validar** antes de seguir

| Fase | Passos | Conteúdo novo |
|------|--------|---------------|
| **FASE 1** | 0–4 | Terminal, config com tabela campo a campo, `npm install`, `dev`, `build` |
| **FASE 2** | 5–7 | Criar repo (tela a tela), git push com explicação de cada comando, ativar Pages + ler status no Actions |
| **FASE 3** | 8 | Checklist pós-deploy + link para Marketplace |

### Extras

- **Depois do primeiro deploy** — o que muda no dia a dia (só `git push`)
- **Problemas comuns** — 7 sintomas com causa e solução
- **Fluxos** — seção 3 virou visão geral com link para o manual
- **Configuração** — fundida no Passo 1 (sem seção duplicada)
- **Comandos / Troubleshooting** — apontam para o manual em vez de repetir

O README agora funciona como guia para quem nunca fez deploy: cada passo diz o que fazer, o que deve acontecer e quando parar para corrigir.

---

**User**

o flowchat TB não está carregando na visualização do arquivo .md

---

**Cursor**

Vou revisar os diagramas Mermaid do README — o `flowchart TB` costuma falhar em previews que não renderizam Mermaid nativamente.


Substituindo os diagramas Mermaid por fluxos em HTML e tabelas — funcionam na visualização `.md` do Cursor sem extensões.


O preview do Cursor/VS Code **não renderiza Mermaid** por padrão — por isso os `flowchart TB` apareciam como blocos de código vazios.

### O que mudou

Substituí **todos** os diagramas Mermaid por **tabelas HTML** com cores e setas (`⬇️` `➡️`), que carregam em:

- Preview do Cursor / VS Code  
- GitHub  
- Qualquer leitor `.md` com suporte a HTML  

### Fluxos atualizados

| Fluxo | Formato novo |
|-------|----------------|
| **1 · Ecossistema** | Tabela em camadas (Público → Canais → Pipeline) |
| **2 · Armazenamento** | Pipeline horizontal RE-IA → sync → Git → Pages + faixa Medium |
| **3 · Deploy** | 3 colunas verticais (Fases 1–3) com passos 0–8 |
| **4 · Operação** | Tabelas numeradas + resumo visual automático vs manual |

A nota no topo da seção agora diz que os diagramas são HTML e não dependem de extensão Mermaid.

Abra o preview do README (`Ctrl+Shift+V`) — os fluxos devem aparecer coloridos e legíveis.

---

**User**

qual será a pasta para o branch do site no github pages 

---

**Cursor**

**Não existe uma branch separada** tipo `gh-pages` neste projeto. O GitHub Pages usa **GitHub Actions** e publica o conteúdo da pasta **`dist/`** gerada no build.

## Como funciona neste repo

| O quê | Valor |
|-------|--------|
| **Branch do código** | `main` — é aqui que você faz `git push` |
| **Pasta publicada** | `dist/` — gerada por `npm run build` (não vai pro Git) |
| **Quem publica** | Workflow `.github/workflows/deploy.yml` |
| **Config no GitHub** | Settings → Pages → Source → **GitHub Actions** |

Fluxo:

```
main (código fonte)
  → GitHub Actions roda npm run build
  → Astro gera dist/
  → Actions envia dist/ para o GitHub Pages
  → Site em https://AndressaLF.github.io/siftedblue-site/
```

## Pastas importantes

| Pasta | Papel |
|-------|--------|
| `src/`, `public/` | Código-fonte do site (fica na `main`) |
| `dist/` | HTML final do deploy — **só local/CI**, está no `.gitignore` |
| `node_modules/` | Dependências — também não vai pro Git |

## URL pública

Com seu `astro.config.mjs` atual:

```
https://AndressaLF.github.io/siftedblue-site/
```

O `base: '/siftedblue-site'` precisa coincidir com o **nome do repositório** no GitHub (`siftedblue-site`).

## Resumo

- **Branch:** `main`  
- **Pasta do site publicado:** `dist/` (automática, via Actions)  
- **Você não cria** branch `gh-pages` nem commita `dist/` manualmente  

Só dar push na `main` depois de configurar Pages com source **GitHub Actions**.

---

**User**

analise o que ja foi feito e o que ainda preciso fazer para publicar o site online

---

**Cursor**

Vou analisar o estado atual do projeto e o que falta para publicar online.


## Análise: o que já está pronto vs. o que falta

### URL alvo (já configurada)

```
https://AndressaLF.github.io/siftedblue-site/
```

`site.config.json` e `astro.config.mjs` já apontam para **AndressaLF** — isso está alinhado.

---

## O que já foi feito

| Área | Status | Detalhe |
|------|--------|---------|
| **Site Astro completo** | Pronto | Home, About, Disclosure, Privacy, Contact |
| **4 categorias** | Pronto | Blueprints, The Verdict, Signals, Lab Notes |
| **Conteúdo seed** | Pronto | Lab Note para marketplace não ver site vazio |
| **Componentes** | Pronto | FTC, cards, CTAs Medium, navegação |
| **Integração RE-IA** | Pronto | `scripts/sync-from-reia.mjs` + manifest |
| **Deploy automático** | Pronto | `.github/workflows/deploy.yml` (publica `dist/` via Actions) |
| **Configuração** | Pronto | `AndressaLF.github.io` + `base: '/siftedblue-site'` |
| **Medium / contato** | Pronto | `@siftedblue`, `siftedblue@gmail.com` |
| **Documentação** | Pronto | README + manual em `docs/manual/` (11 arquivos) |
| **`.gitignore`** | Pronto | Secrets, `node_modules`, `dist`, `.env` |

O **código do projeto está pronto para publicar**. O que falta é ambiente, validação local e publicação no GitHub.

---

## O que ainda falta fazer (na ordem)

### 1. Corrigir Node.js no terminal (bloqueio atual)

No seu PC, `npm` existe em `C:\Program Files\nodejs\`, mas o comando `node` **não está no PATH** do terminal — por isso `npm install` falha.

**Faça:**
1. Reinstale o [Node.js 20+ LTS](https://nodejs.org) (marque “Add to PATH”)
2. Feche e abra o terminal
3. Confira:

```powershell
node -v
npm -v
```

---

### 2. Instalar dependências e validar o build (local)

```powershell
cd y:\repositorios_github\como_minerar\siftedblue-site
npm install
npm run dev
```

Abra: http://localhost:4321/siftedblue-site/

Depois:

```powershell
npm run build
```

**Sucesso:** termina sem erro e cria a pasta `dist/`.  
Se falhar aqui, o GitHub Actions também falhará.

---

### 3. Inicializar Git e enviar para o GitHub

Hoje **não há repositório Git** na pasta (`git` ainda não foi iniciado).

```powershell
git init
git add .
git commit -m "feat: bootstrap SiftedBlue site"
git branch -M main
```

No GitHub:
1. Crie o repo **`siftedblue-site`** (público, sem README)
2. Depois:

```powershell
git remote add origin https://github.com/AndressaLF/siftedblue-site.git
git push -u origin main
```

---

### 4. Ativar GitHub Pages (uma vez)

1. Repo → **Settings** → **Pages**
2. **Build and deployment → Source** → **GitHub Actions**
3. Aba **Actions** → aguarde o workflow verde (1–3 min)

---

### 5. Confirmar o site online

Abra:

```
https://AndressaLF.github.io/siftedblue-site/
```

Checklist:
- [ ] Home com layout azul
- [ ] `/about`, `/disclosure`, `/privacy`, `/contact`
- [ ] `/lab-notes/how-we-score-affiliate-offers-2026`

---

## Opcional (não bloqueia o deploy)

| Item | Quando |
|------|--------|
| `npm run sync` | Quando o RE-IA gerar artigos |
| Publicar no Medium | Depois do primeiro artigo do RE-IA |
| Carrd | Só se marketplace pedir URL antes do passo 5 |
| `package-lock.json` | Será criado no primeiro `npm install` — commite junto |

---

## Resumo visual

```
[████████████░░░░] ~75% concluído

✅ Código e config
✅ Workflow GitHub Actions
✅ Documentação
⬜ Node no PATH + npm install
⬜ npm run build (validar)
⬜ git init + push
⬜ GitHub Pages ON
⬜ Site online
```

---

## Próximo passo imediato

1. Corrigir o PATH do Node.js  
2. Rodar `npm install` e `npm run build`  
3. Criar o repo `AndressaLF/siftedblue-site` e dar push  

Quando o Node estiver funcionando no terminal, posso te guiar passo a passo no `npm install`, no push e na conferência do Actions.

---

**User**

revise a estrutura do projeto e veja se é necessário criar mais alguma pasta, se sim, crie

---

**Cursor**

A estrutura principal está completa; faltam apenas pastas vazias versionadas no Git e o asset OG opcional do spec.


## Revisão da estrutura

Comparei o projeto com o spec do bootstrap e o manual `03-FOLDER-STRUCTURE.md`. **Todas as pastas obrigatórias já existiam** — não faltava criar nenhuma pasta nova de alto nível.

### Estrutura atual (completa)

```
siftedblue-site/
├── .github/workflows/     ✅ deploy
├── docs/manual/           ✅ 11 arquivos
├── public/                ✅ favicon
├── scripts/               ✅ sync RE-IA
└── src/
    ├── components/        ✅ 7 componentes
    ├── content/           ✅ 4 categorias
    ├── data/              ✅ manifest
    ├── layouts/           ✅ BaseLayout
    ├── lib/               ✅ content + paths
    ├── pages/             ✅ estáticas + 4 categorias
    └── styles/            ✅ global.css
```

### O que foi criado agora

| Item | Motivo |
|------|--------|
| `src/content/blueprints/.gitkeep` | Pasta vazia — Git não versiona pastas vazias sem isso |
| `src/content/the-verdict/.gitkeep` | Idem (destino default do sync RE-IA) |
| `src/content/signals/.gitkeep` | Idem |
| `src/content/README.md` | Guia do operador: o que vai em cada pasta |
| `public/og-default.svg` | Spec previa OG image; ligada no `BaseLayout` |

### O que **não** precisa criar

| Pasta | Por quê |
|-------|---------|
| `dist/` | Gerada no build — está no `.gitignore` |
| `node_modules/` | Gerada no `npm install` — ignorada |
| `gh-pages` branch | Deploy via GitHub Actions, não branch separada |
| `src/assets/` | Assets estáticos ficam em `public/` |
| CMS / `api/` | Site 100% estático por design |

### Resumo

A árvore do projeto está **alinhada com o spec**. O único gap era garantir que as pastas de conteúdo vazias (`blueprints`, `the-verdict`, `signals`) entrem no Git no primeiro push — resolvido com `.gitkeep` + `README.md` em `src/content/`.

