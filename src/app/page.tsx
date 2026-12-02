import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Eyebrow,
  Traco,
  type VitrineItem,
} from "@/components/home/EditorialTitle";
import { HomeRail } from "@/components/home/HomeRail";
import { LinesShowcase, type AbaLinha } from "@/components/home/LinesShowcase";
import { ProductSequence } from "@/components/home/ProductSequence";
import { ProductSpotlight } from "@/components/home/ProductSpotlight";
import { Container } from "@/components/ui/Container";
import { comoFunciona, ctaFinal, homeEditorial } from "@/content/home";
import { getProduto } from "@/content/products";
import { cn } from "@/lib/cn";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Home — Arquitetura editorial 100% em Tema Claro (Branco & Azul da logo AFFMOVEIS),
 * com grade técnica tracejada, fotografias otimizadas e contraste AAA.
 */

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

function vitrine(slug: string): VitrineItem {
  const p = getProduto(slug);
  if (!p || !p.imagem) {
    throw new Error(`Produto ou imagem não encontrado para a vitrine da Home: ${slug}`);
  }
  return {
    slug: p.slug,
    codigo: p.codigo,
    nome: p.nome,
    resumo: p.resumo,
    src: p.imagem.src,
    alt: p.imagem.alt,
  };
}

const BOTAO =
  "hm-btn inline-flex min-h-12 items-center justify-center gap-sm rounded-md border px-xl py-sm text-center text-sm font-semibold";

const LINK_ACAO =
  "group inline-flex min-h-11 items-center gap-sm text-sm font-semibold transition-colors";

const META_LABEL = "text-xs font-semibold uppercase tracking-[0.06em]";

/** Botão primário em superfície escura: branco com texto marinho, hover vermelho. */
const BOTAO_ESCURO =
  "border-on-brand bg-page text-brand-deep [--btn-fill:var(--color-bg-action)] [--btn-fill-text:var(--color-text-on-action)]";
/** Botão secundário em superfície escura: contorno branco, hover branco com texto marinho. */
const BOTAO_ESCURO_CONTORNO =
  "border-on-brand bg-transparent text-on-brand [--btn-fill:var(--color-bg-page)] [--btn-fill-text:var(--color-bg-brand-deep)]";

