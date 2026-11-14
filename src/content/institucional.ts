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
    "Atendemos compras por licitação e por adesão a atas de registro de preços, além de escolas particulares e empresas.",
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
        texto: "Instalação de armários e divisórias e reparação de mobiliário também constam entre as atividades registradas da empresa. [confirmar se são oferecidas]",
      },
    ],
  },
};

export const qualidade = {
  titulo: "Qualidade",
  descricao: "Como fabricamos e quais requisitos técnicos se aplicam ao mobiliário escolar.",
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
      { titulo: "Montagem e conferência", texto: "Montagem final do móvel antes da entrega. [confirmar etapas de inspeção]" },
    ],
  },
  /** Declarado pela empresa no catálogo publicado no Instagram (jan/2023). Ver catálogo oficial. */
  especificacoes: {
    eyebrow: "Materiais",
    titulo: "Especificações dos nossos móveis",
    fonte: "Fonte: catálogo AFF Móveis Escolares (2023). [confirmar se as especificações continuam válidas]",
    itens: [
      {
        titulo: "Estrutura em aço",
        texto: "Tubo metalon em conformidade com a SAE/ABNT 1006, com parede de 1,6 mm, para maior capacidade de carga e durabilidade.",
      },
      {
        titulo: "Pintura epóxi-pó",
        texto: "Pintura eletrostática epóxi-pó após preparação química do metal, com ensaios de névoa salina e câmara úmida (NBR 8094 e 8095) certificados por organismo acreditado pelo Inmetro.",
      },
      {
        titulo: "Madeira e fórmica",
        texto: "Compensado de fornecedores com matéria-prima de reflorestamento, revestido em fórmica colada sob alta pressão. [documentação ambiental].",
      },
      {
        titulo: "Resina termoplástica",
        texto: "Assentos, encostos, ponteiras e ganchos em polipropileno reciclado; tampos em ABS, resistentes a impacto, tração e abrasão.",
      },
    ],
    coresEstrutura: "Branco, Cinza, Grafite e Preto",
  },
  tamanhos: {
    titulo: "Tamanhos disponíveis",
    nota: "Alturas de mesa e cadeira por faixa etária, conforme o catálogo da empresa.",
    colunas: ["Maternal", "Infantil", "Juvenil", "Adulto"],
    idades: ["0 a 2 anos", "3 a 5 anos", "6 a 8 anos", "a partir de 9 anos"],
    mesa: ["46 cm", "59 cm", "68 cm", "76 cm"],
    cadeira: ["26 cm", "35 cm", "38 cm", "46 cm"],
  },
  normas: {
    eyebrow: "Normas e conformidade",
    titulo: "Requisitos do mobiliário escolar",
    contexto: [
      "Cadeiras e mesas para conjunto aluno individual têm requisitos de dimensões, ergonomia, estabilidade, resistência, durabilidade e segurança definidos pela norma ABNT NBR 14006.",
      "Esses produtos também estão sujeitos à certificação compulsória do Inmetro, conforme os Requisitos de Avaliação da Conformidade aprovados pela Portaria Inmetro nº 401/2020.",
    ],
    daEmpresa:
      "A pintura tem ensaios de névoa salina e câmara úmida (NBR 8094 e 8095) e a estrutura usa tubo SAE/ABNT 1006, conforme o catálogo da empresa. [confirmar quais produtos têm certificado de conformidade do Inmetro para conjunto aluno (NBR 14006)]",
  },
  garantia: {
    titulo: "Garantia",
    texto: "[confirmar prazo e condições de garantia]",
  },
};

