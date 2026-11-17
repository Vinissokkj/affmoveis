/**
 * Catálogo da AFFMOVEIS (dados tipados; depois migrar para um CMS).
 *
 * FONTE: catálogo da própria empresa publicado no Instagram (@affmoveis, post de 16/01/2023,
 * catálogo oficial). Códigos, nomes e linhas são os do catálogo.
 *
 * Classificação usada nos filtros — só o que o catálogo declara:
 * - faixa etária: o público da linha ("do maternal ao juvenil", "do juvenil ao adulto",
 *   "ensino fundamental ao universitário") ou o nome do modelo ("infantil", "adulto");
 * - material: a palavra no nome do modelo ("em resina", "em fórmica", "estofada");
 * - ambiente: o uso evidente da linha (refeitório, escritório, laboratório…).
 * Quando o catálogo não diz, o campo fica vazio (o item não aparece naquele filtro).
 *
 * Medidas por modelo, garantia, normas por produto, ata e fotos: PENDENTES (não inventar).
 */

/* ------------------------------------------------------------------ */
/* Taxonomia (grupos de filtro do Catálogo, nó 5:27)                    */
/* ------------------------------------------------------------------ */

export type Opcao<S extends string = string> = { slug: S; nome: string };

export const faixas = [
  { slug: "educacao-infantil", nome: "Educação Infantil" },
  { slug: "fundamental-i", nome: "Fundamental I" },
  { slug: "fundamental-ii", nome: "Fundamental II" },
  { slug: "medio", nome: "Médio" },
  { slug: "universitario", nome: "Universitário" },
  { slug: "adulto-professor", nome: "Adulto / Professor" },
] as const satisfies readonly Opcao[];

export const ambientes = [
  { slug: "sala-de-aula", nome: "Sala de aula" },
  { slug: "administracao", nome: "Administração" },
  { slug: "biblioteca", nome: "Biblioteca" },
  { slug: "laboratorio", nome: "Laboratório" },
  { slug: "creche", nome: "Creche" },
  { slug: "refeitorio", nome: "Refeitório" },
] as const satisfies readonly Opcao[];

/** Materiais do catálogo real (resina, fórmica, estofado). Toda estrutura metálica é em tubo de aço. */
export const materiais = [
  { slug: "resina", nome: "Resina" },
  { slug: "formica", nome: "Fórmica" },
  { slug: "estofado", nome: "Estofado" },
] as const satisfies readonly Opcao[];

/**
 * Cores da estrutura do catálogo ("Cores disponíveis para a estrutura do produto").
 * `amostra` aponta para uma cor primitiva do tokens.css — nada de hex solto.
 */
export type Cor = Opcao & { amostra: string };

export const coresEstrutura = [
  { slug: "amarelo", nome: "Amarelo", amostra: "var(--yellow-500)" },
  { slug: "azul", nome: "Azul", amostra: "var(--blue-500)" },
  { slug: "verde", nome: "Verde", amostra: "var(--green-700)" },
  { slug: "lilas", nome: "Lilás", amostra: "var(--purple-500)" },
  { slug: "laranja", nome: "Laranja", amostra: "var(--orange-500)" },
  { slug: "vermelho", nome: "Vermelho", amostra: "var(--red-700)" },
] as const satisfies readonly Cor[];

/** Cores de tampo/assento por modelo ainda não informadas (legendas do catálogo ilegíveis). */
export const coresTampo: readonly Cor[] = [];

export type FaixaSlug = (typeof faixas)[number]["slug"];
export type AmbienteSlug = (typeof ambientes)[number]["slug"];
export type MaterialSlug = (typeof materiais)[number]["slug"];
export type CorEstruturaSlug = (typeof coresEstrutura)[number]["slug"];
export type CorTampoSlug = string;

