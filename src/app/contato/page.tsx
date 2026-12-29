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
  const whatsapp = whatsappUrl("Olá! Gostaria de falar com o time comercial da AFFMOVEIS.");
  const whatsappFixo = `https://wa.me/55${contato.whatsappFixo.replace(/\D/g, "")}`;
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
      acao: isPendente(contato.email) ? null : { label: "Enviar e-mail", href: `mailto:${email}`, externo: false },
    },
    {
      titulo: "WhatsApp",
      valor: whatsapp ? "Atendimento comercial" : exibir(contato.whatsapp),
      acao: whatsapp ? { label: "Abrir WhatsApp", href: whatsapp, externo: true } : null,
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
                    target={c.acao.externo ? "_blank" : undefined}
                    rel={c.acao.externo ? "noopener noreferrer" : undefined}
                    className={cn(LINK_TRACO, "mt-auto pt-sm text-link hover:text-brand-deep")}
                  >
                    <span>{c.acao.label}</span>
                    {c.acao.externo && <span className="sr-only"> (abre em nova aba)</span>}
                    <Traco />
                  </a>
                )}
                {c.titulo === "WhatsApp" && (
                  <a
                    href={whatsappFixo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(LINK_TRACO, "text-link hover:text-brand-deep")}
                  >
                    <span>WhatsApp do fixo: {contato.whatsappFixo}</span>
                    <span className="sr-only"> (abre em nova aba)</span>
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
                Monte a lista no catálogo e envie pelo “Meu Orçamento”: o pedido chega com itens, quantidades e cores.
              </p>
              <div className="mt-auto flex flex-col gap-sm pt-xs sm:flex-row">
                <Link
                  href="/produtos"
                  className="hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-transparent bg-action px-xl py-sm text-sm font-semibold text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action)]"
                >
                  Ver produtos
                </Link>
                <Link
                  href="/orcamento"
                  className="hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-sky bg-page px-xl py-sm text-sm font-semibold text-brand-deep hover:border-brand"
                >
                  Meu Orçamento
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
