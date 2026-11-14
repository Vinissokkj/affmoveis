import Link from "next/link";
import type { CSSProperties } from "react";
import { CAPS } from "@/components/home/EditorialTitle";
import { SplitText } from "@/components/home/SplitText";
import { Container } from "@/components/ui/Container";
import { ctaFinal, homeEditorial } from "@/content/home";
import { cn } from "@/lib/cn";
import { whatsappUrl } from "@/lib/whatsapp";

const BOTAO = cn(
  "hm-btn inline-flex min-h-12 items-center justify-center gap-sm rounded-md border px-xl py-sm text-center",
  CAPS,
);

/**
 * Fechamento arquitetônico claro reutilizado nas páginas internas, em branco e azul com grade tracejada.
 */
export function FinalCta() {
  const { encerramento } = homeEditorial;
  const whatsapp = whatsappUrl("Olá! Gostaria de solicitar uma cotação de mobiliário escolar.");

  return (
    <section
      data-tone="light"
      aria-labelledby="cta-final-titulo"
      className="relative overflow-hidden border-t border-dashed border-cream bg-page text-primary print:hidden"
    >
      <Container className="py-3xl lg:border-x lg:border-dashed lg:border-cream lg:py-4xl">
        <div className="mx-auto flex max-w-[920px] flex-col items-center gap-lg rounded-lg border border-dashed border-cream bg-subtle/70 px-lg py-2xl text-center sm:px-2xl">
          <p data-reveal="fade" className={cn("flex items-center justify-center gap-md text-link", CAPS)}>
            <span data-reveal="line" aria-hidden="true" className="block h-px w-10 bg-link" />
            <span>{encerramento.eyebrow}</span>
            <span data-reveal="line" aria-hidden="true" className="block h-px w-10 bg-link" />
          </p>

          <h2
            id="cta-final-titulo"
            data-reveal="split"
            className="font-editorial text-[clamp(1.5rem,4.2vw,3rem)] leading-[1.18] font-normal uppercase tracking-[0.06em] text-primary sm:tracking-[0.1em]"
          >
            <span className="sr-only">{ctaFinal.titulo}</span>
            <SplitText texto={ctaFinal.titulo} />
          </h2>

          <p
            data-reveal="up"
            style={{ "--d": "160ms" } as CSSProperties}
            className="max-w-[640px] type-body-lg text-secondary"
          >
            {encerramento.texto}
          </p>

          <div
            data-reveal="up"
            style={{ "--d": "240ms" } as CSSProperties}
            className="flex flex-wrap items-center justify-center gap-md pt-xs"
          >
            <Link
              href={ctaFinal.ctaPrimario.href}
              className={cn(
                BOTAO,
                "border-brand bg-brand text-on-brand [--btn-fill:var(--color-text-link)] [--btn-fill-text:var(--color-text-on-brand)]",
              )}
            >
              <span>{ctaFinal.ctaPrimario.label}</span>
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href={encerramento.ctaCatalogo.href}
              className={cn(
                BOTAO,
                "border-default bg-page text-primary hover:border-brand [--btn-fill:var(--color-bg-brand)] [--btn-fill-text:var(--color-text-on-brand)]",
              )}
            >
              {encerramento.ctaCatalogo.label}
            </Link>

            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  BOTAO,
                  "border-default bg-page text-primary hover:border-brand [--btn-fill:var(--color-bg-brand)] [--btn-fill-text:var(--color-text-on-brand)]",
                )}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                  className="size-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 20l1.4-3.8A8.5 8.5 0 1120.5 12a8.5 8.5 0 01-12.7 7.4L3 20z"
                  />
                </svg>
                <span>{ctaFinal.ctaWhatsapp.label}</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <Link
                href="/contato"
                className={cn(
                  BOTAO,
                  "border-default bg-page text-primary hover:border-brand [--btn-fill:var(--color-bg-brand)] [--btn-fill-text:var(--color-text-on-brand)]",
                )}
              >
                {ctaFinal.ctaWhatsapp.label}
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
