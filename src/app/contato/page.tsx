import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/FinalCta";
import { CAPS, Eyebrow, LINK_TRACO, Traco } from "@/components/home/EditorialTitle";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/ui/Container";
import { contatoPagina } from "@/content/institucional";
import { contato, empresa, enderecoCompleto, exibir, isPendente } from "@/content/site";
import { cn } from "@/lib/cn";
import { openGraphBase } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato",
  description: contatoPagina.descricao,
  alternates: { canonical: "/contato" },
  openGraph: { ...openGraphBase, title: "Contato — AFFMOVEIS", description: contatoPagina.descricao, url: "/contato" },
};

/**
 * Contato — Tema 100% claro (Branco & Azul) com grade arquitetônica tracejada.
 */
export default function ContatoPage() {
  const whatsapp = whatsappUrl("Olá! Gostaria de falar com o time comercial da AFFMOVEIS.");
  const telefone = exibir(contato.telefone);
  const email = exibir(contato.email);
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${empresa.endereco.logradouro.replace(" — ", ", ")}, ${empresa.endereco.bairro}, ${empresa.cidade} - ${empresa.uf}, ${empresa.endereco.cep}`,
  )}`;

  const canais = [
    {
      titulo: "Telefone",
      valor: telefone,
      acao: isPendente(contato.telefone) ? null : { label: "Ligar", href: `tel:+55${telefone.replace(/\D/g, "")}`, externo: false },
    },
    {
      titulo: "E-mail",
      valor: email,
      acao: isPendente(contato.email) ? null : { label: "Enviar e-mail", href: `mailto:${email}`, externo: false },
    },
    {
      titulo: "WhatsApp",
      valor: whatsapp ? "Atendimento comercial" : exibir(contato.whatsapp),
      acao: whatsapp ? { label: "Abrir WhatsApp", href: whatsapp, externo: true } : null,
    },
  ];

  return (
    <div className="bg-page text-primary">
      <PageHeader
        breadcrumb={[{ label: "Início", href: "/" }, { label: "Contato" }]}
        eyebrow="Atendimento Comercial"
        watermark="CONTATO"
        title={contatoPagina.titulo}
        description={contatoPagina.descricao}
      />

      <section className="border-b border-dashed border-cream bg-page">
        <Container className="flex flex-col gap-2xl py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
          <ul className="grid gap-lg md:grid-cols-3">
            {canais.map((c, i) => (
              <li
                key={c.titulo}
                data-reveal="up"
                style={{ "--d": `${i * 80}ms` } as CSSProperties}
                className="group flex flex-col gap-sm rounded-lg border border-default bg-page p-lg transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card-hover"
              >
                <div className="flex items-center justify-between gap-sm border-b border-default pb-xs">
                  <h2 className={cn("text-brand", CAPS)}>
                    {String(i + 1).padStart(2, "0")} · {c.titulo}
                  </h2>
                  <span aria-hidden="true" className="h-[2px] w-6 bg-error transition-all duration-300 group-hover:w-10" />
                </div>
                <p className="break-words font-sans text-xl font-semibold text-primary">{c.valor}</p>
                {c.acao && (
                  <a
                    href={c.acao.href}
                    target={c.acao.externo ? "_blank" : undefined}
                    rel={c.acao.externo ? "noopener noreferrer" : undefined}
                    className={cn(LINK_TRACO, "mt-auto pt-sm text-link hover:text-primary")}
                  >
                    <span>{c.acao.label}</span>
                    <Traco />
                    <span aria-hidden="true">→</span>
                  </a>
                )}
              </li>
            ))}
          </ul>

          <div className="grid gap-lg lg:grid-cols-2">
            <section
              aria-labelledby="endereco"
              data-reveal="up"
              className="flex h-full flex-col gap-sm rounded-lg border border-default bg-page p-lg shadow-card-hover md:p-xl"
            >
              <Eyebrow>Endereço da fábrica</Eyebrow>
              <h2 id="endereco" className="sr-only">
                Endereço da fábrica
              </h2>
              <address className="font-sans text-xl leading-snug font-semibold not-italic text-primary md:text-2xl">
                {enderecoCompleto}
              </address>
              <p className="type-body-sm text-secondary">Horário de atendimento: {exibir(contato.horario)}</p>
              <a
                href={mapa}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "hm-btn mt-auto inline-flex min-h-11 self-start items-center justify-center rounded-md border border-default bg-page px-xl py-sm text-primary hover:border-brand",
                  CAPS,
                )}
              >
                Ver no mapa →
              </a>
            </section>

            <section
              aria-labelledby="orcamento-cta"
              data-reveal="up"
              style={{ "--d": "90ms" } as CSSProperties}
              className="flex h-full flex-col gap-sm rounded-lg border border-dashed border-cream bg-subtle p-lg md:p-xl"
            >
              <Eyebrow>Cotação rápida</Eyebrow>
              <h2 id="orcamento-cta" className="font-sans text-2xl font-semibold text-primary">
                Precisa de um orçamento?
              </h2>
              <p className="type-body text-secondary">
                Monte a lista no catálogo e envie pelo “Meu Orçamento”: o pedido chega com itens, quantidades e cores.
              </p>
              <div className="mt-auto flex flex-col gap-sm pt-xs sm:flex-row">
                <Link
                  href="/produtos"
                  className={cn(
                    "hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-brand bg-brand px-xl py-sm text-on-brand [--btn-fill:var(--color-text-link)] [--btn-fill-text:var(--color-text-on-brand)]",
                    CAPS,
                  )}
                >
                  Ver produtos
                </Link>
                <Link
                  href="/orcamento"
                  className={cn(
                    "hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-default bg-page px-xl py-sm text-primary hover:border-brand",
                    CAPS,
                  )}
                >
                  Meu Orçamento
                </Link>
              </div>
            </section>
          </div>

          <p className="type-caption text-secondary">
            {empresa.razaoSocial} · CNPJ {exibir(empresa.cnpj)}
          </p>
        </Container>
      </section>

      <FinalCta />
    </div>
  );
}
