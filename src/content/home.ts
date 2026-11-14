/**
 * Textos da Home (Figma, nó 4:5).
 * Trechos entre colchetes são placeholders de dados que o cliente ainda não forneceu
 *. Não substituir por valores inventados.
 */
import { empresa } from "./site";

export const hero = {
  eyebrow: `Fabricante desde ${empresa.fundacao}`,
  titulo: "Mobiliário escolar de aço e madeira, fabricado para durar gerações de alunos.",
  texto: `Indústria própria em ${empresa.cidade} (${empresa.uf}). Atendemos secretarias de educação, escolas e órgãos públicos com conjuntos escolares padronizados e atas de registro de preços.`,
  imagemLegenda: "Foto: sala de aula com conjuntos AFFMOVEIS",
  ctaPrimario: { label: "Solicitar orçamento", href: "/orcamento" },
  ctaSecundario: { label: "Baixar catálogo (PDF)" },
};

export const secaoProdutos = {
  eyebrow: "Produtos",
  titulo: "Encontre o mobiliário certo para cada etapa",
};

export const diferenciais = {
  eyebrow: "Diferenciais técnicos",
  titulo: "Indústria completa, da chapa ao móvel pronto",
  itens: [
    {
      titulo: "Fabricamos do zero",
      texto: "Corte, dobra, solda, tratamento térmico, pintura e galvanoplastia na mesma indústria.",
    },
    {
      titulo: "Estrutura tubular de aço",
      // Catálogo da empresa (Instagram, 2023): tubo metalon SAE/ABNT 1006, parede de 1,6 mm.
      texto: "Projetada para o uso intenso da rotina escolar, com tubo de aço SAE/ABNT 1006 de parede 1,6 mm.",
    },
    {
      titulo: "Padronização normativa",
      texto: "Produtos desenvolvidos conforme as normas aplicáveis ao mobiliário escolar. [confirmar NBRs]",
    },
    {
      titulo: "Experiência com o setor público",
      texto: "Histórico de contratos e atas de registro de preços com órgãos públicos.",
    },
  ],
};

export const orgaosPublicos = {
  eyebrow: "Para órgãos públicos",
  titulo: "Compra pública sem retrabalho",
  texto: "Reunimos certidões, atestados de capacidade técnica e atas vigentes em um só lugar.",
  cta: { label: "Acessar documentos para licitação", href: "/orgaos-publicos#documentos" },
};

export const comoFunciona = {
  eyebrow: "Como funciona",
  titulo: "Orçamento em três passos",
  passos: [
    { titulo: "Escolha os itens", texto: "Monte sua lista no catálogo, com quantidades e cores." },
    { titulo: "Informe seus dados", texto: "Órgão ou empresa, CNPJ, cidade e prazo desejado." },
    { titulo: "Receba a proposta", texto: "Nossa equipe responde em até 1 dia útil. [confirmar prazo]" },
  ],
};

export const ctaFinal = {
  titulo: "Precisa de uma cotação para sua escola ou secretaria?",
  ctaPrimario: { label: "Solicitar orçamento", href: "/orcamento" },
  ctaWhatsapp: { label: "Falar no WhatsApp" },
};

/**
 * Home editorial (redesenho inspirado no ritmo de couroazul.com, paleta branca e azul).
 * Todos os fatos vêm de fontes já registradas: cadastro da Receita (fundação, cidade) e
 * catálogo da empresa de 2023 (tubo SAE/ABNT 1006 de 1,6 mm, epóxi-pó com NBR 8094/8095,
 * tamanhos de mesa e cadeira). Nada de números, clientes, prazos ou selos novos.
 *
 * Títulos em três partes: `antes` + palavra em itálico (`italico`) + `depois`.
 */
export type TituloEditorial = { antes: string; italico: string; depois: string };

export const tituloCompleto = (t: TituloEditorial) =>
  [t.antes, t.italico, t.depois].filter(Boolean).join(" ");

