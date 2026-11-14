import type { CSSProperties } from "react";
import { CAPS } from "@/components/home/EditorialTitle";
import { cn } from "@/lib/cn";

/**
 * Grade de diferenciais em estilo arquitetônico tracejado (inspirado no vídeo QED),
 * com fundo branco puro, numeração técnica e contraste AAA.
 */
export function FeatureGrid({
  items,
  columns = 4,
  className,
}: {
  items: { titulo: string; texto: string }[];
  columns?: 3 | 4;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid overflow-hidden rounded-lg border border-dashed border-cream bg-page sm:grid-cols-2",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        className,
      )}
    >
      {items.map((item, i) => (
        <li
          key={item.titulo}
          data-reveal="up"
          style={{ "--d": `${(i % 3) * 50}ms` } as CSSProperties}
          className="group flex flex-col gap-sm border-b border-dashed border-cream bg-page p-lg transition-colors duration-300 hover:bg-subtle sm:odd:border-r lg:border-r lg:last:border-r-0"
        >
          <div className="flex items-center justify-between gap-sm">
            <span className={cn("inline-flex items-center gap-xs text-link tabular-nums", CAPS)}>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-link" />
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              aria-hidden="true"
              className="h-[2px] w-5 bg-brand/25 transition-all duration-300 group-hover:w-8 group-hover:bg-error"
            />
          </div>
          <h3 className="font-editorial text-2xl leading-snug font-semibold tracking-[0.015em] text-primary">
            {item.titulo}
          </h3>
          <p className="type-body-sm text-secondary">{item.texto}</p>
        </li>
      ))}
    </ul>
  );
}
