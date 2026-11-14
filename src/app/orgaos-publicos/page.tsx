import type { Metadata } from "next";
import Link from "next/link";
import { DataList } from "@/components/DataList";
import { FinalCta } from "@/components/FinalCta";
import { CAPS, Eyebrow } from "@/components/home/EditorialTitle";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { StepList } from "@/components/StepList";
import { orgaosPublicos as conteudo } from "@/content/institucional";
import { contato, empresa, enderecoCompleto, exibir } from "@/content/site";
import { cn } from "@/lib/cn";
import { openGraphBase } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Órgãos Públicos",
  description: conteudo.descricao,
  alternates: { canonical: "/orgaos-publicos" },
  openGraph: { ...openGraphBase, title: "Para órgãos públicos — AFFMOVEIS", description: conteudo.descricao, url: "/orgaos-publicos" },
};

/**
 * Órgãos Públicos — Página em tema 100% claro (Branco & Azul) com grade arquitetônica.
 * Âncoras usadas pelo rodapé: #documentos, #atas, #como-comprar.
 */
export default function OrgaosPublicosPage() {
  return (
    <div className="bg-page text-primary">
      <PageHeader
        breadcrumb={[{ label: "Início", href: "/" }, { label: "Órgãos Públicos" }]}
        eyebrow="Setor Público & Licitações"
        watermark="EDITAL"
        title={conteudo.titulo}
        description={conteudo.descricao}
      />

      <Section
        id="documentos"
        numero="01"
        eyebrow={conteudo.documentos.eyebrow}
        title={conteudo.documentos.titulo}
        className="scroll-mt-24"
      >
        <div className="grid gap-2xl lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream">
          <div data-reveal="up" className="flex flex-col gap-sm lg:pr-2xl">
            <div className="rounded-lg border border-default bg-page p-lg shadow-card-hover">
              <Eyebrow className="mb-sm">Dados do fornecedor</Eyebrow>
              <DataList
                items={[
                  { label: "Razão social", value: empresa.razaoSocial },
                  { label: "CNPJ", value: exibir(empresa.cnpj) },
                  { label: "Porte", value: empresa.porte },
                  { label: "Endereço", value: enderecoCompleto },
                  { label: "Telefone", value: exibir(contato.telefone) },
                  { label: "E-mail", value: exibir(contato.email) },
                ]}
              />
            </div>
            <p className="type-caption text-secondary">
              Razão social, CNPJ, porte, endereço e telefone: cadastro público na Receita Federal.
            </p>
          </div>
          <div data-reveal="up" className="flex flex-col gap-md lg:pl-2xl">
            <p className="type-body-lg text-secondary">{conteudo.documentos.nota}</p>
            <ul className="flex flex-col gap-sm rounded-lg border border-default bg-subtle p-lg type-body text-primary">
              {conteudo.documentos.lista.map((d) => (
                <li key={d} className="flex items-start gap-sm">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <p className="type-body-sm text-secondary">{conteudo.documentos.listaNota}</p>
            <Link
              href="/contato"
              className={cn(
                "hm-btn inline-flex min-h-11 self-start items-center justify-center rounded-md border border-brand bg-brand px-xl py-sm text-on-brand",
                CAPS,
              )}
            >
              Solicitar documentos →
            </Link>
          </div>
        </div>
      </Section>

      <Section
        id="atas"
        tone="page"
        numero="02"
        eyebrow={conteudo.atas.eyebrow}
        title={conteudo.atas.titulo}
        className="scroll-mt-24"
      >
        <div className="flex max-w-[820px] flex-col gap-lg">
          <ul className="flex flex-col gap-md">
            {conteudo.atas.historico.map((h) => (
              <li
                key={h.texto}
                data-reveal="up"
                className="flex flex-col gap-sm rounded-lg border border-default bg-page p-lg shadow-card-hover sm:flex-row sm:items-start sm:gap-xl"
              >
                <span className="shrink-0 font-sans text-3xl leading-none font-bold text-brand sm:text-4xl">
                  {h.ano}
                </span>
                <p className="type-body text-secondary">{h.texto}</p>
              </li>
            ))}
          </ul>
          <p data-reveal="up" className="rounded-lg border border-default bg-subtle p-lg type-body text-secondary">
            <span className="type-body-strong text-primary">Atas vigentes: </span>
            {conteudo.atas.vigentes}
          </p>
        </div>
      </Section>

      <Section
        id="como-comprar"
        numero="03"
        eyebrow={conteudo.comoComprar.eyebrow}
        title={conteudo.comoComprar.titulo}
        className="scroll-mt-24"
      >
        <StepList steps={conteudo.comoComprar.passos} />
        <Link
          href="/produtos"
          className={cn(
            "hm-btn inline-flex min-h-11 self-start items-center justify-center rounded-md border border-brand bg-brand px-xl py-sm text-on-brand [--btn-fill:var(--color-text-link)] [--btn-fill-text:var(--color-text-on-brand)]",
            CAPS,
          )}
        >
          Ver catálogo →
        </Link>
      </Section>

      <FinalCta />
    </div>
  );
}
