import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { DataList } from "@/components/DataList";
import { FinalCta } from "@/components/FinalCta";
import { CAPS, Eyebrow } from "@/components/home/EditorialTitle";
import { SplitText } from "@/components/home/SplitText";
import {
  InspetorFabril,
  PainelCredenciais,
  SeletorAmbientes,
  ShowcaseVideosFabril,
} from "@/components/sobre/SobreInteractive";
import { Container } from "@/components/ui/Container";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { sobre } from "@/content/institucional";
import { empresa, enderecoCompleto, exibir } from "@/content/site";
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
    numero: "01",
    titulo: "Conformar",
    subtitulo: "Metalurgia & Aço SAE 1006",
    texto:
      "Corte, dobra e soldagem de tubos metalon SAE/ABNT 1006 (parede de 1,6 mm) e chapas estruturais executados internamente na planta fabril.",
    video: "/videos/metalurgia-fabril.mp4",
    poster: "/images/home/detail-macro.webp",
  },
  {
    numero: "02",
    titulo: "Proteger",
    subtitulo: "Tratamento & Epóxi-Pó",
    texto:
      "Preparação química anticorrosiva seguida de pintura eletrostática epóxi-pó com cura térmica e ensaios de névoa salina e câmara úmida (NBR 8094 e 8095).",
    imagem: "/images/home/detail-macro.webp",
  },
  {
    numero: "03",
    titulo: "Equipar",
    subtitulo: "Marcenaria & Montagem Final",
    texto:
      "Produção própria de tampos e assentos em madeira de reflorestamento com fórmica de alta pressão ou resina ABS/polipropileno.",
    video: "/videos/marcenaria-industrial.mp4",
    poster: "/images/home/welcome-ambiente.webp",
  },
];

/**
 * Página Sobre (/sobre) — Arquitetura interativa em grade tracejada inspirada no vídeo de referência (QED),
 * 100% em tema claro (branco e azul institucional da logo AFFMOVEIS).
 */
