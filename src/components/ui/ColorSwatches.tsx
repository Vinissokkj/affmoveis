"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Seletor de cor (Produto › Swatches, nós 7:51 e 7:58).
 * Grupo de rádios nativos (setas do teclado funcionam). Amostras de 36 px com borda
 * border-default; a selecionada ganha anel de 3 px em border-focus. O nome da cor
 * escolhida aparece ao lado do título, para não depender só da cor.
 */
export type SwatchOption = { slug: string; nome: string; amostra: string };

export type ColorSwatchesProps = {
  legend: string;
  name: string;
  options: readonly SwatchOption[];
  value: string;
  onChange: (slug: string) => void;
  note?: string;
};

export function ColorSwatches({ legend, name, options, value, onChange, note }: ColorSwatchesProps) {
  const noteId = useId();
  const selecionada = options.find((o) => o.slug === value);

  return (
    <fieldset className="flex flex-col gap-xs" aria-describedby={note ? noteId : undefined}>
      <legend className="mb-xs type-body-strong text-primary">
        {legend}
        {selecionada && <span className="font-normal text-secondary">: {selecionada.nome}</span>}
      </legend>
      <div className="flex flex-wrap gap-sm">
        {options.map((o) => (
          <label key={o.slug} className="relative cursor-pointer" title={o.nome}>
            <input
              type="radio"
              name={name}
              value={o.slug}
              checked={value === o.slug}
              onChange={() => onChange(o.slug)}
              className="peer sr-only"
            />
            <span className="sr-only">{o.nome}</span>
            <span
              aria-hidden="true"
              style={{ background: o.amostra }}
              className={cn(
                "block size-9 rounded-full border border-input transition-shadow hover:shadow-[0_0_0_3px_var(--color-border-sky)]",
                "after:absolute after:-inset-2xs after:content-['']",
                "peer-checked:shadow-[0_0_0_3px_var(--color-border-focus)]",
                "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[color:var(--color-border-focus)]",
              )}
            />
          </label>
        ))}
      </div>
      {note && (
        <p id={noteId} className="type-caption text-secondary">
          {note}
        </p>
      )}
    </fieldset>
  );
}
