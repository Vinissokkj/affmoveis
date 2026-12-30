# AFFMOVEIS: catálogo de móveis escolares

[![CI](https://github.com/Vinissokkj/affmoveis/actions/workflows/ci.yml/badge.svg)](https://github.com/Vinissokkj/affmoveis/actions/workflows/ci.yml)

Site institucional e catálogo de produtos da **AFFMOVEIS**, fábrica de móveis escolares do Rio de Janeiro. O visitante navega pelo catálogo, vê medidas e cores de cada modelo e pede o orçamento pelo WhatsApp da fábrica, com o produto escolhido já escrito na mensagem.

**Em produção:** [www.affmoveis.center](https://www.affmoveis.center) · [Versão com assistente de IA](#versão-com-assistente-de-ia) · [Decisões técnicas](#decisões-técnicas) · [Como rodar](#como-rodar)

![Página inicial](docs/screenshots/home.png)

| Catálogo | Produto |
|---|---|
| ![Catálogo](docs/screenshots/catalogo.png) | ![Página de produto](docs/screenshots/produto.png) |

<img src="docs/screenshots/home-celular.png" alt="Página inicial no celular" width="260">

## Funcionalidades

- **Catálogo com filtros** por faixa etária, ambiente e linha. O estado dos filtros fica na URL, então a busca pode ser compartilhada.
- **Página de produto** com galeria, escolha de cores e abas técnicas (descritivo e tabela de alturas por tamanho).
- **Pedido pelo WhatsApp:** o número fica no topo de todas as páginas, e o botão do produto abre a conversa com o modelo e as cores escolhidas.
- **SEO:** metadados por página, `sitemap.xml`, `robots.txt`, dados estruturados (JSON-LD) e imagem de compartilhamento.
- **Acessibilidade:** foco visível, link "Pular para o conteúdo", alvos de toque de 44 px e estados que não dependem só de cor.
- **Layout responsivo** do celular ao desktop, com animações de entrada e rolagem suave na página inicial.

## Versão com assistente de IA

Até 30/12/2026 o site tinha uma lista de orçamento e um assistente com IA (Claude), que montava essa lista a partir de uma conversa. A empresa preferiu um site mais simples, só com o catálogo e o WhatsApp, e os dois foram retirados.

O código, a avaliação com 59 casos e a documentação dessa versão continuam no histórico: [ver a versão com o assistente](https://github.com/Vinissokkj/affmoveis/tree/3d6a166#assistente-de-orçamento-com-ia).

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) e React 19 |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS 4, com tokens de design em CSS (`@theme`) |
| Animações | [Motion](https://motion.dev) e [Lenis](https://lenis.darkroom.engineering) |
| Testes | Vitest e Testing Library (unitários e de componentes), Playwright (ponta a ponta) |
| Qualidade | ESLint, verificação de tipos e GitHub Actions |
| Hospedagem | Vercel |

## Arquitetura de pastas

```
src/
├── app/                  # Rotas (App Router)
│   ├── page.tsx          # Página inicial
│   ├── produtos/         # Catálogo, destaques e /produtos/[slug]
│   ├── sobre/ qualidade/ contato/ faq/ privacidade/
│   ├── sitemap.ts        # sitemap.xml
│   └── robots.ts         # robots.txt
├── components/           # Componentes por área
│   ├── ui/               # Botão, checkbox e outros componentes base
│   ├── catalog/          # Catálogo
│   ├── product/          # Página de produto
│   ├── home/ motion/     # Página inicial e animações
│   └── ...               # Header, Footer, navegação
├── content/              # Textos e dados (produtos, empresa, página inicial)
├── lib/                  # Regras sem interface: catálogo, WhatsApp, SEO
└── styles/               # Tokens de design e estilos globais
e2e/                      # Testes ponta a ponta (Playwright)
docs/                     # Decisões técnicas e capturas de tela
```

## Como rodar

Requisitos: Node.js 24 ou mais novo.

```bash
npm install
cp .env.example .env.local   # e preencha as variáveis abaixo
npm run dev                  # http://localhost:3000
```

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domínio público (sitemap, robots, links canônicos, dados estruturados) |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp comercial, só dígitos, com 55 + DDD |
| `NEXT_PUBLIC_EMAIL_COMERCIAL` | E-mail comercial exibido no site |

Todas são opcionais: sem elas, o site usa os contatos definidos em `src/content/site.ts`.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` / `npm run start` | Build e servidor de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | Verificação de tipos do TypeScript |
| `npm test` | Testes unitários e de componentes (Vitest) |
| `npm run test:watch` | Vitest em modo observação |
| `npm run test:e2e` | Testes ponta a ponta (Playwright). Na primeira vez, rode `npx playwright install chromium` |

## Decisões técnicas

O registro completo está em [`docs/decisoes.md`](docs/decisoes.md). As principais:

- **Tokens de design no CSS, não no `tailwind.config`.** No Tailwind 4 o tema fica no próprio CSS (`@theme`). Só os tokens do design viram classes: a paleta padrão foi removida, então `bg-red-500` não existe no projeto e as cores ficam consistentes.
- **Tipografia como utilitários `type-*`.** Cada estilo de texto aplica família, tamanho, altura de linha e peso juntos, em `rem` para respeitar o zoom do navegador.
- **Filtros do catálogo na URL.** A página é pré-renderizada com o catálogo completo, e os filtros são aplicados no navegador com `useSearchParams`, sem recarregar a página nem poluir o histórico.
- **Pedido sem back-end.** O orçamento é pedido direto pelo WhatsApp. O site não tem formulário nem guarda dados pessoais, o que simplifica a adequação à LGPD.
- **Acessibilidade além do design.** Estados que o design não previa (erro em campo, foco, chip ativo, opção marcada) foram criados sem depender só de cor, e as áreas de toque têm no mínimo 44 px.

## Qualidade

- **Integração contínua:** a cada push na `main` e a cada pull request, o GitHub Actions roda lint, verificação de tipos, testes, build de produção e os testes ponta a ponta.
- **Teste de componente:** a mensagem do WhatsApp leva o produto e as cores escolhidas.
- **Testes ponta a ponta**, no desktop e no celular: botão do WhatsApp no topo, mensagem da página do produto e redirecionamento do endereço antigo do orçamento.

## Padrões do repositório

- Commits seguem [Conventional Commits](https://www.conventionalcommits.org/pt-br/) (`feat:`, `fix:`, `test:`, `ci:`, `chore:`).
- Alterações são validadas automaticamente pelo CI (lint, verificação de tipos, testes unitários, build e E2E com Playwright).

## Autor

Desenvolvido por **Marcos Vinícius Costa Moreira** ([@Vinissokkj](https://github.com/Vinissokkj)).

## Licença

Código de uso privado, desenvolvido para a AFFMOVEIS. Fotos, marca e textos pertencem à empresa.
