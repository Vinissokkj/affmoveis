import Image from "next/image";
import Link from "next/link";
import type { homeEditorial } from "@/content/home";

type Textos = typeof homeEditorial.hero;

/**
 * Duas cadeiras em destaque no hero, lado a lado, mesmo tamanho e sem sobreposição, em qualquer largura.
 * No desktop a largura respeita a altura da tela para as peças aparecerem inteiras.
 */
export function HeroChairs({ cadeiras, rotulo, ver }: { cadeiras: Textos["cadeiras"]; rotulo: string; ver: string }) {
  return (
    <div
      role="group"
      aria-label={rotulo}
      className="grid w-full max-w-[34rem] grid-cols-2 sm:max-w-[48rem] gap-sm sm:gap-lg lg:max-w-[min(90rem,calc((100svh-19rem)*2.4))] lg:gap-2xl"
    >
      {cadeiras.map((c, i) => (
        <div key={c.codigo} className="brand-hero-slide relative">
          <div data-fase={i} className="brand-hero-chair relative aspect-square w-full sm:aspect-[6/5]">
            <span aria-hidden="true" className="brand-hero-floor" />
            <Image
              src={c.src}
              alt={c.alt}
              fill
              preload={i === 0}
              sizes="(min-width: 1024px) 40vw, 50vw"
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
