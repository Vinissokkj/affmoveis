import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/**
 * FilterChip — Figma "Components" › Filter Chip (nó 2:22).
 * Botão de alternância (aria-pressed). Visualmente tem 38 px de altura, como no Figma;
 * a área clicável é estendida para 44 px (acessibilidade) com um pseudo-elemento.
 */

/** Classes visuais do chip — reaproveitadas pelo grupo de opções "Tipo de cliente". */
export function chipClasses(selected: boolean) {
  return cn(
    // py descontando a borda de 1 px: no Figma o traço não soma altura (38 px no total).
    "relative inline-flex min-h-9 items-center justify-center rounded-full border px-md py-[calc(var(--spacing-xs)-1px)] type-body-sm whitespace-nowrap transition-colors",
    "after:absolute after:inset-x-0 after:-inset-y-2xs after:content-['']",
    selected ? "border-brand bg-brand text-on-brand" : "border-sky bg-page text-primary hover:border-brand hover:bg-sky",
  );
}

export type FilterChipProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & {
  label: string;
  selected?: boolean;
  /** Chip de filtro ativo: mostra "×" e o clique remove o filtro (sem aria-pressed). */
  removable?: boolean;
};

export function FilterChip({
  label,
  selected = false,
  removable = false,
  className,
  type = "button",
  ...rest
}: FilterChipProps) {
  return (
    <button
      type={type}
      aria-pressed={removable ? undefined : selected}
      aria-label={removable ? `Remover filtro: ${label}` : undefined}
      className={cn(chipClasses(selected), className)}
      {...rest}
    >
      {label}
      {removable && (
        <span aria-hidden="true" className="ml-xs">
          ×
        </span>
      )}
    </button>
  );
}
