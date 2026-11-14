import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogo, CatalogoInicial } from "@/components/catalog/Catalogo";
import { catalogoGeral } from "@/content/products";
import { openGraphBase } from "@/lib/seo";

export const metadata: Metadata = {
  title: catalogoGeral.nome,
  description: catalogoGeral.descricao,
  alternates: { canonical: "/produtos" },
  openGraph: {
    ...openGraphBase,
    title: `${catalogoGeral.nome} — AFFMOVEIS`,
    description: catalogoGeral.descricao,
    url: "/produtos",
  },
};

/**
 * Catálogo (Figma 5:6). A página é pré-renderizada com o catálogo completo;
 * os filtros da URL são aplicados no navegador (useSearchParams dentro do Suspense).
 */
export default function ProdutosPage() {
  return (
    <Suspense fallback={<CatalogoInicial />}>
      <Catalogo />
    </Suspense>
  );
}
