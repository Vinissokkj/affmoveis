import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Checkbox — caixa de 18 px com borda de 1,5 px (Catálogo › Filtros, nó 5:34).
 * Marcada: fundo e borda border-brand com visto branco (não depende só da cor).
 * A linha inteira (caixa + texto) é clicável. Abaixo de 1024 px a linha tem 44 px
 * de altura para toque; no desktop mantém o ritmo do Figma.
 */
export type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  label: ReactNode;
  /** Alinha a caixa à primeira linha (textos de várias linhas, ex.: consentimento LGPD). */
  alignTop?: boolean;
  className?: string;
};

export function Checkbox({ label, alignTop = false, className, ...rest }: CheckboxProps) {
  return (
    <label
      className={cn(
        "flex min-h-11 cursor-pointer gap-xs type-body text-primary lg:min-h-0",
        alignTop ? "items-start" : "items-center",
        className,
      )}
    >
      <span className={cn("relative inline-flex size-[18px] shrink-0", alignTop && "mt-[2px]")}>
        <input
          type="checkbox"
          className="peer size-[18px] cursor-pointer appearance-none rounded-sm border-[1.5px] border-input bg-page hover:border-brand checked:border-brand checked:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-border-focus)]"
          {...rest}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 18 18"
          className="pointer-events-none absolute inset-0 hidden text-on-brand peer-checked:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4.5 9.5l3 3 6-6.5" />
        </svg>
      </span>
      <span className="flex-1">{label}</span>
    </label>
  );
}
