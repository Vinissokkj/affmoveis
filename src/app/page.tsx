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
import { HomeRail } from "@/components/home/HomeRail";
import { LinesShowcase, type AbaLinha } from "@/components/home/LinesShowcase";
import { ProductSpotlight } from "@/components/home/ProductSpotlight";
import { QualitySplit } from "@/components/home/QualitySplit";
import { contarPartes, SplitText } from "@/components/home/SplitText";
import { Container } from "@/components/ui/Container";
import { comoFunciona, ctaFinal, homeEditorial, orgaosPublicos, tituloCompleto } from "@/content/home";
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

/** Atraso de animação em milissegundos (variável --d lida pelo CSS). */
const atraso = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const BOTAO = cn(
  "hm-btn inline-flex min-h-12 items-center justify-center gap-sm rounded-md border px-xl py-sm text-center",
  CAPS,
);

/** Botão de conversão em superfície clara: vermelho. */
const BOTAO_ACAO =
  "border-transparent bg-action text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action)]";
/** Botão primário em superfície escura: branco com texto marinho, hover vermelho. */
const BOTAO_ESCURO =
  "border-on-brand bg-page text-brand-deep [--btn-fill:var(--color-bg-action)] [--btn-fill-text:var(--color-text-on-action)]";
/** Botão secundário em superfície escura: contorno branco, hover branco com texto marinho. */
const BOTAO_ESCURO_CONTORNO =
  "border-on-brand bg-transparent text-on-brand [--btn-fill:var(--color-bg-page)] [--btn-fill-text:var(--color-bg-brand-deep)]";

