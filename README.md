# AFFMOVEIS — site institucional e catálogo

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4. Decisões técnicas em [`docs/decisoes.md`](docs/decisoes.md).

## Comandos

```bash
npm install      # instala as dependências
npm run dev      # desenvolvimento em http://localhost:3000
npm run build    # build de produção
npm run start    # serve o build de produção
npm run lint     # ESLint
```

## Configuração

Copie `.env.example` para `.env.local` e preencha:

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domínio público (sitemap, robots, links canônicos, dados estruturados) |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp comercial, só dígitos, com 55 + DDD |
| `NEXT_PUBLIC_EMAIL_COMERCIAL` | E-mail que recebe os pedidos de orçamento |

## Páginas

| Rota | Figma | O que faz |
|---|---|---|
| `/` | Home `4:5` | Página inicial |
| `/produtos` | Catálogo `5:6` | Lista com filtros (o estado fica na URL: `?faixa=…&ambiente=…`) |
| `/produtos/[slug]` | Produto `7:6` | Galeria, cores, quantidade e abas técnicas |
| `/orcamento` | Orçamento `8:6` | Carrinho + formulário; envio por WhatsApp ou e-mail |
| `/orcamento/enviado` | Confirmação `8:173` | Número e resumo do pedido |
| `/sobre`, `/qualidade`, `/orgaos-publicos`, `/contato`, `/privacidade` | — (fora do Figma) | Páginas institucionais com dados públicos da empresa |

## Onde estão as coisas

- `src/styles/tokens.css`: tokens de design (cores, espaçamento, raios, sombra, tipografia `type-*`)
- `src/components/`: componentes do Figma (um por componente) e blocos de página
- `src/content/`: textos e dados (`site.ts`, `home.ts`, `products.ts`); placeholders pendentes ficam aqui
- `src/lib/`: orçamento (estado + localStorage), validação, mensagem de WhatsApp/e-mail, SEO
