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
 * Medidas por modelo, garantia, ata e fotos: PENDENTES (não inventar).
 */
import { empresa } from "./site";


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
  { slug: "branco", nome: "Branco", amostra: "var(--white)" },
  { slug: "cinza", nome: "Cinza", amostra: "var(--gray-300)" },
  { slug: "grafite", nome: "Grafite", amostra: "var(--gray-600)" },
  { slug: "preto", nome: "Preto", amostra: "var(--gray-900)" },
] as const satisfies readonly Cor[];

/** Cores da fórmica do catálogo (tampos). */
export const coresTampo = [
  { slug: "branco", nome: "Branco", amostra: "var(--formica-branco)" },
  { slug: "marfim", nome: "Marfim", amostra: "var(--formica-marfim)" },
  { slug: "cinza-argila", nome: "Cinza argila", amostra: "var(--formica-cinza-argila)" },
  { slug: "amarelo-cromo", nome: "Amarelo cromo", amostra: "var(--formica-amarelo-cromo)" },
  { slug: "azul-real", nome: "Azul real", amostra: "var(--formica-azul-real)" },
  { slug: "ceramica", nome: "Cerâmica", amostra: "var(--formica-ceramica)" },
  { slug: "verde-claro", nome: "Verde claro", amostra: "var(--formica-verde-claro)" },
  { slug: "verde-bandeira", nome: "Verde bandeira", amostra: "var(--formica-verde-bandeira)" },
] as const satisfies readonly Cor[];

/** Cores da resina termoplástica, linha adulto (7 cores). */
export const coresResinaAdulto = [
  { slug: "adulto-vermelho", nome: "Vermelho", amostra: "var(--resina-adulto-vermelho)" },
  { slug: "adulto-laranja", nome: "Laranja", amostra: "var(--resina-adulto-laranja)" },
  { slug: "adulto-amarelo", nome: "Amarelo", amostra: "var(--resina-adulto-amarelo)" },
  { slug: "adulto-bege", nome: "Bege", amostra: "var(--resina-adulto-bege)" },
  { slug: "adulto-cinza", nome: "Cinza", amostra: "var(--resina-adulto-cinza)" },
  { slug: "adulto-azul", nome: "Azul", amostra: "var(--resina-adulto-azul)" },
  { slug: "adulto-verde", nome: "Verde", amostra: "var(--resina-adulto-verde)" },
] as const satisfies readonly Cor[];

/** Cores da resina termoplástica, linha infantil (6 cores). */
export const coresResinaInfantil = [
  { slug: "infantil-vermelho", nome: "Vermelho", amostra: "var(--resina-infantil-vermelho)" },
  { slug: "infantil-laranja", nome: "Laranja", amostra: "var(--resina-infantil-laranja)" },
  { slug: "infantil-amarelo", nome: "Amarelo", amostra: "var(--resina-infantil-amarelo)" },
  { slug: "infantil-verde", nome: "Verde", amostra: "var(--resina-infantil-verde)" },
  { slug: "infantil-azul", nome: "Azul", amostra: "var(--resina-infantil-azul)" },
  { slug: "infantil-lilas", nome: "Lilás", amostra: "var(--resina-infantil-lilas)" },
] as const satisfies readonly Cor[];

export const coresResina: readonly Cor[] = [...coresResinaAdulto, ...coresResinaInfantil];

export type FaixaSlug = (typeof faixas)[number]["slug"];
export type AmbienteSlug = (typeof ambientes)[number]["slug"];
export type MaterialSlug = (typeof materiais)[number]["slug"];
export type CorEstruturaSlug = (typeof coresEstrutura)[number]["slug"];
export type CorTampoSlug = string;

