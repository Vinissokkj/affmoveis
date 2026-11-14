import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  CAPS,
  EditorialTitle,
  Eyebrow,
  LINK_TRACO,
  Traco,
  type VitrineItem,
} from "@/components/home/EditorialTitle";
import { GoogleReviews } from "@/components/home/GoogleReviews";
import { HomeRail } from "@/components/home/HomeRail";
import { LinesShowcase, type AbaLinha } from "@/components/home/LinesShowcase";
import { ProductSpotlight } from "@/components/home/ProductSpotlight";
import { QualitySplit } from "@/components/home/QualitySplit";
import { contarPartes, SplitText } from "@/components/home/SplitText";
import { Container } from "@/components/ui/Container";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { comoFunciona, ctaFinal, homeEditorial, orgaosPublicos, tituloCompleto } from "@/content/home";
import { getProduto } from "@/content/products";
import { cn } from "@/lib/cn";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Home — Arquitetura editorial 100% em Tema Claro (Branco & Azul da logo AFFMOVEIS),
 * com grade técnica tracejada, vídeos em loop e contraste AAA.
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

/** Atraso de animação em milissegundos (variável --d lida pelo CSS). */
const atraso = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const BOTAO = cn(
  "hm-btn inline-flex min-h-12 items-center justify-center gap-sm rounded-md border px-xl py-sm text-center",
  CAPS,
);

