import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { homeEditorial } from "@/content/home";

type Destaque = (typeof homeEditorial.hero.destaques)[number];

/**
 * Seção de destaque de produto: uma cadeira grande e centralizada, com brilho, sombra de piso e etiqueta-link.
 * Usada no hero (AFF 03, com preload por ser o LCP) e na seção seguinte (AFF 18, com revelação na rolagem
 * e lâminas espelhadas). O `children` entra no fim da seção (faixa de notas).
 */
export function ProductFeature({
  id,
  destaque,
  ver,
  hero = false,
  espelho = false,
  titulo,
  children,
}: {
  id: string;
  destaque: Destaque;
  ver: string;
  hero?: boolean;
  espelho?: boolean;
  /** Título acessível (visualmente oculto). */
  titulo?: string;
  children?: ReactNode;
}) {
  const tituloId = titulo ? `${id}-titulo` : undefined;
  return (
    <section
      id={id}
      data-hero={hero ? "" : undefined}
      data-tone="dark"
      aria-labelledby={tituloId}
      className="hm-hero brand-hero relative flex flex-col justify-between overflow-hidden text-primary"
    >
      {titulo ? (
        <h2 id={tituloId} className="sr-only">
          {titulo}
        </h2>
      ) : null}
      <div className="relative z-10 flex flex-1 flex-col justify-center">
        {/* Blocos de cor decorativos (espelhados na segunda seção) */}
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${espelho ? "-scale-x-100" : ""}`}>
          <div data-parallax="0.04" className="absolute inset-0">
            <div className="brand-hero-panel--a" />
            <div className="brand-hero-stripe" />
          </div>
        </div>

        <div
          {...(hero ? {} : { "data-reveal": "up" })}
          style={{ "--ar": destaque.proporcao } as CSSProperties}
          className="brand-hero-stage relative flex flex-col items-center px-2 pt-md pb-lg lg:px-md"
        >
          <div className="brand-hero-slide relative h-[var(--hero-ch)] shrink-0" style={{ aspectRatio: destaque.proporcao }}>
            <div data-fase={0} className="brand-hero-chair relative h-full w-full">
              <span aria-hidden="true" className="brand-hero-floor" />
              <Image
                src={destaque.src}
                alt={destaque.alt}
                fill
                preload={hero}
                sizes="(min-width: 1024px) 60vw, 90vw"
                className="object-contain object-bottom"
              />
            </div>
          </div>
          <Link
            href={destaque.href}
            aria-label={`${ver} ${destaque.codigo}: ${destaque.nome}`}
            className="brand-hero-tag relative mt-md"
          >
            <span aria-hidden="true">
              <strong>{destaque.codigo}</strong> · {destaque.nome}
            </span>
          </Link>
        </div>
      </div>
      {children}
    </section>
  );
}
