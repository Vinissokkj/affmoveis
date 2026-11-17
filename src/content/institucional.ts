/**
 * Textos das páginas institucionais (Sobre, Qualidade, Órgãos Públicos, Contato, Privacidade).
 * Essas páginas NÃO existem no Figma; seguem o padrão visual do site.
 *
 * Fontes: cadastro público na Receita Federal, publicações oficiais e textos já aprovados no Figma.
 * Trechos entre colchetes continuam pendentes:
 * não afirmar certificações, normas, prazos ou contratos sem confirmação do cliente.
 */
import { empresa } from "./site";

export const sobre = {
  titulo: "Sobre a AFFMOVEIS",
  descricao: `Indústria de mobiliário escolar e institucional em ${empresa.cidade} (${empresa.uf}), em atividade desde ${empresa.fundacaoData}.`,
  historia: [
    `A ${empresa.razaoSocial} — também conhecida como ${empresa.nomeFantasiaCadastro} — foi fundada em ${empresa.fundacaoData}, em ${empresa.cidade}, no Rio de Janeiro.`,
    "Somos uma indústria metalúrgica e de marcenaria: fabricamos mobiliário escolar e institucional com estrutura de aço e componentes em madeira, para escolas, creches, universidades, secretarias de educação e demais órgãos públicos.",
    "Atendemos compras por licitação, além de escolas particulares e empresas.",
  ],
  oQueFazemos: {
    eyebrow: "O que fazemos",
    titulo: "Da chapa de aço ao móvel pronto",
    itens: [
      {
        titulo: "Móveis com estrutura metálica",
        texto: "Fabricação de móveis com predominância de metal, a atividade principal da empresa no cadastro da Receita Federal.",
      },
      {
        titulo: "Móveis em madeira",
        texto: "Tampos, assentos e móveis com predominância de madeira, produzidos na marcenaria própria.",
      },
      {
        titulo: "Tratamento e pintura de metais",
        texto: "Tratamento e revestimento das peças metálicas feitos na própria indústria, antes da montagem.",
      },
      {
        titulo: "Instalação e reparação",
        texto: "Instalação de armários e divisórias e reparação de mobiliário.",
      },
    ],
  },
};

export const qualidade = {
  titulo: "Qualidade",
  descricao: "Como fabricamos: processo, materiais, sustentabilidade, cores e tamanhos do mobiliário escolar.",
  processo: {
    eyebrow: "Processo produtivo",
    titulo: "Fabricação completa em uma só indústria",
    // Mesmas etapas do bloco "Fabricamos do zero" aprovado no Figma (Home).
    etapas: [
      { titulo: "Corte e dobra", texto: "Preparação dos tubos e chapas de aço que formam a estrutura." },
      { titulo: "Solda", texto: "União das peças da estrutura metálica." },
      { titulo: "Tratamento térmico", texto: "Etapa de preparação do metal antes do acabamento." },
      { titulo: "Pintura e galvanoplastia", texto: "Revestimento das peças metálicas para acabamento e proteção." },
      { titulo: "Marcenaria", texto: "Produção de tampos, assentos e componentes em madeira." },
      { titulo: "Montagem e conferência", texto: "Montagem final do móvel antes da entrega." },
    ],
  },
  /** Ficha técnica do catálogo oficial da empresa (página "Empresa sustentável"). */
  especificacoes: {
    eyebrow: "Materiais",
    titulo: "Especificações dos nossos móveis",
    fonte: "Fonte: catálogo AFF Móveis Escolares.",
    itens: [
      {
        titulo: "Estrutura em aço",
        texto:
          "Tubo metalon fabricado em conformidade com SAE/ABNT 1006, com parede de 1,6 mm de espessura. Com isso, o produto suporta maior capacidade de peso, podendo atingir um total bruto de 420 kg, com maior resistência e longevidade.",
      },
      {
        titulo: "Pintura epóxi-pó",
        texto:
          "Após preparação por procedimentos químicos, as estruturas são pintadas pelo sistema de pintura eletrostática em epóxi-pó. Esse tipo de pintura oferece excelente aderência, flexibilidade e resistência física. Seu grande diferencial é a alta resistência à corrosão, a altas temperaturas, aos raios UV e a impactos.",
      },
      {
        titulo: "Madeira e fórmica",
        texto:
          "A fórmica é colada com alta pressão junto ao compensado para dar ao acabamento resistência, alta durabilidade e riqueza de padrões e cores.",
      },
      {
        titulo: "Resina termoplástica",
        texto:
          "Assento, encosto, ponteira e gancho em polipropileno, material oriundo de reciclagem. Os tampos de mesa em resina termoplástica são de ABS, com boa resistência a impacto, tração e abrasão.",
      },
    ],
  },
  sustentabilidade: {
    eyebrow: "Empresa sustentável",
    titulo: "Compromisso com o meio ambiente",
    itens: [
      {
        titulo: "Madeira de reflorestamento",
        texto:
          "Adquirimos produtos de compensado com fornecedores que retiram a matéria-prima oriunda de reflorestamento. Para a fabricação destes produtos, é necessária regulamentação com os órgãos de fiscalização competentes.",
      },
      {
        titulo: "Regularização ambiental",
        texto:
          "[texto institucional]",
      },
      {
        titulo: "Polipropileno reciclado",
        texto:
          "Pensando em um mundo sustentável, desenvolvemos assento, encosto, ponteira e gancho em polipropileno, material oriundo de reciclagem.",
      },
    ],
  },
  acabamento: {
    eyebrow: "Componentes de acabamento",
    titulo: "Ponteiras, selas e ganchinhos",
    texto:
      "Para melhor conservação dos móveis, desenvolvemos componentes plásticos de acabamento — ponteiras, selas e ganchinhos — que prolongam a vida útil do produto, preservam a pintura da estrutura, evitam danos ao piso e deixam o produto com visual mais sofisticado.",
  },
  cores: {
    eyebrow: "Cores disponíveis",
    titulo: "Paletas de estrutura, fórmica e resina",
    nota: "Amostras ilustrativas; pequenas variações podem ocorrer. Indique as cores desejadas no pedido de orçamento.",
  },
  tamanhos: {
    titulo: "Tamanhos disponíveis",
    nota: "Alturas de mesa e cadeira por faixa etária, conforme o catálogo da empresa.",
    colunas: ["Maternal", "Infantil", "Juvenil", "Adulto"],
    idades: ["0 a 2 anos", "3 a 5 anos", "6 a 8 anos", "a partir de 9 anos"],
    mesa: ["46 cm", "59 cm", "68 cm", "76 cm"],
    cadeira: ["26 cm", "35 cm", "38 cm", "46 cm"],
  },
  garantia: {
    titulo: "Garantia",
    texto: "Garantia de 1 ano.",
  },
};

