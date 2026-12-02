/**
 * Textos da Home (Figma, nó 4:5).
 * Trechos entre colchetes são placeholders de dados que o cliente ainda não forneceu
 *. Não substituir por valores inventados.
 */
import { empresa } from "./site";

export const hero = {
  eyebrow: `Há mais de 40 anos atendendo todo o Brasil`,
  titulo: "Mobiliário escolar fabricado para durar gerações de alunos.",
  texto: `Indústria própria. Atendemos secretarias de educação, escolas e órgãos públicos com conjuntos escolares padronizados.`,
  imagemLegenda: "Fotos: cadeira com prancheta regulável em resina AFF 03 e cadeira universitária com prancheta em resina AFF 18",
  ctaPrimario: { label: "Solicitar orçamento", href: "/orcamento" },
  ctaSecundario: { label: "Baixar catálogo (PDF)" },
};

export const secaoProdutos = {
  eyebrow: "Produtos",
  titulo: "Encontre o mobiliário certo para cada etapa",
};

export const diferenciais = {
  eyebrow: "Diferenciais técnicos",
  itens: [
    {
      titulo: "Padronização normativa",
      texto: "Produtos desenvolvidos com padrão de fabricação definido para o mobiliário escolar.",
    },
    {
      titulo: "Experiência com o setor público",
      texto: "Histórico de fornecimento para órgãos públicos.",
    },
  ],
};

export const orgaosPublicos = {
  eyebrow: "Para órgãos públicos",
  titulo: "Compra pública sem retrabalho",
  texto: "Veja como comprar da AFFMOVEIS por licitação, do catálogo à proposta formal.",
  cta: { label: "Como comprar de nós", href: "/orgaos-publicos#como-comprar" },
};

export const comoFunciona = {
  eyebrow: "Como funciona",
  titulo: "Orçamento em três passos",
  passos: [
    { titulo: "Escolha os itens", texto: "Monte sua lista no catálogo, com quantidades e cores." },
    { titulo: "Informe seus dados", texto: "Órgão ou empresa, CNPJ, cidade e prazo desejado." },
    { titulo: "Receba a proposta", texto: "Nossa equipe responde em até 1 hora no horário de atendimento." },
  ],
};

export const ctaFinal = {
  titulo: "Precisa de uma cotação para sua escola ou secretaria?",
  ctaPrimario: { label: "Solicitar orçamento", href: "/orcamento" },
  ctaWhatsapp: { label: "Falar no WhatsApp" },
};

/**
 * Home editorial (redesenho inspirado no ritmo de couroazul.com, paleta branca e azul).
 * Todos os fatos vêm de fontes já registradas: cadastro da Receita (fundação) e
 * catálogo da empresa de 2023 (tamanhos de mesa e cadeira). Nada de números, clientes, prazos ou selos novos.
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
    /** Destaques em tela cheia: o primeiro (AFF 03) é o hero e carrega com preload; o segundo vem logo abaixo. */
    destaques: [
      {
        codigo: "AFF 03",
        nome: "Cadeira com prancheta regulável em resina",
        href: "/produtos/aff-03-cadeira-com-prancheta-regulavel-em-resina",
        src: "/images/home/hero-aff03-catalogo.webp",
        alt: "Cadeira com prancheta regulável em resina AFF 03, AFFMOVEIS",
        proporcao: 1500 / 1265,
        titulo: "Destaque: AFF 03",
      },
      {
        codigo: "AFF 18",
        nome: "Cadeira universitária com prancheta em resina",
        href: "/produtos/aff-18-cadeira-universitaria-com-prancheta-em-resina",
        src: "/images/home/hero-aff18-frente.webp",
        alt: "Cadeira universitária com prancheta em resina AFF 18, vista de frente, AFFMOVEIS",
        proporcao: 1235 / 1500,
        titulo: "Destaque: AFF 18",
      },
    ],
    cadeirasVer: "Ver ficha",
    notaEsquerda: `Fabricante desde ${empresa.fundacao}`,
    notaDireita: "Do infantil ao universitário",
    rolar: "Rolar",
  },

  /** Cena 02 — peça em destaque + painel institucional. */
  apresentacao: {
    eyebrow: "Peça em foco",
    marcaDagua: "Feito para durar",
    verFicha: "Ver ficha técnica",
    produtos: [
      "aff-05-conjunto-retangular-em-resina-empilhavel",
      "aff-03-cadeira-com-prancheta-regulavel-em-resina",
      "aff-18-cadeira-universitaria-com-prancheta-em-resina",
      "aff-08-conjunto-cirandinha",
    ],
    painel: {
      eyebrow: hero.eyebrow,
      titulo: { antes: "Mobiliário escolar", italico: "feito para", depois: "durar gerações" },
      texto: hero.texto,
      ctaOrcamento: hero.ctaPrimario,
      ctaCatalogo: { label: "Ver catálogo", href: "/produtos" },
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
      { id: "industria", titulo: "Indústria própria", detalhe: `Desde ${empresa.fundacao}` },
      { id: "atas", titulo: "Órgãos públicos", detalhe: "Atendimento a licitações" },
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
          "aff-05-conjunto-retangular-em-resina-empilhavel",
          "aff-47-conjunto-retangular-em-formica-com-cadeira-em-resina",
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
          "aff-15-longarina-em-resina",
          "aff-03-cadeira-com-prancheta-regulavel-em-resina",
        ],
      },
      {
        id: "admin-refeitorio",
        titulo: "Administração e Refeitório",
        frase: "Escritório, sala dos professores e áreas coletivas",
        href: "/produtos?categoria=escritorio",
        produtos: [
          "aff-37-mesa-estacao-de-trabalho",
          "aff-33-conjunto-refeitorio",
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
      `Fundada em ${empresa.fundacao}, a ${empresa.nome} se dedica ao mobiliário escolar e institucional, com fabricação própria.`,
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

  /** Cena 06 — qualidade: manifesto + vitrine. */
  qualidade: {
    eyebrow: "Qualidade",
    titulo: { antes: "Compromisso", italico: "com a", depois: "qualidade" },
    texto: "Tamanhos, cores e garantia pensados para o uso intenso da rotina escolar.",
    marcaDagua: "AFF",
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
      rotulo: "Em destaque",
      verItem: "Ver especificações",
      verCatalogo: "Catálogo completo",
      produtos: [
        "aff-37-mesa-estacao-de-trabalho",
        "aff-33-conjunto-refeitorio",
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
