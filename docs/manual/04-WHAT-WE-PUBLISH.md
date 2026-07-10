# 04 — O que publicamos

## Matriz conteúdo × canal

| Tipo | Categoria | Site | Medium | Monetizado |
|------|-----------|------|--------|------------|
| Guia "Best" | Blueprints | Resumo + cards | Artigo completo | Sim |
| Review / duelo | The Verdict | Resumo + pros/cons | Artigo completo | Sim |
| Trend essay | Signals | Resumo | Artigo completo | Às vezes |
| Rubrica / método | Lab Notes | Completo no site | Opcional | Não |
| About / legal | — | Completo | — | Não |

## Origem do conteúdo

| Origem | Descrição |
|--------|-----------|
| **RE-IA `produce`** | Markdown + `.meta.json` em `digital_affiliate/output` |
| **RE-IA `export`** | Scores em `storage/exports/{id}.json` — enriquece manifest |
| **Manual** | `.md` em `src/content/{category}/` sem `.meta.json` |

## Cadência sugerida (MVP)

| Categoria | Frequência alvo |
|-----------|-----------------|
| The Verdict | 1× por semana |
| Blueprints | 1× a cada 2 semanas |
| Signals | 2× por mês |
| Lab Notes | 1× por mês ou quando rubrica mudar |

## Conteúdo estático obrigatório (legal)

- `/about`
- `/disclosure`
- `/privacy`
- `/contact`

## Seed inicial

O repo inclui 1 Lab Note: *How We Score Affiliate Offers in 2026* — para marketplaces não verem site vazio.

## O que não publicar sem dados RE-IA

- Reviews de produtos reais inventados
- Scores/EPC fabricados
- Hoplinks sem `.meta.json` validado