/** Linhas de produto do catálogo da empresa. Usadas como `?categoria=` no catálogo. */
export const linhas = [
  {
    slug: "infantil-resina",
    nome: "Linha Infantil em Resina",
    descricao: "Conjuntos coletivos com cadeiras em resina para a Educação Infantil, do maternal ao juvenil.",
  },
  {
    slug: "infantil-formica",
    nome: "Linha Infantil em Fórmica",
    descricao: "Conjuntos coletivos com tampo em fórmica para a Educação Infantil, do maternal ao juvenil.",
  },
  {
    slug: "conjunto-escolar",
    nome: "Conjuntos Escolares",
    descricao: "Conjuntos de mesa e cadeira para o aluno, do juvenil ao adulto, em resina, fórmica e estofado.",
  },
  {
    slug: "cadeira-frontal",
    nome: "Cadeiras com Prancheta Frontal",
    descricao: "Cadeiras com prancheta frontal ou regulável, em resina, fórmica e estofado.",
  },
  {
    slug: "cadeira-universitaria",
    nome: "Cadeiras Universitárias",
    descricao: "Cadeiras universitárias com prancheta, do ensino fundamental ao universitário.",
  },
  {
    slug: "professor-e-armario",
    nome: "Professor e Armários",
    descricao: "Conjuntos do professor, armários, estantes, escaninhos e peças sob medida.",
  },
  {
    slug: "refeitorio",
    nome: "Conjuntos Refeitório",
    descricao: "Mesas e bancos ou cadeiras para refeitório, com e sem encosto.",
  },
  {
    slug: "cadeiras-e-longarinas",
    nome: "Cadeiras e Longarinas",
    descricao: "Cadeiras avulsas, longarinas para recepção e banco para laboratório.",
  },
  {
    slug: "escritorio",
    nome: "Linha Escritório",
    descricao: "Mesas, estações de trabalho e cadeiras para a administração escolar e escritórios.",
  },
] as const;

export type LinhaSlug = (typeof linhas)[number]["slug"];

export const catalogoGeral = {
  nome: "Produtos",
  descricao:
    "Mobiliário escolar e institucional fabricado em Rio de Janeiro, do maternal ao universitário. Filtre por faixa etária, ambiente e material.",
};

/* ------------------------------------------------------------------ */
/* Produtos                                                            */
/* ------------------------------------------------------------------ */

export type Medida = { rotulo: string; valor: string };
export type Download = { rotulo: string; href?: string };
export type VistaGaleria = { rotulo: string; legenda: string; tom?: "subtle" | "info"; src?: string; alt?: string };

export type Produto = {
  slug: string;
  /** Código do catálogo, exibido como "COD. AFF 08". */
  codigo: string;
  nome: string;
  /** Resumo curto do card (Product Card › specs). */
  resumo: string;
  descricao: string;
  linha: LinhaSlug;
  faixas: FaixaSlug[];
  ambientes: AmbienteSlug[];
  materiais: MaterialSlug[];
  coresEstrutura: CorEstruturaSlug[];
  coresTampo: CorTampoSlug[];
  /** Disponível em ata de registro de preços — nenhum confirmado ainda. */
  emAta: boolean;
  tags: string[];
  /** Duas colunas da aba "Medidas técnicas". */
  medidas: [Medida[], Medida[]];
  medidasNota: string;
  materiaisAcabamento: string;
  normas: string;
  garantia: string;
  downloads: Download[];
  relacionados: string[];
  imagem?: { src: string; alt: string };
  galeria?: VistaGaleria[];
  /** true = dado de exemplo; false = modelo do catálogo real da empresa. */
  exemplo: boolean;
};

const ESTRUTURA_TODAS: CorEstruturaSlug[] = ["amarelo", "azul", "verde", "lilas", "laranja", "vermelho"];

const MEDIDAS_PENDENTES: [Medida[], Medida[]] = [
  [
    { rotulo: "Altura", valor: "[__] cm" },
    { rotulo: "Largura", valor: "[__] cm" },
  ],
  [
    { rotulo: "Profundidade", valor: "[__] cm" },
    { rotulo: "Peso", valor: "[__] kg" },
  ],
];

/** Tabela "Tamanhos disponíveis" do catálogo (alturas de mesa e cadeira por faixa). */
const MEDIDAS_POR_TAMANHO: [Medida[], Medida[]] = [
  [
    { rotulo: "Mesa — Maternal", valor: "46 cm" },
    { rotulo: "Mesa — Infantil", valor: "59 cm" },
    { rotulo: "Mesa — Juvenil", valor: "68 cm" },
    { rotulo: "Mesa — Adulto", valor: "76 cm" },
  ],
  [
    { rotulo: "Cadeira — Maternal", valor: "26 cm" },
    { rotulo: "Cadeira — Infantil", valor: "35 cm" },
    { rotulo: "Cadeira — Juvenil", valor: "38 cm" },
    { rotulo: "Cadeira — Adulto", valor: "46 cm" },
  ],
];

