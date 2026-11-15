import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/FinalCta";
import { CAPS } from "@/components/home/EditorialTitle";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { Container } from "@/components/ui/Container";
import { getDestaques, destaquesTexto as t } from "@/content/destaques";
import { produtoHref } from "@/content/products";
import { cn } from "@/lib/cn";
import { openGraphBase, siteUrl } from "@/lib/seo";

const CAMINHO = "/produtos/destaques";

export const metadata: Metadata = {
  title: t.seoTitle,
  description: t.seoDescription,
  alternates: { canonical: CAMINHO },
  openGraph: {
    ...openGraphBase,
    title: `${t.seoTitle} — AFFMOVEIS`,
    description: t.seoDescription,
    url: CAMINHO,
  },
};

export default function DestaquesPage() {
  const itens = getDestaques();

  const listaJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.listaNome,
    itemListOrder: "https://schema.org/ItemListUnordered",
    itemListElement: itens.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.nome,
      url: `${siteUrl}${produtoHref(p.slug)}`,
    })),
  };

  return (
    <div className="bg-page text-primary">
      {itens.length > 0 && <JsonLd data={listaJsonLd} />}
      <PageHeader
        breadcrumb={[{ label: "Início", href: "/" }, { label: "Produtos", href: "/produtos" }, { label: "Destaques" }]}
        title={t.titulo}
        eyebrow={t.eyebrow}
        description={t.intro}
      />

      <section aria-label="Produtos em destaque" className="border-b border-dashed border-cream bg-page">
        <Container className="flex flex-col gap-xl py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
          {itens.length === 0 ? (
            <p className="text-secondary">Nenhum produto disponível no momento.</p>
          ) : (
            <ul className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
              {itens.map((p, i) => (
                <li key={p.slug} className="flex">
                  <ProductCard produto={p} index={i} headingLevel="h2" className="w-full flex-1" />
                </li>
              ))}
            </ul>
          )}

          <Link
            href="/produtos"
            className={cn(
              "hm-btn inline-flex min-h-11 items-center gap-xs self-start rounded-md border border-brand bg-page px-lg py-sm text-primary",
              CAPS,
            )}
          >
            <span>Ver catálogo completo</span>
            <span aria-hidden="true">→</span>
          </Link>
        </Container>
      </section>

      <FinalCta />
    </div>
  );
}
