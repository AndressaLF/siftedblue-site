# 09 — Deploy Carrd (fallback)

Use **somente** quando precisar de URL profissional antes do Astro estar no ar.

## Quando usar

- Cadastro Digistore24 / ClickBank pede site **hoje**
- Build ou DNS ainda não prontos
- Você precisa de presença mínima com FTC

## Passo a passo

1. Crie conta em [carrd.co](https://carrd.co) (plano free)
2. Escolha template simples (1 section scroll)
3. Adicione elementos (máx. 50 no free):

### Conteúdo mínimo

| Bloco | Texto |
|-------|-------|
| **Logo / nome** | SiftedBlue |
| **Slogan** | *Filter the noise. Commit with clarity.* |
| **About** | 2 frases da brand bio |
| **Link** | Medium → `https://medium.com/@YOUR_MEDIUM_HANDLE` |
| **Link** | GitHub Pages (quando live) |
| **Seção FTC** | Parágrafo curto + e-mail de `contact_email` em `site.config.json` |
| **Contact** | `mailto:` + mesmo e-mail público da marca |
| **Artigos** | 1–2 links (Medium ou lab note quando existir) |

4. Publique — URL tipo `https://something.carrd.co`
5. Cadastre no marketplace
6. Quando GitHub Pages estiver live, **atualize** cadastro para URL oficial

## Checklist FTC (Carrd)

- [ ] Texto claro: "I earn commissions from affiliate links"
- [ ] Comissão não altera veredito (1 frase)
- [ ] E-mail de contato visível
- [ ] Link para Disclosure completa (site ou seção na página)

## Relação com Astro

| Fase | URL principal |
|------|---------------|
| Dia 1 | Carrd |
| Pós-deploy | `github.io/siftedblue-site` |
| Futuro | Domínio custom |

Documente a URL Carrd em `site.config.json` → `carrd_url` (opcional, para referência).

## Sunset

Ver [07-MEDIUM-AND-CARRD.md](./07-MEDIUM-AND-CARRD.md) — desative Carrd após 2 semanas estáveis no GitHub Pages.
