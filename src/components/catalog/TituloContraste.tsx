import { Anton, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Fontes só dos títulos de destaque (catálogo): carregadas apenas nas rotas que usam este
 * componente; self-hosted pelo next/font (a CSP `font-src 'self'` continua valendo).
 */
const serifItalica = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  display: "swap",
});

const condensada = Anton({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const TAMANHOS = {
  hero: {
    pequeno: "text-[clamp(1.75rem,1.1rem+3vw,3.5rem)]",
    grande: "text-[clamp(3.25rem,1.6rem+9vw,9rem)]",
  },
  secao: {
    pequeno: "text-[clamp(1.5rem,1.1rem+1.8vw,2.75rem)]",
    grande: "text-[clamp(2.25rem,1.3rem+4.6vw,5rem)]",
  },
} as const;

/**
 * Título em contraste: palavra pequena em serifada itálica + palavra enorme em condensada.
 * `as="h1"` só no herói da página; nas seções use h2.
 */
export function TituloContraste({
  pequeno,
  grande,
  as: Tag = "h2",
  id,
  tamanho = "secao",
  className,
  grandeClassName,
  children,
}: {
  pequeno: string;
  grande: string;
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  tamanho?: keyof typeof TAMANHOS;
  className?: string;
  grandeClassName?: string;
  children?: ReactNode;
}) {
  const t = TAMANHOS[tamanho];
  return (
    <Tag id={id} className={cn("flex flex-wrap items-baseline gap-x-[0.3em] text-brand-deep", className)}>
      <span className={cn(serifItalica.className, "font-normal italic leading-none", t.pequeno)}>{pequeno}</span>
      <span
        className={cn(
          condensada.className,
          "font-normal uppercase leading-[0.95] tracking-[0.005em]",
          t.grande,
          grandeClassName,
        )}
      >
        {grande}
      </span>
      {children}
    </Tag>
  );
}

/** Fontes expostas para micro-textos e palavras gigantes de fundo. */
export const classeCondensada = condensada.className;
export const classeSerifItalica = serifItalica.className;
