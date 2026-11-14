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
      {watermark && (
        <span
          aria-hidden="true"
          data-parallax="-0.18"
          data-parallax-axis="x"
          className="hm-outline pointer-events-none absolute -top-2 right-4 font-editorial text-[7rem] leading-none tracking-[0.06em] select-none sm:text-[12rem] lg:text-[16rem]"
        >
          {watermark}
        </span>
      )}

      <Container className="relative z-10 flex flex-col gap-md py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
        <Breadcrumb items={breadcrumb} />
        <Eyebrow numero={numero}>{eyebrow ?? title}</Eyebrow>
        <h1
          data-reveal="split"
          className="max-w-[960px] font-editorial text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.12] font-normal uppercase tracking-[0.12em] text-primary"
        >
          <span className="sr-only">{title}</span>
          <SplitText texto={title} />
        </h1>
        {description && (
          <p data-reveal="up" className="max-w-[680px] type-body-lg text-secondary">
            {description}
          </p>
        )}
        {children}
      </Container>
    </header>
  );
}
