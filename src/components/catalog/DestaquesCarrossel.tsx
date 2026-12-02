"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { classeCondensada, TituloContraste } from "@/components/catalog/TituloContraste";
import { ProductCard } from "@/components/ProductCard";
import { Container } from "@/components/ui/Container";
import { getDestaques } from "@/content/destaques";
import { cn } from "@/lib/cn";

const destaques = getDestaques();

function Seta({ sentido }: { sentido: "anterior" | "proximo" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={sentido === "anterior" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
    </svg>
  );
}

/**
 * Carrossel "Destaques PRODUTOS": trilho de rolagem nativo (teclado, toque, trackpad),
 * com arraste pelo mouse e botões anterior/próximo. Cards em altura escalonada.
 */
export function DestaquesCarrossel() {
  const trilho = useRef<HTMLUListElement>(null);
  const arraste = useRef({ ativo: false, x: 0, scroll: 0, moveu: false });
  const [arrastando, setArrastando] = useState(false);

  if (destaques.length === 0) return null;

  const rolar = (dir: 1 | -1) => {
    const el = trilho.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.8), behavior: "smooth" });
  };

  const aoPressionar = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    arraste.current = { ativo: true, x: e.clientX, scroll: trilho.current?.scrollLeft ?? 0, moveu: false };
  };
  const aoMover = (e: PointerEvent<HTMLUListElement>) => {
    const a = arraste.current;
    if (!a.ativo || !trilho.current) return;
    const dx = e.clientX - a.x;
    if (!a.moveu && Math.abs(dx) > 5) {
      a.moveu = true;
      setArrastando(true);
    }
    if (a.moveu) trilho.current.scrollLeft = a.scroll - dx;
  };
  const aoSoltar = () => {
    arraste.current.ativo = false;
    setArrastando(false);
  };

  return (
    <section aria-labelledby="destaques-titulo" className="relative overflow-hidden brand-section-alt pt-2xl pb-xl lg:pt-3xl lg:pb-2xl">
      {/* Palavra gigante de fundo */}
      <span
        aria-hidden="true"
        className={cn(
          classeCondensada,
          "cat-giant absolute -top-2 left-1/2 z-0 -translate-x-1/2 text-[clamp(6rem,24vw,21rem)] text-brand/[0.07] uppercase",
        )}
      >
        Destaques
      </span>

      <Container className="relative z-10 flex flex-col gap-xl">
        <div className="flex flex-wrap items-end justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <p className="flex items-center gap-xs text-xs font-semibold tracking-[0.14em] text-brand uppercase">
              <span aria-hidden="true" className="h-[3px] w-6 rounded-full bg-accent" />
              Seleção AFFMOVEIS
            </p>
            <TituloContraste as="h2" id="destaques-titulo" pequeno="Destaques" grande="Produtos" />
          </div>
          <div className="flex items-center gap-xs">
            <button
              type="button"
              onClick={() => rolar(-1)}
              aria-label="Destaques anteriores"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-brand bg-page/80 text-brand transition-colors hover:bg-brand hover:text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Seta sentido="anterior" />
            </button>
            <button
              type="button"
              onClick={() => rolar(1)}
              aria-label="Próximos destaques"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-brand bg-page/80 text-brand transition-colors hover:bg-brand hover:text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Seta sentido="proximo" />
            </button>
            <Link
              href="/produtos/destaques"
              className="group inline-flex min-h-11 items-center gap-xs rounded-full border border-brand bg-page/80 py-2xs pr-2xs pl-md text-sm font-semibold tracking-[0.04em] text-brand-deep uppercase transition-colors hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Ver todos
              <span
                aria-hidden="true"
                className="inline-flex size-8 items-center justify-center rounded-full bg-action text-on-action transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </Container>

      <motion.div
        className="relative z-10 mt-lg"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        data-reveal=""
      >
        <ul
          ref={trilho}
          role="list"
          aria-label="Produtos em destaque"
          onPointerDown={aoPressionar}
          onPointerMove={aoMover}
          onPointerUp={aoSoltar}
          onPointerLeave={aoSoltar}
          onPointerCancel={aoSoltar}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            if (arraste.current.moveu) {
              e.preventDefault();
              e.stopPropagation();
              arraste.current.moveu = false;
            }
          }}
          className={cn(
            "flex gap-md overflow-x-auto px-md pb-lg [scrollbar-width:none] md:gap-lg md:px-xl xl:px-[max(4rem,calc((100vw_-_1312px)/2))] [&::-webkit-scrollbar]:hidden",
            arrastando ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-proximity scroll-px-md md:scroll-px-xl xl:scroll-px-[max(4rem,calc((100vw_-_1312px)/2))]",
          )}
        >
          {destaques.map((p, i) => (
            <li
              key={p.slug}
              className={cn(
                "w-[78vw] max-w-[320px] shrink-0 snap-start sm:w-[290px] lg:w-[310px]",
                i % 2 === 1 && "mt-10 lg:mt-14",
              )}
            >
              <ProductCard
                produto={p}
                index={i}
                headingLevel="h3"
                sizes="(min-width: 1024px) 310px, 78vw"
              />
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
