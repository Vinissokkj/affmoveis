import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem } from "@/components/Breadcrumb";
import { Eyebrow } from "@/components/home/EditorialTitle";
import { SplitText } from "@/components/home/SplitText";
import { Container } from "@/components/ui/Container";

/**
 * Cabeçalho das páginas internas: banda .brand-page-header (degradê sky, base diagonal e lâmina amarela).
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
      className="brand-page-header relative overflow-hidden text-brand-deep print:hidden"
    >
      <Container className="relative flex flex-col gap-md py-2xl lg:py-3xl">
        {watermark && (
          <span
            aria-hidden="true"
            className="type-display pointer-events-none absolute top-1.5 right-4 max-w-[calc(100%-2rem)] text-right text-[clamp(1.75rem,8vw,2.35rem)] whitespace-nowrap text-brand-deep/10 select-none sm:top-3 sm:right-6 sm:text-[clamp(2.5rem,6.5vw,4.25rem)] lg:top-4 lg:right-8 lg:text-[clamp(4rem,5.5vw,6.25rem)]"
          >
            {watermark}
          </span>
        )}
        <Breadcrumb onColor items={breadcrumb} className="relative z-10 sm:max-w-[58%]" />
        <Eyebrow numero={numero} className="relative z-10 sm:max-w-[58%]">
          {eyebrow ?? title}
        </Eyebrow>
        <h1
          data-reveal="split"
          className="type-display relative z-10 max-w-[960px] text-brand-deep"
        >
          <span className="sr-only">{title}</span>
          <SplitText texto={title} />
        </h1>
        {description && (
          <p data-reveal="up" className="relative z-10 max-w-[680px] type-body-lg text-brand-deep/85">
            {description}
          </p>
        )}
        {children}
      </Container>
    </header>
  );
}
