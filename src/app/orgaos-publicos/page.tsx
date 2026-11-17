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
 * Âncoras usadas pelo rodapé: #como-comprar.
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
        id="dados-fornecedor"
        numero="01"
        eyebrow={conteudo.fornecedor.eyebrow}
        title={conteudo.fornecedor.titulo}
        className="scroll-mt-24"
      >
        <div className="grid gap-2xl">
          <div data-reveal="up" className="flex max-w-[820px] flex-col gap-sm">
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
        </div>
      </Section>

      <Section
        id="como-comprar"
        numero="02"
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
