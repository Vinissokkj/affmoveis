import type { CSSProperties } from "react";
import { CAPS } from "@/components/home/EditorialTitle";
import { cn } from "@/lib/cn";

/**
 * Diferenciais em cartões brancos (.brand-surface) para ficar sobre fundos coloridos, com numeração e barra no hover.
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
        "grid gap-md sm:grid-cols-2",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        className,
      )}
    >
      {items.map((item, i) => (
        <li
          key={item.titulo}
          data-reveal="up"
          style={{ "--d": `${(i % 3) * 50}ms` } as CSSProperties}
          className="brand-surface brand-card-bar group flex flex-col gap-sm rounded-lg p-lg"
        >
          <div className="flex items-center justify-between gap-sm">
            <span className={cn("inline-flex items-center gap-xs text-brand-deep tabular-nums", CAPS)}>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              aria-hidden="true"
              className="h-[2px] w-5 bg-brand/40 transition-all duration-300 group-hover:w-8 group-hover:bg-accent"
            />
          </div>
          <h3 className="text-xl leading-snug font-bold tracking-[-0.01em] text-brand-deep">
            {item.titulo}
          </h3>
          <p className="type-body-sm text-secondary">{item.texto}</p>
        </li>
      ))}
    </ul>
  );
}
