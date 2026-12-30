import type { Metadata } from "next";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { CatalogoHeroCompacto } from "@/components/catalog/CatalogoHero";
import { ProductCard } from "@/components/ProductCard";
import { Container } from "@/components/ui/Container";
import { homeEditorial } from "@/content/home";
import { getDestaques, destaquesTexto as t } from "@/content/destaques";
import { produtoHref } from "@/content/products";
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
    <div className="brand-page text-primary">
      {itens.length > 0 && <JsonLd data={listaJsonLd} />}
      <CatalogoHeroCompacto
        breadcrumb={[{ label: "Início", href: "/" }, { label: "Produtos", href: "/produtos" }, { label: "Destaques" }]}
        pequeno="nossos"
        grande="Destaques"
        descricao={t.intro}
        pdf={false}
      />

      <section aria-label="Produtos em destaque">
        <Container className="flex flex-col gap-xl py-2xl lg:py-3xl">
          {itens.length === 0 ? (
            <p className="text-secondary">Nenhum produto disponível no momento.</p>
          ) : (
            <ul role="list" className="grid gap-x-lg gap-y-xl sm:grid-cols-2 lg:grid-cols-3">
              {itens.map((p, i) => (
                <li key={p.slug} className="flex">
                  <ProductCard produto={p} index={i} headingLevel="h2" className="w-full flex-1" />
                </li>
              ))}
            </ul>
          )}

          {/* <a> comum: recarrega a lista sem filtros e para nela, mesmo já estando em /produtos. */}
          <a
            href={homeEditorial.encerramento.ctaCatalogo.href}
            className="hm-btn inline-flex min-h-11 items-center self-start rounded-full border border-brand bg-page px-lg py-sm text-sm font-semibold text-primary"
          >
            Ver catálogo completo
          </a>
        </Container>
      </section>

      <FinalCta />
    </div>
  );
}
