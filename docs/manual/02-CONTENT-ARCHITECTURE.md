# 02 — Arquitetura de conteúdo

Toda publicação pertence a **exatamente uma** categoria. URLs, navegação, cards e `content_manifest.json` refletem isso.

## As quatro categorias

### 1. Blueprints — `/blueprints/`

| Campo | Valor |
|-------|-------|
| Propósito | Guias definitivos, listas "Best", comparativos leves |
| Formato | Rankings, how-to-choose, tabelas, atualizações anuais |
| Origem RE-IA | `produce` com `content_type: blueprint` ou frontmatter |
| Exemplo | *Best AI Productivity Tools of 2026* |

### 2. The Verdict — `/the-verdict/`

| Campo | Valor |
|-------|-------|
| Propósito | Reviews profundos, duelos A vs B, Pros/Cons/Verdict |
| Formato | Resumo no site, completo no Medium |
| Origem RE-IA | Default de `digital_affiliate produce` |
| Exemplo | *Notion AI vs. Linear: The Workflow Verdict* |

### 3. Signals — `/signals/`

| Campo | Valor |
|-------|-------|
| Propósito | Tendências macro, modelos emergentes, pain signals |
| Formato | Ensaios curtos, "what to watch" |
| Origem RE-IA | Scout + pain RSS; `produce` com ângulo trend |
| Exemplo | *Micro-SaaS Trends Reshaping the Creative Industry* |

### 4. Lab Notes — `/lab-notes/`

| Campo | Valor |
|-------|-------|
| Propósito | Metodologia, rubrica, changelogs, transparência |
| Formato | Posts técnicos leves, escritos no site |
| Origem | Manual / estático (não depende de RE-IA) |
| Exemplo | *How We Score Affiliate Offers in 2026* |

## Navegação

**Header:** Home | Blueprints | The Verdict | Signals | Lab Notes | About

**Footer:** Privacy · Disclosure · Contact · Medium

**Redirect:** `/reviews` → `/the-verdict`

## Fluxo editorial

```mermaid
flowchart TD
  A[RE-IA produce ou escrita manual] --> B{category?}
  B -->|blueprint| C[/blueprints/]
  B -->|default| D[/the-verdict/]
  B -->|trend| E[/signals/]
  B -->|methodology| F[/lab-notes/]
  C --> G[sync-from-reia]
  D --> G
  E --> G
  F --> G
  G --> H[content_manifest.json]
  H --> I[Build Astro]
  I --> J[GitHub Pages]
  D --> K[Operador publica no Medium]
  K --> L[Atualiza medium_url]
```

## Regras

1. Um slug por categoria — sem duplicar o mesmo slug em duas pastas.
2. Campo `category` no `.meta.json` do RE-IA override o default (`the-verdict`).
3. Lab Notes podem existir só no site (sem Medium obrigatório).
