import { cn } from "@/lib/cn";

/**
 * Diferenciais em cartões brancos (.brand-surface) para ficar sobre fundos coloridos, com barra superior no hover.
 */
export function FeatureGrid({
  items,
  columns = 4,
  className,
}: {
  items: { titulo: string; texto: string }[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid gap-md sm:grid-cols-2",
        columns === 4 ? "lg:grid-cols-4" : columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2",
        className,
      )}
    >
      {items.map((item) => (
        <li
          key={item.titulo}
          className="brand-surface brand-card-bar group flex flex-col gap-sm rounded-lg p-lg"
        >
          <h3 className="text-xl leading-snug font-bold tracking-[-0.01em] text-brand-deep">
            {item.titulo}
          </h3>
          <p className="type-body-sm text-secondary">{item.texto}</p>
        </li>
      ))}
    </ul>
  );
}
