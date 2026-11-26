import Link from "next/link";
import { Fragment } from "react";
import { cn } from "@/lib/cn";

/** Trilha de navegação ("Início › Produtos › …"), compacta em telas pequenas. */
export type BreadcrumbItem = { label: string; href?: string };

export function Breadcrumb({
  items,
  className,
  onColor = false,
}: {
  items: BreadcrumbItem[];
  className?: string;
  /** Sobre fundo colorido (sky/degradê): texto marinho em vez de cinza. */
  onColor?: boolean;
}) {
  return (
    <nav
      aria-label="Trilha de navegação"
      className={cn(
        "text-xs font-medium leading-snug",
        onColor ? "text-brand-deep/80" : "text-secondary",
        className,
      )}
    >
      <ol className="flex flex-wrap items-center gap-x-xs gap-y-2xs">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={`${item.label}-${i}`}>
              <li className={cn(last && "min-w-0 max-w-full")}>
                {item.href && !last ? (
                  <Link
                    href={item.href}
                    className="-my-xs inline-flex min-h-9 items-center whitespace-nowrap underline-offset-4 transition-colors hover:text-brand-deep hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={last ? "page" : undefined}
                    className={cn(
                      last && "block max-w-[240px] truncate font-semibold text-brand-deep sm:max-w-none sm:whitespace-normal",
                    )}
                    title={last ? item.label : undefined}
                  >
                    {item.label}
                  </span>
                )}
              </li>
              {!last && (
                <li aria-hidden="true" className="text-brand select-none">
                  ›
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
