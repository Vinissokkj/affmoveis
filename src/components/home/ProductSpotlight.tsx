"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CAPS, LINK_TRACO, Traco, type VitrineItem } from "@/components/home/EditorialTitle";
import { SplitText } from "@/components/home/SplitText";
import { Container } from "@/components/ui/Container";
import type { homeEditorial } from "@/content/home";
import { cn } from "@/lib/cn";

/** Tempo de cada produto na troca automática (ms). */
const DURACAO = 6000;

/**
 * Cena 02 — Tela dividida em grade arquitetônica tracejada (100% Tema Claro Branco & Azul):
 * à esquerda, o palco claro com a peça em foco flutuando; à direita, o painel institucional com foto e o título vertical "Bem-vindo".
 */
export function ProductSpotlight({
  items,
  textos,
}: {
  items: VitrineItem[];
  textos: typeof homeEditorial.apresentacao;
}) {
  const secaoRef = useRef<HTMLElement>(null);
  const [ativo, setAtivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [emUso, setEmUso] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const atual = items[ativo] ?? items[0];
  const parado = pausado || emUso || !visivel;

  useEffect(() => {
    const el = secaoRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const raf = window.requestAnimationFrame(() => setVisivel(true));
      return () => window.cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisivel(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (parado || items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setAtivo((a) => (a + 1) % items.length), DURACAO);
    return () => window.clearTimeout(id);
  }, [ativo, parado, items.length]);

  const mover = (passo: number) => setAtivo((a) => (a + passo + items.length) % items.length);
  const { painel } = textos;

  return (
    <section
      ref={secaoRef}
      id="apresentacao"
      data-tone="light"
      aria-label="Produtos em destaque"
      className="brand-section-alt border-b border-dashed border-cream text-primary"
    >
      <Container className="lg:border-x lg:border-dashed lg:border-cream">
        <div className="grid lg:min-h-[780px] lg:grid-cols-2 lg:divide-x lg:divide-dashed lg:divide-cream">
          {/* Palco claro com a peça em foco */}
          <div
            className="relative flex flex-col justify-between gap-xl overflow-hidden bg-gradient-to-b from-page to-info py-2xl lg:py-3xl lg:pr-2xl"
            onMouseEnter={() => setEmUso(true)}
            onMouseLeave={() => setEmUso(false)}
            onFocus={() => setEmUso(true)}
            onBlur={() => setEmUso(false)}
          >
            <div data-reveal="fade" className="relative z-10 flex items-center justify-between gap-md">
              <p className={cn(CAPS, "text-secondary")}>
                <span className="tabular-nums text-link">02</span> · {textos.eyebrow} ·{" "}
                <span key={atual.slug} className="hm-swap-text inline-block font-semibold text-primary">
                  {atual.codigo}
                </span>
              </p>
              <span data-reveal="line" aria-hidden="true" className="block h-px w-12 bg-link" />
            </div>

            {/* Marca-d'água centralizada + produto flutuando */}
            <div className="relative my-lg flex flex-1 items-center justify-center">
              <p
                aria-hidden="true"
                className="hm-outline hm-outline--ghost pointer-events-none absolute inset-x-0 top-0 px-xs text-center font-display font-extrabold text-[clamp(1.25rem,6.2vw,3rem)] leading-tight whitespace-nowrap uppercase tracking-[0.04em] select-none lg:text-[clamp(1.75rem,3vw,2.75rem)]"
              >
                {textos.marcaDagua}
              </p>

              <div data-reveal="scale" className="relative z-10 w-full max-w-[440px] mix-blend-multiply">
                <div className={cn("hm-float", !visivel && "[animation-play-state:paused]")}>
                  <div key={atual.slug} className="hm-swap relative aspect-[4/3] w-full">
                    <Image
                      src={atual.src}
                      alt={atual.alt}
                      fill
                      sizes="(min-width: 1024px) 440px, 90vw"
                      className="product-float-shadow object-contain"
                    />
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="mx-auto -mt-sm h-2 w-3/5 rounded-full shadow-floor"
                />
              </div>
            </div>

            <div
              data-reveal="up"
              className="relative z-10 flex flex-col gap-lg border-t border-dashed border-cream pt-lg sm:flex-row sm:items-end sm:justify-between"
            >
              <div aria-live={pausado || emUso ? "polite" : "off"} className="flex min-w-0 flex-col gap-2xs">
                <p
                  key={`${atual.slug}-nome`}
                  className="hm-swap-text font-sans text-2xl font-semibold text-primary"
                >
                  {atual.nome}
                </p>
                <p
                  key={`${atual.slug}-resumo`}
                  style={{ "--d": "90ms" } as React.CSSProperties}
                  className="hm-swap-text type-body-sm text-secondary"
                >
                  {atual.resumo}
                </p>
                <Link href={`/produtos/${atual.slug}`} className={cn(LINK_TRACO, "mt-xs text-link hover:text-primary")}>
                  <span>
                    {textos.verFicha}
                    <span className="sr-only"> — {atual.nome}</span>
                  </span>
                  <Traco />
                </Link>
              </div>

              <div className="flex flex-col items-start gap-sm sm:items-end">
                <div role="group" aria-label="Escolher o produto em destaque" className="flex gap-xs">
                  {items.map((item, i) => {
                    const selecionado = i === ativo;
                    return (
                      <button
                        key={item.slug}
                        type="button"
                        aria-pressed={selecionado}
                        aria-label={`Destacar ${item.codigo} — ${item.nome}`}
                        onClick={() => setAtivo(i)}
                        className={cn(
                          "relative inline-flex min-h-10 min-w-10 items-center justify-center overflow-hidden rounded-md border px-sm tabular-nums transition-colors duration-300",
                          CAPS,
                          selecionado
                            ? "border-brand bg-brand text-on-brand"
                            : "border-default bg-page text-secondary hover:border-brand hover:bg-sky-soft hover:text-primary",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                        {selecionado && !parado && (
                          <span
                            key={ativo}
                            aria-hidden="true"
                            style={{ "--dur": `${DURACAO}ms` } as React.CSSProperties}
                            className="hm-progress absolute inset-x-0 bottom-0 h-0.5 bg-accent"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-xs">
                  <button
                    type="button"
                    onClick={() => mover(-1)}
                    aria-label="Produto anterior"
                    className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border border-default bg-page text-primary transition-colors hover:border-brand hover:bg-brand hover:text-on-brand"
                  >
                    <span aria-hidden="true">←</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => mover(1)}
                    aria-label="Próximo produto"
                    className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border border-default bg-page text-primary transition-colors hover:border-brand hover:bg-brand hover:text-on-brand"
                  >
                    <span aria-hidden="true">→</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={pausado}
                    onClick={() => setPausado((v) => !v)}
                    className={cn(
                      "inline-flex min-h-10 items-center justify-center rounded-md border border-default bg-page px-sm text-primary transition-colors hover:border-brand hover:bg-sky-soft",
                      CAPS,
                    )}
                  >
                    {pausado ? "Retomar" : "Pausar"}
                    <span className="sr-only"> a troca automática de produtos</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Painel direito em branco-gelo e azul institucional */}
          <div className="relative flex flex-col justify-between gap-xl overflow-hidden border-t border-dashed border-cream bg-linear-to-b from-sky to-page to-65% py-2xl text-primary lg:border-t-0 lg:py-3xl lg:pl-2xl">
            <div
              data-reveal="fade"
              className={cn("relative z-10 flex items-center justify-between gap-md text-secondary", CAPS)}
            >
              <span className="flex items-center gap-sm">
                <span aria-hidden="true" className="h-[3px] w-6 bg-accent" />
                <span className="text-brand">{painel.rotulo}</span>
              </span>
              <span data-reveal="line" aria-hidden="true" className="block h-px w-12 bg-link" />
            </div>

            <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-xl lg:flex-row lg:gap-2xl">
              <div className="lg:relative lg:h-[400px] lg:w-[6rem] lg:shrink-0">
                <h2
                  data-reveal="split"
                  className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,8vw,3rem)] leading-none font-extrabold tracking-tight whitespace-nowrap text-brand sm:text-[4rem] lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:-rotate-90 lg:text-[5rem]"
                >
                  <span className="sr-only">{painel.titulo}</span>
                  <SplitText texto={painel.titulo} />
                </h2>
              </div>

              <div className="flex w-full max-w-[400px] flex-col gap-lg">
                <div
                  data-reveal="diag"
                  className="hm-zoom-host relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-sky bg-subtle shadow-floor"
                >
                  <Image
                    src={painel.imagem.src}
                    alt={painel.imagem.alt}
                    fill
                    sizes="(min-width: 1024px) 400px, 90vw"
                    className="hm-unzoom hm-zoom object-cover"
                  />
                </div>

                <p
                  data-reveal="up"
                  style={{ "--d": "180ms" } as React.CSSProperties}
                  className="border-l-4 border-accent pl-lg type-body text-secondary"
                >
                  {painel.texto}
                </p>
              </div>
            </div>

            <div
              data-reveal="up"
              style={{ "--d": "140ms" } as React.CSSProperties}
              className="relative z-10 grid gap-sm border-t border-dashed border-cream pt-lg sm:grid-cols-2"
            >
              <Link
                href={painel.ctaCatalogo.href}
                className={cn(
                  "hm-btn inline-flex min-h-12 items-center justify-center rounded-md border border-brand bg-page px-md py-sm text-center text-brand [--btn-fill:var(--color-bg-brand)] [--btn-fill-text:var(--color-text-on-brand)]",
                  CAPS,
                )}
              >
                {painel.ctaCatalogo.label}
              </Link>
              <Link
                href={painel.ctaOrcamento.href}
                className={cn(
                  "hm-btn inline-flex min-h-12 items-center justify-center rounded-md border border-action bg-action px-md py-sm text-center text-on-brand [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-brand)]",
                  CAPS,
                )}
              >
                {painel.ctaOrcamento.label}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