/** Linhas de produto do catálogo da empresa. Usadas como `?categoria=` no catálogo. */
export const linhas = [
  {
    slug: "infantil",
    nome: "Linha Infantil",
    descricao: "Conjuntos coletivos em resina e fórmica para a Educação Infantil, do maternal ao juvenil.",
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
    nome: "Cadeiras Universitárias e Longarinas",
    descricao: "Cadeiras universitárias com prancheta, longarinas, cadeiras avulsas e banco para laboratório.",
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
  /** Paleta de resina do modelo (só informativa; não entra no orçamento). */
  coresResina: string[];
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
  /** `ambientada`: foto de ambiente (sem fundo isolado); exibida com object-cover e sem mix-blend-multiply. */
  imagem?: { src: string; alt: string; ambientada?: boolean };
  galeria?: VistaGaleria[];
  /** true = dado de exemplo; false = modelo do catálogo real da empresa. */
  exemplo: boolean;
};

const ESTRUTURA_TODAS: CorEstruturaSlug[] = ["branco", "cinza", "grafite", "preto"];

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
  "Estrutura em tubo metalon SAE/ABNT 1006 com parede de 1,6 mm e pintura eletrostática epóxi-pó, com capacidade de até 420 kg de peso bruto total. Tampos em compensado revestido em fórmica ou em ABS; assentos e encostos em polipropileno, conforme o modelo (catálogo da empresa).";

const PENDENTES = {
  materiaisAcabamento: MATERIAIS_TEXTO,
  normas:
    "Pintura eletrostática epóxi-pó após preparação química do metal.",
  garantia: "Garantia de 1 ano.",
  downloads: [{ rotulo: "Catálogo AFFMOVEIS (PDF)", href: empresa.catalogoPdf }],
};

/** Padrões por linha: público e ambiente declarados (ou evidentes) no catálogo. */
const PADRAO_LINHA: Record<LinhaSlug, { faixas: FaixaSlug[]; ambientes: AmbienteSlug[]; porTamanho: boolean }> = {
  infantil: { faixas: ["educacao-infantil", "fundamental-i"], ambientes: ["sala-de-aula", "creche"], porTamanho: true },
  "conjunto-escolar": { faixas: ["fundamental-i", "fundamental-ii", "medio"], ambientes: ["sala-de-aula"], porTamanho: true },
  "cadeira-frontal": { faixas: [], ambientes: ["sala-de-aula"], porTamanho: false },
  "cadeira-universitaria": {
    faixas: ["fundamental-i", "fundamental-ii", "medio", "universitario"],
    ambientes: ["sala-de-aula"],
    porTamanho: false,
  },
  "professor-e-armario": { faixas: [], ambientes: ["sala-de-aula", "administracao"], porTamanho: false },
  refeitorio: { faixas: [], ambientes: ["refeitorio"], porTamanho: false },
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

type Extra = Partial<Pick<Produto, "faixas" | "ambientes" | "materiais" | "coresEstrutura" | "imagem" | "galeria">>;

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
  const materiais = extra.materiais ?? materiaisDoNome(nome);
  const infantil = linha === "infantil" || nome.toLowerCase().includes("infantil");
  return {
    slug,
    codigo,
    nome,
    resumo: nomeLinha,
    descricao: `${nome} (${codigo}), da ${nomeLinha.toLowerCase().startsWith("linha") ? nomeLinha : `linha ${nomeLinha}`} do catálogo AFF Móveis Escolares.`,
    linha,
    faixas: extra.faixas ?? padrao.faixas,
    ambientes: extra.ambientes ?? padrao.ambientes,
    materiais,
    coresEstrutura: extra.coresEstrutura ?? ESTRUTURA_TODAS,
    coresTampo: materiais.includes("formica") ? coresTampo.map((c) => c.slug) : [],
    coresResina: materiais.includes("resina")
      ? (infantil ? coresResinaInfantil : coresResinaAdulto).map((c) => c.slug)
      : [],
    emAta: false,
    tags: ["Fabricação própria"],
    medidas: padrao.porTamanho ? MEDIDAS_POR_TAMANHO : [[], []],
    medidasNota: padrao.porTamanho
      ? "Alturas padrão de mesa e cadeira por tamanho, conforme o catálogo da empresa."
      : "",
    ...PENDENTES,
    imagem: FOTOS_REAIS[codigo]?.imagem ?? extra.imagem ?? foto(slugify(`${codigo.replace(/ R$/, "R")} ${nome}`), codigo, nome),
    // Só fotos reais: sem vistas de placeholder (frontal, lateral, ambientada) enquanto não houver fotos.
    galeria: extra.galeria ?? FOTOS_REAIS[codigo]?.galeria ?? [],
    relacionados: [],
    exemplo: false,
  };
}

/** Fotos reais enviadas pelo cliente: substituem a principal (quando isolada) e alimentam a galeria. */
const FOTOS_REAIS: Record<string, { imagem?: Produto["imagem"]; galeria: VistaGaleria[] }> = {
  "AFF 08": {
    imagem: { src: "/images/produtos/aff-08-conjunto-cirandinha-foto.webp", alt: "Conjunto Cirandinha (AFF 08) — AFFMOVEIS" },
    galeria: [
      { rotulo: "Ambientada", legenda: "Conjunto Cirandinha (AFF 08), em ambiente de uso", tom: "info", src: "/images/produtos/galeria/aff-08-conjunto-cirandinha-1.webp", alt: "Conjunto Cirandinha (AFF 08), em ambiente de uso" },
      { rotulo: "Ambientada 2", legenda: "Conjunto Cirandinha (AFF 08), dois conjuntos lado a lado", tom: "info", src: "/images/produtos/galeria/aff-08-conjunto-cirandinha-2.webp", alt: "Conjunto Cirandinha (AFF 08), dois conjuntos lado a lado" },
      { rotulo: "Ambientada 3", legenda: "Conjunto Cirandinha (AFF 08), conjuntos montados em grupos, em sala", tom: "info", src: "/images/produtos/galeria/aff-08-conjunto-cirandinha-3.webp", alt: "Conjunto Cirandinha (AFF 08), conjuntos montados em grupos, em sala" },
    ],
  },
  "AFF 22": {
    // Principal continua a foto em fundo branco; a foto de sala (antiga principal do AFF 10) vai para a galeria.
    galeria: [
      { rotulo: "Em sala de aula", legenda: "Conjuntos hexagonais em fórmica (AFF 22) em sala de aula", tom: "info", src: "/images/produtos/aff-22-conjunto-hexagonal-em-formica-foto.webp", alt: "Conjuntos hexagonais em fórmica (AFF 22) em sala de aula" },
      { rotulo: "Ambientada", legenda: "Conjunto hexagonal em fórmica (AFF 22), em ambiente de uso", tom: "info", src: "/images/produtos/galeria/aff-22-conjunto-hexagonal-em-formica-1.webp", alt: "Conjunto hexagonal em fórmica (AFF 22), em ambiente de uso" },
      { rotulo: "Ambientada 2", legenda: "Conjunto hexagonal em fórmica (AFF 22), em biblioteca", tom: "info", src: "/images/produtos/galeria/aff-22-conjunto-hexagonal-em-formica-2.webp", alt: "Conjunto hexagonal em fórmica (AFF 22), em biblioteca" },
      { rotulo: "Ambientada 3", legenda: "Conjunto hexagonal em fórmica (AFF 22), em sala", tom: "info", src: "/images/produtos/galeria/aff-22-conjunto-hexagonal-em-formica-3.webp", alt: "Conjunto hexagonal em fórmica (AFF 22), em sala" },
    ],
  },
  "AFF 11": {
    imagem: { src: "/images/produtos/aff-11-conjunto-retangular-foto.webp", alt: "Conjunto retangular (AFF 11) — AFFMOVEIS" },
    galeria: [
      { rotulo: "Outro ângulo", legenda: "Conjunto retangular (AFF 11), vista em perspectiva", src: "/images/produtos/galeria/aff-11-conjunto-retangular-1.webp", alt: "Conjunto retangular (AFF 11), vista em perspectiva" },
      { rotulo: "Ambientada", legenda: "Conjunto retangular (AFF 11), em ambiente de uso", tom: "info", src: "/images/produtos/galeria/aff-11-conjunto-retangular-2.webp", alt: "Conjunto retangular (AFF 11), em ambiente de uso" },
    ],
  },
  "AFF 04": {
    galeria: [
      { rotulo: "Ambientada", legenda: "Conjunto tetra-trapézio (AFF 04), em ambiente de uso", tom: "info", src: "/images/produtos/galeria/aff-04-conjunto-tetra-trapezio-1.webp", alt: "Conjunto tetra-trapézio (AFF 04), em ambiente de uso" },
      { rotulo: "Ambientada 2", legenda: "Conjunto tetra-trapézio (AFF 04), em ambiente de uso", tom: "info", src: "/images/produtos/galeria/aff-04-conjunto-tetra-trapezio-2.webp", alt: "Conjunto tetra-trapézio (AFF 04), em ambiente de uso" },
      { rotulo: "Ambientada 3", legenda: "Conjunto tetra-trapézio (AFF 04), em ambiente de uso", tom: "info", src: "/images/produtos/galeria/aff-04-conjunto-tetra-trapezio-3.webp", alt: "Conjunto tetra-trapézio (AFF 04), em ambiente de uso" },
    ],
  },
  "AFF 12": {
    imagem: { src: "/images/produtos/aff-12-conjunto-quadrado-foto.webp", alt: "Conjunto quadrado (AFF 12) — AFFMOVEIS" },
    galeria: [
      { rotulo: "Ambientada", legenda: "Conjunto quadrado (AFF 12), vista geral", tom: "info", src: "/images/produtos/galeria/aff-12-conjunto-quadrado-1.webp", alt: "Conjunto quadrado (AFF 12), vista geral" },
    ],
  },
  "AFF 12 R": {
    galeria: [
      { rotulo: "Frontal", legenda: "Conjunto redondo (AFF 12 R), vista frontal", src: "/images/produtos/aff-12r-conjunto-redondo-foto.webp", alt: "Conjunto redondo (AFF 12 R), vista frontal" },
      { rotulo: "Outro ângulo", legenda: "Conjunto redondo (AFF 12 R), vista de cima", src: "/images/produtos/galeria/aff-12r-conjunto-redondo-1.webp", alt: "Conjunto redondo (AFF 12 R), vista de cima" },
      { rotulo: "Ambientada", legenda: "Conjunto redondo (AFF 12 R), em sala de educação infantil", tom: "info", src: "/images/produtos/galeria/aff-12r-conjunto-redondo-2.webp", alt: "Conjunto redondo (AFF 12 R), em sala de educação infantil" },
    ],
  },
  "AFF 18": {
    galeria: [
      { rotulo: "Ambientada", legenda: "Cadeira universitária com prancheta em resina (AFF 18), em sala de aula", tom: "info", src: "/images/produtos/galeria/aff-18-cadeira-universitaria-com-prancheta-em-resina-1.webp", alt: "Cadeira universitária com prancheta em resina (AFF 18), em sala de aula" },
      { rotulo: "Ambientada 2", legenda: "Cadeira universitária com prancheta em resina (AFF 18), em área externa", tom: "info", src: "/images/produtos/galeria/aff-18-cadeira-universitaria-com-prancheta-em-resina-2.webp", alt: "Cadeira universitária com prancheta em resina (AFF 18), em área externa" },
      { rotulo: "Frontal", legenda: "Cadeira universitária com prancheta em resina (AFF 18), vista frontal, em área externa", tom: "info", src: "/images/produtos/galeria/aff-18-cadeira-universitaria-com-prancheta-em-resina-3.webp", alt: "Cadeira universitária com prancheta em resina (AFF 18), vista frontal, em área externa" },
    ],
  },
  "AFF 45": {
    imagem: { src: "/images/produtos/aff-45-cadeira-em-resina-com-prancheta-frontal-em-formica-foto.webp", alt: "Cadeira em resina com prancheta frontal em fórmica (AFF 45) — AFFMOVEIS" },
    galeria: [
      { rotulo: "Ambientada", legenda: "Cadeira em resina com prancheta frontal em fórmica (AFF 45), em área externa", tom: "info", src: "/images/produtos/galeria/aff-45-cadeira-em-resina-com-prancheta-frontal-em-formica-1.webp", alt: "Cadeira em resina com prancheta frontal em fórmica (AFF 45), em área externa" },
      { rotulo: "Lateral", legenda: "Cadeira em resina com prancheta frontal em fórmica (AFF 45), vista lateral, em sala de aula", tom: "info", src: "/images/produtos/galeria/aff-45-cadeira-em-resina-com-prancheta-frontal-em-formica-2.webp", alt: "Cadeira em resina com prancheta frontal em fórmica (AFF 45), vista lateral, em sala de aula" },
      { rotulo: "Detalhe", legenda: "Cadeira em resina com prancheta frontal em fórmica (AFF 45), vista por trás, em sala de aula", tom: "info", src: "/images/produtos/galeria/aff-45-cadeira-em-resina-com-prancheta-frontal-em-formica-3.webp", alt: "Cadeira em resina com prancheta frontal em fórmica (AFF 45), vista por trás, em sala de aula" },
    ],
  },
  "AFF 47": {
    galeria: [
      { rotulo: "Ambientada", legenda: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), em área externa coberta", tom: "info", src: "/images/produtos/galeria/aff-47-conjunto-retangular-em-formica-com-cadeira-em-resina-1.webp", alt: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), em área externa coberta" },
      { rotulo: "Frontal", legenda: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), vista frontal", tom: "info", src: "/images/produtos/galeria/aff-47-conjunto-retangular-em-formica-com-cadeira-em-resina-2.webp", alt: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), vista frontal" },
      { rotulo: "Lateral", legenda: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), vista lateral", tom: "info", src: "/images/produtos/galeria/aff-47-conjunto-retangular-em-formica-com-cadeira-em-resina-3.webp", alt: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), vista lateral" },
      { rotulo: "Frontal 2", legenda: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), vista frontal", tom: "info", src: "/images/produtos/galeria/aff-47-conjunto-retangular-em-formica-com-cadeira-em-resina-4.webp", alt: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), vista frontal" },
      { rotulo: "Lateral 2", legenda: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), vista lateral", tom: "info", src: "/images/produtos/galeria/aff-47-conjunto-retangular-em-formica-com-cadeira-em-resina-5.webp", alt: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), vista lateral" },
      { rotulo: "Ambientada 2", legenda: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), em área externa coberta", tom: "info", src: "/images/produtos/galeria/aff-47-conjunto-retangular-em-formica-com-cadeira-em-resina-6.webp", alt: "Conjunto retangular em fórmica com cadeira em resina (AFF 47), em área externa coberta" },
    ],
  },
  "AFF 03": {
    imagem: { src: "/images/produtos/aff-03-cadeira-com-prancheta-regulavel-em-resina-foto.webp", alt: "Cadeira com prancheta regulável em resina (AFF 03) — AFFMOVEIS" },
    galeria: [
      { rotulo: "Frontal", legenda: "Cadeira com prancheta regulável em resina (AFF 03), vista em perspectiva", src: "/images/produtos/galeria/aff-03-cadeira-com-prancheta-regulavel-em-resina-1.webp", alt: "Cadeira com prancheta regulável em resina (AFF 03), vista em perspectiva" },
      { rotulo: "Lateral", legenda: "Cadeira com prancheta regulável em resina (AFF 03), vista em perspectiva, lado oposto", src: "/images/produtos/galeria/aff-03-cadeira-com-prancheta-regulavel-em-resina-2.webp", alt: "Cadeira com prancheta regulável em resina (AFF 03), vista em perspectiva, lado oposto" },
      { rotulo: "Outro ângulo", legenda: "Cadeira com prancheta regulável em resina (AFF 03), vista em perspectiva", src: "/images/produtos/galeria/aff-03-cadeira-com-prancheta-regulavel-em-resina-3.webp", alt: "Cadeira com prancheta regulável em resina (AFF 03), vista em perspectiva" },
      { rotulo: "Outro ângulo 2", legenda: "Cadeira com prancheta regulável em resina (AFF 03), vista traseira em perspectiva", src: "/images/produtos/galeria/aff-03-cadeira-com-prancheta-regulavel-em-resina-4.webp", alt: "Cadeira com prancheta regulável em resina (AFF 03), vista traseira em perspectiva" },
    ],
  },
  "AFF 05": {
    galeria: [
      { rotulo: "Outro ângulo", legenda: "Três conjuntos retangulares em resina empilháveis (AFF 05), lado a lado", src: "/images/produtos/aff-05-conjunto-retangular-em-resina-empilhavel-foto.webp", alt: "Três conjuntos retangulares em resina empilháveis (AFF 05), lado a lado" },
    ],
  },
  "AFF 26": {
    galeria: [
      { rotulo: "Ambientada", legenda: "Cadeira estofada universitária com prancheta (AFF 26), em ambiente de uso", tom: "info", src: "/images/produtos/galeria/aff-26-cadeira-estofada-universitaria-com-prancheta-1.webp", alt: "Cadeira estofada universitária com prancheta (AFF 26), em ambiente de uso" },
    ],
  },
  "AFF 15": {
    galeria: [
      { rotulo: "Ambientada", legenda: "Longarina em resina (AFF 15), três lugares, em galpão", tom: "info", src: "/images/produtos/galeria/aff-15-longarina-em-resina-1.webp", alt: "Longarina em resina (AFF 15), três lugares, em galpão" },
      { rotulo: "Frontal", legenda: "Longarina em resina (AFF 15), vista frontal, três lugares", tom: "info", src: "/images/produtos/galeria/aff-15-longarina-em-resina-2.webp", alt: "Longarina em resina (AFF 15), vista frontal, três lugares" },
      { rotulo: "Frontal 2", legenda: "Longarina em resina (AFF 15), vista frontal, três lugares", tom: "info", src: "/images/produtos/galeria/aff-15-longarina-em-resina-3.webp", alt: "Longarina em resina (AFF 15), vista frontal, três lugares" },
      { rotulo: "Frontal 3", legenda: "Longarina em resina (AFF 15), vista frontal, três lugares", tom: "info", src: "/images/produtos/galeria/aff-15-longarina-em-resina-4.webp", alt: "Longarina em resina (AFF 15), vista frontal, três lugares" },
      { rotulo: "Lateral", legenda: "Longarina em resina (AFF 15), vista lateral", tom: "info", src: "/images/produtos/galeria/aff-15-longarina-em-resina-5.webp", alt: "Longarina em resina (AFF 15), vista lateral" },
    ],
  },
  "AFF 33": {
    imagem: { src: "/images/produtos/aff-33-conjunto-refeitorio-foto.webp", alt: "Conjunto refeitório (AFF 33) — AFFMOVEIS" },
    galeria: [
    ],
  },
  "AFF 25e": {
    imagem: { src: "/images/produtos/aff-25e-conjunto-refeitorio-com-encosto-foto.webp", alt: "Conjunto refeitório com encosto (AFF 25e) — AFFMOVEIS" },
    galeria: [
      { rotulo: "Ambientada", legenda: "Conjunto refeitório com encosto (AFF 25e), em galpão", tom: "info", src: "/images/produtos/galeria/aff-25e-conjunto-refeitorio-com-encosto-2.webp", alt: "Conjunto refeitório com encosto (AFF 25e), em galpão" },
      { rotulo: "Frontal 2", legenda: "Conjunto refeitório com encosto (AFF 25e), vista frontal, em galpão", tom: "info", src: "/images/produtos/galeria/aff-25e-conjunto-refeitorio-com-encosto-3.webp", alt: "Conjunto refeitório com encosto (AFF 25e), vista frontal, em galpão" },
      { rotulo: "Lateral", legenda: "Conjunto refeitório com encosto (AFF 25e), vista lateral, em galpão", tom: "info", src: "/images/produtos/galeria/aff-25e-conjunto-refeitorio-com-encosto-4.webp", alt: "Conjunto refeitório com encosto (AFF 25e), vista lateral, em galpão" },
      { rotulo: "Detalhe", legenda: "Conjunto refeitório com encosto (AFF 25e), vista de cima, em galpão", tom: "info", src: "/images/produtos/galeria/aff-25e-conjunto-refeitorio-com-encosto-5.webp", alt: "Conjunto refeitório com encosto (AFF 25e), vista de cima, em galpão" },
    ],
  },
  "AFF 101": {
    imagem: { src: "/images/produtos/aff-101-cadeira-em-resina-com-prancheta-em-formica-foto.webp", alt: "Cadeira em resina com prancheta em fórmica (AFF 101) — AFFMOVEIS" },
    galeria: [
    ],
  },
  "AFF 109": {
    imagem: { src: "/images/produtos/aff-109-conjunto-retangular-em-formica-foto.webp", alt: "Conjunto retangular em fórmica (AFF 109) — AFFMOVEIS" },
    galeria: [
      { rotulo: "Outra cor", legenda: "Conjunto retangular em fórmica (AFF 109), em outra cor", src: "/images/produtos/galeria/aff-109-conjunto-retangular-em-formica-1.webp", alt: "Conjunto retangular em fórmica (AFF 109), em outra cor" },
      { rotulo: "Outro modelo de estrutura", legenda: "Conjunto retangular em fórmica (AFF 109), com estrutura preta", src: "/images/produtos/galeria/aff-109-conjunto-retangular-em-formica-2.webp", alt: "Conjunto retangular em fórmica (AFF 109), com estrutura preta" },
    ],
  },
  // Códigos 200–203: provisórios, aguardando confirmação do cliente.
  "AFF 200": {
    imagem: { src: "/images/produtos/aff-200-cadeira-estofada-fixa-foto.webp", alt: "Cadeira estofada fixa (AFF 200) — AFFMOVEIS" },
    galeria: [
      { rotulo: "Outro ângulo", legenda: "Cadeira estofada fixa (AFF 200), vista em perspectiva", src: "/images/produtos/galeria/aff-200-cadeira-estofada-fixa-1.webp", alt: "Cadeira estofada fixa (AFF 200), vista em perspectiva" },
      { rotulo: "Outro ângulo 2", legenda: "Cadeira estofada fixa (AFF 200), vista em perspectiva, lado oposto", src: "/images/produtos/galeria/aff-200-cadeira-estofada-fixa-2.webp", alt: "Cadeira estofada fixa (AFF 200), vista em perspectiva, lado oposto" },
    ],
  },
  "AFF 201": {
    imagem: { src: "/images/produtos/aff-201-cadeira-em-resina-foto.webp", alt: "Cadeira em resina (AFF 201) — AFFMOVEIS" },
    galeria: [],
  },
  "AFF 202": {
    imagem: { src: "/images/produtos/aff-202-bancada-em-l-sob-medida-foto.webp", alt: "Bancada em L sob medida (AFF 202), em sala temática", ambientada: true },
    galeria: [],
  },
  "AFF 203": {
    imagem: { src: "/images/produtos/aff-203-cadeira-giratoria-em-resina-foto.webp", alt: "Cadeira giratória em resina (AFF 203) — AFFMOVEIS" },
    galeria: [],
  },
  "AFF 21": {
    galeria: [
      { rotulo: "Ambientada", legenda: "Cadeira com prancheta frontal em fórmica (AFF 21), em área externa", tom: "info", src: "/images/produtos/galeria/aff-21-cadeira-com-prancheta-frontal-em-formica-1.webp", alt: "Cadeira com prancheta frontal em fórmica (AFF 21), em área externa" },
      { rotulo: "Ambientada 2", legenda: "Cadeira com prancheta frontal em fórmica (AFF 21), em área externa", tom: "info", src: "/images/produtos/galeria/aff-21-cadeira-com-prancheta-frontal-em-formica-2.webp", alt: "Cadeira com prancheta frontal em fórmica (AFF 21), em área externa" },
      { rotulo: "Frontal", legenda: "Cadeira com prancheta frontal em fórmica (AFF 21), vista frontal, em área externa", tom: "info", src: "/images/produtos/galeria/aff-21-cadeira-com-prancheta-frontal-em-formica-3.webp", alt: "Cadeira com prancheta frontal em fórmica (AFF 21), vista frontal, em área externa" },
    ],
  },
};

