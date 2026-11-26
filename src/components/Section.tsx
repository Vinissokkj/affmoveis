import type { ReactNode } from "react";
import { Eyebrow } from "@/components/home/EditorialTitle";
import { SplitText } from "@/components/home/SplitText";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

/**
 * Seção arquitetônica em tema 100% claro (branco puro e azul-gelo sutil)
 * com linhas guias tracejadas alinhadas ao contêiner do site.
 */
export type SectionTone = "page" | "subtle" | "cream" | "info" | "brand" | "brand-deep";

const toneClasses: Record<SectionTone, string> = {
  page: "bg-page text-primary border-b border-dashed border-cream",
  subtle: "bg-subtle text-primary border-b border-dashed border-cream",
  cream: "bg-page text-primary border-b border-dashed border-cream",
  info: "bg-info/45 text-primary border-b border-dashed border-cream",
  brand: "bg-sky-soft text-primary border-b border-dashed border-sky",
  "brand-deep": "brand-band text-on-brand",
};

export type SectionProps = {
  id?: string;
  tone?: SectionTone;
  numero?: string;
  eyebrow?: string;
  title?: string;
  /** Espaçamento vertical: "lg" = 96 px no desktop (padrão), "md" = 64 px, "sm" = 32 px. */
  spacing?: "lg" | "md" | "sm";
  className?: string;
  children: ReactNode;
};

const spacingClasses = {
  lg: "py-2xl lg:py-3xl",
  md: "py-xl lg:py-2xl",
  sm: "py-lg lg:py-xl",
};

export function Section({
  id,
  tone = "page",
  numero,
  eyebrow,
  title,
  spacing = "lg",
  className,
  children,
}: SectionProps) {
  const headingId = id && title ? `${id}-titulo` : undefined;
  const dark = tone === "brand-deep";

  return (
    <section
      id={id}
      data-tone={dark ? "dark" : "light"}
      aria-labelledby={headingId}
      className={cn(toneClasses[tone], className)}
    >
      <Container
        className={cn(
          "flex flex-col gap-xl lg:border-x lg:border-dashed lg:gap-2xl",
          dark ? "lg:border-on-brand/20" : "lg:border-cream",
          spacingClasses[spacing],
        )}
      >
        {title && <SectionHeading id={headingId} numero={numero} eyebrow={eyebrow} title={title} onBrand={dark} />}
        {children}
      </Container>
    </section>
  );
}

export function SectionHeading({
  id,
  numero,
  eyebrow,
  title,
  align = "left",
  className,
  onBrand = false,
}: {
  id?: string;
  numero?: string;
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
  className?: string;
  onBrand?: boolean;
}) {
  return (
    <div className={cn("flex flex-col gap-sm", align === "center" && "items-center text-center", className)}>
      {eyebrow && <Eyebrow numero={numero} onBrand={onBrand}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        data-reveal="split"
        className={cn("type-display", onBrand ? "text-on-brand" : "text-brand-deep")}
      >
        <span className="sr-only">{title}</span>
        <SplitText texto={title} />
      </h2>
    </div>
  );
}
