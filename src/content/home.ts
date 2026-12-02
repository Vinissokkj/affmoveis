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

  /** Cena 01 — sequência fixa na rolagem: um produto por trecho, na ordem abaixo. */
  sequencia: {
    titulo: "Destaques do catálogo AFFMOVEIS",
    ver: "Ver ficha",
    rolar: "Role",
    itens: [
      {
        codigo: "AFF 03",
        nome: "Cadeira com prancheta regulável em resina",
        href: "/produtos/aff-03-cadeira-com-prancheta-regulavel-em-resina",
        src: "/images/home/hero-aff03-catalogo.webp",
        alt: "Cadeira com prancheta regulável em resina AFF 03, AFFMOVEIS",
        largura: 1500,
        altura: 1265,
      },
      {
        codigo: "AFF 18",
        nome: "Cadeira universitária com prancheta em resina",
        href: "/produtos/aff-18-cadeira-universitaria-com-prancheta-em-resina",
        src: "/images/home/hero-aff18-frente.webp",
        alt: "Cadeira universitária com prancheta em resina AFF 18, vista de frente, AFFMOVEIS",
        largura: 1235,
        altura: 1500,
      },
      {
        codigo: "AFF 05",
        nome: "Conjunto retangular em resina empilhável",
        href: "/produtos/aff-05-conjunto-retangular-em-resina-empilhavel",
        src: "/images/home/destaque-aff05.webp",
        alt: "Conjunto retangular em resina empilhável AFF 05, mesa e cadeira verde-água, AFFMOVEIS",
        largura: 1098,
        altura: 1500,
      },
      {
        codigo: "AFF 08",
        nome: "Conjunto Cirandinha",
        href: "/produtos/aff-08-conjunto-cirandinha",
        src: "/images/home/destaque-aff08.webp",
        alt: "Conjunto Cirandinha AFF 08, mesa hexagonal colorida com seis cadeiras, vista de cima, AFFMOVEIS",
        largura: 1500,
        altura: 1292,
      },
    ],
  },

  /** Cena 01b — foto de ambiente logo após a sequência. */
  sala: {
    src: "/images/home/collage-sala-2x.webp",
    alt: "Sala de aula com conjuntos escolares coloridos AFFMOVEIS",
    largura: 1600,
    altura: 2000,
    eyebrow: "Nossos produtos",
    titulo: "Móveis para cada fase da escola",
    texto: "Do maternal ao universitário: conjuntos, cadeiras, mesas e armários.",
    cta: { label: "Ver todos os produtos", href: "/produtos" },
    catalogo: { label: "Catálogo em PDF", href: empresa.catalogoPdf },
  },

  /** Faixa de notas (degradê escuro com topo diagonal). */
  faixa: {
    esquerda: `Fabricante desde ${empresa.fundacao}`,
    direita: "Do infantil ao universitário",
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

  /** Cena 08 — encerramento. */
  encerramento: {
    eyebrow: "Atendimento e cotações",
    titulo: ctaFinal.titulo,
    texto: "Envie sua lista de modelos e receba a proposta da nossa equipe.",
    ctaCatalogo: { label: "Ver catálogo completo", href: "/produtos" },
  },
};