export const orgaosPublicos = {
  titulo: "Para órgãos públicos",
  descricao: "Compra pública sem retrabalho: dados de cadastro e o caminho para comprar da AFFMOVEIS.",
  fornecedor: {
    eyebrow: "Cadastro de fornecedor",
    titulo: "Dados para cadastro de fornecedor",
  },
  comoComprar: {
    eyebrow: "Como comprar de nós",
    titulo: "Do catálogo à proposta formal",
    passos: [
      {
        titulo: "Monte a lista",
        texto: "Escolha os itens no catálogo, com quantidades e cores, e adicione ao orçamento.",
      },
      {
        titulo: "Informe o processo",
        texto: "No formulário, indique o órgão, o CNPJ e, se houver, o número da ata ou do edital.",
      },
      {
        titulo: "Receba a proposta",
        texto: "O time comercial responde em até 1 hora no horário de atendimento com a proposta formal.",
      },
    ],
  },
};

export const contatoPagina = {
  titulo: "Contato",
  descricao: "Fale com o time comercial da AFFMOVEIS. Para pedir orçamento, use o “Meu Orçamento”.",
};

/**
 * Política de privacidade (LGPD). Descreve o que o site realmente faz hoje.
 * Texto-base: recomenda-se revisão jurídica antes de publicar.
 */
export const privacidade = {
  titulo: "Política de privacidade",
  descricao: "Como tratamos os dados pessoais informados no site, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).",
  atualizacao: "16 de novembro de 2026",
};

/**
 * Perguntas frequentes (/faq).
 * Confirmado pelo cliente: entrega para todo o Brasil e preços só por orçamento.
 * O resto usa dados já publicados no site; o que não foi confirmado fica entre colchetes
 * (e fica de fora dos dados estruturados FAQPage).
 */
export type PerguntaFaq = { pergunta: string; resposta: string[] };
export type GrupoFaq = { id: string; eyebrow: string; titulo: string; perguntas: PerguntaFaq[] };

