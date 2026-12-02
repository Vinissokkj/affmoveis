import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Eyebrow,
  Traco,
} from "@/components/home/EditorialTitle";
import { HomeRail } from "@/components/home/HomeRail";
import { ProductSequence } from "@/components/home/ProductSequence";
import { CountNumber } from "@/components/motion/CountNumber";
import { DrawLine } from "@/components/motion/DrawLine";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal, WordReveal } from "@/components/motion/Reveal";
import { ScrollZoomMedia } from "@/components/motion/ScrollZoomMedia";
import { Container } from "@/components/ui/Container";
import { comoFunciona, ctaFinal, homeEditorial } from "@/content/home";
import { cn } from "@/lib/cn";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Home — Arquitetura editorial 100% em Tema Claro (Branco & Azul da logo AFFMOVEIS),
 * com grade técnica tracejada, fotografias otimizadas e contraste AAA.
 */

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const BOTAO =
  "hm-btn inline-flex min-h-12 items-center justify-center gap-sm rounded-md border px-xl py-sm text-center text-sm font-semibold";

const LINK_ACAO =
  "group inline-flex min-h-11 items-center gap-sm text-sm font-semibold transition-colors";

const META_LABEL = "text-xs font-semibold uppercase tracking-[0.06em]";

/** Botão primário vermelho (conversão), hover com preenchimento vermelho escuro. */
const BOTAO_ACAO =
  "border-transparent bg-action text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action)]";
/** Botão primário em superfície escura: branco com texto marinho, hover vermelho. */
const BOTAO_ESCURO =
  "border-on-brand bg-page text-brand-deep [--btn-fill:var(--color-bg-action)] [--btn-fill-text:var(--color-text-on-action)]";
/** Botão secundário em superfície escura: contorno branco, hover branco com texto marinho. */
const BOTAO_ESCURO_CONTORNO =
  "border-on-brand bg-transparent text-on-brand [--btn-fill:var(--color-bg-page)] [--btn-fill-text:var(--color-bg-brand-deep)]";

