import Image from "next/image";
import { CAPS } from "@/components/home/EditorialTitle";
import { cn } from "@/lib/cn";

/**
 * Palco editorial de imagem (etapa de integração visual):
 * - Quando `src` e `fit="contain"` são informados, aplica o palco `.product-stage`
 *   (gradiente suave em azul-gelo/off-white), `mix-blend-multiply` e `.product-float-shadow`
 *   para eliminar qualquer aparência de recorte quadrado branco.
 * - Sem `src`, exibe um quadro arquitetônico em linha fina coerente com o sistema editorial.
 */
export type ImagePlaceholderProps = {
  label: string;
  src?: string;
  alt?: string;
  sizes?: string;
  /** Pré-carrega imagem LCP (Next.js 16 `preload`). */
  preload?: boolean;
  /** Alias legado de `preload`, mantido para compatibilidade. */
  priority?: boolean;
  tone?: "subtle" | "info";
  fit?: "cover" | "contain";
  /** Versão compacta para miniaturas (ex.: tabela de orçamento), sem sombra de piso. */
  compact?: boolean;
  className?: string;
};

export function ImagePlaceholder({
  label,
  src,
  alt,
  sizes = "100vw",
  preload,
  priority,
  tone = "subtle",
  fit = "cover",
  compact = false,
  className,
}: ImagePlaceholderProps) {
  const shouldPreload = Boolean(preload || priority);
  const stageClass = fit === "contain" ? "product-stage" : tone === "info" ? "bg-info" : "bg-subtle";

  if (src) {
    return (
      <div className={cn("relative overflow-hidden", stageClass, className)}>
        {fit === "contain" && !compact && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-3 mx-auto h-2 w-1/2 rounded-full shadow-[var(--shadow-floor)]"
          />
        )}
        <Image
          src={src}
          alt={alt ?? ""}
          fill
          sizes={sizes}
          preload={shouldPreload}
          className={
            fit === "contain"
              ? cn(
                  "mix-blend-multiply object-contain transition-transform duration-700 group-hover:scale-105",
                  compact ? "p-2xs" : "product-float-shadow p-md",
                )
              : "object-cover transition-transform duration-700 group-hover:scale-105"
          }
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Imagem provisória: ${label}`}
      className={cn(
        "product-stage relative flex flex-col items-center justify-center gap-xs overflow-hidden",
        compact ? "p-xs" : "p-md",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("text-brand/40", compact ? "size-5" : "size-10")}
      >
        <path d="M12 10h24M14 10v14M34 10v14M10 24h28M16 24v14M32 24v14M20 30h8" />
      </svg>
      {!compact && (
        <span aria-hidden="true" className={cn("text-center text-secondary/80", CAPS)}>
          {label}
        </span>
      )}
    </div>
  );
}