export const homeEditorial = {
  /** Rótulo vertical da régua lateral. */
  regua: `Conheça a ${empresa.nome}`,

  hero: {
    eyebrow: hero.eyebrow,
    local: `${empresa.cidade} — ${empresa.uf}`,
    titulo: { antes: "Mobiliário escolar", italico: "feito para", depois: "durar gerações" },
    texto: hero.texto,
    imagem: {
      src: "/images/home/hero-ambiente.webp",
      alt: "Sala de aula mobiliada com conjuntos escolares da AFF Móveis",
    },
    ctaPrimario: hero.ctaPrimario,
    ctaSecundario: { label: "Ver catálogo", href: "/produtos" },
    notaEsquerda: "Estrutura tubular · Pintura epóxi-pó",
    notaDireita: "Do infantil ao universitário",
    rolar: "Rolar",
  },

  /** Cena 02 — peça em destaque + painel de boas-vindas. */
  apresentacao: {
    eyebrow: "Peça em foco",
    marcaDagua: "Feito para durar",
    verFicha: "Ver ficha técnica",
    produtos: [
      "aff-18-cadeira-universitaria-com-prancheta-em-resina",
      "aff-26-cadeira-estofada-universitaria-com-prancheta",
      "aff-109-conjunto-retangular-em-formica",
      "aff-08-conjunto-cirandinha",
    ],
    painel: {
      rotulo: "Fabricação própria",
      titulo: "Bem-vindo",
      texto: `Desde ${empresa.fundacao}, a ${empresa.nome} fabrica em ${empresa.cidade} (${empresa.uf}) o mobiliário de escolas, secretarias de educação e órgãos públicos.`,
      imagem: {
        src: "/images/home/welcome-ambiente.webp",
        alt: "Biblioteca escolar com mesas hexagonais e cadeiras coloridas da AFF Móveis",
      },
      ctaCatalogo: { label: "Explorar catálogo", href: "/produtos" },
      ctaOrcamento: hero.ctaPrimario,
    },
  },

  /** Cena 03 — indústria própria + cartão sobreposto. */
  industria: {
    eyebrow: diferenciais.eyebrow,
    titulo: { antes: "Indústria completa,", italico: "da", depois: "chapa ao móvel pronto" },
    desde: { rotulo: "desde", ano: empresa.fundacao },
    texto: diferenciais.itens[0].texto,
    cartao: {
      rotulo: diferenciais.itens[1].titulo,
      selo: "Indústria própria",
      destaque: diferenciais.itens[1].texto,
      imagem: {
        src: "/images/home/detail-macro.webp",
        alt: "Detalhe do tampo colorido e do acabamento de um conjunto escolar",
      },
      itens: [
        { titulo: diferenciais.itens[2].titulo, texto: diferenciais.itens[2].texto },
        { titulo: diferenciais.itens[3].titulo, texto: diferenciais.itens[3].texto },
      ],
      linkSobre: { label: "Sobre a fábrica", href: "/sobre" },
      linkOrcamento: { label: "Solicitar cotação", href: "/orcamento" },
    },
  },

  /** Cena 04 — linhas de produto em abas. */
  linhas: {
    eyebrow: secaoProdutos.eyebrow,
    titulo: secaoProdutos.titulo,
    selecionar: "Selecionar modelo",
    verFicha: "Ver ficha técnica",
    verLinha: "Descobrir linha completa",
    selos: [
      { id: "tubo", titulo: "Tubo SAE/ABNT 1006", detalhe: "Parede de 1,6 mm" },
      { id: "pintura", titulo: "Pintura epóxi-pó", detalhe: "NBR 8094 e 8095" },
      { id: "industria", titulo: "Indústria própria", detalhe: `Desde ${empresa.fundacao}` },
      { id: "atas", titulo: "Órgãos públicos", detalhe: "Atas de registro de preços" },
    ],
    abas: [
      {
        id: "infantil",
        titulo: "Educação Infantil",
        frase: "Cores e formatos para o maternal e a pré-escola",
        href: "/produtos?faixa=educacao-infantil",
        produtos: [
          "aff-08-conjunto-cirandinha",
          "aff-12-conjunto-quadrado",
          "aff-22-conjunto-hexagonal-em-formica",
        ],
      },
      {
        id: "fundamental-medio",
        titulo: "Ensino Fundamental e Médio",
        frase: "Conjuntos padronizados em fórmica e em resina",
        href: "/produtos?categoria=conjunto-escolar",
        produtos: [
          "aff-109-conjunto-retangular-em-formica",
          "aff-05-conjunto-retangular-em-resina-empilhavel",
          "aff-13-conjunto-retangular-em-formica",
        ],
      },
      {
        id: "universitario",
        titulo: "Universitário",
        frase: "Cadeiras com prancheta em resina ou estofadas",
        href: "/produtos?categoria=cadeira-universitaria",
        produtos: [
          "aff-18-cadeira-universitaria-com-prancheta-em-resina",
          "aff-26-cadeira-estofada-universitaria-com-prancheta",
          "aff-03-cadeira-com-prancheta-regulavel-em-resina",
        ],
      },
      {
        id: "admin-refeitorio",
        titulo: "Administração e Refeitório",
        frase: "Escritório, sala dos professores e áreas coletivas",
        href: "/produtos?categoria=escritorio",
        produtos: [
          "aff-51-conjunto-escritorio",
          "aff-30-conjunto-refeitorio-com-banco-acoplado",
          "aff-06-conjunto-professor-retangular",
        ],
      },
    ],
  },

  /** Cena 05 — história, colagem de fotos e órgãos públicos. */
  historia: {
    eyebrow: "Nossa história",
    titulo: { antes: "Fabricando", italico: "desde", depois: empresa.fundacao },
    ano: empresa.fundacao,
    paragrafos: [
      `Fundada em ${empresa.fundacaoData} em ${empresa.cidade} (${empresa.uf}), a ${empresa.nome} se dedica ao mobiliário escolar e institucional, com fabricação própria do corte à pintura industrial.`,
      "Dos conjuntos infantis às cadeiras universitárias, o catálogo reúne linhas para cada etapa de ensino, além de refeitório e escritório.",
    ],
    link: { label: "Conhecer nossa história", href: "/sobre" },
    verItem: "Ver item",
    produtos: ["aff-08-conjunto-cirandinha", "aff-64-estante-colorida"],
    colagem: [
      {
        src: "/images/home/collage-sala.webp",
        alt: "Sala de aula com conjuntos escolares coloridos da AFF Móveis",
      },
      {
        src: "/images/home/collage-roxo.webp",
        alt: "Sala de educação infantil com conjuntos na cor roxa",
      },
      {
        src: "/images/home/welcome-ambiente.webp",
        alt: "Biblioteca escolar com mesas hexagonais e cadeiras coloridas",
      },
    ],
  },

  /** Cena 06 — qualidade: três pilares + vitrine. */
  qualidade: {
    eyebrow: "Engenharia e acabamento",
    titulo: { antes: "Compromisso", italico: "com a", depois: "qualidade" },
    texto: "Estrutura, pintura e tamanhos pensados para o uso intenso da rotina escolar.",
    marcaDagua: "AFF",
    pilares: [
      {
        id: "estrutura",
        titulo: "Estrutura tubular SAE/ABNT 1006",
        resumo: "Tubo de aço com parede de 1,6 mm.",
        detalhe: diferenciais.itens[1].texto,
      },
      {
        id: "pintura",
        titulo: "Pintura eletrostática epóxi-pó",
        resumo: "Aplicada após a preparação química do metal.",
        detalhe:
          "Com ensaios de névoa salina e câmara úmida (NBR 8094 e 8095), conforme o catálogo da empresa.",
      },
      {
        id: "tamanhos",
        titulo: "Do maternal ao adulto",
        resumo: "Quatro tamanhos de mesa e de cadeira nas linhas infantil e de conjuntos escolares.",
        detalhe:
          "Mesas de 46 a 76 cm e cadeiras de 26 a 46 cm de altura, conforme o catálogo da empresa.",
      },
    ],
    link: { label: "Conhecer padrões técnicos", href: "/qualidade" },
    macro: {
      rotulo: "Acabamento e durabilidade",
      titulo: "Detalhes pensados para o dia a dia escolar",
      imagem: {
        src: "/images/home/detail-macro.webp",
        alt: "Detalhe em close do acabamento e das cores do mobiliário escolar",
      },
    },
    vitrine: {
      rotulo: "Na linha de produção",
      verItem: "Ver especificações",
      verCatalogo: "Catálogo completo",
      produtos: [
        "aff-51-conjunto-escritorio",
        "aff-30-conjunto-refeitorio-com-banco-acoplado",
        "aff-62-armario-com-duas-portas",
        "aff-106-estante-versatil",
      ],
    },
  },

  /** Cena 08 — encerramento. */
  encerramento: {
    eyebrow: "Atendimento e cotações",
    titulo: ctaFinal.titulo,
    texto: "Envie sua lista de modelos e receba a proposta da nossa equipe.",
    ctaCatalogo: { label: "Ver catálogo completo", href: "/produtos" },
  },
};

/**
 * Avaliações do Google — perfil "AFF Móveis Escolares" no Google Maps (5,0, 4 avaliações).
 * Textos copiados do perfil, sem edição. A data relativa ("há 3 anos") não é exibida porque envelhece.
 */
export const avaliacoesGoogle = {
  eyebrow: "Avaliações no Google",
  titulo: "Quem compra, recomenda",
  nota: "5,0",
  total: 4,
  itens: [
    { autor: "Avaliador 1", texto: "Excelentes produtos e um atendimento espetacular!" },
    { autor: "Avaliador 2", texto: "Móveis de qualidade e preço justo!" },
    { autor: "Avaliador 3", texto: "Qualidade excelente!" },
    { autor: "Avaliador 4", texto: "Excelente" },
  ],
};
