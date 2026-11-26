import type { Metadata } from "next";
import Image from "next/image";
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

const TRES_ETAPAS = [
  {
    etapa: "Etapa 1",
    titulo: "Conformar",
    subtitulo: "Metalurgia & Aço SAE 1006",
    texto:
      "Corte, dobra e soldagem de tubos metalon SAE/ABNT 1006 (parede de 1,6 mm) e chapas estruturais executados internamente na planta fabril.",
    imagem: "/images/home/collage-sala.webp",
    alt: "Conjuntos escolares AFFMOVEIS com estrutura em tubo de aço instalados em sala de aula",
  },
  {
    etapa: "Etapa 2",
    titulo: "Proteger",
    subtitulo: "Tratamento & Epóxi-Pó",
    texto:
      "Preparação química anticorrosiva seguida de pintura eletrostática epóxi-pó com cura térmica, de alta resistência à corrosão, a impactos e a raios UV.",
    imagem: "/images/home/detail-macro.webp",
    alt: "Detalhe do acabamento superficial e pintura eletrostática epóxi-pó do mobiliário",
  },
  {
    etapa: "Etapa 3",
    titulo: "Equipar",
    subtitulo: "Marcenaria & Montagem Final",
    texto:
      "Produção própria de tampos e assentos em madeira de reflorestamento com fórmica de alta pressão ou resina ABS/polipropileno.",
    imagem: "/images/home/collage-roxo.webp",
    alt: "Conjuntos AFFMOVEIS com tampos e assentos montados em sala de aula",
  },
];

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
            <Eyebrow>Indústria Metalúrgica e de Marcenaria</Eyebrow>
            <h1
              id="sobre-hero-titulo"
              className="type-display text-[clamp(2.25rem,4.6vw,4.25rem)] text-brand-deep"
            >
              Mobiliário escolar fabricado do zero com precisão industrial.
            </h1>
            <p className="max-w-[700px] type-body-lg text-brand-deep/85">
              {sobre.descricao} Unimos metalurgia pesada, tratamento químico de superfície e marcenaria própria em uma única planta industrial para atender redes públicas de ensino, escolas e universidades.
            </p>
          </div>

          {/* Vitrine industrial e escolar interativa */}
          <div>
            <ShowcaseFabril />
          </div>

          {/* Rodapé do Hero */}
          <div className="flex flex-col justify-between gap-lg border-t border-sky pt-lg md:flex-row md:items-center">
            <p className="max-w-[460px] type-body-sm text-secondary">
              A {empresa.razaoSocial} ({empresa.nomeFantasiaCadastro}) controla internamente cada etapa do processo fabril, sem terceirizar a estrutura nem o acabamento.
            </p>
            <div className="flex flex-wrap items-center gap-sm">
              <Link
                href="#inspetor-fabril"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-action px-lg py-xs type-body-sm font-semibold text-on-action transition-colors hover:bg-action-hover"
              >
                Inspecionar padrão fabril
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

      {/* Três etapas do processo fabril */}
      <section
        id="processo-fabril"
        data-tone="light"
        aria-labelledby="tres-etapas-titulo"
        className="brand-section-alt"
      >
        <Container className="py-2xl lg:py-3xl">
          <div className="grid gap-xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-sky">
            <div className="flex flex-col justify-between gap-lg lg:col-span-3 lg:pr-xl">
              <div className="flex flex-col gap-sm">
                <Eyebrow>Como fabricamos</Eyebrow>
                <h2
                  id="tres-etapas-titulo"
                  className="type-display text-3xl text-brand-deep"
                >
                  Da matéria-prima à sala de aula, em três etapas.
                </h2>
              </div>
              <p className="type-body-sm text-secondary">
                Verticalização completa para assegurar que todas as unidades entregues em uma licitação ou pedido escolar tenham o mesmo padrão dimensional.
              </p>
            </div>

            <ol className="grid gap-xl sm:grid-cols-3 lg:col-span-9 lg:gap-0 lg:divide-x lg:divide-sky">
              {TRES_ETAPAS.map((etapa) => (
                <li key={etapa.etapa} className="flex flex-col justify-between gap-lg lg:px-xl">
                  <div className="overflow-hidden rounded-lg border border-sky bg-info">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={etapa.imagem}
                        alt={etapa.alt}
                        fill
                        sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-xs">
                    <span className="font-sans text-xs font-semibold text-link">{etapa.etapa}</span>
                    <h3 className="font-sans text-xl font-bold text-brand-deep">
                      {etapa.titulo}{" "}
                      <span className="block type-body-sm font-medium text-link">{etapa.subtitulo}</span>
                    </h3>
                    <p className="type-body-sm text-secondary">{etapa.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Inspetor interativo de engenharia */}
      <section
        id="inspetor-fabril"
        data-tone="light"
        aria-label="Inspetor de especificações fabris"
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