export const faq = {
  titulo: "Perguntas frequentes",
  descricao: "Entrega, orçamento, produtos e compras públicas: as respostas para as dúvidas mais comuns sobre a AFFMOVEIS.",
  grupos: [
    {
      id: "entrega-e-precos",
      eyebrow: "As mais perguntadas",
      titulo: "Entrega e preços",
      perguntas: [
        {
          pergunta: "Vocês entregam para todo o Brasil?",
          resposta: [
            `Sim. A AFFMOVEIS entrega para todos os estados do Brasil, a partir da fábrica em ${empresa.cidade} (${empresa.uf}).`,
            "Informe a cidade e o estado de entrega no pedido de orçamento para que o frete e o prazo sejam calculados junto com a proposta.",
          ],
        },
        {
          pergunta: "Qual é o valor dos móveis?",
          resposta: [
            "Os valores são informados somente por orçamento. O preço depende do modelo, do tamanho, das cores, da quantidade e do local de entrega, por isso não publicamos uma tabela de preços.",
            "Monte a sua lista no catálogo, adicione os itens ao “Meu orçamento” e envie o pedido: o time comercial responde com a proposta.",
          ],
        },
        {
          pergunta: "Como funciona o frete?",
          resposta: [
            "As condições de frete são informadas na proposta, de acordo com o destino e o volume do pedido.",
          ],
        },
        {
          pergunta: "Qual é o prazo de entrega?",
          resposta: [
            "O prazo depende dos modelos, da quantidade e da região de entrega, e é informado na proposta. O prazo é de acordo com a demanda do pedido.",
          ],
        },
      ],
    },
    {
      id: "orcamento",
      eyebrow: "Orçamento e pedido",
      titulo: "Como pedir um orçamento",
      perguntas: [
        {
          pergunta: "Como solicito um orçamento?",
          resposta: [
            "No catálogo, escolha os modelos, as quantidades e as cores e clique em “Adicionar ao orçamento”. Depois, abra o “Meu orçamento”, preencha seus dados e envie.",
            "Se preferir, fale com o time comercial pelo WhatsApp, telefone ou e-mail informados na página de contato.",
          ],
        },
        {
          pergunta: "Em quanto tempo recebo a resposta?",
          resposta: ["O time comercial responde em até 1 hora no horário de atendimento."],
        },
        {
          pergunta: "Existe quantidade mínima por pedido?",
          resposta: ["Não há pedido mínimo, nem em peças nem em valor."],
        },
        {
          pergunta: "Quais são as formas de pagamento?",
          resposta: [
            "Aceitamos Pix, dinheiro e cartão. As condições de pagamento são apresentadas na proposta.",
            "Para órgãos públicos, o pagamento segue as regras do contrato.",
          ],
        },
      ],
    },
    {
      id: "produtos",
      eyebrow: "Produtos",
      titulo: "Modelos, tamanhos e cores",
      perguntas: [
        {
          pergunta: "Que tipos de móveis vocês fabricam?",
          resposta: [
            "Mobiliário escolar e institucional: conjuntos aluno, mesas e cadeiras infantis, cadeiras universitárias, mobiliário de refeitório, armários e a linha de escritório, entre outros. Veja todos os modelos no catálogo.",
          ],
        },
        {
          pergunta: "Vocês são fabricantes ou revendedores?",
          resposta: [
            `Somos fabricantes. Desde ${empresa.fundacao}, a AFFMOVEIS produz em ${empresa.cidade} (${empresa.uf}), com corte, solda, pintura e marcenaria na própria indústria.`,
          ],
        },
        {
          pergunta: "Quais tamanhos estão disponíveis?",
          resposta: [
            "O mobiliário escolar é fabricado em quatro tamanhos por faixa etária: maternal (0 a 2 anos), infantil (3 a 5 anos), juvenil (6 a 8 anos) e adulto (a partir de 9 anos). A tabela com as alturas de mesa e cadeira está na página de Qualidade.",
          ],
        },
        {
          pergunta: "Posso escolher as cores?",
          resposta: [
            "Sim. A estrutura é pintada em branco, cinza, grafite ou preto. Os tampos em fórmica estão disponíveis em 8 cores: branco, marfim, cinza argila, amarelo cromo, azul real, cerâmica, verde claro e verde bandeira. As peças em resina têm 7 cores na linha adulto (vermelho, laranja, amarelo, bege, cinza, azul e verde) e 6 na linha infantil (vermelho, laranja, amarelo, verde, azul e lilás). Indique as cores desejadas no pedido de orçamento.",
          ],
        },
        {
          pergunta: "Vocês fazem móveis sob medida?",
          resposta: [
            "Sim, alguns itens, como balcões e quadros, podem ser fabricados sob medida. Descreva a necessidade no pedido de orçamento para que o time comercial avalie. [confirmar quais linhas aceitam medidas especiais]",
          ],
        },
        {
          pergunta: "Atendem escritórios e empresas?",
          resposta: [
            "Sim. Além das escolas e dos órgãos públicos, atendemos escolas particulares e empresas, inclusive com a linha de escritório.",
          ],
        },
      ],
    },
    {
      id: "orgaos-publicos",
      eyebrow: "Compras públicas",
      titulo: "Licitações",
      perguntas: [
        {
          pergunta: "Vocês vendem para prefeituras e órgãos públicos?",
          resposta: [
            "Sim. Atendemos compras por licitação. No pedido de orçamento, indique o órgão, o CNPJ e, se houver, o número do edital.",
          ],
        },
        {
          pergunta: "Quais são os materiais dos móveis?",
          resposta: [
            "Os materiais seguem as especificações descritas na página de Qualidade, como tubo de aço SAE/ABNT 1006 e pintura eletrostática epóxi-pó.",
          ],
        },
      ],
    },
    {
      id: "pos-venda",
      eyebrow: "Pós-venda",
      titulo: "Montagem e garantia",
      perguntas: [
        {
          pergunta: "Os móveis chegam montados?",
          resposta: ["Sim. Os móveis são enviados montados. Quando necessário, a montagem no local é feita conforme a localidade."],
        },
        {
          pergunta: "Qual é a garantia dos móveis?",
          resposta: ["Os móveis têm garantia de 1 ano."],
        },
        {
          pergunta: "Vocês fornecem peças de reposição?",
          resposta: ["Sim. As peças de reposição são vendidas separadamente."],
        },
      ],
    },
  ] satisfies GrupoFaq[],
};
