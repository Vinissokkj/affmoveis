import Image from "next/image";
import Link from "next/link";
import type { homeEditorial } from "@/content/home";

type Textos = typeof homeEditorial.hero;

/**
 * Duas cadeiras em destaque no hero, lado a lado, mesmo tamanho e sem sobreposição, em qualquer largura.
 * Mesma altura nas duas (--hero-ch), limitada pela altura útil da tela e pela largura disponível.
 */
export function HeroChairs({ cadeiras, rotulo, ver }: { cadeiras: Textos["cadeiras"]; rotulo: string; ver: string }) {
  return (
    <div
      role="group"
      aria-label={rotulo}
      className="brand-hero-stage flex w-full items-end justify-center gap-2 lg:gap-lg"
    >
      {cadeiras.map((c, i) => (
        <div key={c.codigo} className={`brand-hero-slide relative shrink-0 h-[var(--hero-ch)] ${i === 0 ? "aspect-[1500/1265]" : "aspect-[1235/1500]"}`}>
          <div data-fase={i} className="brand-hero-chair relative h-full w-full">
            <span aria-hidden="true" className="brand-hero-floor" />
            <Image
              src={c.src}
              alt={c.alt}
              fill
              preload={i === 0}
              sizes="(min-width: 1024px) 45vw, 50vw"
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
