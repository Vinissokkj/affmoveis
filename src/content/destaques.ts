import { getProduto, type Produto } from "@/content/products";

/**
 * Seleção curada de destaques do catálogo; não é ranking de vendas (não há dado de vendas no projeto).
 * A ordem do array é a ordem de exibição.
 */
export const destaquesSlugs: string[] = [
  "aff-08-conjunto-cirandinha",
  "aff-109-conjunto-retangular-em-formica",
  "aff-03-cadeira-com-prancheta-regulavel-em-resina",
  "aff-18-cadeira-universitaria-com-prancheta-em-resina",
  "aff-33-conjunto-refeitorio",
  "aff-06-conjunto-professor-retangular",
];

export const destaquesTexto = {
  titulo: "Destaques do catálogo",
  eyebrow: "Seleção AFFMOVEIS",
  intro:
    "Uma seleção de modelos de mobiliário escolar e institucional do catálogo da AFFMOVEIS, de linhas variadas. Escolha um modelo para ver medidas e acabamentos ou solicite um orçamento.",
  seoTitle: "Destaques do catálogo",
  seoDescription:
    "Conheça uma seleção de modelos de mobiliário escolar e institucional da AFFMOVEIS, fabricados em Rio de Janeiro. Solicite orçamento.",
  listaNome: "Destaques do catálogo — AFFMOVEIS",
} as const;

/** Resolve os slugs em produtos, preservando a ordem e ignorando slugs inexistentes. */
export function getDestaques(): Produto[] {
  return destaquesSlugs
    .map((slug) => getProduto(slug))
    .filter((p): p is Produto => Boolean(p));
}