export const orgaosPublicos = {
  titulo: "Para órgãos públicos",
  descricao: "Compra pública sem retrabalho: dados de cadastro, documentação e o caminho para comprar da AFFMOVEIS.",
  documentos: {
    eyebrow: "Documentos para licitação",
    titulo: "Dados para cadastro de fornecedor",
    nota: "Documentos de habilitação e técnicos são enviados pelo time comercial, sob solicitação.",
    lista: [
      "Cartão CNPJ",
      "Certidões de regularidade fiscal e trabalhista",
      "Atestados de capacidade técnica",
      "Certificados de conformidade do Inmetro",
      "Fichas técnicas e desenhos cotados",
    ],
    listaNota: "[confirmar com o cliente quais documentos estão disponíveis e atualizados]",
  },
  atas: {
    eyebrow: "Atas de registro de preços",
    titulo: "Histórico com o setor público",
    // Fonte: publicação oficial.
    historico: [
      {
        ano: "2018",
        texto:
          "[histórico de fornecimento]",
      },
    ],
    vigentes: "[confirmar atas de registro de preços vigentes, órgão gerenciador e itens]",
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
        texto: "O time comercial responde com a proposta formal e a documentação solicitada. [confirmar prazo]",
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
  atualizacao: "13 de novembro de 2026",
  encarregado: "[confirmar nome e e-mail do encarregado de dados (DPO)]",
  retencao: "[confirmar por quanto tempo os pedidos de orçamento são guardados]",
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
          pergunta: "O frete está incluído no orçamento?",
          resposta: [
            "As condições de frete são informadas na proposta, de acordo com o destino e o volume do pedido. [confirmar se o frete é incluso, cobrado à parte ou CIF/FOB]",
          ],
        },
        {
          pergunta: "Qual é o prazo de entrega?",
          resposta: [
            "O prazo depende dos modelos, da quantidade e da região de entrega, e é informado na proposta. [confirmar prazo médio de produção e entrega]",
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
          resposta: ["O time comercial responde em até 1 dia útil. [confirmar prazo]"],
        },
        {
          pergunta: "Existe quantidade mínima por pedido?",
          resposta: ["[confirmar se há pedido mínimo, em peças ou em valor]"],
        },
        {
          pergunta: "Quais são as formas de pagamento?",
          resposta: [
            "As condições de pagamento são apresentadas na proposta. [confirmar formas de pagamento aceitas para empresas e escolas particulares]",
            "Para órgãos públicos, o pagamento segue as regras do contrato ou da ata de registro de preços.",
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
            "Sim. A estrutura metálica é fabricada nas cores branco, cinza, grafite e preto. As cores de tampo e assento variam conforme o modelo e podem ser indicadas no pedido de orçamento.",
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
      titulo: "Licitações e atas",
      perguntas: [
        {
          pergunta: "Vocês vendem para prefeituras e órgãos públicos?",
          resposta: [
            "Sim. Atendemos compras por licitação e por adesão a atas de registro de preços. No pedido de orçamento, indique o órgão, o CNPJ e, se houver, o número da ata ou do edital.",
          ],
        },
        {
          pergunta: "Vocês enviam a documentação para licitação?",
          resposta: [
            "Sim. Cartão CNPJ, certidões, atestados e fichas técnicas são enviados pelo time comercial sob solicitação. A lista completa está na página Órgãos Públicos.",
          ],
        },
        {
          pergunta: "Os móveis atendem às normas da ABNT e do Inmetro?",
          resposta: [
            "Os materiais seguem as especificações descritas na página de Qualidade, como tubo de aço SAE/ABNT 1006 e pintura com ensaios de névoa salina e câmara úmida (NBR 8094 e 8095). [confirmar quais produtos têm certificado do Inmetro para conjunto aluno (NBR 14006)]",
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
          resposta: ["[confirmar se os móveis são entregues montados ou desmontados e se há serviço de montagem]"],
        },
        {
          pergunta: "Qual é a garantia dos móveis?",
          resposta: ["[confirmar prazo e condições de garantia]"],
        },
        {
          pergunta: "Vocês fornecem peças de reposição?",
          resposta: ["[confirmar se há venda de peças de reposição (assentos, encostos, ponteiras, tampos)]"],
        },
      ],
    },
  ] satisfies GrupoFaq[],
};
