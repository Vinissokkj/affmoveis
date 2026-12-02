import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { DataList } from "@/components/DataList";
import { FinalCta } from "@/components/FinalCta";
import { CAPS, Eyebrow } from "@/components/home/EditorialTitle";
import {
  InspetorFabril,
  PainelCredenciais,
  SeletorAmbientes,
  ShowcaseFabril,
} from "@/components/sobre/SobreInteractive";
import { Container } from "@/components/ui/Container";
import { sobre } from "@/content/institucional";
import { empresa, exibir } from "@/content/site";
import { cn } from "@/lib/cn";
import { openGraphBase } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Sobre",
  description: sobre.descricao,
  alternates: { canonical: "/sobre" },
  openGraph: { ...openGraphBase, title: sobre.titulo, description: sobre.descricao, url: "/sobre" },
};

/**
 * Página Sobre (/sobre) — seções alternando fundos de marca (sky) com cartões brancos por cima.
 */
export default function SobrePage() {
  return (
    <div className="brand-page text-primary">
      {/* Hero arquitetônico com vitrine interativa */}
      <section
        data-tone="light"
        aria-labelledby="sobre-hero-titulo"
        className="brand-section-sky"
      >
        <Container className="flex flex-col gap-2xl py-2xl lg:py-3xl">
          <div className="flex flex-wrap items-center justify-between gap-md border-b border-sky pb-md">
            <Breadcrumb onColor items={[{ label: "Início", href: "/" }, { label: "Sobre a AFFMOVEIS" }]} />
            <span className={cn("text-link tabular-nums", CAPS)}>
              Fundada em {empresa.fundacao} · CNPJ {exibir(empresa.cnpj)}
            </span>
          </div>

          <div className="mx-auto flex max-w-[920px] flex-col items-center gap-lg text-center">
            <Eyebrow>Mobiliário escolar e institucional</Eyebrow>
            <h1
              id="sobre-hero-titulo"
              className="type-display text-[clamp(2.25rem,4.6vw,4.25rem)] text-brand-deep"
            >
              Mobiliário escolar fabricado com padrão e durabilidade.
            </h1>
            <p className="max-w-[700px] type-body-lg text-brand-deep/85">
              {sobre.descricao} Atendemos redes públicas de ensino, escolas e universidades.
            </p>
          </div>

          {/* Vitrine industrial e escolar interativa */}
          <div>
            <ShowcaseFabril />
          </div>

          {/* Rodapé do Hero */}
          <div className="flex flex-col justify-between gap-lg border-t border-sky pt-lg md:flex-row md:items-center">
            <p className="max-w-[460px] type-body-sm text-secondary">
              A {empresa.razaoSocial} ({empresa.nomeFantasiaCadastro}) é fabricante de mobiliário escolar e institucional.
            </p>
            <div className="flex flex-wrap items-center gap-sm">
              <Link
                href="#especificacoes"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-action px-lg py-xs type-body-sm font-semibold text-on-action transition-colors hover:bg-action-hover"
              >
                Ver especificações
              </Link>
              <Link
                href="#dados-cadastrais"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-sky bg-page px-lg py-xs type-body-sm font-semibold text-brand-deep transition-colors hover:border-brand hover:bg-sky-soft"
              >
                Dados cadastrais
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Manifesto em duas colunas */}
      <section
        data-tone="light"
        aria-labelledby="manifesto-titulo"
        className="brand-page"
      >
        <Container className="grid gap-xl py-2xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-sky lg:py-3xl">
          <div className="flex flex-col justify-center gap-md lg:col-span-7 lg:pr-2xl">
            <Eyebrow>Engenharia para uso intensivo</Eyebrow>
            <h2
              id="manifesto-titulo"
              className="type-display text-3xl text-brand-deep sm:text-4xl lg:text-[2.75rem]"
            >
              A rotina de uma sala de aula é implacável. Seu mobiliário não pode falhar.
            </h2>
          </div>
          <div className="flex flex-col justify-center gap-md lg:col-span-5 lg:pl-2xl">
            {sobre.historia.map((paragrafo) => (
              <p key={paragrafo} className="type-body text-secondary">
                {paragrafo}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* Inspetor interativo de engenharia */}
      <section
        id="especificacoes"
        data-tone="light"
        aria-label="Especificações técnicas"
        className="scroll-mt-20 brand-page"
      >
        <Container className="py-2xl lg:py-3xl">
          <InspetorFabril />
        </Container>
      </section>

      {/* Seletor de ambientes e setores atendidos */}
      <section
        id="setores-atendidos"
        data-tone="light"
        aria-labelledby="setores-titulo"
        className="brand-section-alt"
      >
        <Container className="flex flex-col gap-xl py-2xl lg:py-3xl">
          <div className="grid items-end gap-lg lg:grid-cols-12">
            <div className="flex flex-col gap-xs lg:col-span-7">
              <Eyebrow>Aplicações & Ambientes</Eyebrow>
              <h2
                id="setores-titulo"
                className="type-display text-3xl text-brand-deep sm:text-4xl"
              >
                Onde a durabilidade e a padronização fazem diferença.
              </h2>
            </div>
            <p className="type-body text-secondary lg:col-span-5">
              A AFFMOVEIS equipa instituições que precisam defender cada aquisição com longevidade, ergonomia adequada à faixa etária e assistência direta do fabricante.
            </p>
          </div>

          <SeletorAmbientes />
        </Container>
      </section>

      {/* Painel interativo de credenciais e métricas */}
      <section
        data-tone="light"
        aria-label="Credenciais e indicadores da indústria"
        className="brand-section-sky"
      >
        <Container className="py-2xl lg:py-3xl">
          <PainelCredenciais />
        </Container>
      </section>

      {/* Dados cadastrais e atividades registradas */}
      <section
        id="dados-cadastrais"
        data-tone="light"
        aria-labelledby="cadastro-oficial-titulo"
        className="scroll-mt-20 brand-page"
      >
        <Container className="grid gap-2xl py-2xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-sky lg:py-3xl">
          {/* Quadro oficial de identificação */}
          <div className="flex flex-col justify-between gap-lg lg:col-span-6 lg:pr-2xl">
            <div className="flex flex-col gap-sm">
              <Eyebrow>Transparência Cadastral</Eyebrow>
              <h2
                id="cadastro-oficial-titulo"
                className="type-display text-3xl text-brand-deep"
              >
                Dados da empresa
              </h2>
              <p className="type-body text-secondary">
                Informações públicas para consulta de pregoeiros, comissões de licitação, gestores escolares e departamentos de compras.
              </p>
            </div>

            <div className="brand-surface p-lg">
              <DataList
                items={[
                  { label: "Razão social", value: empresa.razaoSocial },
                  { label: "Nome fantasia", value: empresa.nomeFantasiaCadastro },
                  { label: "CNPJ", value: exibir(empresa.cnpj) },
                  { label: "Início das atividades", value: empresa.fundacao },
                ]}
              />
            </div>
          </div>

          {/* Atividades registradas (CNAEs) */}
          <div className="flex flex-col justify-between gap-lg lg:col-span-6 lg:pl-2xl">
            <div className="flex flex-col gap-sm">
              <Eyebrow>{sobre.oQueFazemos.eyebrow}</Eyebrow>
              <h3 className="type-display text-2xl text-brand-deep sm:text-3xl">
                {sobre.oQueFazemos.titulo}
              </h3>
              <p className="type-body text-secondary">
                Escopo industrial registrado que habilita a empresa ao fornecimento de mobiliário metálico, de madeira e serviços correlatos:
              </p>
            </div>

            <ul className="grid gap-md sm:grid-cols-2">
              {sobre.oQueFazemos.itens.map((item) => (
                <li
                  key={item.titulo}
                  className="brand-surface brand-card-bar flex flex-col gap-xs p-lg"
                >
                  <h4 className="font-sans text-lg font-bold text-brand-deep">{item.titulo}</h4>
                  <p className="type-body-sm text-secondary">{item.texto}</p>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-md border-t border-sky pt-md">
              <Link
                href="/qualidade"
                className="inline-flex min-h-11 items-center type-body-sm font-semibold text-link hover:text-brand-deep hover:underline"
              >
                Ver especificações e normas técnicas
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <FinalCta />
    </div>
  );
}
