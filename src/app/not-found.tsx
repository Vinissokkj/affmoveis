import type { Metadata } from "next";
import Link from "next/link";
import { CAPS, Eyebrow } from "@/components/home/EditorialTitle";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

/** 404 em português no padrão arquitetônico claro do site. */
export default function NotFound() {
  return (
    <section className="relative overflow-hidden border-b border-dashed border-cream bg-page py-3xl lg:py-4xl">
      <span
        aria-hidden="true"
        className="hm-outline pointer-events-none absolute -top-6 right-4 font-editorial text-[9rem] leading-none tracking-[0.06em] select-none sm:text-[14rem] lg:text-[20rem]"
      >
        404
      </span>

      <Container className="relative z-10 flex flex-col items-start gap-md lg:border-x lg:border-dashed lg:border-cream">
        <Eyebrow>Erro 404</Eyebrow>
        <h1 className="font-sans text-4xl font-semibold text-primary md:text-5xl">
          Página não encontrada
        </h1>
        <p className="max-w-[600px] type-body-lg text-secondary">
          O endereço pode ter mudado ou a página ainda não foi publicada. Veja o catálogo ou volte para o início.
        </p>
        <div className="mt-xs flex flex-col gap-md sm:flex-row">
          <Link
            href="/produtos"
            className={cn(
              "hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-brand bg-brand px-xl py-sm text-on-brand [--btn-fill:var(--color-text-link)] [--btn-fill-text:var(--color-text-on-brand)]",
              CAPS,
            )}
          >
            Ver produtos →
          </Link>
          <Link
            href="/"
            className={cn(
              "hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-default bg-page px-xl py-sm text-primary hover:border-brand",
              CAPS,
            )}
          >
            Voltar ao início
          </Link>
        </div>
      </Container>
    </section>
  );
}
