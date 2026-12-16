# AFFMOVEIS: site institucional e catálogo

[![CI](https://github.com/Vinissokkj/affmoveis/actions/workflows/ci.yml/badge.svg)](https://github.com/Vinissokkj/affmoveis/actions/workflows/ci.yml)

Site institucional e catálogo de produtos da **AFFMOVEIS**, fábrica de móveis escolares do Rio de Janeiro. O visitante navega pelo catálogo, monta uma lista de orçamento com os modelos, cores e quantidades que precisa e envia o pedido para a fábrica por WhatsApp ou e-mail.

**Em produção:** [www.affmoveis.center](https://www.affmoveis.center)

![Página inicial](docs/screenshots/home.png)

| Catálogo | Produto |
|---|---|
| ![Catálogo](docs/screenshots/catalogo.png) | ![Página de produto](docs/screenshots/produto.png) |

| Orçamento | Celular |
|---|---|
| ![Formulário de orçamento](docs/screenshots/orcamento.png) | <img src="docs/screenshots/home-celular.png" alt="Página inicial no celular" width="260"> |

## Funcionalidades

- **Catálogo com filtros** por faixa etária, ambiente e linha. O estado dos filtros fica na URL, então a busca pode ser compartilhada.
- **Página de produto** com galeria, escolha de cores, quantidade e abas técnicas (descritivo e tabela de alturas por tamanho).
- **Lista de orçamento** que persiste no navegador e fica sincronizada entre abas abertas.
- **Formulário de orçamento** com máscaras, validação de CNPJ pelos dígitos verificadores, mensagens de erro por campo e foco no primeiro campo inválido.
- **Envio por WhatsApp ou e-mail** com número do pedido e página de confirmação com o resumo.
- **SEO:** metadados por página, `sitemap.xml`, `robots.txt`, dados estruturados (JSON-LD) e imagem de compartilhamento.
- **Acessibilidade:** foco visível, link "Pular para o conteúdo", alvos de toque de 44 px e estados que não dependem só de cor.
- **Layout responsivo** do celular ao desktop, com animações de entrada e rolagem suave na página inicial.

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
│   ├── orcamento/        # Lista + formulário e /orcamento/enviado
│   ├── sobre/ qualidade/ contato/ faq/ privacidade/
│   ├── sitemap.ts        # sitemap.xml
│   └── robots.ts         # robots.txt
├── components/           # Componentes por área
│   ├── ui/               # Botão, campo, checkbox e outros componentes base
│   ├── catalog/          # Catálogo
│   ├── product/          # Página de produto
│   ├── quote/            # Orçamento (lista, formulário, confirmação)
│   ├── home/ motion/     # Página inicial e animações
│   └── ...               # Header, Footer, navegação
├── content/              # Textos e dados (produtos, empresa, página inicial)
├── lib/                  # Regras sem interface: orçamento, validação, mensagem, SEO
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
| `NEXT_PUBLIC_EMAIL_COMERCIAL` | E-mail que recebe os pedidos de orçamento |

Sem essas variáveis o site funciona, mostra os dados de contato como pendentes e avisa que o envio ainda não está disponível.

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
- **Lista de orçamento como store externa.** Em vez de Context com `useEffect`, a lista é uma store lida com `useSyncExternalStore` e salva no `localStorage`. Isso evita erro de hidratação (no servidor a lista começa vazia) e mantém abas abertas sincronizadas pelo evento `storage`. Os dados lidos do `localStorage` são validados antes do uso.
- **Envio sem back-end próprio.** O pedido sai pronto por WhatsApp ou e-mail. Assim o site não armazena dados pessoais em servidor, o que simplifica a adequação à LGPD. Os dados do formulário não são salvos no navegador.
- **Acessibilidade além do design.** Estados que o design não previa (erro em campo, foco, chip ativo, opção marcada) foram criados sem depender só de cor, e as áreas de toque têm no mínimo 44 px.

## Qualidade

- **Integração contínua:** a cada push na `main` e em todo pull request, o GitHub Actions roda lint, verificação de tipos, testes, build de produção e os testes ponta a ponta.
- **Testes unitários e de componentes:** validação do formulário (CNPJ, telefone, campos obrigatórios) e o botão "Adicionar ao orçamento".
- **Teste ponta a ponta do orçamento**, no desktop e no celular: adiciona um produto, tenta enviar o formulário vazio, preenche os dados e confere a mensagem enviada ao WhatsApp e a página de confirmação.

## Fluxo de trabalho

- Cada mudança nasce de uma **issue** e anda num quadro **Kanban** (GitHub Projects): *A fazer*, *Em andamento* e *Concluído*.
- O trabalho é feito numa **branch** por mudança e entra na `main` por **pull request**, com o modelo de PR e o CI verde.
- Commits seguem o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/) (`feat:`, `fix:`, `test:`, `ci:`, `chore:`).

## Licença

Código de uso privado, desenvolvido para a AFFMOVEIS. Fotos, marca e textos pertencem à empresa.