export default function HomePage() {
  const { sequencia, sala, faixa, apresentacao, encerramento } = homeEditorial;
  const whatsappHref = whatsappUrl("Olá! Gostaria de solicitar um orçamento de mobiliário escolar.");

  return (
    <div className="relative overflow-x-clip text-primary">
      <HomeRail rotulo={homeEditorial.regua} />

      {/* Único h1 da página (o bloco visível "Mobiliário escolar" saiu da home a pedido do cliente) */}
      <h1 className="sr-only">{Object.values(apresentacao.painel.titulo).join(" ")}</h1>

      {/* Cena 01 — Sequência fixa na rolagem: AFF 03, AFF 18, AFF 05 e AFF 08 */}
      <ProductSequence textos={sequencia} />

      {/* Cena 01b — Foto da sala de aula (parallax leve) */}
      <section data-tone="light" aria-labelledby="sala-titulo" className="relative brand-section-alt pt-xl pb-[calc(var(--diag-h)+1.5rem)] lg:pt-2xl lg:pb-[calc(var(--diag-h)+2rem)]">
        <Container>
          <div className="relative">
            <ScrollZoomMedia className="relative aspect-[4/5] overflow-hidden rounded-lg border border-default bg-subtle shadow-floor sm:aspect-[4/3] lg:aspect-[16/9]">
              <Image
                src={sala.src}
                alt={sala.alt}
                fill
                sizes="(min-width: 1312px) 1312px, 100vw"
                className="object-cover object-[50%_45%]"
              />
            </ScrollZoomMedia>

            {/* Degradê de legibilidade na base da foto (só quando o texto fica sobre ela) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-3/4 rounded-b-lg bg-gradient-to-t from-brand-deep/90 via-brand-deep/55 to-transparent sm:block"
            />

            {/* Chamada: abaixo da foto no celular; sobre a base da foto a partir de sm */}
            <Reveal
              delay={0.2}
              y={24}
              className="mt-lg flex max-w-[560px] flex-col gap-sm sm:absolute sm:bottom-lg sm:left-lg sm:mt-0 sm:rounded-lg sm:border sm:border-on-brand/20 sm:bg-brand-deep/35 sm:p-lg sm:backdrop-blur-md lg:bottom-xl lg:left-xl lg:p-xl"
            >
              <p className={cn("flex items-center gap-md text-brand-deep sm:text-on-brand", META_LABEL)}>
                <span aria-hidden="true" className="block h-1 w-6 shrink-0 bg-accent" />
                <span>{sala.eyebrow}</span>
              </p>
              <h2 id="sala-titulo" className="type-display text-brand-deep sm:text-4xl! lg:text-5xl! sm:text-on-brand">
                {sala.titulo}
              </h2>
              <p className="type-body text-primary sm:text-on-brand">{sala.texto}</p>
              <div className="flex flex-col items-stretch gap-sm pt-xs sm:flex-row sm:flex-wrap sm:items-center sm:gap-md">
                <Magnetic className="w-full sm:w-auto">
                  <Link
                    href={sala.cta.href}
                    className={cn(BOTAO, BOTAO_ACAO, "hm-shine w-full sm:w-auto")}
                  >
                    <span>{sala.cta.label}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="size-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                    </svg>
                  </Link>
                </Magnetic>
                <a
                  href={sala.catalogo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-link underline underline-offset-4 transition-colors hover:text-brand-deep sm:text-on-brand sm:hover:text-accent"
                >
                  {sala.catalogo.label}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Faixa de notas: degradê escuro com topo diagonal e convite à rolagem */}
      <div className="brand-strip brand-strip--diag relative z-10 -mt-[var(--diag-h)] text-on-brand">
        <Container className="py-md">
          <div className="flex items-end justify-between gap-md">
            <p className={cn("hidden flex-1 text-on-brand/90 md:block", META_LABEL)}>{faixa.esquerda}</p>
            <a
              href="#como-funciona"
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

      {/* Cena 06 — Orçamento em três passos (banda em degradê escuro, borda inferior diagonal) */}
      <section
        id="como-funciona"
        data-tone="dark"
        aria-labelledby="como-funciona-titulo"
        className="brand-band clip-diag-b relative pb-[var(--diag-h)]"
      >
        <Container className="flex flex-col gap-2xl py-3xl lg:border-x lg:border-dashed lg:border-on-brand/20 lg:py-4xl">
          <div className="flex flex-col gap-sm">
            <Reveal y={16}>
              <Eyebrow onBrand>{comoFunciona.eyebrow}</Eyebrow>
            </Reveal>
            <h2 id="como-funciona-titulo" className="type-display text-on-brand">
              <WordReveal texto={comoFunciona.titulo} />
            </h2>
          </div>

          <ol className="grid gap-xl border-t border-dashed border-on-brand/25 pt-xl md:grid-cols-3 md:gap-0 md:divide-x md:divide-dashed md:divide-on-brand/25">
            {comoFunciona.passos.map((passo, i) => (
              <li
                key={passo.titulo}
                className={cn(i === 0 ? "md:pr-xl" : i === 2 ? "md:pl-xl" : "md:px-xl")}
              >
                <Reveal delay={i * 0.18} y={48} className="flex flex-col gap-md">
                  <CountNumber
                    valor={i + 1}
                    className="type-display text-[clamp(4rem,9vw,7rem)] leading-none tabular-nums text-accent"
                  />
                  <DrawLine delay={i * 0.18 + 0.3} className="block h-[3px] w-16 bg-accent" />
                  <div className="flex flex-col gap-xs">
                    <h3 className="font-sans text-2xl font-bold text-on-brand">{passo.titulo}</h3>
                    <p className="type-body text-on-brand/90">{passo.texto}</p>
                  </div>
                </Reveal>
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
          <Reveal className="mx-auto flex max-w-[960px] flex-col items-center gap-xl text-center">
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
              <Magnetic className="w-full sm:w-auto">
                <Link href={ctaFinal.ctaPrimario.href} className={cn(BOTAO, BOTAO_ESCURO, "hm-shine w-full sm:w-auto")}>
                  {ctaFinal.ctaPrimario.label}
                </Link>
              </Magnetic>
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
          </Reveal>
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
          <Reveal className="flex flex-col gap-xs">
            <Eyebrow>Mais informações</Eyebrow>
            <h2
              id="saiba-mais-titulo"
              className="type-display text-brand-deep"
            >
              Conheça mais sobre a AFFMOVEIS
            </h2>
          </Reveal>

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
            ].map((item, i) => (
              <Reveal as="li" key={item.href} delay={i * 0.1} y={36}>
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
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
