import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/FinalCta";
import { Eyebrow, LINK_TRACO, Traco } from "@/components/home/EditorialTitle";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/ui/Container";
import { contatoPagina } from "@/content/institucional";
import { contato, empresa, exibir, isPendente, telHref } from "@/content/site";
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
 * Contato — fundos de marca (sky) com cartões brancos por cima.
 */
export default function ContatoPage() {
  const mensagem = encodeURIComponent("Olá! Gostaria de falar com o time comercial da AFFMOVEIS.");
  const email = exibir(contato.email);

  const canais = [
    {
      titulo: "Telefone",
      valor: "",
      acao: null,
    },
    {
      titulo: "E-mail",
      valor: email,
      acao: isPendente(contato.email) ? null : { label: "Enviar e-mail", href: `mailto:${email}` },
    },
    {
      titulo: "WhatsApp",
      valor: "",
      acao: null,
    },
  ];

  return (
    <div className="brand-page text-primary">
      <PageHeader
        breadcrumb={[{ label: "Início", href: "/" }, { label: "Contato" }]}
        eyebrow="Atendimento Comercial"
        watermark="CONTATO"
        title={contatoPagina.titulo}
        description={contatoPagina.descricao}
      />

      <section className="brand-section-alt">
        <Container className="flex flex-col gap-2xl py-2xl lg:py-3xl">
          <ul className="grid gap-lg md:grid-cols-3">
            {canais.map((c) => (
              <li
                key={c.titulo}
                className="brand-surface brand-card-bar group flex min-w-0 flex-col gap-sm p-lg"
              >
                <div className="flex items-center justify-between gap-sm border-b border-sky pb-xs">
                  <h2 className="text-sm font-semibold text-brand-deep">
                    {c.titulo}
                  </h2>
                  <span aria-hidden="true" className="h-[2px] w-6 bg-accent transition-all duration-300 group-hover:w-10" />
                </div>
                {c.titulo === "Telefone" ? (
                  <ul className="flex flex-col gap-xs">
                    {contato.telefones.map((t) => (
                      <li key={t}>
                        <a
                          href={telHref(t)}
                          className="break-words text-xl font-semibold tabular-nums text-brand-deep hover:text-link"
                        >
                          {t}
                          <span className="sr-only"> (ligar)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : c.titulo === "WhatsApp" ? (
                  <ul className="flex flex-col gap-sm">
                    {contato.whatsapps.map(({ nome, numero }) => (
                      <li key={numero}>
                        <a
                          href={`https://wa.me/55${numero.replace(/\D/g, "")}?text=${mensagem}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col text-brand-deep hover:text-link"
                        >
                          <span className="text-sm font-semibold text-link">{nome}</span>
                          <span className="text-xl font-semibold tabular-nums">{numero}</span>
                          <span className="sr-only"> (abrir WhatsApp em nova aba)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                <p
                  className={cn(
                    "font-sans font-semibold text-brand-deep",
                    c.titulo === "E-mail"
                      ? "break-words text-base xl:text-[1.0625rem]"
                      : "break-words text-xl",
                  )}
                >
                  {c.valor}
                </p>
                )}
                {c.acao && (
                  <a
                    href={c.acao.href}
                    className={cn(LINK_TRACO, "mt-auto pt-sm text-link hover:text-brand-deep")}
                  >
                    <span>{c.acao.label}</span>
                    <Traco />
                  </a>
                )}
              </li>
            ))}
          </ul>

          <div className="grid gap-lg lg:grid-cols-2">
            <section
              aria-labelledby="horario"
              className="brand-surface flex h-full flex-col gap-sm p-lg md:p-xl"
            >
              <Eyebrow>Horário de atendimento</Eyebrow>
              <h2 id="horario" className="type-display text-xl leading-snug text-brand-deep md:text-2xl">
                {exibir(contato.horario)}
              </h2>
              <p className="type-body text-secondary">
                O time comercial responde em até 1 hora no horário de atendimento. Entregamos mobiliário escolar e institucional para todo o Brasil.
              </p>
              <dl className="mt-auto grid gap-xs border-t border-sky pt-md type-body-sm text-secondary sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold text-brand-deep">Razão social</dt>
                  <dd>{empresa.razaoSocial}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-brand-deep">CNPJ</dt>
                  <dd className="tabular-nums">{exibir(empresa.cnpj)}</dd>
                </div>
              </dl>
            </section>

            <section
              aria-labelledby="orcamento-cta"
              className="brand-surface-tint flex h-full flex-col gap-sm p-lg md:p-xl"
            >
              <Eyebrow>Cotação rápida</Eyebrow>
              <h2 id="orcamento-cta" className="type-display text-2xl text-brand-deep">
                Precisa de um orçamento?
              </h2>
              <p className="type-body text-secondary">
                Diga no WhatsApp quais modelos, quantidades e cores você precisa. Nossa equipe responde com a proposta.
              </p>
              <div className="mt-auto flex flex-col gap-sm pt-xs sm:flex-row">
                <a
                  href={whatsappUrl("Olá! Vim pelo site e gostaria de um orçamento.") ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-transparent bg-action px-xl py-sm text-sm font-semibold text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action)]"
                >
                  Falar no WhatsApp
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
                <Link
                  href="/produtos"
                  className="hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-sky bg-page px-xl py-sm text-sm font-semibold text-brand-deep hover:border-brand"
                >
                  Ver produtos
                </Link>
              </div>
            </section>
          </div>
        </Container>
      </section>

      <FinalCta />
    </div>
  );
}
