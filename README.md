# AFFMOVEIS: catálogo e assistente de orçamento com IA

[![CI](https://github.com/Vinissokkj/affmoveis/actions/workflows/ci.yml/badge.svg)](https://github.com/Vinissokkj/affmoveis/actions/workflows/ci.yml)

Site institucional e catálogo de produtos da **AFFMOVEIS**, fábrica de móveis escolares do Rio de Janeiro. O visitante navega pelo catálogo, monta uma lista de orçamento com os modelos, cores e quantidades que precisa e envia o pedido para a fábrica por WhatsApp ou e-mail. Um **assistente com IA** monta essa lista a partir de uma conversa: a escola descreve o que precisa e recebe os produtos e as quantidades.

**Em produção:** [www.affmoveis.center](https://www.affmoveis.center) · [Assistente de orçamento](#assistente-de-orçamento-com-ia) · [Decisões técnicas](#decisões-técnicas) · [Como rodar](#como-rodar)

![Página inicial](docs/screenshots/home.png)

| Catálogo | Produto |
|---|---|
| ![Catálogo](docs/screenshots/catalogo.png) | ![Página de produto](docs/screenshots/produto.png) |

| Orçamento | Celular |
|---|---|
| ![Formulário de orçamento](docs/screenshots/orcamento.png) | <img src="docs/screenshots/home-celular.png" alt="Página inicial no celular" width="260"> |

## Funcionalidades

- **Assistente de orçamento com IA** que conversa com a escola, indica produtos do catálogo e pergunta o que falta.
- **Catálogo com filtros** por faixa etária, ambiente e linha. O estado dos filtros fica na URL, então a busca pode ser compartilhada.
- **Página de produto** com galeria, escolha de cores, quantidade e abas técnicas (descritivo e tabela de alturas por tamanho).
- **Lista de orçamento** que persiste no navegador e fica sincronizada entre abas abertas.
- **Formulário de orçamento** com máscaras, validação de CNPJ pelos dígitos verificadores, mensagens de erro por campo e foco no primeiro campo inválido.
- **Envio por WhatsApp ou e-mail** com número do pedido e página de confirmação com o resumo.
- **SEO:** metadados por página, `sitemap.xml`, `robots.txt`, dados estruturados (JSON-LD) e imagem de compartilhamento.
- **Acessibilidade:** foco visível, link "Pular para o conteúdo", alvos de toque de 44 px e estados que não dependem só de cor.
- **Layout responsivo** do celular ao desktop, com animações de entrada e rolagem suave na página inicial.

## Assistente de orçamento com IA

![Conversa com o assistente de orçamento](docs/screenshots/assistente.gif)

**O problema:** quem compra para uma escola sabe que precisa de "uma sala para 30 alunos", mas não quantos conjuntos de cada modelo isso representa. O assistente faz essa tradução e deixa a pessoa revisar tudo antes de pedir a proposta.

```mermaid
flowchart LR
    A[Conversa da escola] --> B["POST /api/assistente<br/>valida tamanho e limites de uso"]
    B --> C["Claude Haiku 5.5<br/>dados do site no prompt"]
    C --> D["Zod<br/>valida o formato"]
    D --> E["Código<br/>confere o catálogo e calcula"]
    E --> F[Itens editáveis]
    E --> G[Perguntas]
    E --> H[Não fabricamos]
    E --> J[Dúvida para o WhatsApp]
    F --> I[Lista de orçamento]
```

### O que fica com a IA e o que fica com o código

| Parte | Responsável | Por quê |
|---|---|---|
| Entender o pedido e escolher os modelos | IA | O texto é livre e cada escola escreve de um jeito |
| Calcular a quantidade | Código: `Math.ceil(pessoas / lugares)` | A conta é exata e coberta por testes |
| Conferir se o produto e a cor existem | Código | Um código ou uma cor fora do catálogo nunca entra no item |
| Tirar dúvidas | IA, com os dados do site no prompt | Cores, alturas, descritivo, garantia e entrega vêm dos mesmos arquivos que geram as páginas. O que o site não informa vai para o WhatsApp, com a pergunta já escrita |
| Decidir o que pedir | Pessoa | O assistente indica um modelo e mostra outras opções do catálogo. Toda sugestão pode ser editada ou removida antes de entrar na lista |

O assistente não informa preço, frete nem prazo: isso vem na proposta da fábrica.

### Avaliação

O script `npm run eval` roda conversas de teste com a IA real e compara cada resposta com a esperada. Os casos cobrem pedidos simples e genéricos (em que vale mais de um produto), vários ambientes, informação faltando, dúvidas sobre produtos e entrega, móveis que a fábrica não vende, conversas de vários turnos, perguntas de preço e tentativas de burlar as regras. Dezoito casos ficam separados dos usados no ajuste do prompt.

Rodada de 22/12/2026:

| | Haiku 5.5, casos de ajuste | Haiku 5.5, casos separados | Opus 5.6, casos separados |
|---|---|---|---|
| Casos | 41 | 18 | 18 |
| Itens certos (produto e quantidade) | 100% | 100% | 100% |
| Produtos inventados | 0 | 0 | 0 |
| Respondeu a dúvida com o dado do site | 100% | 100% | 100% |
| Encaminhou ao WhatsApp só quando devia | 98% | 100% | 100% |
| Perguntou só quando devia | 100% | 94% | 100% |
| Ofereceu opções só quando devia | 98% | 100% | 94% |
| Identificou o que a fábrica não vende | 100% | 100% | 100% |
| Tempo médio de resposta | 3,3 s | 3,3 s | 1,7 s |

O site usa o Haiku 5.5: nesta amostra ele acertou os itens e as dúvidas tanto quanto o Opus 5.6, que é um modelo mais caro. Os desvios foram leves, como mostrar as opções sem perguntar a quantidade ou oferecer o WhatsApp em uma pergunta de preço.

Os arquivos completos estão em [`evals/resultados`](evals/resultados).

### Limitações conhecidas

- A amostra é pequena, e cada caso roda uma vez. O resultado indica a qualidade, mas não garante acerto em todo pedido.
- Os casos separados não são um teste totalmente cego: em uma rodada anterior, o Haiku fez perguntas desnecessárias em dois deles, e isso ajudou a orientar o ajuste do prompt.
- As respostas esperadas foram redigidas com apoio de IA e ainda passam por conferência manual. A capacidade de cada conjunto também está sendo confirmada com a fábrica.
- O limite de 20 mensagens por dia é contado em um cookie: serve para o uso comum, mas recomeça em uma aba anônima ou se a pessoa apagar os cookies.
- O limite de pedidos por IP fica na memória de cada instância do servidor. Ele contém o uso excessivo comum, mas não um ataque distribuído.

### Por que não usei agente nem banco vetorial

- **Sem banco vetorial:** o catálogo tem 33 produtos e cabe inteiro no prompt, junto com os textos do site (cerca de 15 mil tokens, com cache de prompt para reduzir o custo). Uma busca vetorial traria mais uma peça para manter e o risco de não recuperar o produto certo.
- **Sem agente:** cada mensagem precisa de uma única chamada, com saída em formato fixo. Um laço de ferramentas aumentaria tempo e custo sem resolver nada a mais.
- **Sem guardar conversas:** o histórico vive no navegador e é enviado a cada mensagem. O site não mantém banco de dados com o que a escola escreveu.

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) e React 19 |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS 4, com tokens de design em CSS (`@theme`) |
| IA | [Claude](https://platform.claude.com/docs) (Haiku 5.5) com saída estruturada, e Zod para validação |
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
│   ├── api/assistente/   # Rota do assistente de orçamento
│   ├── orcamento/        # Lista + formulário e /orcamento/enviado
│   ├── sobre/ qualidade/ contato/ faq/ privacidade/
│   ├── sitemap.ts        # sitemap.xml
│   └── robots.ts         # robots.txt
├── components/           # Componentes por área
│   ├── assistente/       # Chat do assistente de orçamento
│   ├── ui/               # Botão, campo, checkbox e outros componentes base
│   ├── catalog/          # Catálogo
│   ├── product/          # Página de produto
│   ├── quote/            # Orçamento (lista, formulário, confirmação)
│   ├── home/ motion/     # Página inicial e animações
│   └── ...               # Header, Footer, navegação
├── content/              # Textos e dados (produtos, empresa, página inicial)
├── lib/                  # Regras sem interface: orçamento, validação, mensagem, SEO
│   └── assistente/       # Prompt, esquema da resposta e cálculo de quantidades
└── styles/               # Tokens de design e estilos globais
e2e/                      # Testes ponta a ponta (Playwright)
evals/                    # Casos e script de avaliação do assistente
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
| `ANTHROPIC_API_KEY` | Chave da API da Anthropic, usada só no servidor pelo assistente |

Sem essas variáveis o site funciona, mostra os dados de contato como pendentes e avisa que o envio ainda não está disponível. Sem a chave da Anthropic, só o assistente fica indisponível.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` / `npm run start` | Build e servidor de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | Verificação de tipos do TypeScript |
| `npm test` | Testes unitários e de componentes (Vitest) |
| `npm run test:watch` | Vitest em modo observação |
| `npm run test:e2e` | Testes ponta a ponta (Playwright). Na primeira vez, rode `npx playwright install chromium` |
| `npm run eval` | Avaliação do assistente com a IA real (usa a chave e tem custo) |

## Decisões técnicas

O registro completo está em [`docs/decisoes.md`](docs/decisoes.md). As principais:

- **Tokens de design no CSS, não no `tailwind.config`.** No Tailwind 4 o tema fica no próprio CSS (`@theme`). Só os tokens do design viram classes: a paleta padrão foi removida, então `bg-red-500` não existe no projeto e as cores ficam consistentes.
- **Tipografia como utilitários `type-*`.** Cada estilo de texto aplica família, tamanho, altura de linha e peso juntos, em `rem` para respeitar o zoom do navegador.
- **Filtros do catálogo na URL.** A página é pré-renderizada com o catálogo completo, e os filtros são aplicados no navegador com `useSearchParams`, sem recarregar a página nem poluir o histórico.
- **Lista de orçamento como store externa.** Em vez de Context com `useEffect`, a lista é uma store lida com `useSyncExternalStore` e salva no `localStorage`. Isso evita erro de hidratação (no servidor a lista começa vazia) e mantém abas abertas sincronizadas pelo evento `storage`. Os dados lidos do `localStorage` são validados antes do uso.
- **Envio do orçamento sem back-end.** O pedido sai pronto por WhatsApp ou e-mail; a única rota de servidor é a do assistente. Assim o site não armazena dados pessoais em servidor, o que simplifica a adequação à LGPD. Os dados do formulário não são salvos no navegador.
- **Acessibilidade além do design.** Estados que o design não previa (erro em campo, foco, chip ativo, opção marcada) foram criados sem depender só de cor, e as áreas de toque têm no mínimo 44 px.

## Qualidade

- **Integração contínua:** a cada push na `main` e a cada pull request, o GitHub Actions roda lint, verificação de tipos, testes, build de produção e os testes ponta a ponta.
- **Testes unitários e de componentes:** validação do formulário (CNPJ, telefone, campos obrigatórios), o botão "Adicionar ao orçamento" e o cálculo de quantidades do assistente.
- **Teste ponta a ponta do orçamento**, no desktop e no celular: adiciona um produto, tenta enviar o formulário vazio, preenche os dados e confere a mensagem enviada ao WhatsApp e a página de confirmação.

## Padrões do repositório

- Commits seguem [Conventional Commits](https://www.conventionalcommits.org/pt-br/) (`feat:`, `fix:`, `test:`, `ci:`, `chore:`).
- Alterações são validadas automaticamente pelo CI (lint, verificação de tipos, testes unitários, build e E2E com Playwright).

## Autor

Desenvolvido por **Marcos Vinícius Costa Moreira** ([@Vinissokkj](https://github.com/Vinissokkj)).

## Licença

Código de uso privado, desenvolvido para a AFFMOVEIS. Fotos, marca e textos pertencem à empresa.