export default function SobrePage() {
  return (
    <div className="bg-page text-primary">
      {/* ==================== 01. HERO ARQUITETÔNICO COM VÍDEO INTERATIVO ==================== */}
      <section
        data-tone="light"
        aria-labelledby="sobre-hero-titulo"
        className="border-b border-dashed border-cream bg-page"
      >
        <Container className="flex flex-col gap-2xl py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
          <div className="flex flex-wrap items-center justify-between gap-md border-b border-dashed border-cream pb-md">
            <Breadcrumb items={[{ label: "Início", href: "/" }, { label: "Sobre a AFFMOVEIS" }]} />
            <span className={cn("text-link tabular-nums", CAPS)}>
              FUNDADA EM {empresa.fundacao} · CNPJ {exibir(empresa.cnpj)}
            </span>
          </div>

          <div className="mx-auto flex max-w-[920px] flex-col items-center gap-lg text-center">
            <Eyebrow numero="01">Indústria Metalúrgica e de Marcenaria</Eyebrow>
            <h1
              id="sobre-hero-titulo"
              data-reveal="split"
              className="font-sans text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-primary"
            >
              <span className="sr-only">
                Mobiliário escolar fabricado do zero com precisão industrial.
              </span>
              <SplitText texto="Mobiliário escolar fabricado do zero com precisão industrial." />
            </h1>
            <p data-reveal="up" className="max-w-[700px] type-body-lg text-secondary">
              {sobre.descricao} Unimos metalurgia pesada, tratamento químico de superfície e marcenaria própria em uma única planta industrial para atender redes públicas de ensino, escolas e universidades.
            </p>
          </div>

          {/* Vitrine de vídeo industrial e escolar interativa */}
          <div data-reveal="up">
            <ShowcaseVideosFabril />
          </div>

          {/* Rodapé do Hero estilo QED (texto descritivo à esquerda + CTAs à direita) */}
          <div className="flex flex-col justify-between gap-lg border-t border-dashed border-cream pt-lg md:flex-row md:items-center">
            <p className="max-w-[460px] type-body-sm text-secondary">
              A {empresa.razaoSocial} ({empresa.nomeFantasiaCadastro}) controla internamente cada etapa do processo fabril em {empresa.cidade} ({empresa.uf}), sem terceirizar a estrutura nem o acabamento.
            </p>
            <div className="flex flex-wrap items-center gap-sm">
              <Link
                href="#inspetor-fabril"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand px-lg py-xs type-body-sm font-semibold text-on-brand transition-colors hover:bg-action-hover"
              >
                Inspecionar padrão fabril
              </Link>
              <Link
                href="#dados-cadastrais"
                className="inline-flex min-h-11 items-center gap-xs rounded-md border border-default bg-page px-lg py-xs type-body-sm font-semibold text-primary transition-colors hover:border-brand hover:bg-subtle"
              >
                <span>Dados cadastrais</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ==================== 02. MANIFESTO EM DUAS COLUNAS (ESTILO QED) ==================== */}
      <section
        data-tone="light"
        aria-labelledby="manifesto-titulo"
        className="border-b border-dashed border-cream bg-page"
      >
        <Container className="grid gap-xl py-2xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
          <div className="flex flex-col justify-center gap-md lg:col-span-7 lg:pr-2xl">
            <span className={cn("text-link", CAPS)}>02 · Engenharia para Uso Intensivo</span>
            <h2
              id="manifesto-titulo"
              className="font-sans text-3xl leading-[1.12] font-semibold tracking-[-0.025em] text-primary sm:text-4xl lg:text-[2.75rem]"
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

      {/* ==================== 03. TRÊS ETAPAS COM VÍDEOS E GRADE TRACEJADA ==================== */}
      <section
        id="processo-fabril"
        data-tone="light"
        aria-labelledby="tres-etapas-titulo"
        className="border-b border-dashed border-cream bg-page"
      >
        <Container className="py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
          <div className="grid gap-xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream">
            {/* Coluna de chamada à esquerda */}
            <div className="flex flex-col justify-between gap-lg lg:col-span-3 lg:pr-xl">
              <div className="flex flex-col gap-sm">
                <span className={cn("text-link", CAPS)}>03 · Como fabricamos</span>
                <h2
                  id="tres-etapas-titulo"
                  className="font-sans text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-primary"
                >
                  Da matéria-prima à sala de aula, em três etapas.
                </h2>
              </div>
              <p className="type-body-sm text-secondary">
                Verticalização completa para assegurar que todas as unidades entregues em uma licitação ou pedido escolar tenham o mesmo padrão dimensional.
              </p>
            </div>

            {/* Três colunas de etapas separadas por linhas tracejadas */}
            <ol className="grid gap-xl sm:grid-cols-3 lg:col-span-9 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream">
              {TRES_ETAPAS.map((etapa) => (
                <li key={etapa.numero} className="flex flex-col justify-between gap-lg lg:px-xl">
                  <div className="overflow-hidden rounded-lg border border-default bg-subtle">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      {etapa.video ? (
                        <LazyVideo
                          src={etapa.video}
                          poster={etapa.poster}
                          sizes="(min-width: 1024px) 280px, 100vw"
                          className="size-full"
                        />
                      ) : (
                        <Image
                          src={etapa.imagem!}
                          alt={etapa.subtitulo}
                          fill
                          sizes="(min-width: 1024px) 280px, 100vw"
                          className="object-cover"
                        />
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-xs">
                    <span className="font-mono text-xs font-semibold text-link">{etapa.numero}</span>
                    <h3 className="font-sans text-xl font-semibold text-primary">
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

      {/* ==================== 04. INSPETOR INTERATIVO DE ENGENHARIA (ESTILO QED) ==================== */}
      <section
        id="inspetor-fabril"
        data-tone="light"
        aria-label="Inspetor de especificações fabris"
        className="scroll-mt-20 border-b border-dashed border-cream bg-page"
      >
        <Container className="py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
          <InspetorFabril />
        </Container>
      </section>

      {/* ==================== 05. SELETOR DE AMBIENTES E SETORES ATENDIDOS ==================== */}
      <section
        id="setores-atendidos"
        data-tone="light"
        aria-labelledby="setores-titulo"
        className="border-b border-dashed border-cream bg-page"
      >
        <Container className="flex flex-col gap-xl py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
          <div className="grid items-end gap-lg lg:grid-cols-12">
            <div className="flex flex-col gap-xs lg:col-span-7">
              <span className={cn("text-link", CAPS)}>05 · Aplicações & Ambientes</span>
              <h2
                id="setores-titulo"
                className="font-sans text-3xl leading-[1.14] font-semibold tracking-[-0.02em] text-primary sm:text-4xl"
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

      {/* ==================== 06. PAINEL INTERATIVO DE CREDENCIAIS E MÉTRICAS ==================== */}
      <section
        data-tone="light"
        aria-label="Credenciais e indicadores da indústria"
        className="border-b border-dashed border-cream bg-subtle/40"
      >
        <Container className="py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
          <PainelCredenciais />
        </Container>
      </section>

      {/* ==================== 07. DADOS CADASTRAIS E ATIVIDADES REGISTRADAS ==================== */}
      <section
        id="dados-cadastrais"
        data-tone="light"
        aria-labelledby="cadastro-oficial-titulo"
        className="scroll-mt-20 border-b border-dashed border-cream bg-page"
      >
        <Container className="grid gap-2xl py-2xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
          {/* Quadro oficial de identificação */}
          <div className="flex flex-col justify-between gap-lg lg:col-span-6 lg:pr-2xl">
            <div className="flex flex-col gap-sm">
              <Eyebrow numero="07">Transparência Cadastral</Eyebrow>
              <h2
                id="cadastro-oficial-titulo"
                className="font-sans text-3xl font-semibold tracking-[-0.02em] text-primary"
              >
                Identificação oficial na Receita Federal
              </h2>
              <p className="type-body text-secondary">
                Informações públicas para consulta de pregoeiros, comissões de licitação, gestores escolares e departamentos de compras.
              </p>
            </div>

            <div className="rounded-lg border border-default bg-page p-lg shadow-card-hover">
              <DataList
                items={[
                  { label: "Razão social", value: empresa.razaoSocial },
                  { label: "Nome fantasia", value: empresa.nomeFantasiaCadastro },
                  { label: "CNPJ", value: exibir(empresa.cnpj) },
                  { label: "Início das atividades", value: empresa.fundacaoData },
                  { label: "Porte empresarial", value: empresa.porte },
                  { label: "Endereço fabril", value: enderecoCompleto },
                ]}
              />
            </div>

            <p className="type-caption text-secondary">
              Fonte: Cadastro Nacional da Pessoa Jurídica (Receita Federal do Brasil).
            </p>
          </div>

          {/* Atividades registradas (CNAEs) */}
          <div className="flex flex-col justify-between gap-lg lg:col-span-6 lg:pl-2xl">
            <div className="flex flex-col gap-sm">
              <Eyebrow>{sobre.oQueFazemos.eyebrow}</Eyebrow>
              <h3 className="font-sans text-2xl font-semibold text-primary sm:text-3xl">
                {sobre.oQueFazemos.titulo}
              </h3>
              <p className="type-body text-secondary">
                Escopo industrial registrado que habilita a empresa ao fornecimento de mobiliário metálico, de madeira e serviços correlatos:
              </p>
            </div>

            <ul className="grid gap-md sm:grid-cols-2">
              {sobre.oQueFazemos.itens.map((item, i) => (
                <li
                  key={item.titulo}
                  className="flex flex-col gap-xs rounded-lg border border-dashed border-cream bg-subtle/60 p-lg"
                >
                  <span className="font-mono text-xs font-semibold text-link">
                    ATIVIDADE 0{i + 1}
                  </span>
                  <h4 className="font-sans text-lg font-semibold text-primary">{item.titulo}</h4>
                  <p className="type-body-sm text-secondary">{item.texto}</p>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-md border-t border-dashed border-cream pt-md">
              <Link
                href="/orgaos-publicos#documentos"
                className="inline-flex min-h-11 items-center gap-xs rounded-md bg-brand px-lg py-xs type-body-sm font-semibold text-on-brand transition-colors hover:bg-action-hover"
              >
                <span>Documentação para licitações</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/qualidade"
                className="inline-flex min-h-11 items-center gap-xs type-body-sm font-semibold text-link hover:text-primary hover:underline"
              >
                <span>Ver ensaios e normas técnicas</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <FinalCta />
    </div>
  );
}
