# Decisões de implementação

Registro de decisões que interpretam ou complementam o design do Figma.

## 2026-11-13 — Etapa 1: base e tokens

### Tailwind 4: tokens no CSS (`@theme`), sem `tailwind.config`
O `create-next-app` atual instala **Next.js 16.4** e **Tailwind CSS 4.3**. No Tailwind 4 a configuração do tema fica no próprio CSS (bloco `@theme`); o `tailwind.config.js` é só um modo de compatibilidade legado.
Por isso, os tokens estão em um único arquivo, `src/styles/tokens.css`:
- `:root` → CSS variables primitivas (`--navy-900`…) e semânticas, com **os mesmos nomes das variáveis do Figma** (`--color-bg-page`, `--color-text-on-action`…);
- `@theme` → expõe ao Tailwind as cores semânticas por utilitário (`--background-color-*`, `--text-color-*`, `--border-color-*`), o espaçamento, os raios e a sombra.

Isso cumpre a regra da especificação do projeto (“tokens em tailwind.config e CSS variables”) com a ferramenta nativa da versão instalada.

### Somente tokens viram classes
A paleta, os raios e as sombras padrão do Tailwind foram removidos (`--color-*: initial` etc.). Classes como `bg-red-500` ou `shadow-lg` **não existem** no projeto. Primitivas não viram classe: componentes usam só `bg-page`, `text-primary`, `border-default`…

### Tipografia como utilitários `type-*`
Cada estilo de texto do Figma virou um utilitário que aplica família, tamanho, altura de linha e peso juntos: `type-h1`, `type-h2`, `type-h3`, `type-h4`, `type-body-lg`, `type-body`, `type-body-sm`, `type-body-strong`, `type-label-caps`, `type-button`, `type-caption`. Valores em `rem` para respeitar o zoom de texto do navegador.

### Espaçamento: tokens nomeados + escala numérica
Os tokens (`p-md`, `gap-lg`, `mt-2xl`…) são o padrão para padding, margem e gap. A escala numérica do Tailwind continua disponível só para dimensões que não são espaçamento (ex.: `min-h-11` = 44 px de alvo de toque).
Atenção: como os nomes `sm`, `md`, `lg`, `xl` coincidem com os de contêiner, `max-w-md` resolve para o **espaçamento** (16 px). Para largura de contêiner, use `max-w-site` (1312 px).

