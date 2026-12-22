import type { Metadata } from "next";
import { OrcamentoView, type SugestaoOrcamento } from "@/components/quote/OrcamentoView";
import type { CoresProduto } from "@/components/assistente/AssistenteOrcamento";
import type { MiniaturaProduto } from "@/components/quote/QuoteItemsTable";
import { coresEstrutura, coresTampo, getProduto, produtos } from "@/content/products";

export const metadata: Metadata = {
  title: "Meu Orçamento",
  description: "Revise os itens, informe seus dados e envie a solicitação de orçamento por WhatsApp ou e-mail.",
  robots: { index: false, follow: true },
};

const SUGESTOES_SLUGS = [
  "aff-05-conjunto-retangular-em-resina-empilhavel",
  "aff-18-cadeira-universitaria-com-prancheta-em-resina",
  "aff-08-conjunto-cirandinha",
];

/**
 * Orçamento — Layout Split-Screen inspirado no checkout Pattern,
 * em tema 100% claro (branco e azul institucional da AFFMOVEIS).
 */
export default function OrcamentoPage() {
  const imagensPorSlug: Record<string, MiniaturaProduto> = {};
  // Primeira cor de cada produto, como no catálogo: o item do assistente fica igual ao adicionado pela página do produto.
  const coresPorSlug: Record<string, CoresProduto> = {};
  for (const p of produtos) {
    coresPorSlug[p.slug] = {
      corEstrutura: coresEstrutura.find((c) => c.slug === p.coresEstrutura[0])?.nome,
      corTampo: coresTampo.find((c) => c.slug === p.coresTampo[0])?.nome,
    };
    if (p.imagem) {
      imagensPorSlug[p.slug] = { src: p.imagem.src, alt: p.imagem.alt };
    }
  }

  const sugestoes: SugestaoOrcamento[] = SUGESTOES_SLUGS.flatMap((slug) => {
    const p = getProduto(slug);
    if (!p) return [];
    const est = coresEstrutura.find((c) => c.slug === p.coresEstrutura[0]);
    const tam = coresTampo.find((c) => c.slug === p.coresTampo[0]);
    return [
      {
        slug: p.slug,
        codigo: p.codigo,
        nome: p.nome,
        corEstrutura: est?.nome,
        corTampo: tam?.nome,
        imagem: p.imagem ? { src: p.imagem.src, alt: p.imagem.alt } : undefined,
      },
    ];
  });

  return <OrcamentoView sugestoes={sugestoes} imagensPorSlug={imagensPorSlug} coresPorSlug={coresPorSlug} />;
}