export default function HomePage() {
  const { hero, apresentacao, industria, linhas, historia, qualidade, encerramento } = homeEditorial;

  const abas: AbaLinha[] = linhas.abas.map((aba) => ({ ...aba, produtos: aba.produtos.map(vitrine) }));
  const destaquesHistoria = historia.produtos.map(vitrine);
  const whatsappHref = whatsappUrl("Olá! Gostaria de solicitar um orçamento de mobiliário escolar.");

  const letrasAntes = contarPartes(hero.titulo.antes, "letra");
  const letrasItalico = contarPartes(hero.titulo.italico, "letra");

  return (
    <div className="relative overflow-x-clip bg-page text-primary">
      <HomeRail rotulo={homeEditorial.regua} />

      {/* Cortina de abertura clara: painel branco com a marca e, atrás dele, azul-gelo. */}
      <div className="hm-curtain" aria-hidden="true">
        <div className="hm-curtain-b" />
        <div className="hm-curtain-a">
          <div className="flex flex-col items-center gap-md">
            <Image
              src="/images/logo-aff.webp"
              alt=""
              width={176}
              height={89}
              loading="eager"
              className="hm-curtain-logo h-20 w-auto"
            />
            <span className="hm-curtain-bar block h-px w-40 bg-brand" />
          </div>
        </div>
      </div>

      {/* Cena 01 — Abertura arquitetônica em Branco Puro & Azul com vídeo de ambiente escolar */}
      <section
        id="hero"
        data-hero=""
        data-tone="light"
        aria-labelledby="hero-titulo"
        className="hm-hero relative flex flex-col justify-between overflow-hidden border-b border-dashed border-cream bg-page text-primary"
      >
        <div className="hm-hero-content relative z-10 flex flex-1 items-center">
          <div className="w-full">
            <Container className="flex flex-col items-center gap-lg py-2xl text-center lg:border-x lg:border-dashed lg:border-cream">
              <p
                className={cn(
                  "hm-load-up inline-flex flex-wrap items-center justify-center gap-x-md gap-y-xs rounded-full border border-default bg-subtle px-md py-1.5 text-secondary",
                  CAPS,
                )}
              >
                <span className="text-brand">{hero.eyebrow}</span>
                <span aria-hidden="true" className="hidden h-[2px] w-6 bg-error sm:block" />
                <span>{hero.local}</span>
              </p>

              <h1
                id="hero-titulo"
                className="hm-load max-w-[1060px] font-editorial text-[clamp(2.1rem,4.8vw,4.4rem)] leading-[1.1] font-normal uppercase tracking-[0.09em] text-primary sm:tracking-[0.16em]"
              >
                <span className="sr-only">{tituloCompleto(hero.titulo)}</span>
                <SplitText className="block" texto={hero.titulo.antes} por="letra" />
                <SplitText
                  className="block py-2xs type-editorial-italic text-[0.54em] text-link"
                  texto={hero.titulo.italico}
                  por="letra"
                  inicio={letrasAntes}
                />
                <SplitText
                  className="block"
                  texto={hero.titulo.depois}
                  por="letra"
                  inicio={letrasAntes + letrasItalico}
                />
              </h1>

              <span
                aria-hidden="true"
                style={atraso(150)}
                className="hm-load-line block h-px w-32 bg-brand/30"
              />

              <p style={atraso(220)} className="hm-load-up max-w-[680px] type-body-lg text-secondary">
                {hero.texto}
              </p>

              <div
                style={atraso(300)}
                className="hm-load-up flex flex-wrap items-center justify-center gap-md"
              >
                <Link
                  href={hero.ctaPrimario.href}
                  className={cn(
                    BOTAO,
                    "border-brand bg-brand text-on-brand [--btn-fill:var(--color-text-link)] [--btn-fill-text:var(--color-text-on-brand)]",
                  )}
                >
                  <span>{hero.ctaPrimario.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href={hero.ctaSecundario.href}
                  className={cn(
                    BOTAO,
                    "border-default bg-page text-primary hover:border-brand [--btn-fill:var(--color-bg-brand)] [--btn-fill-text:var(--color-text-on-brand)]",
                  )}
                >
                  {hero.ctaSecundario.label}
                </Link>
              </div>

              {/* Janela panorâmica emoldurada com vídeo em alta definição do ambiente escolar */}
              <div
                style={atraso(360)}
                className="hm-load-up mt-sm w-full max-w-[1060px] overflow-hidden rounded-lg border border-default bg-page shadow-card-hover"
              >
                <div className="flex items-center justify-between border-b border-default bg-subtle px-md py-2xs text-xs text-secondary">
                  <span className={cn("text-brand", CAPS)}>AFF Móveis Escolares · Padrão Industrial</span>
                  <span className="font-mono text-[0.7rem] text-link">SAE/ABNT 1006 · NBR 8094/8095</span>
                </div>
                <div className="relative aspect-[21/9] min-h-[220px] w-full overflow-hidden bg-subtle">
                  <div className="hm-hero-media absolute inset-0">
                    <LazyVideo
                      src="/videos/ambiente-escolar.mp4"
                      poster={hero.imagem.src}
                      sizes="(max-width: 1060px) 100vw, 1060px"
                      eager
                      className="size-full"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-page/90 via-page/35 to-transparent"
                  />
                  <span
                    className={cn(
                      "absolute bottom-sm left-md hidden rounded-md border border-default bg-page/95 px-sm py-2xs text-primary shadow-xs backdrop-blur-xs sm:inline-block",
                      CAPS,
                    )}
                  >
                    Fabricação própria desde 1996 · Estrutura SAE/ABNT 1006
                  </span>
                  <Link
                    href="/sobre"
                    className={cn(
                      "absolute right-md bottom-sm hidden items-center gap-xs rounded-md border border-brand bg-brand px-sm py-2xs text-on-brand shadow-xs transition-colors hover:bg-action-hover sm:inline-flex",
                      CAPS,
                    )}
                  >
                    <span>Conhecer a fábrica</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </Container>
          </div>
        </div>

        {/* Rodapé do hero: notas laterais e convite à rolagem */}
        <div className="hm-hero-content relative z-10">
          <Container className="pb-xl lg:border-x lg:border-dashed lg:border-cream">
            <div style={atraso(420)} className="hm-load-up flex items-end justify-between gap-md">
              <p className={cn("hidden flex-1 text-secondary md:block", CAPS)}>
                {hero.notaEsquerda}
              </p>
              <a
                href="#apresentacao"
                className={cn(
                  "mx-auto inline-flex min-h-11 flex-col items-center gap-xs text-link transition-colors hover:text-primary md:mx-0",
                  CAPS,
                )}
              >
                <span>{hero.rolar}</span>
                <span className="hm-cue-line" aria-hidden="true" />
              </a>
              <p className={cn("hidden flex-1 text-right text-secondary md:block", CAPS)}>
                {hero.notaDireita}
              </p>
            </div>
          </Container>
        </div>
      </section>

      {/* Cena 02 — Peça em foco + painel de boas-vindas */}
      <ProductSpotlight items={apresentacao.produtos.map(vitrine)} textos={apresentacao} />

      {/* Cena 03 — Indústria própria com vídeo de metalurgia */}
      <section
        id="industria"
        data-tone="light"
        aria-labelledby="industria-titulo"
        className="relative z-10 border-b border-dashed border-cream bg-page text-primary"
      >
        <Container className="py-3xl lg:border-x lg:border-dashed lg:border-cream lg:py-4xl">
          <div className="grid items-start gap-2xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream">
            <div className="flex flex-col gap-lg lg:col-span-6 lg:pr-2xl">
              <Eyebrow numero="03">{industria.eyebrow}</Eyebrow>
              <EditorialTitle
                id="industria-titulo"
                titulo={industria.titulo}
                className="text-[2rem] leading-[1.14] tracking-[0.12em] text-primary sm:text-[2.75rem] lg:text-[3.25rem]"
                italicClassName="text-link"
              />
              <div className="flex items-baseline gap-md">
                <span data-reveal="up" className="type-editorial-italic text-3xl text-secondary">
                  {industria.desde.rotulo}
                </span>
                <span
                  data-reveal="split"
                  style={{ "--stagger": "80ms" } as CSSProperties}
                  className="font-editorial text-6xl tracking-[0.06em] text-brand sm:text-7xl"
                >
                  <span className="sr-only">{industria.desde.ano}</span>
                  <SplitText texto={industria.desde.ano} por="letra" />
                </span>
              </div>
              <span data-reveal="line" aria-hidden="true" className="block h-px w-full max-w-[460px] bg-brand/25" />
              <p data-reveal="up" className="max-w-[480px] type-body-lg text-secondary">
                {industria.texto}
              </p>
            </div>

            <div className="relative z-20 lg:col-span-6 lg:pl-2xl">
              <div
                data-reveal="up"
                className="flex flex-col gap-lg rounded-lg border border-default bg-page p-lg shadow-card-hover sm:p-xl"
              >
                <div className="flex items-center justify-between gap-md border-b border-dashed border-cream pb-md">
                  <span className={cn("text-brand", CAPS)}>{industria.cartao.rotulo}</span>
                  <span className="rounded-full bg-info px-sm py-0.5 text-xs font-semibold text-link">
                    {industria.cartao.selo}
                  </span>
                </div>

                <p className="font-sans text-xl leading-[1.4] font-semibold text-primary sm:text-2xl">
                  {industria.cartao.destaque}
                </p>

                <div className="grid items-center gap-md sm:grid-cols-[200px_1fr]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-default bg-subtle">
                    <LazyVideo
                      src="/videos/metalurgia-fabril.mp4"
                      poster={industria.cartao.imagem.src}
                      sizes="200px"
                      className="size-full"
                    />
                  </div>
                  <ul className="flex flex-col gap-sm">
                    {industria.cartao.itens.map((item) => (
                      <li key={item.titulo} className="border-l-2 border-brand pl-sm">
                        <p className="type-body-sm font-semibold text-primary">{item.titulo}</p>
                        <p className="type-body-sm text-secondary">{item.texto}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-md border-t border-dashed border-cream pt-sm">
                  <Link
                    href={industria.cartao.linkSobre.href}
                    className={cn(LINK_TRACO, "text-primary hover:text-link")}
                  >
                    <span>{industria.cartao.linkSobre.label}</span>
                    <Traco />
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href={industria.cartao.linkOrcamento.href}
                    className={cn(
                      "inline-flex min-h-11 items-center text-link underline underline-offset-4 hover:text-primary",
                      CAPS,
                    )}
                  >
                    {industria.cartao.linkOrcamento.label}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Cena 04 — Linhas de produto */}
      <LinesShowcase abas={abas} textos={linhas} />

      {/* Cena 05 — História, vídeo de marcenaria e órgãos públicos */}
      <section
        id="historia"
        data-tone="light"
        aria-labelledby="historia-titulo"
        className="relative overflow-hidden border-b border-dashed border-cream bg-page text-primary"
      >
        <span
          aria-hidden="true"
          data-parallax="-0.25"
          data-parallax-axis="x"
          className="hm-outline pointer-events-none absolute top-4 right-4 font-editorial text-[9rem] leading-none tracking-[0.04em] select-none sm:text-[15rem] lg:text-[20rem]"
        >
          {historia.ano}
        </span>

        <Container className="relative z-10 py-3xl lg:border-x lg:border-dashed lg:border-cream lg:py-4xl">
          <div className="grid items-start gap-2xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream">
            <div className="flex flex-col gap-2xl lg:col-span-6 lg:pr-2xl">
              <div className="flex max-w-[560px] flex-col gap-lg">
                <Eyebrow numero="05">{historia.eyebrow}</Eyebrow>
                <EditorialTitle
                  id="historia-titulo"
                  titulo={historia.titulo}
                  className="text-[2rem] leading-[1.15] tracking-[0.12em] text-primary sm:text-[2.75rem] lg:text-[3.25rem]"
                  italicClassName="text-link"
                />
                {historia.paragrafos.map((paragrafo, i) => (
                  <p
                    key={paragrafo}
                    data-reveal="up"
                    style={atraso(i * 100)}
                    className={cn("text-secondary", i === 0 ? "type-body-lg" : "type-body")}
                  >
                    {paragrafo}
                  </p>
                ))}
                <div data-reveal="up">
                  <Link href={historia.link.href} className={cn(LINK_TRACO, "text-primary hover:text-link")}>
                    <span>{historia.link.label}</span>
                    <Traco />
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              <ul className="grid gap-lg sm:grid-cols-2">
                {destaquesHistoria.map((item, i) => (
                  <li key={item.slug} data-reveal="up" style={atraso(i * 120)}>
                    <Link
                      href={`/produtos/${item.slug}`}
                      className="group flex h-full flex-col rounded-lg border border-default bg-page p-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card-hover"
                    >
                      <span className="flex items-center justify-between gap-xs border-b border-default pb-sm">
                        <span className={cn("text-secondary tabular-nums", CAPS)}>COD. {item.codigo}</span>
                        <span className={cn("text-link transition-transform duration-300 group-hover:translate-x-1", CAPS)}>
                          {historia.verItem} →
                        </span>
                      </span>
                      <span className="product-stage relative flex h-44 items-center justify-center rounded-md py-md">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={320}
                          height={240}
                          sizes="(max-width: 640px) 80vw, 240px"
                          className="product-float-shadow max-h-36 w-auto object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                        />
                      </span>
                      <span className="mt-xs type-body-strong text-primary">{item.nome}</span>
                      <span className="mt-2xs line-clamp-2 type-body-sm text-secondary">{item.resumo}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Colagem com vídeo de marcenaria + cartão de órgãos públicos */}
            <div className="flex flex-col gap-2xl lg:col-span-6 lg:pl-2xl">
              <div className="grid grid-cols-12 items-end gap-md">
                <div className="col-span-7">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-default bg-subtle shadow-card-hover">
                    <LazyVideo
                      src="/videos/marcenaria-industrial.mp4"
                      poster={historia.colagem[0].src}
                      sizes="(max-width: 1024px) 60vw, 340px"
                      className="size-full"
                    />
                    <span className="absolute bottom-xs left-xs rounded-sm bg-page/90 px-xs py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-primary">
                      Marcenaria própria
                    </span>
                  </div>
                </div>
                <div className="col-span-5 flex flex-col gap-md">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-default bg-subtle">
                    <Image
                      src={historia.colagem[1].src}
                      alt={historia.colagem[1].alt}
                      fill
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-default bg-subtle">
                    <Image
                      src={historia.colagem[2].src}
                      alt={historia.colagem[2].alt}
                      fill
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div
                data-reveal="up"
                className="rounded-lg border border-dashed border-cream bg-subtle p-lg sm:p-xl"
              >
                <div className="flex flex-col gap-md">
                  <p className={cn("flex items-center gap-md text-link", CAPS)}>
                    <span data-reveal="line" aria-hidden="true" className="block h-px w-10 bg-link" />
                    {orgaosPublicos.eyebrow}
                  </p>
                  <h3 className="font-sans text-2xl font-semibold text-primary sm:text-3xl">
                    {orgaosPublicos.titulo}
                  </h3>
                  <p className="type-body text-secondary">{orgaosPublicos.texto}</p>
                  <div>
                    <Link
                      href={orgaosPublicos.cta.href}
                      className={cn(
                        BOTAO,
                        "border-brand bg-brand text-on-brand [--btn-fill:var(--color-text-link)] [--btn-fill-text:var(--color-text-on-brand)]",
                      )}
                    >
                      <span>{orgaosPublicos.cta.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Cena 06 — Qualidade */}
      <QualitySplit produtos={qualidade.vitrine.produtos.map(vitrine)} textos={qualidade} />

      {/* Avaliações do Google em carrossel contínuo (faixa sem número de cena) */}
      <GoogleReviews />

      {/* Cena 07 — Orçamento em três passos */}
      <section
        id="como-funciona"
        data-tone="light"
        aria-labelledby="como-funciona-titulo"
        className="relative border-b border-dashed border-cream bg-page text-primary"
      >
        <Container className="flex flex-col gap-2xl py-3xl lg:border-x lg:border-dashed lg:border-cream lg:py-4xl">
          <div className="flex flex-col gap-sm">
            <Eyebrow numero="07">{comoFunciona.eyebrow}</Eyebrow>
            <h2
              id="como-funciona-titulo"
              data-reveal="split"
              className="font-editorial text-[2rem] leading-[1.15] font-normal uppercase tracking-[0.12em] text-primary sm:text-[2.75rem] lg:text-[3.25rem]"
            >
              <span className="sr-only">{comoFunciona.titulo}</span>
              <SplitText texto={comoFunciona.titulo} />
            </h2>
          </div>

          <ol className="grid gap-xl border-t border-dashed border-cream pt-xl md:grid-cols-3 md:gap-0 md:divide-x md:divide-dashed md:divide-cream">
            {comoFunciona.passos.map((passo, i) => (
              <li
                key={passo.titulo}
                className={cn(
                  "flex flex-col gap-md",
                  i === 0 ? "md:pr-xl" : i === 2 ? "md:pl-xl" : "md:px-xl",
                )}
              >
                <span
                  data-reveal="up"
                  style={atraso(i * 140)}
                  aria-hidden="true"
                  className="font-mono text-sm font-semibold text-link"
                >
                  PASSO {String(i + 1).padStart(2, "0")}
                </span>
                <div data-reveal="up" style={atraso(i * 140 + 100)} className="flex flex-col gap-xs">
                  <h3 className="font-sans text-2xl font-semibold text-primary">{passo.titulo}</h3>
                  <p className="type-body text-secondary">{passo.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Cena 08 — Encerramento e conversão */}
      <section
        id="orcamento-cta"
        data-tone="light"
        aria-labelledby="orcamento-cta-titulo"
        className="relative overflow-hidden bg-page text-primary"
      >
        <Container className="py-3xl lg:border-x lg:border-dashed lg:border-cream lg:py-4xl">
          <div className="mx-auto flex max-w-[960px] flex-col items-center gap-xl rounded-lg border border-dashed border-cream bg-subtle/70 px-lg py-2xl text-center sm:px-2xl">
            <p data-reveal="fade" className={cn("flex items-center justify-center gap-md text-link", CAPS)}>
              <span data-reveal="line" aria-hidden="true" className="block h-px w-10 bg-link" />
              <span>
                <span className="tabular-nums">08</span> · {encerramento.eyebrow}
              </span>
              <span data-reveal="line" aria-hidden="true" className="block h-px w-10 bg-link" />
            </p>

            <h2
              id="orcamento-cta-titulo"
              data-reveal="split"
              className="font-editorial text-[1.875rem] leading-[1.2] font-normal uppercase tracking-[0.1em] text-primary sm:text-[2.5rem] lg:text-[3rem]"
            >
              <span className="sr-only">{encerramento.titulo}</span>
              <SplitText texto={encerramento.titulo} />
            </h2>

            <p data-reveal="up" style={atraso(160)} className="max-w-[660px] type-body-lg text-secondary">
              {encerramento.texto}
            </p>

            <div data-reveal="up" style={atraso(260)} className="flex flex-wrap items-center justify-center gap-md">
              <Link
                href={ctaFinal.ctaPrimario.href}
                className={cn(
                  BOTAO,
                  "border-brand bg-brand text-on-brand [--btn-fill:var(--color-text-link)] [--btn-fill-text:var(--color-text-on-brand)]",
                )}
              >
                <span>{ctaFinal.ctaPrimario.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href={encerramento.ctaCatalogo.href}
                className={cn(
                  BOTAO,
                  "border-default bg-page text-primary hover:border-brand [--btn-fill:var(--color-bg-brand)] [--btn-fill-text:var(--color-text-on-brand)]",
                )}
              >
                {encerramento.ctaCatalogo.label}
              </Link>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    BOTAO,
                    "border-default bg-page text-primary hover:border-brand [--btn-fill:var(--color-bg-brand)] [--btn-fill-text:var(--color-text-on-brand)]",
                  )}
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
    </div>
  );
}