export default function HomePage() {
  const { hero, apresentacao, industria, linhas, historia, qualidade, encerramento } = homeEditorial;

  const abas: AbaLinha[] = linhas.abas.map((aba) => ({ ...aba, produtos: aba.produtos.map(vitrine) }));
  const destaquesHistoria = historia.produtos.map(vitrine);
  const whatsappHref = whatsappUrl("Olá! Gostaria de solicitar um orçamento de mobiliário escolar.");

  const palavrasAntes = contarPartes(hero.titulo.antes);
  const palavrasItalico = contarPartes(hero.titulo.italico);

  return (
    <div className="relative overflow-x-clip text-primary">
      <HomeRail rotulo={homeEditorial.regua} />

      {/* Cena 01 — Abertura: foto grande em diagonal, cartão claro sobreposto e blocos de cor da marca */}
      <section
        id="hero"
        data-hero=""
        data-tone="dark"
        aria-labelledby="hero-titulo"
        className="hm-hero brand-hero relative flex flex-col justify-between overflow-hidden text-primary"
      >
        <div className="relative z-10 flex flex-1 flex-col lg:justify-center">
          {/* Blocos de cor decorativos */}
          <div data-parallax="0.04" aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div style={atraso(0)} className="brand-hero-panel--a" />
            <div style={atraso(180)} className="brand-hero-stripe" />
          </div>

          {/* Foto: em cima no celular, à esquerda (62vw) no desktop */}
          <div className="brand-hero-photo relative aspect-[4/3] w-full overflow-hidden bg-brand-deep lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[62vw]">
            <div className="hm-hero-media absolute inset-0">
              <Image
                src={hero.imagem.src}
                alt={hero.imagem.alt}
                fill
                preload
                sizes="(min-width: 1024px) 62vw, 100vw"
                className="object-cover object-[50%_70%]"
              />
            </div>
          </div>

          <Container className="relative grid lg:grid-cols-12 lg:py-3xl">
            <div className="brand-hero-card relative -mt-xl flex flex-col items-start gap-md p-lg sm:p-xl lg:col-span-6 lg:col-start-7 lg:mt-0 xl:p-2xl">
              <p className={cn("hm-load-up inline-flex items-center gap-sm text-link", CAPS)}>
                <span aria-hidden="true" className="block h-1 w-8 bg-accent" />
                {hero.eyebrow}
              </p>

              <h1
                id="hero-titulo"
                className="hm-load type-display text-primary"
              >
                <span className="sr-only">{tituloCompleto(hero.titulo)}</span>
                <SplitText className="block" texto={hero.titulo.antes} />
                <SplitText
                  className="brand-mark block w-fit"
                  texto={hero.titulo.italico}
                  inicio={palavrasAntes}
                />
                <SplitText
                  className="block"
                  texto={hero.titulo.depois}
                  inicio={palavrasAntes + palavrasItalico}
                />
              </h1>

              <p style={atraso(220)} className="hm-load-up max-w-[560px] type-body-lg text-secondary">
                {hero.texto}
              </p>

              <div style={atraso(300)} className="hm-load-up flex flex-wrap items-center gap-md">
                <Link
                  href={hero.ctaPrimario.href}
                  className={cn(
                    BOTAO,
                    "border-transparent bg-action text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action)]",
                  )}
                >
                  <span>{hero.ctaPrimario.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href={hero.ctaSecundario.href}
                  className={cn(
                    BOTAO,
                    "border-brand bg-page text-brand [--btn-fill:var(--color-bg-brand)] [--btn-fill-text:var(--color-text-on-brand)]",
                  )}
                >
                  {hero.ctaSecundario.label}
                </Link>
              </div>
            </div>
          </Container>
        </div>

        {/* Rodapé do hero: notas laterais e convite à rolagem */}
        <div className="brand-strip brand-strip--diag relative z-10 -mt-px text-on-brand">
          <Container className="py-md">
            <div style={atraso(420)} className="hm-load-up flex items-end justify-between gap-md">
              <p className={cn("hidden flex-1 text-on-brand/90 md:block", CAPS)}>{hero.notaEsquerda}</p>
              <a
                href="#apresentacao"
                className={cn(
                  "mx-auto inline-flex min-h-11 flex-col items-center gap-xs text-on-brand transition-colors hover:text-accent md:mx-0",
                  CAPS,
                )}
              >
                <span>{hero.rolar}</span>
                <span className="hm-cue-line" aria-hidden="true" />
              </a>
              <p className={cn("hidden flex-1 text-right text-on-brand/90 md:block", CAPS)}>
                {hero.notaDireita}
              </p>
            </div>
          </Container>
        </div>
      </section>

      {/* Cena 02 — Peça em foco + painel de boas-vindas */}
      <ProductSpotlight items={apresentacao.produtos.map(vitrine)} textos={apresentacao} />

      {/* Cena 03 — Indústria própria */}
      <section
        id="industria"
        data-tone="light"
        aria-labelledby="industria-titulo"
        className="brand-section-sky relative z-10 text-primary"
      >
        <Container className="py-3xl lg:border-x lg:border-dashed lg:border-sky lg:py-4xl">
          <div className="grid items-start gap-2xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-sky-strong">
            <div className="flex flex-col gap-lg lg:col-span-6 lg:pr-2xl">
              <Eyebrow numero="03">{industria.eyebrow}</Eyebrow>
              <EditorialTitle id="industria-titulo" titulo={industria.titulo} />
              <div className="flex items-baseline gap-md">
                <span data-reveal="up" className="type-body-lg font-semibold text-brand-deep">
                  {industria.desde.rotulo}
                </span>
                <span
                  data-reveal="split"
                  style={{ "--stagger": "80ms" } as CSSProperties}
                  className="type-display text-6xl text-brand sm:text-7xl"
                >
                  <span className="sr-only">{industria.desde.ano}</span>
                  <SplitText texto={industria.desde.ano} />
                </span>
              </div>
              <span data-reveal="line" aria-hidden="true" className="block h-px w-full max-w-[460px] bg-brand/25" />
              <p data-reveal="up" className="max-w-[480px] type-body-lg text-brand-deep">
                {industria.texto}
              </p>
            </div>

            <div className="relative z-20 lg:col-span-6 lg:pl-2xl">
              <div
                data-reveal="up"
                className="brand-card-bar group flex flex-col gap-lg overflow-hidden rounded-lg border border-sky bg-page p-lg pt-xl shadow-floor sm:p-xl sm:pt-2xl"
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
                  <div
                    data-reveal="diag"
                    className="relative aspect-[4/3] overflow-hidden rounded-md border border-default bg-subtle"
                  >
                    <Image
                      src={industria.cartao.imagem.src}
                      alt={industria.cartao.imagem.alt}
                      fill
                      sizes="(max-width: 640px) 90vw, 200px"
                      className="object-cover"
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

      {/* Cena 05 — História, colagem de ambientes e órgãos públicos */}
      <section
        id="historia"
        data-tone="light"
        aria-labelledby="historia-titulo"
        className="relative overflow-hidden border-b border-dashed border-cream bg-gradient-to-br from-sky-soft via-page to-sky text-primary"
      >
        <Container className="relative overflow-hidden py-3xl lg:border-x lg:border-dashed lg:border-cream lg:py-4xl">
          <span
            aria-hidden="true"
            className="hm-outline pointer-events-none absolute top-1.5 right-4 font-display font-extrabold text-[clamp(2.75rem,9vw,4.25rem)] leading-[1.08] tracking-[0.04em] whitespace-nowrap select-none sm:top-3 sm:right-6 sm:text-[clamp(3.25rem,8vw,5rem)] lg:top-4 lg:right-8 lg:text-[clamp(5.5rem,8vw,8.5rem)]"
          >
            {historia.ano}
          </span>
          <div className="relative z-10 grid items-start gap-2xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream">
            <div className="flex flex-col gap-2xl lg:col-span-6 lg:pr-2xl">
              <div className="flex max-w-[560px] flex-col gap-lg">
                <Eyebrow numero="05">{historia.eyebrow}</Eyebrow>
                <EditorialTitle id="historia-titulo" titulo={historia.titulo} />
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
                      className="brand-card-bar group flex h-full flex-col overflow-hidden rounded-lg border border-default bg-page p-lg pt-xl"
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

            {/* Colagem de ambientes + cartão de órgãos públicos */}
            <div className="flex flex-col gap-2xl lg:col-span-6 lg:pl-2xl">
              <div className="grid grid-cols-12 items-end gap-md">
                <div className="col-span-7">
                  <div
                    data-reveal="diag"
                    className="relative aspect-[4/5] overflow-hidden rounded-lg border border-default bg-subtle shadow-floor"
                  >
                    <Image
                      src={historia.colagem[0].src}
                      alt={historia.colagem[0].alt}
                      fill
                      sizes="(max-width: 1024px) 60vw, 340px"
                      className="object-cover"
                    />
                    <span className="absolute bottom-xs left-xs rounded-sm bg-page/90 px-xs py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-primary">
                      Marcenaria própria
                    </span>
                  </div>
                </div>
                <div className="col-span-5 flex flex-col gap-md">
                  <div
                    data-reveal="diag"
                    style={atraso(120)}
                    className="relative aspect-[4/3] overflow-hidden rounded-lg border border-default bg-subtle"
                  >
                    <Image
                      src={historia.colagem[1].src}
                      alt={historia.colagem[1].alt}
                      fill
                      sizes="(max-width: 1024px) 40vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                  <div
                    data-reveal="diag"
                    style={atraso(240)}
                    className="relative aspect-[3/4] overflow-hidden rounded-lg border border-default bg-subtle"
                  >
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
                className="rounded-lg border border-sky bg-sky-soft p-lg sm:p-xl"
              >
                <div className="flex flex-col gap-md">
                  <p className={cn("flex items-center gap-md text-brand-deep", CAPS)}>
                    <span data-reveal="line" aria-hidden="true" className="block h-1 w-8 bg-accent" />
                    {orgaosPublicos.eyebrow}
                  </p>
                  <h3 className="font-sans text-2xl font-extrabold text-brand-deep sm:text-3xl">
                    {orgaosPublicos.titulo}
                  </h3>
                  <p className="type-body text-secondary">{orgaosPublicos.texto}</p>
                  <div>
                    <Link href={orgaosPublicos.cta.href} className={cn(BOTAO, BOTAO_ACAO)}>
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

      {/* Cena 07 — Orçamento em três passos (banda em degradê escuro, borda inferior diagonal) */}
      <section
        id="como-funciona"
        data-tone="dark"
        aria-labelledby="como-funciona-titulo"
        className="brand-band clip-diag-b relative pb-[var(--diag-h)]"
      >
        <Container className="flex flex-col gap-2xl py-3xl lg:border-x lg:border-dashed lg:border-on-brand/20 lg:py-4xl">
          <div className="flex flex-col gap-sm">
            <Eyebrow numero="07" onBrand>
              {comoFunciona.eyebrow}
            </Eyebrow>
            <h2 id="como-funciona-titulo" data-reveal="split" className="type-display text-on-brand">
              <span className="sr-only">{comoFunciona.titulo}</span>
              <SplitText texto={comoFunciona.titulo} />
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
                  data-reveal="up"
                  style={atraso(i * 140)}
                  aria-hidden="true"
                  className="type-display text-[clamp(4rem,9vw,7rem)] leading-none tabular-nums text-accent"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div data-reveal="up" style={atraso(i * 140 + 100)} className="flex flex-col gap-xs">
                  <h3 className="font-sans text-2xl font-bold text-on-brand">{passo.titulo}</h3>
                  <p className="type-body text-on-brand/90">{passo.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Cena 08 — Encerramento e conversão (degradê com topo diagonal; faixa clara de respiro acima) */}
      <section
        id="orcamento-cta"
        data-tone="dark"
        aria-labelledby="orcamento-cta-titulo"
        className="brand-band clip-diag-t relative -mt-[calc(var(--diag-h)+1px)] overflow-hidden pt-[var(--diag-h)]"
      >
        <Container className="py-3xl lg:border-x lg:border-dashed lg:border-on-brand/20 lg:py-4xl">
          <div className="mx-auto flex max-w-[960px] flex-col items-center gap-xl text-center">
            <p data-reveal="fade" className={cn("flex items-center justify-center gap-md text-on-brand/90", CAPS)}>
              <span data-reveal="line" aria-hidden="true" className="block h-1 w-8 bg-accent" />
              <span>
                <span className="tabular-nums">08</span> · {encerramento.eyebrow}
              </span>
              <span data-reveal="line" aria-hidden="true" className="block h-1 w-8 bg-accent" />
            </p>

            <h2 id="orcamento-cta-titulo" data-reveal="split" className="type-display text-on-brand">
              <span className="sr-only">{encerramento.titulo}</span>
              <SplitText texto={encerramento.titulo} />
            </h2>

            <p data-reveal="up" style={atraso(160)} className="max-w-[660px] type-body-lg text-on-brand/90">
              {encerramento.texto}
            </p>

            <div data-reveal="up" style={atraso(260)} className="flex flex-wrap items-center justify-center gap-md">
              <Link href={ctaFinal.ctaPrimario.href} className={cn(BOTAO, BOTAO_ESCURO)}>
                <span>{ctaFinal.ctaPrimario.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link href={encerramento.ctaCatalogo.href} className={cn(BOTAO, BOTAO_ESCURO_CONTORNO)}>
                {encerramento.ctaCatalogo.label}
              </Link>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(BOTAO, BOTAO_ESCURO_CONTORNO)}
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
                descricao: "Estrutura tubular SAE/ABNT 1006, pintura epóxi-pó e tabela de alturas.",
                href: "/qualidade",
              },
              {
                titulo: "Sobre",
                descricao: "Fabricação própria desde 1986, do corte à pintura industrial.",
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
                  <span className={cn(LINK_TRACO, "mt-auto pt-xs text-link group-hover:text-primary")}>
                    <span>Acessar</span>
                    <Traco />
                    <span aria-hidden="true">→</span>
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
