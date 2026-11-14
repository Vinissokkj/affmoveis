import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/FinalCta";
import { CAPS } from "@/components/home/EditorialTitle";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { faq } from "@/content/institucional";
import { cn } from "@/lib/cn";
import { openGraphBase } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Perguntas frequentes",
  description: faq.descricao,
  alternates: { canonical: "/faq" },
  openGraph: { ...openGraphBase, title: "Perguntas frequentes — AFFMOVEIS", description: faq.descricao, url: "/faq" },
};

/** Dados estruturados FAQPage: só as perguntas com resposta confirmada (sem "[confirmar…]"). */
function faqJsonLd() {
  const confirmadas = faq.grupos
    .flatMap((g) => g.perguntas)
    .filter((p) => !p.resposta.some((r) => r.includes("[")));
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: confirmadas.map((p) => ({
      "@type": "Question",
      name: p.pergunta,
      acceptedAnswer: { "@type": "Answer", text: p.resposta.join(" ") },
    })),
  };
}

/**
 * Perguntas frequentes — grupos numerados em grade arquitetônica clara (Branco & Azul),
 * com respostas em <details> nativo (funciona sem JavaScript e com teclado).
 */
export default function FaqPage() {
  return (
    <div className="bg-page text-primary">
      <JsonLd data={faqJsonLd()} />

      <PageHeader
        breadcrumb={[{ label: "Início", href: "/" }, { label: "Perguntas frequentes" }]}
        eyebrow="Dúvidas frequentes"
        watermark="FAQ"
        title={faq.titulo}
        description={faq.descricao}
      >
        <nav aria-label="Assuntos" className="pt-xs">
          <ul className="flex flex-wrap gap-sm">
            {faq.grupos.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-default bg-subtle px-md type-body-sm text-primary transition-colors hover:border-brand hover:text-link"
                >
                  {g.titulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {faq.grupos.map((grupo, gi) => (
        <Section
          key={grupo.id}
          id={grupo.id}
          tone={gi % 2 === 0 ? "page" : "subtle"}
          spacing="md"
          numero={String(gi + 1).padStart(2, "0")}
          eyebrow={grupo.eyebrow}
          title={grupo.titulo}
          className="scroll-mt-24"
        >
          <ul className="flex max-w-[880px] flex-col gap-sm">
            {grupo.perguntas.map((p, pi) => (
              <li key={p.pergunta} data-reveal="up">
                <details
                  // As duas perguntas mais procuradas (entrega e valor) já vêm abertas.
                  open={gi === 0 && pi < 2}
                  className="group rounded-lg border border-default bg-page shadow-card-hover open:border-brand"
                >
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-md px-lg py-md text-left [&::-webkit-details-marker]:hidden">
                    <h3 className="font-sans text-lg font-semibold text-primary">{p.pergunta}</h3>
                    <span
                      aria-hidden="true"
                      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-default text-link transition-transform duration-300 group-open:rotate-45 group-open:border-brand"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                        <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <div className="flex flex-col gap-sm border-t border-dashed border-cream px-lg py-md">
                    {p.resposta.map((r) => (
                      <p key={r} className="type-body text-secondary">
                        {r}
                      </p>
                    ))}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section id="outra-duvida" spacing="md" className="scroll-mt-24">
        <div
          data-reveal="up"
          className="flex flex-col gap-lg rounded-lg border border-dashed border-cream bg-subtle p-lg md:flex-row md:items-center md:justify-between md:p-xl"
        >
          <div className="flex flex-col gap-xs">
            <h2 className="font-sans text-2xl font-semibold text-primary">Não encontrou sua dúvida?</h2>
            <p className="type-body text-secondary">
              Fale com o time comercial: respondemos sobre modelos, prazos, frete e documentação.
            </p>
          </div>
          <Link
            href="/contato"
            className={cn(
              "hm-btn inline-flex min-h-11 shrink-0 items-center justify-center self-start rounded-md border border-brand bg-brand px-xl py-sm text-on-brand md:self-auto",
              CAPS,
            )}
          >
            Falar com a AFFMOVEIS →
          </Link>
        </div>
      </Section>

      <FinalCta />
    </div>
  );
}
