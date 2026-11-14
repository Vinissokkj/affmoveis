import type { Metadata } from "next";
import { ConfirmacaoView } from "@/components/quote/ConfirmacaoView";
import type { MiniaturaProduto } from "@/components/quote/QuoteItemsTable";
import { produtos } from "@/content/products";

export const metadata: Metadata = {
  title: "Orçamento enviado",
  robots: { index: false, follow: false },
};

/** Confirmação — Figma "Orçamento enviado — Desktop 1440" (nó 8:173). */
export default function OrcamentoEnviadoPage() {
  const imagensPorSlug: Record<string, MiniaturaProduto> = {};
  const imagensPorCodigo: Record<string, MiniaturaProduto> = {};

  for (const p of produtos) {
    if (!p.imagem) continue;
    const miniatura = { src: p.imagem.src, alt: p.imagem.alt };
    imagensPorSlug[p.slug] = miniatura;
    const chaveCodigo = p.codigo.toLowerCase();
    if (!(chaveCodigo in imagensPorCodigo)) {
      imagensPorCodigo[chaveCodigo] = miniatura;
    }
  }

  return (
    <ConfirmacaoView
      imagensPorSlug={imagensPorSlug}
      imagensPorCodigo={imagensPorCodigo}
    />
  );
}
