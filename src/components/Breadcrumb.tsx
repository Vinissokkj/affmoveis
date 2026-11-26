import Link from "next/link";
import { Fragment } from "react";
import { CAPS } from "@/components/home/EditorialTitle";
import { cn } from "@/lib/cn";

/** Trilha de navegação editorial ("Início › Produtos › …") com entrada animada. */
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
      data-reveal="fade"
      className={cn(onColor ? "text-brand-deep/80" : "text-secondary", CAPS, className)}
    >
      <ol className="flex flex-wrap items-center gap-x-xs gap-y-2xs">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={`${item.label}-${i}`}>
              <li>
                {item.href && !last ? (
                  <Link
                    href={item.href}
                    className="-my-sm inline-block py-sm underline-offset-4 transition-colors hover:text-brand-deep hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current={last ? "page" : undefined} className={last ? "text-brand-deep" : undefined}>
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
