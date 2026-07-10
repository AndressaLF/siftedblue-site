# 01 — Marca SiftedBlue

## Identidade

| Elemento | Conteúdo |
|----------|----------|
| **Nome** | SiftedBlue |
| **Slogan** | *Filter the noise. Commit with clarity.* |
| **Tagline curta** | *Data-backed picks for serious buyers.* |
| **Posicionamento** | Laboratório editorial independente que **peneira** hype (sift) e entrega **clareza** (blue) antes da compra. Analistas, não loja nem agência. |
| **Brand bio** | SiftedBlue is an independent research desk for products and technology. I test offers, compare competitors, and publish what survives our filters—honest drawbacks included. Full stories live on Medium; this site is the editorial home. |
| **Tom** | Inglês americano, primeira pessoa (I/my). Direto, sem hype. Duas limitações honestas em todo conteúdo de produto. |

## Uso em SEO e Open Graph

| Campo | Padrão |
|-------|--------|
| `<title>` home | `SiftedBlue — Filter the Noise. Commit with Clarity.` |
| `<title>` internas | `{Page Title} \| SiftedBlue` |
| `meta description` home | Tagline curta + uma frase sobre critérios |
| `og:site_name` | `SiftedBlue` |
| `og:type` | `website` (home) / `article` (posts) |

Config central: `site.config.json` na raiz do repo.

## Exemplos de headline por categoria

| Categoria | Exemplo de título |
|-----------|-------------------|
| Blueprints | *Best AI Productivity Tools of 2026* |
| The Verdict | *Notion AI vs. Linear: The Workflow Verdict* |
| Signals | *Micro-SaaS Trends Reshaping the Creative Industry* |
| Lab Notes | *How We Score Affiliate Offers in 2026 (Transparent Rubric)* |

## O que evitar

- "Get rich quick", "passive income guaranteed"
- Notas 9.7/10 sem metodologia
- Terceira pessoa corporativa ("our team of experts") — use **I**

## Visual (MVP)

- Paleta azul-confiança (`brand-600` ≈ `#2563eb`)
- Fundo claro (`slate-50`)
- Tipografia Inter / system-ui
- Sem stock photos pagas — ícones SVG ou texto
