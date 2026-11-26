import type { ReactNode } from "react";
import { CAPS } from "@/components/home/EditorialTitle";
import { cn } from "@/lib/cn";

/**
 * Lista rótulo → valor com estética editorial limpa (CAPS + hairline borders).
 */
export function DataList({
  items,
  className,
}: {
  items: { label: string; value: ReactNode }[];
  className?: string;
}) {
  return (
    <dl className={cn("flex flex-col border-t border-sky", className)}>
      {items.map((i) => (
        <div
          key={i.label}
          className="flex flex-col gap-2xs border-b border-sky px-xs py-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-md"
        >
          <dt className={cn("text-brand-deep/75", CAPS)}>{i.label}</dt>
          <dd className="type-body-strong text-brand-deep sm:text-right">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}
