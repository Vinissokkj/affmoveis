import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "@/components/Breadcrumb";
import { Eyebrow } from "@/components/home/EditorialTitle";
import { SplitText } from "@/components/home/SplitText";
import { Container } from "@/components/ui/Container";

/**
 * Hero Editorial das páginas internas — 100% Tema Claro (Branco & Azul da Logo) com grade arquitetônica tracejada.
 */
export function PageHeader({
  breadcrumb,
  title,
  description,
  eyebrow,
  numero = "01",
  watermark,
  children,
}: {
  breadcrumb: BreadcrumbItem[];
  title: string;
  description?: ReactNode;
  eyebrow?: string;
  numero?: string;
  watermark?: string;
  children?: ReactNode;
}) {
  return (
    <header
      data-tone="light"
      className="relative overflow-hidden border-b border-dashed border-cream bg-page text-primary print:hidden"
    >
      <Container className="relative overflow-hidden flex flex-col gap-md py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
        {watermark && (
          <span
            aria-hidden="true"
            className="hm-outline pointer-events-none absolute top-1.5 right-4 max-w-[calc(100%-2rem)] text-right font-editorial text-[clamp(1.75rem,8vw,2.35rem)] leading-[1.08] tracking-[0.05em] whitespace-nowrap select-none sm:top-3 sm:right-6 sm:text-[clamp(2.5rem,6.5vw,4.25rem)] lg:top-4 lg:right-8 lg:text-[clamp(4rem,5.5vw,6.25rem)]"
          >
            {watermark}
          </span>
        )}
        <Breadcrumb items={breadcrumb} className="relative z-10 sm:max-w-[58%]" />
        <Eyebrow numero={numero} className="relative z-10 sm:max-w-[58%]">
          {eyebrow ?? title}
        </Eyebrow>
        <h1
          data-reveal="split"
          className="relative z-10 max-w-[960px] font-editorial text-[clamp(1.6rem,4.2vw,3.5rem)] leading-[1.12] font-normal uppercase tracking-[0.06em] text-primary sm:tracking-[0.12em]"
        >
          <span className="sr-only">{title}</span>
          <SplitText texto={title} />
        </h1>
        {description && (
          <p data-reveal="up" className="relative z-10 max-w-[680px] type-body-lg text-secondary">
            {description}
          </p>
        )}
        {children}
      </Container>
    </header>
  );
}
