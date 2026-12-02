import {
  ambientes,
  coresEstrutura,
  faixas,
  getLinha,
  materiais,
  type Produto,
} from "@/content/products";

/** Estado dos filtros do catálogo, guardado na URL (?faixa=…&ambiente=…). */
export type Filtros = {
  faixa: string[];
  ambiente: string[];
  material: string[];
  cor: string[];
  ata: boolean;
  categoria: string | null;
  ordem: Ordem;
};

export type GrupoFiltro = "faixa" | "ambiente" | "material" | "cor";

export const ordens = [
  { slug: "relevancia", nome: "Mais solicitados" },
  { slug: "nome", nome: "Nome (A–Z)" },
  { slug: "codigo", nome: "Código" },
] as const;

export type Ordem = (typeof ordens)[number]["slug"];

/** Grupos de filtro na ordem do Figma (nó 5:27). */
export const gruposFiltro: { chave: GrupoFiltro; titulo: string; opcoes: readonly { slug: string; nome: string }[] }[] = [
  { chave: "faixa", titulo: "Faixa etária / série", opcoes: faixas },
  { chave: "ambiente", titulo: "Ambiente", opcoes: ambientes },
  { chave: "material", titulo: "Linha / material", opcoes: materiais },
  { chave: "cor", titulo: "Cor da estrutura", opcoes: coresEstrutura },
];

export const filtrosVazios: Filtros = {
  faixa: [],
  ambiente: [],
  material: [],
  cor: [],
  ata: false,
  categoria: null,
  ordem: "relevancia",
};

type ParamsLike = { getAll(name: string): string[]; get(name: string): string | null };

/** Lê os filtros da URL, ignorando valores desconhecidos. */
export function lerFiltros(params: ParamsLike): Filtros {
  const validos = (chave: GrupoFiltro) => {
    const permitidos = new Set(gruposFiltro.find((g) => g.chave === chave)!.opcoes.map((o) => o.slug));
    return [...new Set(params.getAll(chave))].filter((v) => permitidos.has(v));
  };
  const ordem = params.get("ordem");
  const categoria = params.get("categoria");

  return {
    faixa: validos("faixa"),
    ambiente: validos("ambiente"),
    material: validos("material"),
    cor: validos("cor"),
    ata: false, // parâmetro antigo ?ata=1 é ignorado (filtro removido da interface)
    categoria: getLinha(categoria) ? categoria : null,
    ordem: ordens.some((o) => o.slug === ordem) ? (ordem as Ordem) : "relevancia",
  };
}

/** Monta a query string a partir dos filtros (sem "?"). */
export function escreverFiltros(f: Filtros): string {
  const p = new URLSearchParams();
  if (f.categoria) p.set("categoria", f.categoria);
  for (const chave of ["faixa", "ambiente", "material", "cor"] as const) {
    for (const v of f[chave]) p.append(chave, v);
  }
  if (f.ata) p.set("ata", "1");
  if (f.ordem !== "relevancia") p.set("ordem", f.ordem);
  return p.toString();
}

/** Quantos filtros o usuário marcou (sem contar categoria e ordenação). */
export const contarFiltros = (f: Filtros) =>
  f.faixa.length + f.ambiente.length + f.material.length + f.cor.length + (f.ata ? 1 : 0);

/**
 * Dentro de um grupo vale "OU" (Fundamental I ou II); entre grupos vale "E"
 * (faixa E ambiente E material…).
 */
export function filtrarProdutos(lista: Produto[], f: Filtros): Produto[] {
  const algum = <T extends string>(selecionados: string[], valores: readonly T[]) =>
    selecionados.length === 0 || valores.some((v) => selecionados.includes(v));

  const resultado = lista.filter(
    (p) =>
      (!f.categoria || p.linha === f.categoria) &&
      algum(f.faixa, p.faixas) &&
      algum(f.ambiente, p.ambientes) &&
      algum(f.material, p.materiais) &&
      algum(f.cor, p.coresEstrutura) &&
      (!f.ata || p.emAta),
  );

  if (f.ordem === "nome") return [...resultado].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  if (f.ordem === "codigo") return [...resultado].sort((a, b) => a.codigo.localeCompare(b.codigo, "pt-BR"));
  return resultado;
}

/** Nome legível de uma opção de filtro. */
export function nomeOpcao(chave: GrupoFiltro, slug: string): string {
  return gruposFiltro.find((g) => g.chave === chave)?.opcoes.find((o) => o.slug === slug)?.nome ?? slug;
}

/**
 * Última query gravada pelo próprio catálogo (filtros mexidos na página). Serve para distinguir
 * essas mudanças de uma navegação externa (rodapé, menu) para a mesma rota.
 */
let qsInterna: string | null = null;
export const marcarQsInterna = (qs: string) => {
  qsInterna = qs;
};
export const ehQsInterna = (qs: string) => qs === qsInterna;
