import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { homeEditorial } from "@/content/home";

type Textos = typeof homeEditorial.hero;

/** Posição de cada cadeira no palco (a primeira fica à frente, a segunda atrás e mais alta). */
const POSICAO = ["right-0 bottom-0 z-10 w-[56%] lg:w-[62%]", "left-0 bottom-[9%] w-[52%] lg:w-[56%]"];

/** Duas cadeiras em destaque no hero, sempre lado a lado e com profundidade, em qualquer largura. */
export function HeroChairs({ cadeiras, rotulo, ver }: { cadeiras: Textos["cadeiras"]; rotulo: string; ver: string }) {
  return (
    <div role="group" aria-label={rotulo} className="relative aspect-[5/4] w-full max-w-[34rem] lg:max-h-full lg:max-w-full">
      {cadeiras.map((c, i) => (
        <div key={c.codigo} className={`brand-hero-slide absolute ${POSICAO[i]}`}>
          <div data-fase={i} style={{ aspectRatio: c.proporcao } as CSSProperties} className="brand-hero-chair relative w-full">
            <span aria-hidden="true" className="brand-hero-floor" />
            <Image
              src={c.src}
              alt={c.alt}
              fill
              preload={i === 0}
              sizes="(min-width: 1024px) 32vw, 50vw"
              className="object-contain object-bottom"
            />
          </div>
          <Link href={c.href} aria-label={`${ver} ${c.codigo}: ${c.nome}`} className="brand-hero-tag">
            <span aria-hidden="true">{c.codigo}</span>
          </Link>
        </div>
      ))}
    </div>
  );
}
