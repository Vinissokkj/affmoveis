"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import type { homeEditorial } from "@/content/home";
import { cn } from "@/lib/cn";

type Textos = typeof homeEditorial.hero;

/** Posição de cada cadeira no palco do desktop (a primeira fica à frente). */
const POSICAO_DESKTOP = [
  "lg:right-0 lg:bottom-0 lg:z-10 lg:w-[62%]",
  "lg:left-0 lg:bottom-[9%] lg:w-[56%]",
];

const INTERVALO_MS = 4500;

/**
 * Duas cadeiras em destaque no hero. No desktop ficam lado a lado, com profundidade.
 * No celular alternam sozinhas (crossfade), pausam no hover/foco e não giram com movimento reduzido.
 */
export function HeroChairs({ cadeiras, rotulo, ver }: { cadeiras: Textos["cadeiras"]; rotulo: string; ver: string }) {
  const [ativo, setAtivo] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (pausado) return;
    const celular = window.matchMedia("(max-width: 1023.98px)");
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!celular.matches || reduzido.matches) return;
    const id = window.setInterval(() => setAtivo((a) => (a + 1) % cadeiras.length), INTERVALO_MS);
    return () => window.clearInterval(id);
  }, [pausado, ativo, cadeiras.length]);

  return (
    <div
      role="group"
      aria-label={rotulo}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPausado(false);
      }}
      className="relative h-full w-full lg:aspect-[5/4] lg:h-auto lg:max-h-full lg:max-w-full"
    >
      {cadeiras.map((c, i) => (
        <div
          key={c.codigo}
          data-ativo={i === ativo}
          className={cn(
            "brand-hero-slide absolute inset-0 flex items-start justify-center lg:inset-auto lg:block",
            POSICAO_DESKTOP[i],
          )}
        >
          <div
            data-fase={i}
            style={{ aspectRatio: c.proporcao } as CSSProperties}
            className="brand-hero-chair relative h-[84%] max-w-full lg:h-auto lg:w-full"
          >
            <span aria-hidden="true" className="brand-hero-floor" />
            <Image
              src={c.src}
              alt={c.alt}
              fill
              preload={i === 0}
              sizes="(min-width: 1024px) 28vw, 70vw"
              className="object-contain object-bottom"
            />
          </div>
          <Link
            href={c.href}
            aria-label={`${ver} ${c.codigo}: ${c.nome}`}
            className="brand-hero-tag"
          >
            <span aria-hidden="true" className="lg:hidden">{ver}</span>
            <span aria-hidden="true" className="hidden lg:inline">{c.codigo}</span>
          </Link>
        </div>
      ))}

      <div className="absolute bottom-0 left-0 flex gap-sm lg:hidden">
        {cadeiras.map((c, i) => (
          <button
            key={c.codigo}
            type="button"
            aria-pressed={i === ativo}
            aria-label={`Mostrar ${c.codigo}`}
            onClick={() => setAtivo(i)}
            className="brand-hero-dot"
          >
            {c.codigo}
          </button>
        ))}
      </div>
    </div>
  );
}
