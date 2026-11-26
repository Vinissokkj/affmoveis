"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  CAPS,
  Eyebrow,
  LINK_TRACO,
  Traco,
  type VitrineItem,
} from "@/components/home/EditorialTitle";
import { SplitText } from "@/components/home/SplitText";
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

const ICONES: Record<string, React.ReactNode> = {
  tubo: <path d="M4 7h16M4 17h16M7 7v10M17 7v10" />,
  pintura: <path d="M12 3l7 4v5c0 5-3.5 8.5-7 9-3.5-.5-7-4-7-9V7l7-4z" />,
  industria: <path d="M3 20h18M5 20V9l5 3V9l5 3V6l4 2v12" />,
  atas: <path d="M7 3h8l4 4v14H7V3zM15 3v4h4M10 12h6M10 16h4" />,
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

  const listaRef = useRef<HTMLDivElement>(null);
  const tintaRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const posicionar = () => {
      const lista = listaRef.current;
      const tinta = tintaRef.current;
      const botao = lista?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!lista || !tinta || !botao) return;
      tinta.style.width = `${botao.offsetWidth}px`;
      tinta.style.transform = `translate3d(${botao.offsetLeft}px, 0, 0)`;
    };
    posicionar();
    window.addEventListener("resize", posicionar);
    document.fonts?.ready.then(posicionar).catch(() => {});

    const lista = listaRef.current;
    const ro =
      lista && typeof ResizeObserver !== "undefined" ? new ResizeObserver(posicionar) : null;
    if (ro && lista) ro.observe(lista);

    return () => {
      window.removeEventListener("resize", posicionar);
      ro?.disconnect();
    };
  }, [abaAtiva]);

  const trocarAba = (i: number) => {
    setAbaAtiva(i);
    setModelo(0);
  };

  return (
    <section
      id="linhas"
      data-tone="light"
      aria-labelledby="linhas-titulo"
      className="relative overflow-hidden border-b border-dashed border-cream bg-gradient-to-b from-page to-sky-soft text-primary"
    >
      <Container className="relative flex flex-col gap-2xl py-3xl lg:border-x lg:border-dashed lg:border-cream lg:py-4xl">
        <div className="flex flex-col gap-sm">
          <Eyebrow numero="04">{textos.eyebrow}</Eyebrow>
          <h2
            id="linhas-titulo"
            data-reveal="split"
            className="type-display max-w-[900px] text-primary"
          >
            <span className="sr-only">{textos.titulo}</span>
            <SplitText texto={textos.titulo} />
          </h2>
        </div>

        {/* Abas */}
        <div data-reveal="up" className="border-b border-default">
          <div
            ref={listaRef}
            role="group"
            aria-label="Linhas de mobiliário"
            className="relative -mb-px flex flex-wrap gap-x-md gap-y-xs lg:flex-nowrap lg:gap-xl"
          >
            {abas.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={i === abaAtiva}
                onClick={() => trocarAba(i)}
                className={cn(
                  "min-h-11 shrink-0 border-b-2 px-xs pb-sm whitespace-nowrap transition-colors duration-300 hover:bg-sky-soft lg:border-b-0",
                  CAPS,
                  i === abaAtiva
                    ? "border-brand text-brand"
                    : "border-transparent text-secondary hover:text-primary",
                )}
              >
                {t.titulo}
              </button>
            ))}
            <span
              ref={tintaRef}
              aria-hidden="true"
              className="hm-tab-ink pointer-events-none absolute bottom-0 left-0 hidden h-[3px] w-0 bg-accent lg:block"
            />
          </div>
        </div>

        <div className="grid items-center gap-2xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream">
          {/* Coluna editorial */}
          <div className="flex flex-col gap-xl lg:col-span-5 lg:pr-2xl">
            <div key={aba.id} className="flex flex-col gap-xs">
              <p className={cn("hm-swap-text text-link", CAPS)}>{aba.titulo}</p>
              <p
                style={{ "--d": "70ms" } as React.CSSProperties}
                className="hm-swap-text font-sans text-2xl leading-snug font-semibold text-primary sm:text-3xl"
              >
                {aba.frase}
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-sm sm:grid-cols-2">
              {textos.selos.map((selo, i) => (
                <li
                  key={selo.id}
                  data-reveal="up"
                  style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
                  className="flex items-center gap-sm rounded-md border border-sky bg-sky-soft p-sm"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-brand text-on-brand">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-4"
                    >
                      {ICONES[selo.id]}
                    </svg>
                  </span>
                  <span className="flex flex-col">
                    <span className="type-body-sm font-semibold text-primary">{selo.titulo}</span>
                    <span className="type-caption text-secondary">{selo.detalhe}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div data-reveal="up" className="flex flex-col gap-xs">
              <span id="linhas-modelos" className={cn("text-secondary", CAPS)}>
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
                        "hm-swap-text flex min-h-11 items-center justify-between gap-md rounded-md border px-md py-sm text-left transition-colors duration-300",
                        selecionado
                          ? "border-brand bg-brand text-on-brand"
                          : "border-default bg-page text-primary hover:border-brand hover:bg-sky-soft",
                      )}
                    >
                      <span className="type-body-sm font-semibold">{p.nome}</span>
                      <span
                        className={cn(
                          "shrink-0",
                          CAPS,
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

          {/* Palco integrado claro */}
          <div className="flex flex-col gap-lg lg:col-span-7 lg:pl-2xl">
            <div data-reveal="diag" className="overflow-hidden rounded-lg border border-sky bg-linear-to-br from-sky to-sky-strong p-xs shadow-floor sm:p-sm">
              <div className="relative flex flex-col rounded-md bg-page p-lg sm:p-xl">
                <div className="product-stage relative aspect-[4/3] w-full overflow-hidden rounded-md">
                  <div key={produto.slug} className="hm-swap absolute inset-0 mix-blend-multiply">
                    <Image
                      src={produto.src}
                      alt={produto.alt}
                      fill
                      sizes="(min-width: 1024px) 680px, 100vw"
                      className="product-float-shadow object-contain p-sm"
                    />
                  </div>
                </div>
                <div
                  aria-live="polite"
                  className="mt-lg flex flex-col gap-sm rounded-md border border-sky bg-page p-md sm:flex-row sm:items-center sm:justify-between"
                >
                  <div key={produto.slug} className="hm-swap-text">
                    <p className={cn("text-link", CAPS)}>COD. {produto.codigo}</p>
                    <h3 className="font-sans text-xl font-semibold text-primary">
                      {produto.nome}
                    </h3>
                  </div>
                  <Link
                    href={`/produtos/${produto.slug}`}
                    className={cn(
                      "hm-btn inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-action bg-action px-lg py-sm text-on-brand [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-brand)]",
                      CAPS,
                    )}
                  >
                    {textos.verFicha}
                    <span className="sr-only"> — {produto.nome}</span>
                  </Link>
                </div>
              </div>
            </div>

            <div data-reveal="fade" className="flex justify-end">
              <Link href={aba.href} className={cn(LINK_TRACO, "text-primary hover:text-link")}>
                <span>
                  {textos.verLinha}
                  <span className="sr-only"> — {aba.titulo}</span>
                </span>
                <Traco />
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