const MATERIAIS_TEXTO =
  "Estrutura em tubo metalon SAE/ABNT 1006 com parede de 1,6 mm e pintura eletrostática epóxi-pó. Tampos em compensado revestido em fórmica ou em ABS; assentos e encostos em polipropileno, conforme o modelo (catálogo da empresa, 2023). [confirmar materiais específicos deste modelo]";

const PENDENTES = {
  materiaisAcabamento: MATERIAIS_TEXTO,
  normas:
    "Pintura eletrostática epóxi-pó após preparação química do metal.",
  garantia: "Garantia de 1 ano.",
  downloads: [{ rotulo: "Ficha técnica (PDF) [pendente]" }, { rotulo: "Desenho cotado [pendente]" }],
};

const GALERIA_PADRAO: VistaGaleria[] = [
  { rotulo: "Frontal", legenda: "Foto frontal (fundo branco)" },
  { rotulo: "Lateral", legenda: "Foto lateral (fundo branco)" },
  { rotulo: "Detalhe", legenda: "Foto de detalhe" },
  { rotulo: "Ambientada", legenda: "Foto ambientada", tom: "info" },
];

/** Padrões por linha: público e ambiente declarados (ou evidentes) no catálogo. */
const PADRAO_LINHA: Record<LinhaSlug, { faixas: FaixaSlug[]; ambientes: AmbienteSlug[]; porTamanho: boolean }> = {
  "infantil-resina": { faixas: ["educacao-infantil", "fundamental-i"], ambientes: ["sala-de-aula", "creche"], porTamanho: true },
  "infantil-formica": { faixas: ["educacao-infantil", "fundamental-i"], ambientes: ["sala-de-aula", "creche"], porTamanho: true },
  "conjunto-escolar": { faixas: ["fundamental-i", "fundamental-ii", "medio"], ambientes: ["sala-de-aula"], porTamanho: true },
  "cadeira-frontal": { faixas: [], ambientes: ["sala-de-aula"], porTamanho: false },
  "cadeira-universitaria": {
    faixas: ["fundamental-i", "fundamental-ii", "medio", "universitario"],
    ambientes: ["sala-de-aula"],
    porTamanho: false,
  },
  "professor-e-armario": { faixas: [], ambientes: ["sala-de-aula", "administracao"], porTamanho: false },
  refeitorio: { faixas: [], ambientes: ["refeitorio"], porTamanho: false },
  "cadeiras-e-longarinas": { faixas: [], ambientes: [], porTamanho: false },
  escritorio: { faixas: ["adulto-professor"], ambientes: ["administracao"], porTamanho: false },
};

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Material lido do próprio nome do modelo. */
const materiaisDoNome = (nome: string): MaterialSlug[] => {
  const n = nome.toLowerCase();
  const m: MaterialSlug[] = [];
  if (n.includes("resina")) m.push("resina");
  if (n.includes("fórmica")) m.push("formica");
  if (n.includes("estofad")) m.push("estofado");
  return m;
};

type Extra = Partial<Pick<Produto, "faixas" | "ambientes" | "materiais" | "imagem" | "galeria">>;

function foto(slug: string, codigo: string, nome: string): Produto["imagem"] {
  return {
    src: `/images/produtos/${slug}.webp`,
    alt: `${nome} (${codigo}) — AFFMOVEIS`,
  };
}

function modelo(codigo: string, nome: string, linha: LinhaSlug, extra: Extra = {}): Produto {
  const padrao = PADRAO_LINHA[linha];
  const nomeLinha = linhas.find((l) => l.slug === linha)!.nome;
  const slug = slugify(`${codigo} ${nome}`);
  return {
    slug,
    codigo,
    nome,
    resumo: nomeLinha,
    descricao: `${nome} (${codigo}), da ${nomeLinha.toLowerCase().startsWith("linha") ? nomeLinha : `linha ${nomeLinha}`} do catálogo AFF Móveis Escolares. [completar descrição com o cliente]`,
    linha,
    faixas: extra.faixas ?? padrao.faixas,
    ambientes: extra.ambientes ?? padrao.ambientes,
    materiais: extra.materiais ?? materiaisDoNome(nome),
    coresEstrutura: ESTRUTURA_TODAS,
    coresTampo: [],
    emAta: false,
    tags: ["Fabricação própria"],
    medidas: padrao.porTamanho ? MEDIDAS_POR_TAMANHO : MEDIDAS_PENDENTES,
    medidasNota: padrao.porTamanho
      ? "Alturas padrão de mesa e cadeira por tamanho, conforme o catálogo da empresa. [confirmar tamanhos disponíveis e demais medidas deste modelo]"
      : "Medidas conforme ficha técnica do produto. [preencher com dados reais e incluir desenho cotado]",
    ...PENDENTES,
    imagem: extra.imagem,
    galeria: extra.galeria ?? GALERIA_PADRAO,
    relacionados: [],
    exemplo: false,
  };
}