const lista: Produto[] = [
  // Linha infantil em resina — "Educação Infantil do maternal ao juvenil"
  modelo("AFF 08", "Conjunto Cirandinha", "infantil", {
    materiais: ["resina"],
    imagem: foto("aff-08-conjunto-cirandinha", "AFF 08", "Conjunto Cirandinha"),
  }),
  modelo("AFF 11", "Conjunto retangular", "infantil", { materiais: ["resina"] }),
  modelo("AFF 12", "Conjunto quadrado", "infantil", {
    materiais: ["resina"],
    imagem: foto("aff-12-conjunto-quadrado", "AFF 12", "Conjunto quadrado"),
  }),
  modelo("AFF 12 R", "Conjunto redondo", "infantil", { materiais: ["resina"] }),
  // Linha infantil em fórmica
  modelo("AFF 24", "Conjunto quadrado em fórmica", "infantil"),
  modelo("AFF 13", "Conjunto retangular em fórmica", "infantil", {
    imagem: foto("aff-13-conjunto-retangular-em-formica", "AFF 13", "Conjunto retangular em fórmica"),
  }),
  modelo("AFF 22", "Conjunto hexagonal em fórmica", "infantil", {
    imagem: foto("aff-22-conjunto-hexagonal-em-formica", "AFF 22", "Conjunto hexagonal em fórmica"),
  }),
  // Conjunto escolar — "Do juvenil ao adulto"
  modelo("AFF 109", "Conjunto retangular em fórmica", "conjunto-escolar", {
    imagem: foto("aff-109-conjunto-retangular-em-formica", "AFF 109", "Conjunto retangular em fórmica"),
  }),
  modelo("AFF 07", "Conjunto retangular em resina", "conjunto-escolar"),
  modelo("AFF 47", "Conjunto retangular em fórmica com cadeira em resina", "conjunto-escolar"),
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
  }),
  modelo("AFF 64", "Estante colorida", "professor-e-armario", {
    ambientes: ["sala-de-aula", "creche", "biblioteca"],
    imagem: foto("aff-64-estante-colorida", "AFF 64", "Estante colorida"),
  }),
  modelo("AFF 67", "Balcão sob medida", "professor-e-armario", {
    imagem: foto("aff-67-balcao-sob-medida", "AFF 67", "Balcão sob medida"),
  }),
  modelo("AFF 31", "Quadro sob medida", "professor-e-armario", { ambientes: ["sala-de-aula"] }),
  // Bancada de madeira sob medida: sem paleta de estrutura metálica.
  modelo("AFF 202", "Bancada em L sob medida", "professor-e-armario", { coresEstrutura: [] }),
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
  modelo("AFF 16", "Longarina estofada", "cadeira-universitaria", { faixas: [], ambientes: ["administracao"] }),
  modelo("AFF 15", "Longarina em resina", "cadeira-universitaria", { faixas: [], ambientes: ["administracao"] }),
  modelo("AFF 52", "Banco para laboratório", "cadeira-universitaria", { faixas: [], ambientes: ["laboratorio"] }),
  modelo("AFF 71", "Cadeira em fórmica", "cadeira-universitaria", { faixas: [], ambientes: [] }),
  modelo("AFF 27", "Cadeira estofada", "cadeira-universitaria", {
    faixas: [],
    ambientes: [],
  }),
  modelo("AFF 68", "Cadeira em resina infantil", "cadeira-universitaria", { faixas: ["educacao-infantil"], ambientes: [] }),
  modelo("AFF 81", "Cadeira em resina adulto", "cadeira-universitaria", { faixas: ["adulto-professor"], ambientes: [] }),
  modelo("AFF 200", "Cadeira estofada fixa", "cadeira-universitaria", { faixas: [] }),
  modelo("AFF 201", "Cadeira em resina", "cadeira-universitaria", { faixas: [] }),
  modelo("AFF 203", "Cadeira giratória em resina", "cadeira-universitaria", { faixas: [] }),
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
