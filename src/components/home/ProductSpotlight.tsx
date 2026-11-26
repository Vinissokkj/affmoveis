"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Traco, type VitrineItem } from "@/components/home/EditorialTitle";
import { Container } from "@/components/ui/Container";
import type { homeEditorial } from "@/content/home";
import { cn } from "@/lib/cn";

/**
 * Cena 02 — Tela dividida em grade arquitetônica tracejada (100% Tema Claro Branco & Azul):
 * à esquerda, o palco claro com a peça em foco; à direita, o painel institucional com foto e apresentação.
 */
export function ProductSpotlight({
  items,
  textos,
}: {
  items: VitrineItem[];
  textos: typeof homeEditorial.apresentacao;
}) {
  const [ativo, setAtivo] = useState(0);
  const atual = items[ativo] ?? items[0];

  const mover = (passo: number) => setAtivo((a) => (a + passo + items.length) % items.length);
  const { painel } = textos;

  return (
    <section
      id="apresentacao"
      data-tone="light"
      aria-label="Produtos em destaque"
      className="brand-section-alt border-b border-dashed border-cream text-primary"
    >
      <Container className="lg:border-x lg:border-dashed lg:border-cream">
        <div className="grid lg:min-h-[720px] lg:grid-cols-2 lg:divide-x lg:divide-dashed lg:divide-cream">
          {/* Palco claro com a peça em foco */}
          <div className="relative flex flex-col justify-between gap-xl overflow-hidden bg-gradient-to-b from-page to-info py-2xl lg:py-3xl lg:pr-2xl">
            <div className="relative z-10 flex items-center justify-between gap-md">
              <p className="flex flex-wrap items-center gap-sm text-xs font-semibold uppercase tracking-[0.06em] text-secondary">
                <span>{textos.eyebrow}</span>
                <span
                  key={atual.slug}
                  className="hm-swap-text inline-flex rounded-sm bg-sky-soft px-xs py-0.5 tabular-nums text-brand-deep"
                >
                  {atual.codigo}
                </span>
              </p>
              <span aria-hidden="true" className="block h-px w-12 bg-link" />
            </div>

            {/* Produto em destaque */}
            <div className="relative my-md flex flex-1 items-center justify-center">
              <div className="relative z-10 w-full max-w-[440px] mix-blend-multiply">
                <div key={atual.slug} className="hm-swap relative aspect-[4/3] w-full">
                  <Image
                    src={atual.src}
                    alt={atual.alt}
                    fill
                    sizes="(min-width: 1024px) 440px, 90vw"
                    className="product-float-shadow object-contain"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="mx-auto -mt-sm h-2 w-3/5 rounded-full shadow-floor"
                />
              </div>
            </div>

            <div className="relative z-10 flex flex-col gap-lg border-t border-dashed border-cream pt-lg sm:flex-row sm:items-end sm:justify-between">
              <div aria-live="polite" className="flex min-w-0 flex-col gap-2xs">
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
                <Link
                  href={`/produtos/${atual.slug}`}
                  className="group mt-xs inline-flex min-h-11 items-center gap-sm text-sm font-semibold text-link transition-colors hover:text-primary"
                >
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
                          "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border px-sm text-sm font-semibold tabular-nums transition-colors duration-300",
                          selecionado
                            ? "border-brand bg-brand text-on-brand"
                            : "border-default bg-page text-secondary hover:border-brand hover:bg-sky-soft hover:text-primary",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-xs">
                  <button
                    type="button"
                    onClick={() => mover(-1)}
                    aria-label="Produto anterior"
                    className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-default bg-page text-primary transition-colors hover:border-brand hover:bg-brand hover:text-on-brand"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="size-4"
                    >
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => mover(1)}
                    aria-label="Próximo produto"
                    className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-default bg-page text-primary transition-colors hover:border-brand hover:bg-brand hover:text-on-brand"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="size-4"
                    >
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Painel direito em branco-gelo e azul institucional */}
          <div className="relative flex flex-col justify-between gap-xl overflow-hidden border-t border-dashed border-cream bg-linear-to-b from-sky to-page to-65% py-2xl text-primary lg:border-t-0 lg:py-3xl lg:pl-2xl">
            <div className="relative z-10 flex items-center justify-between gap-md text-xs font-semibold uppercase tracking-[0.06em] text-secondary">
              <span className="flex items-center gap-sm">
                <span aria-hidden="true" className="h-[3px] w-6 bg-accent" />
                <span className="text-brand">{painel.rotulo}</span>
              </span>
              <span aria-hidden="true" className="block h-px w-12 bg-link" />
            </div>

            <div className="relative z-10 flex flex-1 flex-col justify-center gap-lg">
              <h2 className="type-display text-brand-deep">{painel.titulo}</h2>

              <div className="hm-zoom-host relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-sky bg-subtle shadow-floor">
                <Image
                  src={painel.imagem.src}
                  alt={painel.imagem.alt}
                  fill
                  sizes="(min-width: 1024px) 520px, 90vw"
                  className="hm-zoom object-cover"
                />
              </div>

              <p className="border-l-4 border-accent pl-lg type-body-lg text-secondary">
                {painel.texto}
              </p>
            </div>

            <div className="relative z-10 grid gap-sm border-t border-dashed border-cream pt-lg sm:grid-cols-2">
              <Link
                href={painel.ctaCatalogo.href}
                className="hm-btn inline-flex min-h-12 items-center justify-center rounded-md border border-brand bg-page px-md py-sm text-center text-sm font-semibold text-brand [--btn-fill:var(--color-bg-brand)] [--btn-fill-text:var(--color-text-on-brand)]"
              >
                {painel.ctaCatalogo.label}
              </Link>
              <Link
                href={painel.ctaOrcamento.href}
                className="hm-btn inline-flex min-h-12 items-center justify-center rounded-md border border-transparent bg-action px-md py-sm text-center text-sm font-semibold text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action)]"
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
