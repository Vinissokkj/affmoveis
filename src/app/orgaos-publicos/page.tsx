import type { Metadata } from "next";
import Link from "next/link";
import { DataList } from "@/components/DataList";
import { FinalCta } from "@/components/FinalCta";
import { Eyebrow } from "@/components/home/EditorialTitle";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { StepList } from "@/components/StepList";
import { orgaosPublicos as conteudo } from "@/content/institucional";
import { contato, empresa, exibir } from "@/content/site";
import { openGraphBase } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Órgãos Públicos",
  description: conteudo.descricao,
  alternates: { canonical: "/orgaos-publicos" },
  openGraph: { ...openGraphBase, title: "Para órgãos públicos — AFFMOVEIS", description: conteudo.descricao, url: "/orgaos-publicos" },
};

const CONFORMIDADE_ITENS = [
  {
    label: "Regularização ambiental",
    value: "[documentação ambiental]",
  },
  {
    label: "Estrutura metálica",
    value: "Tubo metalon SAE/ABNT 1006 com parede de 1,6 mm",
  },
  {
    label: "Acabamento",
    value: "Tratamento químico e pintura eletrostática em epóxi-pó",
  },
  {
    label: "Descritivo técnico",
    value: "Texto técnico copiável em cada ficha de produto para termo de referência",
  },
  {
    label: "Abrangência e garantia",
    value: "Entrega para todo o Brasil e garantia de 1 ano",
  },
];

/**
 * Órgãos Públicos — Página sobre fundos de marca (sky) com cartões brancos.
 * Âncoras usadas pelo rodapé: #como-comprar.
 */
export default function OrgaosPublicosPage() {
  return (
    <div className="brand-page text-primary">
      <PageHeader
        breadcrumb={[{ label: "Início", href: "/" }, { label: "Órgãos Públicos" }]}
        eyebrow="Setor Público & Licitações"
        watermark="EDITAL"
        title={conteudo.titulo}
        description={conteudo.descricao}
      />

      <Section
        id="dados-fornecedor"
        eyebrow={conteudo.fornecedor.eyebrow}
        title={conteudo.fornecedor.titulo}
        className="scroll-mt-24"
      >
        <div className="grid grid-cols-1 gap-lg lg:grid-cols-2">
          <div className="brand-surface flex h-full flex-col gap-md p-lg md:p-xl">
            <Eyebrow>Dados do fornecedor</Eyebrow>
            <DataList
              items={[
                { label: "Razão social", value: empresa.razaoSocial },
                { label: "Nome fantasia", value: empresa.nomeFantasiaCadastro },
                { label: "CNPJ", value: exibir(empresa.cnpj) },
                { label: "Telefones", value: contato.telefones.join(" · ") },
                { label: "E-mail", value: exibir(contato.email) },
                { label: "Atividade", value: `Fabricação própria desde ${empresa.fundacao}` },
              ]}
            />
          </div>

          <div className="brand-surface flex h-full flex-col gap-md p-lg md:p-xl">
            <Eyebrow>Documentação & Conformidade</Eyebrow>
            <DataList items={CONFORMIDADE_ITENS} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-md">
          <Link
            href="/orcamento"
            className="hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-transparent bg-action px-xl py-sm text-sm font-semibold text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action)]"
          >
            Solicitar orçamento formal
          </Link>
          <a
            href={empresa.catalogoPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-sky bg-page px-xl py-sm text-sm font-semibold text-brand-deep transition-colors hover:border-brand hover:bg-sky-soft"
          >
            Baixar catálogo oficial (PDF)
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </Section>

      <Section
        id="como-comprar"
        tone="subtle"
        eyebrow={conteudo.comoComprar.eyebrow}
        title={conteudo.comoComprar.titulo}
        className="scroll-mt-24"
      >
        <StepList steps={conteudo.comoComprar.passos} />
        <div className="flex flex-wrap items-center gap-md">
          <Link
            href="/produtos"
            className="hm-btn inline-flex min-h-11 items-center justify-center rounded-md border border-transparent bg-action px-xl py-sm text-sm font-semibold text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action)]"
          >
            Ver catálogo de produtos
          </Link>
          <Link
            href="/qualidade"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-sky bg-page px-xl py-sm text-sm font-semibold text-brand-deep transition-colors hover:border-brand hover:bg-sky-soft"
          >
            Ver especificações técnicas
          </Link>
        </div>
      </Section>

      <FinalCta />
    </div>
  );
}