export default function HomePage() {
  const { sequencia, sala, faixa, apresentacao, linhas, encerramento } = homeEditorial;

  const abas: AbaLinha[] = linhas.abas.map((aba) => ({ ...aba, produtos: aba.produtos.map(vitrine) }));
  const whatsappHref = whatsappUrl("Olá! Gostaria de solicitar um orçamento de mobiliário escolar.");

  return (
    <div className="relative overflow-x-clip text-primary">
      <HomeRail rotulo={homeEditorial.regua} />

      {/* Cena 01 — Sequência fixa na rolagem: AFF 03, AFF 18, AFF 05 e AFF 08 */}
      <ProductSequence textos={sequencia} />

      {/* Cena 01b — Foto da sala de aula (parallax leve) */}
      <section data-tone="light" aria-label="Ambiente escolar" className="relative brand-section-alt pt-xl pb-[calc(var(--diag-h)+1.5rem)] lg:pt-2xl lg:pb-[calc(var(--diag-h)+2rem)]">
        <Container>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-default bg-subtle shadow-floor sm:aspect-[4/3] lg:aspect-[16/9]">
            <div data-parallax="0.05" className="absolute inset-x-0 -top-[7%] h-[114%]">
              <Image
                src={sala.src}
                alt={sala.alt}
                fill
                sizes="(min-width: 1312px) 1312px, 100vw"
                className="object-cover object-[50%_45%]"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Faixa de notas: degradê escuro com topo diagonal e convite à rolagem */}
      <div className="brand-strip brand-strip--diag relative z-10 -mt-[var(--diag-h)] text-on-brand">
        <Container className="py-md">
          <div className="flex items-end justify-between gap-md">
            <p className={cn("hidden flex-1 text-on-brand/90 md:block", META_LABEL)}>{faixa.esquerda}</p>
            <a
              href="#apresentacao"
              className={cn(
                "mx-auto inline-flex min-h-11 flex-col items-center gap-xs text-on-brand transition-colors hover:text-accent md:mx-0",
                META_LABEL,
              )}
            >
              <span>{faixa.rolar}</span>
              <span className="hm-cue-line" aria-hidden="true" />
            </a>
            <p className={cn("hidden flex-1 text-right text-on-brand/90 md:block", META_LABEL)}>{faixa.direita}</p>
          </div>
        </Container>
      </div>

      {/* Cena 02 — Peça em foco + bloco "Mobiliário escolar" (h1) */}
      <ProductSpotlight items={apresentacao.produtos.map(vitrine)} textos={apresentacao} />

      {/* Cena 03 — Linhas de produto */}
      <LinesShowcase abas={abas} textos={linhas} />

      {/* Cena 06 — Orçamento em três passos (banda em degradê escuro, borda inferior diagonal) */}
      <section
        id="como-funciona"
        data-tone="dark"
        aria-labelledby="como-funciona-titulo"
        className="brand-band clip-diag-b relative pb-[var(--diag-h)]"
      >
        <Container className="flex flex-col gap-2xl py-3xl lg:border-x lg:border-dashed lg:border-on-brand/20 lg:py-4xl">
          <div className="flex flex-col gap-sm">
            <Eyebrow onBrand>{comoFunciona.eyebrow}</Eyebrow>
            <h2 id="como-funciona-titulo" className="type-display text-on-brand">
              {comoFunciona.titulo}
            </h2>
          </div>

          <ol className="grid gap-xl border-t border-dashed border-on-brand/25 pt-xl md:grid-cols-3 md:gap-0 md:divide-x md:divide-dashed md:divide-on-brand/25">
            {comoFunciona.passos.map((passo, i) => (
              <li
                key={passo.titulo}
                className={cn(
                  "flex flex-col gap-md",
                  i === 0 ? "md:pr-xl" : i === 2 ? "md:pl-xl" : "md:px-xl",
                )}
              >
                <span
                  aria-hidden="true"
                  className="type-display text-[clamp(4rem,9vw,7rem)] leading-none tabular-nums text-accent"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-sans text-2xl font-bold text-on-brand">{passo.titulo}</h3>
                  <p className="type-body text-on-brand/90">{passo.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Cena 07 — Encerramento e conversão (degradê com topo diagonal; faixa clara de respiro acima) */}
      <section
        id="orcamento-cta"
        data-tone="dark"
        aria-labelledby="orcamento-cta-titulo"
        className="brand-band clip-diag-t relative -mt-[calc(var(--diag-h)+1px)] overflow-hidden pt-[var(--diag-h)]"
      >
        <Container className="py-3xl lg:border-x lg:border-dashed lg:border-on-brand/20 lg:py-4xl">
          <div className="mx-auto flex max-w-[960px] flex-col items-center gap-xl text-center">
            <p className={cn("flex items-center justify-center gap-md text-on-brand/90", META_LABEL)}>
              <span aria-hidden="true" className="block h-1 w-6 shrink-0 bg-accent" />
              <span>{encerramento.eyebrow}</span>
              <span aria-hidden="true" className="block h-1 w-6 shrink-0 bg-accent" />
            </p>

            <h2 id="orcamento-cta-titulo" className="type-display text-on-brand">
              {encerramento.titulo}
            </h2>

            <p className="max-w-[660px] type-body-lg text-on-brand/90">
              {encerramento.texto}
            </p>

            <div className="flex w-full flex-col items-stretch justify-center gap-sm sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-md">
              <Link href={ctaFinal.ctaPrimario.href} className={cn(BOTAO, BOTAO_ESCURO, "w-full sm:w-auto")}>
                {ctaFinal.ctaPrimario.label}
              </Link>
              <Link href={encerramento.ctaCatalogo.href} className={cn(BOTAO, BOTAO_ESCURO_CONTORNO, "w-full sm:w-auto")}>
                {encerramento.ctaCatalogo.label}
              </Link>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(BOTAO, BOTAO_ESCURO_CONTORNO, "w-full sm:w-auto")}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                    className="size-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 20l1.4-3.8A8.5 8.5 0 1120.5 12a8.5 8.5 0 01-12.7 7.4L3 20z"
                    />
                  </svg>
                  <span>{ctaFinal.ctaWhatsapp.label}</span>
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Saiba mais — atalhos institucionais no final da página principal */}
      <section
        id="saiba-mais"
        data-tone="light"
        aria-labelledby="saiba-mais-titulo"
        className="relative border-t border-dashed border-cream bg-gradient-to-b from-sky to-sky-soft text-primary"
      >
        <Container className="flex flex-col gap-xl py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
          <div className="flex flex-col gap-xs">
            <Eyebrow>Mais informações</Eyebrow>
            <h2
              id="saiba-mais-titulo"
              className="type-display text-brand-deep"
            >
              Conheça mais sobre a AFFMOVEIS
            </h2>
          </div>

          <ul className="grid gap-md sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                titulo: "Órgãos Públicos",
                descricao: "Como comprar por licitação, documentação e proposta formal.",
                href: "/orgaos-publicos",
              },
              {
                titulo: "Qualidade",
                descricao: "Tabela de alturas, cores disponíveis e garantia.",
                href: "/qualidade",
              },
              {
                titulo: "Sobre",
                descricao: "Fabricação própria desde 1986.",
                href: "/sobre",
              },
              {
                titulo: "FAQ",
                descricao: "Perguntas frequentes sobre entregas, medidas e orçamentos.",
                href: "/faq",
              },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="brand-card-bar group flex h-full flex-col gap-sm overflow-hidden rounded-lg border border-default bg-page p-lg pt-xl"
                >
                  <span className="font-sans text-lg font-semibold text-primary group-hover:text-brand">
                    {item.titulo}
                  </span>
                  <span className="type-body-sm text-secondary">{item.descricao}</span>
                  <span className={cn(LINK_ACAO, "mt-auto pt-xs text-link group-hover:text-primary")}>
                    <span>Acessar</span>
                    <Traco />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
