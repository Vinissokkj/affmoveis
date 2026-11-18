import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FinalCta } from "@/components/FinalCta";
import { CAPS, Eyebrow } from "@/components/home/EditorialTitle";
import { SplitText } from "@/components/home/SplitText";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { DescritivoTecnico } from "@/components/product/DescritivoTecnico";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductOptions } from "@/components/product/ProductOptions";
import { ProductTabs } from "@/components/product/ProductTabs";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import {
  coresEstrutura,
  coresResina,
  coresTampo,
  getLinha,
  getProduto,
  produtos,
  type Medida,
  type Produto,
} from "@/content/products";
import { gerarDescritivo, getTamanho, TAMANHOS, tamanhosDoProduto, type TamanhoSlug } from "@/content/descritivos";
import { empresa } from "@/content/site";
import { cn } from "@/lib/cn";
import { openGraphBase, semPlaceholders, siteUrl } from "@/lib/seo";

/** Produto — Página de detalhe em tema 100% claro (Branco & Azul) com grade arquitetônica. */

export function generateStaticParams() {
  return produtos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produtos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const produto = getProduto(slug);
  if (!produto) return {};
  const description = semPlaceholders(
    `${produto.nome}: ${produto.resumo}. Fabricação própria. Solicite orçamento à AFFMOVEIS.`,
  );
  return {
    title: `${produto.nome} (COD. ${produto.codigo})`,
    description,
    alternates: { canonical: `/produtos/${produto.slug}` },
    openGraph: {
      ...openGraphBase,
      title: produto.nome,
      description,
      url: `/produtos/${produto.slug}`,
      ...(produto.imagem ? { images: [{ url: produto.imagem.src, alt: produto.imagem.alt }] } : {}),
    },
  };
}