const lista: Produto[] = [
  // Linha infantil em resina — "Educação Infantil do maternal ao juvenil"
  modelo("AFF 08", "Conjunto Cirandinha", "infantil-resina", {
    materiais: ["resina"],
    imagem: foto("aff-08-conjunto-cirandinha", "AFF 08", "Conjunto Cirandinha"),
    galeria: [
      {
        rotulo: "Ambientada",
        legenda: "Conjunto Cirandinha em sala de aula",
        tom: "info",
        src: "/images/produtos/aff-08-conjunto-cirandinha-ambientada.webp",
        alt: "Conjunto Cirandinha (AFF 08) em sala de aula",
      },
      {
        rotulo: "Roxo",
        legenda: "Conjunto Cirandinha na cor roxa",
        tom: "info",
        src: "/images/produtos/aff-08-conjunto-cirandinha-roxo.webp",
        alt: "Conjunto Cirandinha (AFF 08) na cor roxa",
      },
      {
        rotulo: "Versátil",
        legenda: "Conjunto Cirandinha em disposição versátil",
        src: "/images/produtos/aff-08-conjunto-cirandinha-versatil.webp",
        alt: "Conjunto Cirandinha (AFF 08) em disposição versátil",
      },
    ],
  }),
  modelo("AFF 10", "Conjunto hexagonal", "infantil-resina", {
    materiais: ["resina"],
    imagem: foto("aff-10-conjunto-hexagonal", "AFF 10", "Conjunto hexagonal"),
    galeria: [
      {
        rotulo: "Variado",
        legenda: "Conjunto hexagonal em várias cores",
        tom: "info",
        src: "/images/produtos/aff-10-conjunto-hexagonal-variado.webp",
        alt: "Conjunto hexagonal (AFF 10) em várias cores",
      },
    ],
  }),
  modelo("AFF 11", "Conjunto retangular", "infantil-resina", { materiais: ["resina"] }),
  modelo("AFF 12", "Conjunto quadrado", "infantil-resina", {
    materiais: ["resina"],
    imagem: foto("aff-12-conjunto-quadrado", "AFF 12", "Conjunto quadrado"),
  }),
  modelo("AFF 12 R", "Conjunto redondo", "infantil-resina", { materiais: ["resina"] }),
  // Linha infantil em fórmica
  modelo("AFF 24", "Conjunto quadrado em fórmica", "infantil-formica"),
  modelo("AFF 13", "Conjunto retangular em fórmica", "infantil-formica", {
    imagem: foto("aff-13-conjunto-retangular-em-formica", "AFF 13", "Conjunto retangular em fórmica"),
  }),
  modelo("AFF 22", "Conjunto hexagonal em fórmica", "infantil-formica", {
    imagem: foto("aff-22-conjunto-hexagonal-em-formica", "AFF 22", "Conjunto hexagonal em fórmica"),
  }),
  // Conjunto escolar — "Do juvenil ao adulto"
  modelo("AFF 109", "Conjunto retangular em fórmica", "conjunto-escolar", {
    imagem: foto("aff-109-conjunto-retangular-em-formica", "AFF 109", "Conjunto retangular em fórmica"),
  }),
  modelo("AFF 07", "Conjunto retangular em resina", "conjunto-escolar"),
  modelo("AFF 47", "Conjunto retangular em fórmica com cadeira em resina", "conjunto-escolar"),
  modelo("AFF 107", "Conjunto retangular em fórmica", "conjunto-escolar", {
    imagem: foto("aff-107-conjunto-retangular-em-formica", "AFF 107", "Conjunto retangular em fórmica"),
  }),
  modelo("AFF 05", "Conjunto retangular em resina empilhável", "conjunto-escolar", {
    imagem: foto("aff-05-conjunto-retangular-em-resina-empilhavel", "AFF 05", "Conjunto retangular em resina empilhável"),
  }),
  modelo("AFF 111", "Conjunto retangular em fórmica com banco estofado", "conjunto-escolar"),
  modelo("AFF 04", "Conjunto tetra-trapézio", "conjunto-escolar"),
  // Cadeira frontal
  modelo("AFF 45", "Cadeira em resina com prancheta frontal em fórmica", "cadeira-frontal"),
  modelo("AFF 03", "Cadeira com prancheta regulável em resina", "cadeira-frontal", {
    imagem: foto("aff-03-cadeira-com-prancheta-regulavel-em-resina", "AFF 03", "Cadeira com prancheta regulável em resina"),
  }),
  modelo("AFF 28", "Cadeira estofada com prancheta em fórmica", "cadeira-frontal"),
  modelo("AFF 19", "Cadeira em resina com prancheta em fórmica", "cadeira-frontal"),
  modelo("AFF 20", "Cadeira com prancheta em fórmica", "cadeira-frontal"),
  modelo("AFF 21", "Cadeira com prancheta frontal em fórmica", "cadeira-frontal"),
  modelo("AFF 112", "Cadeira estofada com prancheta regulável em resina", "cadeira-frontal"),
  modelo("AFF 101", "Cadeira em resina com prancheta em fórmica", "cadeira-frontal"),
  // Cadeira universitária — "Ensino fundamental ao universitário"
  modelo("AFF 18", "Cadeira universitária com prancheta em resina", "cadeira-universitaria", {
    imagem: foto("aff-18-cadeira-universitaria-com-prancheta-em-resina", "AFF 18", "Cadeira universitária com prancheta em resina"),
  }),
  modelo("AFF 17", "Cadeira universitária em resina com prancheta em fórmica", "cadeira-universitaria"),
  modelo("AFF 26e", "Cadeira estofada universitária com prancheta escamoteável", "cadeira-universitaria"),
  modelo("AFF 49", "Cadeira universitária com prancheta em fórmica", "cadeira-universitaria"),
  modelo("AFF 26", "Cadeira estofada universitária com prancheta", "cadeira-universitaria", {
    imagem: foto("aff-26-cadeira-estofada-universitaria-com-prancheta", "AFF 26", "Cadeira estofada universitária com prancheta"),
  }),
  // Conjunto professor e armário
  modelo("AFF 06", "Conjunto professor retangular", "professor-e-armario", {
    faixas: ["adulto-professor"],
    ambientes: ["sala-de-aula"],
    imagem: foto("aff-06-conjunto-professor-retangular", "AFF 06", "Conjunto professor retangular"),
  }),
  modelo("AFF 65", "Conjunto professor trapézio", "professor-e-armario", {
    faixas: ["adulto-professor"],
    ambientes: ["sala-de-aula"],
  }),
  modelo("AFF 60", "Escaninho de 16 vãos", "professor-e-armario"),
  modelo("AFF 61", "Estante", "professor-e-armario", { ambientes: ["sala-de-aula", "administracao", "biblioteca"] }),
  modelo("AFF 106", "Estante versátil", "professor-e-armario", {
    ambientes: ["sala-de-aula", "administracao", "biblioteca"],
    imagem: foto("aff-106-estante-versatil", "AFF 106", "Estante versátil"),
  }),
  modelo("AFF 62", "Armário com duas portas", "professor-e-armario", {
    imagem: foto("aff-62-armario-com-duas-portas", "AFF 62", "Armário com duas portas"),
    galeria: [
      {
        rotulo: "Aberto",
        legenda: "Armário com portas abertas",
        src: "/images/produtos/aff-62-armario-com-duas-portas-aberto.webp",
        alt: "Armário com duas portas (AFF 62) aberto",
      },
    ],
  }),
  modelo("AFF 64", "Estante colorida", "professor-e-armario", {
    ambientes: ["sala-de-aula", "creche", "biblioteca"],
    imagem: foto("aff-64-estante-colorida", "AFF 64", "Estante colorida"),
  }),
  modelo("AFF 67", "Balcão sob medida", "professor-e-armario", {
    imagem: foto("aff-67-balcao-sob-medida", "AFF 67", "Balcão sob medida"),
    galeria: [
      {
        rotulo: "Mesa Maker",
        legenda: "Balcão / mesa maker sob medida",
        src: "/images/produtos/aff-67-balcao-sob-medida-maker.webp",
        alt: "Balcão sob medida (AFF 67) modelo mesa maker",
      },
    ],
  }),
  modelo("AFF 31", "Quadro sob medida", "professor-e-armario", { ambientes: ["sala-de-aula"] }),
  // Conjunto refeitório
  modelo("AFF 33", "Conjunto refeitório", "refeitorio", {
    imagem: foto("aff-33-conjunto-refeitorio", "AFF 33", "Conjunto refeitório"),
  }),
  modelo("AFF 25e", "Conjunto refeitório com encosto", "refeitorio"),
  modelo("AFF 100", "Conjunto refeitório com cadeira em fórmica", "refeitorio"),
  modelo("AFF 30", "Conjunto refeitório com banco acoplado", "refeitorio", {
    imagem: foto("aff-30-conjunto-refeitorio-com-banco-acoplado", "AFF 30", "Conjunto refeitório com banco acoplado"),
  }),
  modelo("AFF 25", "Conjunto refeitório com encosto", "refeitorio"),
  modelo("AFF 46", "Conjunto refeitório com cadeira em resina", "refeitorio"),
  // Cadeiras e longarinas
  modelo("AFF 16", "Longarina estofada", "cadeiras-e-longarinas", { ambientes: ["administracao"] }),
  modelo("AFF 15", "Longarina em resina", "cadeiras-e-longarinas", { ambientes: ["administracao"] }),
  modelo("AFF 52", "Banco para laboratório", "cadeiras-e-longarinas", { ambientes: ["laboratorio"] }),
  modelo("AFF 71", "Cadeira em fórmica", "cadeiras-e-longarinas"),
  modelo("AFF 27", "Cadeira estofada", "cadeiras-e-longarinas", {
    imagem: foto("aff-27-cadeira-estofada", "AFF 27", "Cadeira estofada"),
  }),
  modelo("AFF 68", "Cadeira em resina infantil", "cadeiras-e-longarinas", { faixas: ["educacao-infantil"] }),
  modelo("AFF 81", "Cadeira em resina adulto", "cadeiras-e-longarinas", { faixas: ["adulto-professor"] }),
  // Linha escritório
  modelo("AFF 51", "Conjunto escritório", "escritorio", {
    imagem: foto("aff-51-conjunto-escritorio", "AFF 51", "Conjunto escritório"),
  }),
  modelo("AFF 29e", "Cadeira presidente", "escritorio", {
    imagem: foto("aff-29e-cadeira-presidente", "AFF 29e", "Cadeira presidente"),
  }),
  modelo("AFF 29", "Cadeira presidente cromado", "escritorio", {
    imagem: foto("aff-29-cadeira-presidente-cromado", "AFF 29", "Cadeira presidente cromado"),
  }),
  modelo("AFF 39", "Cadeira executiva", "escritorio", {
    imagem: foto("aff-39-cadeira-executiva", "AFF 39", "Cadeira executiva"),
  }),
  modelo("AFF 37", "Mesa estação de trabalho", "escritorio", {
    imagem: foto("aff-37-mesa-estacao-de-trabalho", "AFF 37", "Mesa estação de trabalho"),
  }),
  modelo("AFF 59", "Mesa administrativa", "escritorio", {
    imagem: foto("aff-59-mesa-administrativa", "AFF 59", "Mesa administrativa"),
  }),
  modelo("AFF 38", "Mesa escritório", "escritorio", {
    imagem: foto("aff-38-mesa-escritorio", "AFF 38", "Mesa escritório"),
  }),
];

// "Itens que costumam ser pedidos juntos": outros 3 modelos da mesma linha.
export const produtos: Produto[] = lista.map((p) => ({
  ...p,
  relacionados: lista
    .filter((o) => o.linha === p.linha && o.slug !== p.slug)
    .slice(0, 3)
    .map((o) => o.slug),
}));

export const getProduto = (slug: string) => produtos.find((p) => p.slug === slug);
export const getLinha = (slug: string | null | undefined) => linhas.find((l) => l.slug === slug);
export const produtoHref = (slug: string) => `/produtos/${slug}`;
