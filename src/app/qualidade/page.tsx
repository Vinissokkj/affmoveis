import type { Metadata } from "next";
import Image from "next/image";
import { FeatureGrid } from "@/components/FeatureGrid";
import { FinalCta } from "@/components/FinalCta";
import { CAPS, Eyebrow } from "@/components/home/EditorialTitle";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { qualidade } from "@/content/institucional";
import { coresEstrutura, coresResinaAdulto, coresResinaInfantil, coresTampo } from "@/content/products";
import { cn } from "@/lib/cn";
import { openGraphBase } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Qualidade",
  description: qualidade.descricao,
  alternates: { canonical: "/qualidade" },
  openGraph: { ...openGraphBase, title: "Qualidade — AFFMOVEIS", description: qualidade.descricao, url: "/qualidade" },
};

const paletas = [
  { titulo: "Estrutura", cores: coresEstrutura },
  { titulo: "Fórmica", cores: coresTampo },
  { titulo: "Resina adulto", cores: coresResinaAdulto },
  { titulo: "Resina infantil", cores: coresResinaInfantil },
];

/**
 * Qualidade — Processo produtivo, especificações, sustentabilidade e cores em grade arquitetônica clara (Branco & Azul).
 */
export default function QualidadePage() {
  return (
    <div className="bg-page text-primary">
      <PageHeader
        breadcrumb={[{ label: "Início", href: "/" }, { label: "Qualidade" }]}
        eyebrow="Engenharia & Acabamento"
        watermark="AFF"
        title={qualidade.titulo}
        description={qualidade.descricao}
      />

      <Section
        id="processo"
        numero="01"
        eyebrow={qualidade.processo.eyebrow}
        title={qualidade.processo.titulo}
        className="scroll-mt-24"
      >
        <div className="grid gap-xl lg:grid-cols-12 lg:items-center">
          <figure className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-default bg-subtle shadow-card-hover lg:col-span-5">
            <Image
              src="/images/home/metalurgia-fabril.webp"
              alt="Conformação e dobra de chapas e estruturas metálicas na planta industrial da AFFMOVEIS"
              fill
              preload
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </figure>
          <p data-reveal="up" className="type-body-lg text-secondary lg:col-span-7">
            Do corte inicial de tubos e chapas até a pintura eletrostática e a conferência de montagem, todas as
            etapas acontecem sob controle interno para assegurar padronização entre lotes escolares e contratos
            públicos.
          </p>
        </div>
        <FeatureGrid items={qualidade.processo.etapas} columns={3} />
      </Section>

      <Section
        id="materiais"
        tone="page"
        numero="02"
        eyebrow={qualidade.especificacoes.eyebrow}
        title={qualidade.especificacoes.titulo}
        className="scroll-mt-24"
      >
        <FeatureGrid items={qualidade.especificacoes.itens} />

        <p className="type-caption text-secondary">{qualidade.especificacoes.fonte}</p>
      </Section>

      <Section
        id="tamanhos"
        spacing="md"
        numero="06"
        eyebrow="Ergonomia por faixa etária"
        title={qualidade.tamanhos.titulo}
        className="scroll-mt-24"
      >
        <div className="flex flex-col gap-md">
          <p data-reveal="up" className="type-body text-secondary">
            {qualidade.tamanhos.nota}
          </p>
          <div
            data-reveal="up"
            className="overflow-x-auto rounded-lg border border-default bg-page p-sm shadow-card-hover md:p-lg"
          >
            <table className="w-full min-w-[560px] border-collapse text-left type-body">
              <caption className="sr-only">{qualidade.tamanhos.titulo}</caption>
              <thead>
                <tr className="border-b border-default">
                  <th scope="col" className="px-xs py-sm">
                    <span className="sr-only">Peça</span>
                  </th>
                  {qualidade.tamanhos.colunas.map((c, i) => (
                    <th key={c} scope="col" className="px-xs py-sm font-sans text-lg font-semibold text-primary">
                      {c}
                      <span className="block font-sans type-caption font-normal text-secondary">
                        {qualidade.tamanhos.idades[i]}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(["mesa", "cadeira"] as const).map((linha) => (
                  <tr key={linha} className="border-b border-default last:border-b-0">
                    <th scope="row" className={cn("px-xs py-sm text-brand", CAPS)}>
                      {linha === "mesa" ? "Mesa" : "Cadeira"}
                    </th>
                    {qualidade.tamanhos[linha].map((v, i) => (
                      <td
                        key={qualidade.tamanhos.colunas[i]}
                        className="px-xs py-sm font-sans text-xl font-semibold tabular-nums text-primary"
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section
        id="sustentabilidade"
        tone="page"
        numero="03"
        eyebrow={qualidade.sustentabilidade.eyebrow}
        title={qualidade.sustentabilidade.titulo}
        className="scroll-mt-24"
      >
        <FeatureGrid items={qualidade.sustentabilidade.itens} columns={3} />
      </Section>

      <Section
        id="acabamento"
        spacing="md"
        numero="04"
        eyebrow={qualidade.acabamento.eyebrow}
        title={qualidade.acabamento.titulo}
        className="scroll-mt-24"
      >
        <p data-reveal="up" className="max-w-[820px] type-body-lg text-secondary">
          {qualidade.acabamento.texto}
        </p>
      </Section>

      <Section
        id="cores"
        tone="page"
        numero="05"
        eyebrow={qualidade.cores.eyebrow}
        title={qualidade.cores.titulo}
        className="scroll-mt-24"
      >
        <div className="grid gap-md md:grid-cols-2">
          {paletas.map((p) => (
            <div
              key={p.titulo}
              data-reveal="up"
              className="flex flex-col gap-sm rounded-lg border border-default bg-page p-lg shadow-card-hover"
            >
              <h3 className={cn("text-brand", CAPS)}>
                {p.titulo} ({p.cores.length})
              </h3>
              <ul className="flex flex-wrap gap-sm" aria-label={`Paleta: ${p.titulo}`}>
                {p.cores.map((cor) => (
                  <li
                    key={cor.slug}
                    className="inline-flex items-center gap-xs rounded-full border border-default bg-subtle px-sm py-2xs type-body-sm text-primary"
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: cor.amostra }}
                      className="size-4 rounded-full border border-default"
                    />
                    {cor.nome}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="type-caption text-secondary">{qualidade.cores.nota}</p>
      </Section>

      <Section id="garantia" spacing="md" className="scroll-mt-24">
        <div
          data-reveal="up"
          className="flex flex-col gap-lg rounded-lg border border-dashed border-cream bg-subtle p-lg md:flex-row md:items-center md:justify-between md:p-xl"
        >
          <div className="flex flex-col gap-xs">
            <Eyebrow numero="07">Cobertura</Eyebrow>
            <h2 className="font-sans text-2xl font-semibold text-primary">{qualidade.garantia.titulo}</h2>
            <p className="type-body text-secondary">{qualidade.garantia.texto}</p>
          </div>
        </div>
      </Section>

      <FinalCta />
    </div>
  );
}
