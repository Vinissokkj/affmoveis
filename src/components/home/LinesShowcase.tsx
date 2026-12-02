"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { type KeyboardEvent, useRef, useState } from "react";
import {
  Eyebrow,
  Traco,
  type VitrineItem,
} from "@/components/home/EditorialTitle";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import type { homeEditorial } from "@/content/home";
import { cn } from "@/lib/cn";

export type AbaLinha = {
  id: string;
  titulo: string;
  frase: string;
  href: string;
  produtos: VitrineItem[];
};

/**
 * Cena 04 — Linhas de produto em tema 100% claro (Branco & Azul) com grade tracejada arquitetônica.
 */
export function LinesShowcase({
  abas,
  textos,
}: {
  abas: AbaLinha[];
  textos: typeof homeEditorial.linhas;
}) {
  const [abaAtiva, setAbaAtiva] = useState(0);
  const [modelo, setModelo] = useState(0);
  const aba = abas[abaAtiva] ?? abas[0];
  const produto = aba.produtos[modelo] ?? aba.produtos[0];

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduzir = useReducedMotion();

  const trocarAba = (i: number) => {
    setAbaAtiva(i);
    setModelo(0);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let proximo: number | null = null;
    if (e.key === "ArrowRight") {
      proximo = (index + 1) % abas.length;
    } else if (e.key === "ArrowLeft") {
      proximo = (index - 1 + abas.length) % abas.length;
    } else if (e.key === "Home") {
      proximo = 0;
    } else if (e.key === "End") {
      proximo = abas.length - 1;
    }
    if (proximo !== null) {
      e.preventDefault();
      trocarAba(proximo);
      tabRefs.current[proximo]?.focus();
    }
  };

  return (
    <section
      id="linhas"
      data-tone="light"
      aria-labelledby="linhas-titulo"
      className="relative overflow-hidden border-b border-dashed border-cream bg-gradient-to-b from-sky-soft via-page to-sky-soft text-primary"
    >
      <Container className="relative flex flex-col gap-2xl py-3xl lg:border-x lg:border-dashed lg:border-cream lg:py-4xl">
        <Reveal className="flex flex-col gap-sm">
          <Eyebrow>{textos.eyebrow}</Eyebrow>
          <h2 id="linhas-titulo" className="type-display max-w-[900px] text-primary">
            {textos.titulo}
          </h2>
        </Reveal>

        {/* Abas ARIA */}
        <div className="border-b border-default">
          <div
            role="tablist"
            aria-label="Linhas de mobiliário"
            className="relative -mb-px flex flex-wrap gap-x-md gap-y-xs lg:flex-nowrap lg:gap-xl"
          >
            {abas.map((t, i) => {
              const selecionada = i === abaAtiva;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`linha-tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selecionada}
                  aria-controls={`linha-panel-${t.id}`}
                  tabIndex={selecionada ? 0 : -1}
                  onClick={() => trocarAba(i)}
                  onKeyDown={(e) => handleTabKeyDown(e, i)}
                  className={cn(
                    "relative min-h-11 shrink-0 cursor-pointer px-xs pb-sm text-sm font-semibold whitespace-nowrap transition-colors duration-300 hover:bg-sky-soft",
                    selecionada ? "text-brand" : "text-secondary hover:text-primary",
                  )}
                >
                  {t.titulo}
                  {selecionada && (
                    <motion.span
                      layoutId="linhas-tinta"
                      aria-hidden="true"
                      transition={reduzir ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`linha-panel-${aba.id}`}
          role="tabpanel"
          aria-labelledby={`linha-tab-${aba.id}`}
          className="grid items-center gap-2xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream"
        >
          {/* Coluna editorial */}
          <div className="flex flex-col gap-xl lg:col-span-5 lg:pr-2xl">
            <div key={aba.id} className="flex flex-col gap-xs">
              <p className="hm-swap-text text-xs font-semibold uppercase tracking-[0.06em] text-link">
                {aba.titulo}
              </p>
              <p
                style={{ "--d": "70ms" } as React.CSSProperties}
                className="hm-swap-text font-sans text-2xl leading-snug font-semibold text-primary sm:text-3xl"
              >
                {aba.frase}
              </p>
            </div>

            <div className="flex flex-col gap-xs">
              <span
                id="linhas-modelos"
                className="text-xs font-semibold uppercase tracking-[0.06em] text-secondary"
              >
                {textos.selecionar}
              </span>
              <div
                key={aba.id}
                role="group"
                aria-labelledby="linhas-modelos"
                className="flex flex-col gap-xs"
              >
                {aba.produtos.map((p, i) => {
                  const selecionado = i === modelo;
                  return (
                    <button
                      key={p.slug}
                      type="button"
                      aria-pressed={selecionado}
                      onClick={() => setModelo(i)}
                      style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
                      className={cn(
                        "hm-swap-text flex min-h-11 cursor-pointer items-center justify-between gap-md rounded-md border px-md py-sm text-left transition-colors duration-300",
                        selecionado
                          ? "border-brand bg-brand text-on-brand"
                          : "border-default bg-page text-primary hover:border-brand hover:bg-sky-soft",
                      )}
                    >
                      <span className="type-body-sm font-semibold">{p.nome}</span>
                      <span
                        className={cn(
                          "shrink-0 text-xs font-semibold uppercase tracking-[0.06em] tabular-nums",
                          selecionado ? "text-accent" : "text-link",
                        )}
                      >
                        {p.codigo}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Palco integrado limpo */}
          <div className="flex flex-col gap-lg lg:col-span-7 lg:pl-2xl">
            <div className="overflow-hidden rounded-lg border border-default bg-page shadow-floor">
              <div className="product-stage relative aspect-[4/3] w-full overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={produto.slug}
                    className="absolute inset-0 mix-blend-multiply"
                    initial={reduzir ? false : { opacity: 0, x: 60, scale: 0.92, filter: "blur(8px)" }}
                    animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
                    exit={reduzir ? undefined : { opacity: 0, x: -60, scale: 0.96, filter: "blur(6px)" }}
                    transition={{ type: "spring", stiffness: 130, damping: 20 }}
                  >
                    <Image
                      src={produto.src}
                      alt={produto.alt}
                      fill
                      sizes="(min-width: 1024px) 680px, 100vw"
                      className="product-float-shadow object-contain p-md sm:p-lg"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div
                aria-live="polite"
                className="flex flex-col gap-sm border-t border-default bg-page p-lg sm:flex-row sm:items-center sm:justify-between"
              >
                <div key={produto.slug} className="hm-swap-text">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] tabular-nums text-link">
                    COD. {produto.codigo}
                  </p>
                  <h3 className="font-sans text-xl font-semibold text-primary">
                    {produto.nome}
                  </h3>
                </div>
                <Link
                  href={`/produtos/${produto.slug}`}
                  className="hm-btn inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-transparent bg-action px-lg py-sm text-sm font-semibold text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action)]"
                >
                  {textos.verFicha}
                  <span className="sr-only"> — {produto.nome}</span>
                </Link>
              </div>
            </div>

            <div className="flex justify-end">
              <Link
                href={aba.href}
                className="group inline-flex min-h-11 items-center gap-sm text-sm font-semibold text-primary transition-colors hover:text-link"
              >
                <span>
                  {textos.verLinha}
                  <span className="sr-only"> — {aba.titulo}</span>
                </span>
                <Traco />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
