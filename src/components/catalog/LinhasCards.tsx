"use client";

import { motion } from "motion/react";
import Image from "next/image";
import type { MouseEvent } from "react";
import { TituloContraste } from "@/components/catalog/TituloContraste";
import { Container } from "@/components/ui/Container";
import { linhas, produtos } from "@/content/products";
import { cn } from "@/lib/cn";

/** Recortes com transparência (Home) para as linhas que têm; as demais usam a foto do primeiro modelo. */
const RECORTES: Record<string, string> = {
  infantil: "/images/home/destaque-aff08.webp",
  "conjunto-escolar": "/images/home/destaque-aff05.webp",
  "cadeira-frontal": "/images/home/hero-aff03-catalogo.webp",
  "cadeira-universitaria": "/images/home/hero-aff18-frente.webp",
  "professor-e-armario": "/images/linhas/linha-professor-e-armario.webp",
  refeitorio: "/images/linhas/linha-refeitorio.webp",
  escritorio: "/images/linhas/linha-escritorio.webp",
};

const GRADIENTES = ["linha-g0", "linha-g1", "linha-g2", "linha-g3"] as const;

const itens = linhas.map((l, i) => {
  const lista = produtos.filter((p) => p.linha === l.slug);
  const recorte = RECORTES[l.slug];
  const foto = lista.find((p) => p.imagem && !p.imagem.ambientada)?.imagem;
  return {
    ...l,
    total: lista.length,
    src: recorte ?? foto?.src,
    alt: foto?.alt ?? "",
    recorte: Boolean(recorte),
    gradiente: GRADIENTES[i % GRADIENTES.length],
  };
});

/** "as LINHAS": cards grandes em degradê que aplicam o filtro da linha no catálogo e rolam até a grade. */
export function LinhasCards({
  categoria,
  onEscolher,
}: {
  categoria: string | null;
  onEscolher: (slug: string) => void;
}) {
  return (
    <section aria-labelledby="linhas-titulo" className="relative overflow-hidden brand-page py-2xl lg:py-3xl">
      <Container className="flex flex-col gap-xl">
        <div className="flex flex-wrap items-end justify-between gap-md">
          <TituloContraste as="h2" id="linhas-titulo" pequeno="as" grande="Linhas" />
          <p className="max-w-[26rem] type-body text-secondary">
            Do maternal ao universitário: escolha uma linha e veja os modelos logo abaixo.
          </p>
        </div>

        <ul role="list" className="grid grid-cols-1 gap-x-md gap-y-2xl pt-xl sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-lg">
          {itens.map((l, i) => (
            <motion.li
              key={l.slug}
              data-reveal=""
              className={cn("relative", i === 0 && "lg:col-span-2")}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 22 } }}
            >
              <a
                href={`/produtos?categoria=${l.slug}`}
                aria-current={categoria === l.slug ? "true" : undefined}
                onClick={(e: MouseEvent<HTMLAnchorElement>) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onEscolher(l.slug);
                }}
                className="group relative block h-full min-h-[230px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 rounded-[28px] shadow-[var(--shadow-card-blue)] transition-shadow duration-300 group-hover:shadow-[0_28px_44px_-16px_rgb(21_82_194/0.55)]",
                    l.gradiente,
                    categoria === l.slug && "ring-4 ring-accent",
                  )}
                />
                <span aria-hidden="true" className="absolute top-md left-md h-[3px] w-8 rounded-full bg-accent" />
                {l.src &&
                  (l.recorte ? (
                    <Image
                      src={l.src}
                      alt=""
                      width={420}
                      height={420}
                      sizes={i === 0 ? "(min-width: 1024px) 380px, 70vw" : "(min-width: 1024px) 240px, 50vw"}
                      draggable={false}
                      className={cn(
                        "pointer-events-none absolute right-0 -top-10 z-0 object-contain object-right drop-shadow-[0_18px_18px_rgb(9_30_52/0.35)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105 group-hover:-rotate-2",
                        i === 0 ? "h-[78%] w-[54%]" : "h-[66%] w-[42%]",
                      )}
                    />
                  ) : (
                    <span className="pointer-events-none absolute -top-8 right-md block aspect-square w-[40%] max-w-[170px] overflow-hidden rounded-2xl border border-sky bg-sky-soft shadow-[var(--shadow-card-blue)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-2">
                      <Image
                        src={l.src}
                        alt=""
                        fill
                        sizes="170px"
                        draggable={false}
                        className="mix-blend-multiply object-contain p-2xs"
                      />
                    </span>
                  ))}
                <span className={cn("relative z-10 flex h-full min-h-[230px] flex-col justify-end gap-xs p-lg text-on-brand", i === 0 ? "pr-[38%]" : "pr-[42%]")}>
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase tabular-nums opacity-90">
                    {String(i + 1).padStart(2, "0")} · {l.total} {l.total === 1 ? "produto" : "produtos"}
                  </span>
                  <span className="font-sans text-xl leading-tight font-extrabold sm:text-2xl">{l.nome}</span>
                  <span className="inline-flex items-center gap-xs text-sm font-semibold">
                    Ver modelos
                    <span
                      aria-hidden="true"
                      className="inline-flex size-7 items-center justify-center rounded-full bg-action transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </span>
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
