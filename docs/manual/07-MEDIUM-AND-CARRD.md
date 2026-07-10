# 07 — Medium, Carrd e Astro

Três superfícies, três papéis. Não confundir.

## Why Medium

| Benefício | Detalhe |
|-----------|---------|
| Leitura longa | Artigo completo com hoplinks |
| Distribuição | Feed Medium + SEO secundário |
| Conversão | Canal principal de clique afiliado |
| Custo | Plano gratuito |

O site **não** compete com o Medium — envia tráfego para lá via CTA *Read full story on Medium*.

## Why Carrd

| Benefício | Detalhe |
|-----------|---------|
| URL em minutos | Marketplace pede link **hoje** |
| Custo zero | Plano free: 3 sites, 50 elementos |
| Conteúdo mínimo | Logo, slogan, About, Disclosure, Contact, Medium |

Use quando o build Astro ainda não está no ar. Ver [09-DEPLOY-CARRD.md](./09-DEPLOY-CARRD.md).

## When to sunset Carrd

Desative ou redirecione Carrd quando:

1. GitHub Pages está estável há 2+ semanas
2. Marketplace já aceitou a URL `.github.io` ou domínio custom
3. Carrd e site oficial dizem a mesma coisa (evitar divergência FTC)

## Tabela comparativa

| Critério | Astro (GitHub Pages) | Carrd | Medium |
|----------|---------------------|-------|--------|
| **Papel** | Site oficial, arquivo, legal | Fallback URL rápida | Long-form + hoplinks |
| **Custo MVP** | $0 | $0 | $0 |
| **Categorias** | 4 salas + índice | 1 página | Tags / publications |
| **FTC / Privacy** | Páginas dedicadas | Seção ou link | Disclosure no artigo |
| **SEO** | Alto (seu domínio) | Baixo | Médio (medium.com) |
| **Manutenção** | git push | Editor visual | Editor Medium |
| **Hoplinks** | CTA resumo + sponsored rel | Link para Medium/site | Principal |

## Fluxo recomendado

```
RE-IA → sync → Astro build → GitHub Pages (oficial)
                    ↓
            operador → Medium (completo) — ver 12-MEDIUM-PUBLISH
                    ↓
            medium_url no .meta.json → sync → push
                    ↓
     (opcional) Carrd → até Pages estar live
```

**Guia passo a passo Medium + sync:** [12-MEDIUM-PUBLISH.md](./12-MEDIUM-PUBLISH.md)

## Regras de link

- **Reddit / comunidades:** nunca hoplink cru — link para Medium ou post do site
- **Site:** `rel="nofollow sponsored"` em *See official offer page*
- **Medium:** disclosure + affiliate URL no corpo do artigo