function TabelaMedidas({ linhas }: { linhas: Medida[] }) {
  return (
    <dl className="flex flex-1 flex-col gap-2xs">
      {linhas.map((m) => (
        <div key={m.rotulo} className="flex items-start justify-between gap-md border-b border-default px-xs py-sm type-body">
          <dt className="text-secondary">{m.rotulo}</dt>
          <dd className="text-right type-body-strong text-primary">{m.valor}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Medidas por tamanho (assento e tampo ao chão), conforme a tabela da fábrica. */
function TabelaTamanhos({ tamanhos }: { tamanhos: ReturnType<typeof tamanhosDoProduto> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full max-w-[640px] text-left type-body">
        <caption className="sr-only">Alturas ao chão por tamanho</caption>
        <thead>
          <tr className="border-b border-default">
            <th scope="col" className="px-xs py-sm type-body-strong text-primary">Tamanho</th>
            <th scope="col" className="px-xs py-sm type-body-strong text-primary">Assento ao chão</th>
            <th scope="col" className="px-xs py-sm type-body-strong text-primary">Tampo ao chão</th>
          </tr>
        </thead>
        <tbody>
          {tamanhos.map((t) => (
            <tr key={t.slug} className="border-b border-default">
              <th scope="row" className="px-xs py-sm text-secondary font-normal">{t.nome}</th>
              <td className="px-xs py-sm type-body-strong text-primary">{t.assento}</td>
              <td className="px-xs py-sm type-body-strong text-primary">{t.tampo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TextoPendente({ children }: { children: string }) {
  return <p className="max-w-[720px] type-body text-secondary">{children}</p>;
}

/**
 * Produtos sem assento nem tampo de mesa escolar (armazenamento, quadro, bancada sob medida):
 * a tabela padrão de alturas não se aplica a eles.
 */
const SEM_TABELA_DE_ALTURAS = new Set(["AFF 60", "AFF 61", "AFF 106", "AFF 62", "AFF 64", "AFF 67", "AFF 31", "AFF 202"]);

/** Tamanhos da tabela de alturas definidos pela cliente para produtos sem descritivo. */
const TAMANHOS_DA_TABELA: Record<string, TamanhoSlug[]> = {
  "AFF 33": ["infantil", "juvenil", "adulto"],
};

function abas(p: Produto) {
  const tamanhos = tamanhosDoProduto(p.codigo);
  // Tabela de alturas em todos os produtos com assento ou tampo: só os tamanhos do produto quando
  // ele tem descritivo (definidos pela cliente); senão, a tabela padrão completa (maternal a adulto).
  const comTabelaDeAlturas = !SEM_TABELA_DE_ALTURAS.has(p.codigo);
  const opcoes = tamanhos.flatMap((t) => {
    const d = gerarDescritivo(p.codigo, t.slug);
    return d ? [{ slug: t.slug, nome: t.nome, titulo: d.titulo, secoes: d.secoes, resumo: d.resumo, textoPlano: d.textoPlano }] : [];
  });
  const temMedidas = comTabelaDeAlturas || p.medidas.some((col) => col.length > 0);
  return [
    ...(opcoes.length > 0
      ? [{ id: "descritivo", label: "Descritivo técnico", content: <DescritivoTecnico opcoes={opcoes} /> }]
      : []),
    ...(temMedidas
      ? [
      {
        id: "medidas",
        label: "Medidas técnicas",
        content: (
          <div className="flex flex-col gap-lg">
            {comTabelaDeAlturas ? (
              <TabelaTamanhos
                tamanhos={
                  // Linha do professor: só a altura adulto (pedido da cliente).
                  p.linha === "professor-e-armario"
                    ? [getTamanho("adulto")]
                    : TAMANHOS_DA_TABELA[p.codigo]
                      ? TAMANHOS_DA_TABELA[p.codigo].map(getTamanho)
                      : tamanhos.length > 0
                        ? tamanhos
                        : TAMANHOS
                }
              />
            ) : (
              <div className="flex flex-col gap-2xs md:flex-row md:gap-3xl">
                <TabelaMedidas linhas={p.medidas[0]} />
                <TabelaMedidas linhas={p.medidas[1]} />
              </div>
            )}
            {p.medidasNota && <p className="type-caption text-secondary">{p.medidasNota}</p>}
          </div>
        ),
      },
        ]
      : []),
    { id: "materiais", label: "Materiais e acabamento", content: <TextoPendente>{p.materiaisAcabamento}</TextoPendente> },
    { id: "normas", label: "Pintura e acabamento", content: <TextoPendente>{p.normas}</TextoPendente> },
    { id: "garantia", label: "Garantia", content: <TextoPendente>{p.garantia}</TextoPendente> },
    {
      id: "downloads",
      label: "Downloads",
      content: (
        <ul className="flex flex-col gap-xs type-body">
          {p.downloads.map((d) => (
            <li key={d.rotulo}>
              {d.href ? (
                <a href={d.href} className="type-body-strong text-link underline-offset-2 hover:underline" download>
                  {d.rotulo}
                </a>
              ) : (
                <span className="text-secondary">{d.rotulo}</span>
              )}
            </li>
          ))}
        </ul>
      ),
    },
  ];
}

async function ProdutoConteudo({ slug }: { slug: string }) {
  "use cache";
  cacheLife("max");

  const produto = getProduto(slug);
  if (!produto) return null;

  const linha = getLinha(produto.linha);
  const relacionados = produto.relacionados
    .map((s) => getProduto(s))
    .filter((r): r is Produto => Boolean(r));
  const estruturas = coresEstrutura.filter((c) => produto.coresEstrutura.includes(c.slug));
  const tampos = coresTampo.filter((c) => produto.coresTampo.includes(c.slug));
  const resinas = coresResina.filter((c) => produto.coresResina.includes(c.slug));

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: produto.nome,
    sku: produto.codigo,
    description: semPlaceholders(`${produto.resumo}. ${produto.descricao}`),
    category: linha?.nome,
    url: `${siteUrl}/produtos/${produto.slug}`,
    brand: { "@type": "Brand", name: "AFFMOVEIS" },
    manufacturer: { "@type": "Organization", name: "AFFMOVEIS", url: siteUrl },
    ...(produto.imagem ? { image: `${siteUrl}${produto.imagem.src}` } : {}),
  };

  return (
    <>
      <JsonLd data={productJsonLd} />
      <div className="border-b border-dashed border-cream bg-page">
        <Container className="py-md lg:border-x lg:border-dashed lg:border-cream">
          <Breadcrumb
            items={[
              { label: "Início", href: "/" },
              { label: "Produtos", href: "/produtos" },
              ...(linha ? [{ label: linha.nome, href: `/produtos?categoria=${linha.slug}` }] : []),
              { label: produto.nome },
            ]}
          />
        </Container>
      </div>

      {/* Galeria + informações */}
      <section className="border-b border-dashed border-cream bg-page">
        <Container className="flex flex-col gap-xl py-xl lg:flex-row lg:items-start lg:gap-3xl lg:border-x lg:border-dashed lg:border-cream lg:py-2xl">
          <ProductGallery nome={produto.nome} imagem={produto.imagem} vistas={produto.galeria} />

          <div className="flex min-w-0 flex-1 flex-col gap-md">
            <Eyebrow>{`COD. ${produto.codigo}`}</Eyebrow>
            <h1 className="font-sans text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-primary md:text-4xl">
              <span className="sr-only">{produto.nome}</span>
              <SplitText texto={produto.nome} />
            </h1>
            <p className="type-body-lg text-secondary">{produto.descricao}</p>
            {produto.tags.length > 0 && (
              <ul className="flex flex-wrap gap-xs" aria-label="Características">
                {produto.tags.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            )}
            <ProductOptions
              produto={{ slug: produto.slug, codigo: produto.codigo, nome: produto.nome }}
              estruturas={estruturas}
              tampos={tampos}
              resinas={resinas}
            />
          </div>
        </Container>
      </section>

      {/* Detalhes em abas */}
      <section aria-label="Detalhes técnicos" className="border-b border-dashed border-cream bg-page">
        <Container className="py-xl lg:border-x lg:border-dashed lg:border-cream lg:py-2xl">
          <div
            data-reveal="up"
            className="rounded-lg border border-default bg-page p-lg shadow-card-hover md:p-xl"
          >
            <ProductTabs tabs={abas(produto)} />
          </div>
        </Container>
      </section>

      {/* Relacionados */}
      {relacionados.length > 0 && (
        <section aria-labelledby="relacionados-titulo" className="border-b border-dashed border-cream bg-page">
          <Container className="flex flex-col gap-lg py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
            <div className="flex flex-col gap-xs">
              <Eyebrow>Complete o ambiente</Eyebrow>
              <h2
                id="relacionados-titulo"
                className="font-sans text-2xl font-semibold text-primary md:text-3xl"
              >
                Itens que costumam ser pedidos juntos
              </h2>
            </div>
            <ul className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((r, i) => (
                <li key={r.slug} className="flex">
                  <ProductCard produto={r} index={i} className="w-full" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}

export default async function ProdutoPage({ params }: PageProps<"/produtos/[slug]">) {
  const { slug } = await params;
  if (!getProduto(slug)) notFound();

  return (
    <div className="bg-page text-primary">
      <ProdutoConteudo slug={slug} />

      {/* Padrão Fabril AFFMOVEIS (estático e compartilhado no App Shell) */}
      <section aria-labelledby="padrao-fabril-titulo" className="border-b border-dashed border-cream bg-subtle/50">
        <Container className="flex flex-col gap-xl py-2xl lg:flex-row lg:items-center lg:justify-between lg:border-x lg:border-dashed lg:border-cream">
          <div className="flex max-w-[540px] flex-col gap-sm" data-reveal="up">
            <Eyebrow>Padrão Fabril AFFMOVEIS</Eyebrow>
            <h2
              id="padrao-fabril-titulo"
              className="font-sans text-2xl font-semibold text-primary md:text-3xl"
            >
              Fabricação própria da chapa ao acabamento
            </h2>
            <p className="type-body text-secondary">
              Estrutura tubular produzida em fábrica com preparação química e revestimento epóxi-pó para uso contínuo em
              ambientes escolares e institucionais.
            </p>
            <Link
              href="/qualidade"
              className={cn(
                "hm-btn mt-xs inline-flex min-h-11 items-center gap-xs self-start rounded-md border border-brand bg-page px-lg py-sm text-primary",
                CAPS,
              )}
            >
              <span>Ver padrão de qualidade</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <dl className="grid flex-1 gap-md sm:grid-cols-3">
            <div data-reveal="up" className="rounded-lg border border-default bg-page p-lg">
              <dt className={cn("text-link", CAPS)}>Aço estrutural</dt>
              <dd className="mt-xs font-sans text-xl font-semibold text-primary">SAE/ABNT 1006</dd>
              <dd className="mt-2xs type-body-sm text-secondary">Parede de 1,6 mm</dd>
            </div>
            <div data-reveal="up" className="rounded-lg border border-default bg-page p-lg">
              <dt className={cn("text-link", CAPS)}>Pintura</dt>
              <dd className="mt-xs font-sans text-xl font-semibold text-primary">Epóxi-pó eletrostática</dd>
              <dd className="mt-2xs type-body-sm text-secondary">Alta resistência à corrosão</dd>
            </div>
            <div data-reveal="up" className="rounded-lg border border-default bg-page p-lg">
              <dt className={cn("text-link", CAPS)}>Parque fabril</dt>
              <dd className="mt-xs font-sans text-xl font-semibold text-primary">
                Fabricação própria
              </dd>
              <dd className="mt-2xs type-body-sm text-secondary">Ativa desde {empresa.fundacao}</dd>
            </div>
          </dl>
        </Container>
      </section>

      <FinalCta />
    </div>
  );
}