### Foco visível global
`:focus-visible` aplica um anel de 2 px em `border-focus` (#2A7FA8) com afastamento de 2 px em todo o site.

### Itens da especificação do projeto não encontrados no Figma (Etapa 1)
As variáveis `text-success`, `text-error`, `radius-xl` e a sombra de card em hover não aparecem nos nós lidos (Home, Orçamento, Confirmação, Button, Input Field, Product Card). Foram mantidas com os valores da especificação do projeto.

## 2026-11-13 — Etapa 2: componentes

### Bordas não somam altura (igual ao Figma)
No Figma o traço dos componentes não conta no tamanho. Para manter as alturas do design:
- Button secundário: contorno de 1,5 px feito com sombra interna → 48 px;
- Filter Chip: padding vertical de `xs − 1px` → 38 px;
- Input Field: padding vertical de `sm − 1px` → 50 px.

### Filter Chip com área de toque de 44 px
O chip tem 38 px de altura no Figma, abaixo dos 44 px exigidos. A altura visual foi mantida e a área clicável foi estendida 4 px acima e abaixo com um pseudo-elemento invisível.

### Estados que não existem no Figma
- **Input Field com erro:** borda de 2 px e mensagem em `text-error`. Foi criado o token derivado `border-error` (mesma cor de `text-error`).
- **Filter Chip em hover:** a borda muda para `border-brand`.
- **Button desabilitado:** opacidade de 60%.
- **Links do menu na página atual:** cor `text-link` e `aria-current="page"`.

### Header no celular e tablet (< 1024 px)
- O menu vira um botão ☰ (44 × 44 px) que abre um painel com os links, um por linha, e fecha com Esc ou ao clicar num link.
- O botão do orçamento fica sempre visível; abaixo de 640 px o texto encurta para “Orçamento (n)”.
- Na barra superior, “Fabricante no Rio de Janeiro desde 1986” só aparece a partir de 768 px.
- O logo usa H4 abaixo de 640 px e H3 a partir daí.
- Há um link “Pular para o conteúdo”, visível só com o foco do teclado, que leva a `#conteudo`.

### Footer no celular e tablet
Uma coluna no celular, duas a partir de 640 px e quatro a partir de 1024 px.

### Cards de produto e de categoria
- O **Category Card** inteiro é um link.
- O **Product Card** tem duas ações separadas: “Adicionar ao orçamento” (ligada ao carrinho na Etapa 5) e “Ver ficha técnica” (link).
- As fotos mantêm a proporção do Figma: 10:7 no produto e 8:5 na categoria.

### Dados pendentes
Telefone, e-mail e CNPJ vêm de `src/content/site.ts`. Enquanto pendentes, exibem o placeholder do Figma (`[telefone]`, `[e-mail]`, `[CNPJ]`); o e-mail é lido de `NEXT_PUBLIC_EMAIL_COMERCIAL`, quando definido.

## 2026-11-13 — Etapa 3: Home

### Header e Footer no layout raiz
`src/app/layout.tsx` renderiza `Header`, `<main id="conteudo">` e `Footer` em todas as páginas. As páginas não declaram outro `<main>`.

### Projetos realizados sem o link "Ver projeto"
Os 3 cards de projeto usam o Category Card, como no Figma. Ainda não existem páginas de projeto (nem o cliente forneceu os dados), então os cards aparecem **sem** o link "Ver projeto →". O link volta automaticamente quando `href` for preenchido em `src/content/home.ts`.

### Botões que dependem de dados pendentes
- **Baixar catálogo (PDF):** aponta para `/catalogo/catalogo-affmoveis.pdf`. Coloque o arquivo em `public/catalogo/`; até lá, o link dá 404.
- **Falar no WhatsApp:** usa `NEXT_PUBLIC_WHATSAPP`. Sem a variável, o botão leva para `/contato`.
- **Categorias:** levam a `/produtos?etapa=<slug>`; o filtro é implementado na Etapa 4.

### Imagem do Category Card com altura fixa
No Figma a foto do Category Card tem 180 px de altura em qualquer largura (288, 310 ou 421 px). Ela ficou fixa em 180 px, em vez da proporção usada na Etapa 2.

### Home no tablet e no celular
| Seção | Celular (< 640) | Tablet (640–1023) | Desktop (≥ 1024) |
|---|---|---|---|
| Hero | texto e depois a foto (4:3); botões empilhados; título H2 | foto 16:9; botões lado a lado | duas colunas; foto de 560 × 420; título H1 |
| Credenciais | 1 coluna | 2 colunas | 4 colunas |
| Categorias | 1 coluna | 2 colunas | 4 colunas |
| Diferenciais | 1 coluna | 2 colunas | 4 colunas |
| Órgãos públicos | texto e botão empilhados | idem | texto à esquerda e botão à direita |
| Projetos | 1 coluna | 2 colunas (≥ 768) | 3 colunas |
| Como funciona | 1 coluna | 3 colunas (≥ 768) | 3 colunas |
| CTA final | botões empilhados, largura total | botões lado a lado | idem |

Títulos de seção: H3 no celular e H2 a partir de 768 px. Espaço vertical das seções: 64 px no celular e no tablet, 96 px no desktop.

## 2026-11-13 — Etapa 4: Catálogo e Produto

### Filtros na URL
O estado dos filtros fica na URL (`/produtos?faixa=fundamental-i&ambiente=sala-de-aula&ordem=nome`), então a busca pode ser compartilhada e salva nos favoritos.
- Dentro de um grupo vale **OU** (Fundamental I ou II); entre grupos vale **E** (faixa e ambiente e material…).
- `?categoria=` (linhas do rodapé: conjuntos-escolares, moveis-de-aco…) muda o título e a trilha, como no Figma ("Conjuntos Escolares").
- A página é pré-renderizada com o catálogo completo, e os filtros são aplicados no navegador (`useSearchParams` dentro de `<Suspense>`). Mudar um filtro não recarrega a página nem cria uma entrada nova no histórico.
- As categorias da Home viram atalhos de filtro: "Ensino Fundamental" leva a `?faixa=fundamental-i&faixa=fundamental-ii`.

### Itens que o Figma não desenha
- **Chips de filtro ativo** têm um "×" e removem o filtro ao clicar.
- **Estado vazio:** "Nenhum produto com esses filtros" + "Limpar filtros".
- **Ordenação:** "Mais solicitados" (a ordem do catálogo; não há dado real de procura), "Nome (A–Z)" e "Código".
- **Checkbox marcado:** além do fundo azul-escuro, mostra um visto branco, para não depender só da cor.
- **Cor escolhida:** o nome aparece ao lado do título ("Cor da estrutura: Azul"), pelo mesmo motivo.
- **Miniaturas da galeria:** trocam a foto principal; clicar de novo volta para a principal.
- **Abas sem conteúdo no Figma** (Materiais, Normas, Garantia, Downloads) mostram textos `[confirmar…]` até haver dados reais.

### Catálogo no celular e no tablet (< 1024 px)
- Os filtros ficam recolhidos atrás do botão "Mostrar filtros (n)" e abrem acima dos resultados.
- Cada opção de filtro tem 44 px de altura para toque; no desktop mantém o ritmo do Figma, de 34 px.
- Grade de produtos: 1 coluna (< 640), 2 colunas (640–1279) e 3 colunas (≥ 1280).

### Produto no celular e no tablet (< 1024 px)
- A galeria vem acima das informações, em largura total (proporção 640:520).
- As abas rolam na horizontal, e as tabelas de medidas ficam em uma coluna abaixo de 768 px.

### Fotos dos cards com altura fixa
No Figma a foto do Product Card tem 210 px de altura em qualquer largura (300 ou 421 px). Ficou fixa, como já tinha sido feito com o Category Card.

### Quantidade inicial = 100
Valor exibido no Figma (Produto, nó 7:70). Mínimo 1. Fácil de mudar em `QUANTIDADE_INICIAL` (`ProductOptions.tsx`).

### Cores das amostras
As cores do Figma usam as próprias cores primitivas do projeto (azul = navy-800, cinza = gray-600…). Por isso as amostras em `products.ts` apontam para essas variáveis, sem hex solto. A paleta real de fabricação continua pendente.

### Correção no layout raiz
O `<main>` deixou de ser flex: em flex, os contêineres com `mx-auto` encolhiam até a largura do conteúdo (a trilha de navegação aparecia centralizada).

## 2026-11-13 — Etapa 5: carrinho de orçamento

### "Ambientes" no menu
Não há página própria (nem no Figma). O link abre `/produtos#filtro-ambiente`: o painel de filtros já vem aberto (inclusive no celular) e a página rola até o grupo "Ambiente".

### Estado do orçamento: store externa em vez de Context
A especificação do projeto previa React Context + localStorage. Foi usada uma store externa (`src/lib/orcamento.ts`) lida com `useSyncExternalStore`, também salva em localStorage, pelos motivos abaixo:
- não causa erro de hidratação, porque no servidor a lista começa vazia;
- não precisa de um Provider no layout;
- sincroniza abas abertas ao mesmo tempo (evento `storage`).

O comportamento para o usuário é o mesmo.

### Como os itens entram no orçamento
- O mesmo produto com cores diferentes vira outra linha. Adicionar de novo com as mesmas cores soma a quantidade.
- **Pelo card:** 1 unidade, com as primeiras cores disponíveis.
- **Pela página do produto:** as cores e a quantidade escolhidas.
- O contador "Meu Orçamento (n)" mostra o número de **linhas**, como no Figma ("3 itens · 130 unidades").
- Depois de adicionar, o botão mostra "Adicionado ao orçamento ✓" por 2,5 s e um aviso é lido por leitores de tela.

### Formulário (LGPD)
- Os campos são exatamente os do Figma; só o nº da ata ou edital é opcional.
- A validação acontece ao sair de cada campo e no envio. As mensagens estão em português, e o primeiro campo com erro recebe o foco.
- O CNPJ é validado pelos dígitos verificadores, não só pela contagem de 14 dígitos.
- O CNPJ e o telefone são formatados enquanto o usuário digita.
- **Os dados pessoais não são salvos no navegador.** Só ficam guardados:
  - os itens do orçamento (localStorage);
  - o número e os itens do último envio (localStorage);
  - o link de reenvio, que contém os dados, apenas na aba atual (sessionStorage), para o "Enviar novamente".

### Envio
- **Número do orçamento:** `AFF-AAAAMMDD-XXXX` (data + 4 caracteres aleatórios), gerado no navegador.
- **WhatsApp:** abre `https://wa.me/<NEXT_PUBLIC_WHATSAPP>?text=…` em nova aba, com os itens e os dados formatados.
- **E-mail:** abre o programa de e-mail (`mailto:`) com o assunto "Solicitação de orçamento nº …".
  - A rota de API para envio direto continua "a definir", como diz a especificação do projeto.
- Enquanto a variável de ambiente estiver vazia, o botão mostra um aviso e não envia nada. Veja `.env.example`.
- Depois do envio, o carrinho é esvaziado e a página vai para `/orcamento/enviado`.
  - A confirmação tem um "Enviar novamente" para o caso de o WhatsApp ou o e-mail não ter aberto.

### PDF
"Baixar lista em PDF" e "Baixar resumo em PDF" abrem a impressão do navegador, onde o usuário escolhe "Salvar como PDF".
- A impressão tem layout próprio: sem cabeçalho, rodapé, formulário nem botões, e a quantidade aparece como texto.
- Não foi adicionada uma biblioteca de PDF (a especificação do projeto pede para perguntar antes de adicionar dependências grandes). Se for preciso gerar o arquivo PDF direto, sem passar pela impressão, dá para adicionar uma biblioteca depois.

### Estados que o Figma não desenha
- **Orçamento vazio:** "Seu orçamento está vazio" + "Ver produtos".
- **Confirmação sem envio recente:** "Nenhum orçamento enviado recentemente" + "Ver produtos".
- **Erros no formulário:** um resumo no topo, mensagens embaixo de cada campo e um aviso quando o canal de envio não está configurado.

### Orçamento no celular (< 768 px)
Cada linha da tabela vira um bloco: produto, depois "Cor: …", e por fim a quantidade e "Remover". O formulário fica abaixo da lista (abaixo de 1024 px), e os campos em dupla (CNPJ + cidade, e-mail + telefone) ficam um sobre o outro abaixo de 640 px.

## 2026-11-13 — Etapa 6: qualidade e entrega

### SEO
- `metadataBase` vem de `NEXT_PUBLIC_SITE_URL` (domínio a confirmar); sem a variável, usa `http://localhost:3000`.
- **Título e descrição por página.** As páginas indexáveis têm link canônico: Home, Catálogo e cada Produto.
- **Open Graph** com `pt_BR` e "AFFMOVEIS". O Next substitui o `openGraph` em vez de mesclar, por isso as páginas usam `openGraphBase` (`src/lib/seo.ts`).
- **`sitemap.xml`** lista Home, Catálogo e os produtos. **`robots.txt`** bloqueia `/orcamento` e `/design-system`. Orçamento, confirmação e 404 têm `noindex`.
- **Dados estruturados (JSON-LD), com `<` escapado como recomenda a documentação do Next:**
  - *Organization* no layout: nome, cidade, UF, fundação em 1986. Telefone, e-mail e CNPJ entram sozinhos quando deixarem de estar pendentes.
  - *Product* em cada produto: nome, código (sku), descrição sem os trechos `[…]`, categoria e marca. **Sem preço e sem `offers`**, porque o site não tem preço público.

### Página 404 em português
`src/app/not-found.tsx`, com "Ver produtos" e "Voltar ao início" (devolve status HTTP 404).

### Acessibilidade
- Auditoria automática com axe-core (WCAG 2.0/2.1/2.2 A e AA + boas práticas). Rodou no navegador de teste, sem entrar no projeto.
  - **0 violações** em: Home, Catálogo com filtro, Produto, Orçamento com erros de validação, Confirmação e 404.
- Revisão no código:
  - nenhum `onClick` em `div`/`span`;
  - nenhum `tabIndex` positivo;
  - o único `outline-none` (campos) tem substituto visível (borda de 2 px em `border-focus`);
  - nenhuma `<img>` solta (fotos usam `next/image` com `alt`);
  - nenhum hex solto nem classe de cor fora dos tokens.
- Contraste conferido na Etapa 1: todos os pares usados passam no AA. O texto branco sobre o laranja (3,05:1) não é usado em lugar nenhum.

### Desempenho
- **Fontes:** `next/font`, servidas pelo próprio site (sem requisição ao Google) com `display: swap`. Só o subconjunto latino é pré-carregado (2 arquivos).
- **Páginas estáticas:** quase todas são pré-renderizadas. O catálogo envia o HTML completo, e os filtros rodam no navegador.
- **Imagens:** `ImagePlaceholder` passa a usar `next/image` (AVIF/WebP, `sizes` responsivos) assim que a foto existir. A foto do hero e a principal do produto carregam com prioridade (`fetchPriority="high"`, já que `priority` foi descontinuado no Next 16).
- **JavaScript:** os maiores pacotes são o próprio React/Next (~70, 45 e 39 KB gzip). Não há bibliotecas extras.

### Favicon
O favicon padrão do `create-next-app` (logo do Next) foi removido. Falta o ícone da AFFMOVEIS (pendência).

### Antes de publicar
- Remover ou proteger `/design-system` (página temporária, já com `noindex` e bloqueada no robots).
- Resolver as pendências de conteúdo marcadas como “bloqueia publicação”.

## 2026-11-13 — Páginas institucionais e dados da pesquisa

### Dados públicos da empresa
O cliente pediu para pesquisar a empresa na internet e preencher as páginas que davam 404.
- **Fonte principal:** cadastro da Receita Federal — CNPJ 01.407.676/0001-67, razão social, início de atividades em 1996 no cadastro (o cliente confirmou fundação em 1986), porte, endereço e telefone.
- **E-mail:** encontrado só num diretório. Passou a ser o e-mail padrão do site quando `NEXT_PUBLIC_EMAIL_COMERCIAL` está vazio. ⚠️ Confirmar antes de publicar.
- **Nenhuma certificação** da empresa foi encontrada, e nada foi afirmado.
- **Nenhum dado pessoal** de sócios foi usado.

### Páginas criadas (não existem no Figma)
Seguem o padrão visual do site: faixa de título (novo componente `PageHeader`), seções (`Section`), destaques com barra amarela (`FeatureGrid`, extraído da Home), passos numerados (`StepList`, extraído da Home) e o CTA final (`FinalCta`, extraído da Home). Para os dados cadastrais, um novo `DataList` no estilo da tabela de medidas.
- **`/sobre`:** história a partir dos dados públicos, dados cadastrais, credenciais (as mesmas da Home) e o que a empresa fabrica (a partir das atividades registradas).
- **`/qualidade`:** processo produtivo (as mesmas etapas aprovadas no Figma), o requisito geral (ABNT NBR 14006 + certificação compulsória do Inmetro, Portaria nº 401/2020) e a certificação da empresa como `[confirmar]`.
- **`/orgaos-publicos`:** âncoras `#documentos`, `#atas` e `#como-comprar` usadas pelo rodapé. Dados para cadastro de fornecedor, documentos sob solicitação, histórico de fornecimento e passos para comprar.
- **`/contato`:** telefone, e-mail, WhatsApp (quando configurado), endereço com link para o mapa e uma chamada para o "Meu Orçamento". **Sem formulário próprio** (LGPD: o site só coleta dados no formulário do design).
- **`/privacidade`:** texto-base de política LGPD que descreve o comportamento real do site (sem cookies de rastreamento, sem servidor guardando dados, envio por WhatsApp/e-mail). Seções de encarregado (DPO) e prazo de guarda removidas a pedido do cliente. **Precisa de revisão jurídica.**

### Outras mudanças
- Removida a página temporária `/design-system` (e a regra dela no robots).
- O sitemap passou a incluir as 5 páginas novas.
- Os dados estruturados *Organization* agora têm razão social, nome fantasia, endereço, CEP, telefone, e-mail e CNPJ.

### Correção: "Ambientes" sem efeito quando já se está no catálogo
Com o catálogo aberto, o link `/produtos#filtro-ambiente` não navegava: o endereço era o mesmo, então não havia rolagem nem abertura do painel. Isso acontecia ao clicar de novo, depois de rolar a página ou com o painel fechado no celular.
Agora o menu (`MainNav`) detecta o caso, impede a navegação, mantém os filtros da URL e avisa o catálogo por um evento (`src/lib/eventos.ts`). O catálogo então abre o painel de filtros, rola até o grupo "Ambiente" e leva o foco para ele, o que também ajuda quem usa teclado ou leitor de tela.


## 2026-11-13 — Catálogo real da empresa

Os 6 produtos de exemplo do Figma foram substituídos pelos **57 modelos do catálogo da AFF**, com os códigos (AFF 03 a AFF 112), os nomes e as **9 linhas** reais. As linhas viram `?categoria=`.

### Como os modelos foram classificados (sem inventar)
- **Faixa etária:** pelo público declarado de cada linha.
  - Linha infantil, "do maternal ao juvenil" → Educação Infantil e Fundamental I.
  - Conjunto escolar, "do juvenil ao adulto" → Fundamental I e II e Médio.
  - Linha universitária, "do ensino fundamental ao universitário" → do Fundamental I ao Universitário.
  - Modelos com "infantil" ou "adulto" no nome seguem o próprio nome.
  - Linhas sem público declarado (cadeira frontal, refeitório, armários) ficam **sem faixa**: aparecem no catálogo, mas não nesse filtro.
- **Material:** pela palavra no nome do modelo (em resina, em fórmica, estofada). As opções do filtro mudaram de Aço/Madeira/Estofado/Misto (exemplo do Figma) para **Resina, Fórmica e Estofado**, como no catálogo.
- **Ambiente:** pelo uso evidente da linha (refeitório; escritório → Administração; banco para laboratório → Laboratório). Foi incluída a opção **Refeitório**, que não estava no Figma.
- **Cor da estrutura:** Branco, Cinza, Grafite e Preto, para todos os modelos ("cores disponíveis para a estrutura do produto"). As cores de tampo e assento ficaram fora, porque as legendas do catálogo estão ilegíveis.
- **Ata:** nenhum modelo foi marcado (não há confirmação). O filtro "Disponível em ata" mostra o estado vazio.

### Medidas
- **Linhas com tamanhos** (infantil e conjunto escolar): a aba de medidas mostra a tabela de alturas do catálogo (mesa 46/59/68/76 cm, cadeira 26/35/38/46 cm), com a ressalva de confirmar quais tamanhos cada modelo tem.
- **Demais modelos:** `[__]` até a ficha técnica chegar.

### Outros textos
- **Materiais e normas** de cada produto trazem o que o catálogo declara (tubo SAE/ABNT 1006 com 1,6 mm, epóxi-pó com NBR 8094/8095), com `[confirmar]` para o modelo específico.
- **Rodapé › Produtos:** os rótulos de exemplo do Figma (Móveis de aço, Gôndolas e comercial…) foram trocados por linhas reais: Linha infantil, Conjuntos escolares, Cadeiras universitárias, Refeitório e Linha escritório.
- **Banner "Não encontrou o que procura?":** saiu o `[confirmar se há fabricação sob medida]`, porque o catálogo traz balcão e quadro sob medida e os posts mostram armário sob medida.
- **Produtos citados só nos posts de 2021** (AFF 44 PREMEM, conjunto Google, cadeira Bello, suporte para mochilas) não entraram, porque não constam no catálogo de 2023.


## 2026-11-13 — Home editorial animada (referência: couroazul.com)

A pedido do cliente, a página inicial **deixou de seguir o Figma**. A referência passou a ser a estrutura, o ritmo e o movimento de couroazul.com, com a **paleta branca e azul** e a identidade da AFFMOVEIS (logo, Cormorant nos títulos, Inter nos textos). Nenhum texto, foto ou marca do site de referência foi copiado.

### Cenas (em `src/app/page.tsx`)
1. **Hero** em tela cheia, com foto, título letra a letra e convite à rolagem.
2. **Peça em foco** (troca automática a cada 6 s, com botão Pausar) + painel azul "Bem-vindo".
3. **Indústria própria**, com cartão que avança sobre a cena seguinte.
4. **Linhas de produto** em abas, sobre fundo azul.
5. **História**, com o ano em contorno, colagem de fotos em três velocidades e o bloco de órgãos públicos.
6. **Qualidade**: três pilares que abrem e fecham + vitrine.
7. **Orçamento em três passos** (seção do Figma que tinha saído da home e voltou).
8. **Encerramento** com os botões de orçamento, catálogo e WhatsApp.

### Paleta
- Só tokens de `src/styles/tokens.css`: branco (`bg-page`), azul-claro (`bg-info`) e azul-marinho (`bg-brand`).
- Saíram da home o creme (`bg-cream`), o azul quase preto (`bg-brand-darker`) e os traços vermelhos. Os tokens continuam no arquivo, sem uso.
- Novo utilitário derivado `bg-link` (mesma cor de `text-link`), para os traços azuis.

### Animações (sem biblioteca nova)
- **Motor:** `src/components/home/HomeMotion.tsx`. **Estilos:** `src/styles/home-motion.css`.
- Cortina de abertura com a marca, zoom lento da foto do hero, título letra a letra.
- Header transparente sobre o hero, que fica branco ao rolar.
- Rolagem suave com inércia (roda do mouse) e links de âncora animados.
- Revelação na rolagem: texto palavra a palavra, fotos com máscara, traços que se desenham.
- Parallax em fotos, cartões e textos em contorno; régua lateral com o progresso da página.
- Troca animada de produto nas vitrines e botões com preenchimento no hover.
- Os estados "escondidos" só valem depois que o motor liga. **Sem JavaScript, todo o conteúdo aparece.**
- **Movimento reduzido:** o pedido foi animar tudo, e é isso que acontece por padrão. Só quem ativou "reduzir movimento" no próprio sistema vê a página parada — é uma preferência de acessibilidade do visitante, não uma restrição do projeto.

### Conteúdo
- Os textos estão em `homeEditorial`, em `src/content/home.ts`, e reaproveitam os textos já aprovados (diferenciais, órgãos públicos, três passos, CTA).
- Saíram frases da versão anterior sem fonte confirmada: "atendendo todo o país", "há três décadas", "marcenaria própria", "atendimento B2G" e uma citação entre aspas sem autor.
- O título "Mobiliário em movimento" foi trocado por "Mobiliário escolar feito para durar gerações", porque o anterior espelhava o slogan do site de referência.
- Os placeholders `[confirmar NBRs]` e `[confirmar prazo]` continuam visíveis.

### Verificação
- Build de produção, lint e checagem de tipos passam.
- axe-core 4.10.2: **0 violações** no desktop (1440 px) e no celular (375 px).
- Sem rolagem horizontal no celular; todos os links internos da home respondem.
- **Não conferido:** a fluidez das animações em tempo real. O navegador de teste roda a cerca de 1 quadro por segundo; só os estados inicial e final foram verificados.
