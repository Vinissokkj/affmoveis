"use client";

import Image from "next/image";
import { useState } from "react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { VistaGaleria } from "@/content/products";
import { cn } from "@/lib/cn";

/**
 * Galeria do produto: palco claro dentro de moldura sky, com miniaturas interativas.
 */
export function ProductGallery({
  nome,
  imagem,
  vistas = [],
}: {
  nome: string;
  imagem?: { src: string; alt: string; ambientada?: boolean };
  vistas?: VistaGaleria[];
}) {
  const principal: VistaGaleria = {
    rotulo: "Principal",
    legenda: "Foto principal (fundo branco, 3/4)",
    src: imagem?.src,
    alt: imagem?.alt,
  };
  // Mostra só vistas com foto real; placeholders não aparecem como miniatura.
  const reais = vistas.filter((v) => v.src);
  const [atual, setAtual] = useState<number | null>(null);
  const vista = atual === null ? principal : reais[atual];

  return (
    <div className="flex flex-col gap-sm lg:w-[640px] lg:shrink-0">
      <div
        key={atual ?? "principal"}
        className="hm-swap overflow-hidden rounded-lg border border-sky bg-sky p-2xs shadow-card-blue"
      >
        <ImagePlaceholder
          label={vista.legenda}
          tone={vista.tom}
          src={vista.src}
          alt={vista.alt ?? `${nome} — ${vista.rotulo}`}
          fit={atual === null && imagem?.ambientada ? "cover" : "contain"}
          priority
          sizes="(min-width: 1024px) 640px, 100vw"
          className="aspect-[640/520] w-full rounded-md"
        />
      </div>
      {reais.length > 0 && (
        <ul className="grid grid-cols-4 gap-sm" aria-label="Outras fotos">
          {reais.map((v, i) => (
            <li key={v.rotulo}>
              <button
                type="button"
                onClick={() => setAtual(atual === i ? null : i)}
                aria-pressed={atual === i}
                aria-label={`Ver foto: ${v.rotulo}`}
                className={cn(
                  "group relative flex h-20 min-h-11 min-w-11 w-full cursor-pointer items-center justify-center overflow-hidden rounded-md border p-2xs text-center type-caption text-secondary transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-border-focus)]",
                  atual === i
                    ? "border-brand bg-page shadow-[inset_0_0_0_1px_var(--color-border-brand)]"
                    : "border-sky bg-page hover:border-brand/60 hover:bg-sky",
                )}
              >
                {v.src ? (
                  <Image
                    src={v.src}
                    alt={v.alt ?? `${nome} — ${v.rotulo}`}
                    fill
                    sizes="160px"
                    className={cn(
                      "transition-transform duration-300 group-hover:scale-[1.04]",
                      v.tom ? "object-cover" : "object-contain p-xs mix-blend-multiply",
                    )}
                  />
                ) : (
                  v.rotulo
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
