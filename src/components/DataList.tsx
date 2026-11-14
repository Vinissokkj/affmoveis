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
    <dl className={cn("flex flex-col border-t border-default", className)}>
      {items.map((i) => (
        <div
          key={i.label}
          className="flex flex-col gap-2xs border-b border-default px-xs py-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-md"
        >
          <dt className={cn("text-secondary", CAPS)}>{i.label}</dt>
          <dd className="type-body-strong text-primary sm:text-right">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}
