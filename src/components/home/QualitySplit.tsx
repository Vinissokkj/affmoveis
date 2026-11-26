"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  EditorialTitle,
  Eyebrow,
  Traco,
  type VitrineItem,
} from "@/components/home/EditorialTitle";
import { Container } from "@/components/ui/Container";
import type { homeEditorial } from "@/content/home";
import { cn } from "@/lib/cn";

function IconePilar({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      {id === "estrutura" && (
        <>
          <path d="M4 7h16M4 17h16M7 7v10M17 7v10" />
          <rect x="9" y="10" width="6" height="4" rx="0.5" />
        </>
      )}
      {id === "pintura" && (
        <>
          <path d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4z" />
          <path d="M9.5 12.2l1.8 1.8 3.4-3.6" />
        </>
      )}
      {id === "tamanhos" && (
        <>
          <circle cx="12" cy="7" r="2.5" />
          <path d="M7 20v-6a2 2 0 012-2h6a2 2 0 012 2v6M5 17h14" />
        </>
      )}
    </svg>
  );
}

/**
 * Cena 06 — Qualidade em tela dividida 100% clara (Branco Puro & Azul) com grade tracejada.
 */
export function QualitySplit({
  produtos,
  textos,
}: {
  produtos: VitrineItem[];
  textos: typeof homeEditorial.qualidade;
}) {
  const [pilarAtivo, setPilarAtivo] = useState(0);
  const [produtoAtivo, setProdutoAtivo] = useState(0);
  const produto = produtos[produtoAtivo] ?? produtos[0];

  const escolherPilar = (i: number) => {
    setPilarAtivo(i);
    if (produtos.length > 1) setProdutoAtivo(i % produtos.length);
  };

  return (
    <section
      id="qualidade"
      data-tone="light"
      aria-labelledby="qualidade-titulo"
      className="border-b border-dashed border-cream bg-gradient-to-b from-sky-soft to-sky text-primary"
    >
      <Container className="lg:border-x lg:border-dashed lg:border-cream">
        <div className="grid lg:grid-cols-2 lg:divide-x lg:divide-dashed lg:divide-cream">
          {/* Painel esquerdo: manifesto e pilares */}
          <div className="relative flex flex-col justify-between gap-2xl overflow-hidden py-3xl text-primary lg:py-4xl lg:pr-2xl">
            <div className="relative z-10 flex max-w-[560px] flex-col gap-lg">
              <Eyebrow>{textos.eyebrow}</Eyebrow>
              <EditorialTitle
                id="qualidade-titulo"
                titulo={textos.titulo}
                className="text-primary"
                italicClassName="text-primary"
              />
              <p className="type-body-lg text-secondary">
                {textos.texto}
              </p>
            </div>

            <ul className="relative z-10 flex max-w-[560px] flex-col gap-sm">
              {textos.pilares.map((pilar, i) => {
                const aberto = i === pilarAtivo;
                return (
                  <li key={pilar.id}>
                    <div
                      className={cn(
                        "rounded-lg border transition-all duration-300",
                        aberto
                          ? "border-brand bg-sky-soft shadow-card-blue"
                          : "border-default bg-page hover:border-brand hover:bg-sky-soft",
                      )}
                    >
                      <button
                        type="button"
                        aria-expanded={aberto}
                        aria-controls={`pilar-${pilar.id}`}
                        onClick={() => escolherPilar(i)}
                        className="flex min-h-11 w-full cursor-pointer items-start gap-md rounded-lg p-md text-left sm:p-lg"
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-md border transition-colors duration-300",
                            aberto
                              ? "border-brand bg-brand text-on-brand"
                              : "border-sky bg-sky-soft text-brand",
                          )}
                        >
                          <IconePilar id={pilar.id} />
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col gap-2xs">
                          <span className="flex items-center justify-between gap-sm">
                            <span className="type-body-strong text-primary">{pilar.titulo}</span>
                            {aberto && (
                              <span aria-hidden="true" className="h-[3px] w-6 shrink-0 bg-accent" />
                            )}
                          </span>
                          <span className="type-body-sm text-secondary">{pilar.resumo}</span>
                        </span>
                      </button>
                      <div
                        id={`pilar-${pilar.id}`}
                        data-open={aberto ? "" : undefined}
                        inert={!aberto}
                        className="hm-collapse"
                      >
                        <div>
                          <div className="-mt-xs px-md pb-md sm:-mt-sm sm:px-lg sm:pb-lg">
                            <p className="border-t border-default pt-xs type-body-sm text-primary sm:ml-14">
                              {pilar.detalhe}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="relative z-10">
              <Link
                href={textos.link.href}
                className="group inline-flex min-h-11 items-center gap-sm text-sm font-semibold text-primary transition-colors hover:text-link"
              >
                <span>{textos.link.label}</span>
                <Traco />
              </Link>
            </div>
          </div>

          {/* Lado direito: foto de detalhe emoldurada + vitrine integrada */}
          <div className="flex flex-col justify-between gap-xl border-t border-dashed border-cream py-3xl text-primary lg:border-t-0 lg:py-4xl lg:pl-2xl">
            <div className="overflow-hidden rounded-lg border border-sky bg-subtle shadow-floor">
              <div className="relative aspect-[16/9] overflow-hidden bg-subtle">
                <Image
                  src={textos.macro.imagem.src}
                  alt={textos.macro.imagem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="hm-zoom object-cover"
                />
              </div>
            </div>

            {produto && (
              <div className="rounded-lg border border-sky bg-linear-to-b from-sky-soft to-page p-lg shadow-floor sm:p-xl">
                <div className="flex flex-wrap items-center justify-between gap-sm border-b border-default pb-md">
                  <div key={produto.slug} aria-live="polite" className="hm-swap-text">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-secondary">
                      {textos.vitrine.rotulo}
                    </p>
                    <h3 className="mt-2xs font-sans text-xl font-semibold text-primary">
                      {produto.codigo} — {produto.nome}
                    </h3>
                  </div>

                  {produtos.length > 1 && (
                    <div
                      role="group"
                      aria-label="Escolher o modelo em destaque"
                      className="flex flex-wrap gap-xs"
                    >
                      {produtos.map((p, i) => {
                        const selecionado = i === produtoAtivo;
                        return (
                          <button
                            key={p.slug}
                            type="button"
                            aria-pressed={selecionado}
                            aria-label={`${p.codigo} — ${p.nome}`}
                            onClick={() => setProdutoAtivo(i)}
                            className={cn(
                              "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border px-sm text-sm font-semibold tabular-nums transition-colors duration-300",
                              selecionado
                                ? "border-brand bg-brand text-on-brand"
                                : "border-default bg-page text-primary hover:border-brand hover:bg-sky-soft",
                            )}
                          >
                            {p.codigo}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="grid items-center gap-lg pt-lg sm:grid-cols-[1.1fr_0.9fr]">
                  <div className="product-stage relative flex h-56 items-center justify-center rounded-md sm:h-60">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 h-2 w-36 rounded-full shadow-floor"
                    />
                    <div key={produto.slug} className="hm-swap relative size-full mix-blend-multiply">
                      <Image
                        src={produto.src}
                        alt={produto.alt}
                        fill
                        sizes="(max-width: 640px) 80vw, 25vw"
                        className="product-float-shadow object-contain p-sm"
                      />
                    </div>
                  </div>

                  <div key={produto.slug} className="hm-swap-text flex flex-col gap-md">
                    <p className="type-body-sm text-secondary">{produto.resumo}</p>
                    <div className="flex flex-wrap items-center gap-md">
                      <Link
                        href={`/produtos/${produto.slug}`}
                        className="hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-transparent bg-action px-md py-xs text-sm font-semibold text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action)]"
                      >
                        <span>
                          {textos.vitrine.verItem}
                          <span className="sr-only"> — {produto.nome}</span>
                        </span>
                      </Link>
                      <Link
                        href="/produtos"
                        className="inline-flex min-h-11 items-center text-sm font-semibold text-link underline underline-offset-4 hover:text-primary"
                      >
                        {textos.vitrine.verCatalogo}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
