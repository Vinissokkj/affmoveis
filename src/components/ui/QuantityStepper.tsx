"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Seletor de quantidade (Produto › Stepper, nó 7:66): [−] [valor] [+].
 * Células de 48 px; o campo do meio aceita digitação (só números).
 */
export type QuantityStepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** Rótulo acessível do campo (ex.: "Quantidade de Conjunto Escolar…"). */
  label: string;
  id?: string;
  /** Versão menor da tabela do orçamento (Figma 8:47: células 36 × 40) a partir de 768 px. */
  compact?: boolean;
  className?: string;
};

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99999,
  label,
  id,
  compact = false,
  className,
}: QuantityStepperProps) {
  // Texto em edição; null = mostra o valor confirmado.
  const [rascunho, setRascunho] = useState<string | null>(null);
  const clamp = (n: number) => Math.min(max, Math.max(min, Math.round(n)));

  const confirmar = () => {
    if (rascunho === null) return;
    const n = parseInt(rascunho, 10);
    onChange(Number.isFinite(n) ? clamp(n) : value);
    setRascunho(null);
  };

  const celula = cn(
    "flex size-12 min-h-11 min-w-11 shrink-0 items-center justify-center type-body-strong text-primary hover:bg-sky focus-visible:bg-sky disabled:cursor-not-allowed disabled:opacity-40",
    compact && "md:size-11",
  );

  return (
    <div className={cn("inline-flex items-center rounded-md border border-input bg-page focus-within:border-focus", className)}>
      <button
        type="button"
        className={cn(celula, "rounded-l-md")}
        onClick={() => onChange(clamp(value - 1))}
        disabled={value <= min}
        aria-label="Diminuir quantidade"
      >
        <span aria-hidden="true">−</span>
      </button>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label={label}
        value={rascunho ?? String(value)}
        onChange={(e) => setRascunho(e.target.value.replace(/\D/g, ""))}
        onBlur={confirmar}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            confirmar();
          }
        }}
        className={cn(
          "h-12 w-18 bg-transparent text-center type-body-strong text-primary",
          compact && "md:h-11 md:w-14",
        )}
      />
      <button
        type="button"
        className={cn(celula, "rounded-r-md")}
        onClick={() => onChange(clamp(value + 1))}
        disabled={value >= max}
        aria-label="Aumentar quantidade"
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
