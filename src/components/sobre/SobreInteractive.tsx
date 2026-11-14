"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { CAPS } from "@/components/home/EditorialTitle";
import { cn } from "@/lib/cn";

export type CapacidadeFabril = {
  id: string;
  campoFicha: string;
  valorFicha: string;
  detalheFicha: string;
  titulo: string;
  descricao: string;
  icone: "tubo" | "solda" | "pintura" | "madeira" | "resina" | "atas";
};

const CAPACIDADES: CapacidadeFabril[] = [
  {
    id: "estrutura",
    campoFicha: "Estrutura",
    valorFicha: "Tubo metalon SAE/ABNT 1006, parede de 1,6 mm",
    detalheFicha: "Conformação mecânica de tubos e chapas de aço carbono para uso escolar intensivo.",
    titulo: "Tubo SAE/ABNT 1006 (1,6 mm)",
    descricao:
      "Estrutura tubular dimensionada para suportar a rotina diária de salas de aula, com parede de 1,6 mm de espessura.",
    icone: "tubo",
  },
  {
    id: "solda",
    campoFicha: "Solda e dobra",
    valorFicha: "Corte, dobra e solda na própria fábrica",
    detalheFicha: "União integral na própria metalúrgica antes do tratamento químico.",
    titulo: "Solda e Dobra de Precisão",
    descricao:
      "Preparação dos tubos e chapas, conformação e soldagem executadas integralmente dentro do parque fabril em Rio de Janeiro.",
    icone: "solda",
  },
  {
    id: "pintura",
    campoFicha: "Pintura",
    valorFicha: "Eletrostática epóxi-pó, NBR 8094 e 8095",
    detalheFicha: "Preparação química anticorrosiva seguida de cura térmica; ensaios de névoa salina e câmara úmida.",
    titulo: "Ensaios NBR 8094 / 8095",
    descricao:
      "Pintura eletrostática epóxi-pó precedida de tratamento químico, com ensaios de névoa salina e câmara úmida.",
    icone: "pintura",
  },
  {
    id: "madeira",
    campoFicha: "Marcenaria",
    valorFicha: "Compensado de reflorestamento e fórmica",
    detalheFicha: "Matéria-prima com [documentação ambiental].",
    titulo: "Compensado & Fórmica de Alta Pressão",
    descricao:
      "Marcenaria própria para tampos e assentos revestidos em laminado melamínico colado sob alta pressão.",
    icone: "madeira",
  },
  {
    id: "resina",
    campoFicha: "Resinas",
    valorFicha: "Polipropileno reciclado e tampos em ABS",
    detalheFicha: "Componentes injetados resistentes a impacto, tração e abrasão, em diversas cores.",
    titulo: "Resina ABS e Polipropileno",
    descricao:
      "Assentos, encostos, ponteiras e pranchetas em termoplástico de alta resistência mecânica e fácil higienização.",
    icone: "resina",
  },
  {
    id: "atas",
    campoFicha: "Setor público",
    valorFicha: "Licitações e atas de registro de preços",
    detalheFicha: "Fornecimento para secretarias de educação, prefeituras e órgãos públicos desde 1986.",
    titulo: "Atendimento a Licitações e Atas",
    descricao:
      "Documentação cadastral, fichas técnicas e histórico de fornecimento para compras públicas e adesão a atas.",
    icone: "atas",
  },
];

type AmbienteItem = {
  id: string;
  setor: string;
  resumo: string;
  detalhe: string;
  normaOuDestaque: string;
  href: string;
  ctaLabel: string;
};

const AMBIENTES: AmbienteItem[] = [
  {
    id: "secretarias",
    setor: "Secretarias Municipais e Estaduais de Educação",
    resumo: "Conjuntos aluno e professor padronizados para redes públicas de ensino, com suporte a pregões e atas.",
    detalhe:
      "Atendemos demandas em escala com conjuntos retangulares em fórmica ou resina (Maternal, Infantil, Juvenil e Adulto), facilitando a padronização entre unidades escolares.",
    normaOuDestaque: "Tamanhos por faixa etária · Documentação para licitação",
    href: "/orgaos-publicos",
    ctaLabel: "Ver atendimento a órgãos públicos",
  },
  {
    id: "universidades",
    setor: "Escolas Técnicas, Cursos e Universidades",
    resumo: "Cadeiras universitárias com prancheta fixa ou regulável, em resina ou estofadas, para salas e auditórios.",
    detalhe:
      "Projetadas para otimizar o espaço de circulação sem abrir mão da ergonomia em aulas de longa duração, com porta-livros integrado na estrutura metálica.",
    normaOuDestaque: "Linha Universitária · Estrutura SAE/ABNT 1006",
    href: "/produtos?categoria=cadeira-universitaria",
    ctaLabel: "Explorar linha universitária",
  },
  {
    id: "infantil",
    setor: "Educação Infantil, Creches e Espaços de Leitura",
    resumo: "Conjuntos coletivos Cirandinha, mesas hexagonais, quadradas e estantes coloridas de fácil acesso.",
    detalhe:
      "Alturas dimensionadas para crianças de 0 a 5 anos (Maternal e Infantil), cantos arredondados e paleta de cores que estimula atividades pedagógicas em grupo.",
    normaOuDestaque: "Alturas 46 cm / 59 cm · Polipropileno e fórmica colorida",
    href: "/produtos?faixa=educacao-infantil",
    ctaLabel: "Explorar linha infantil",
  },
  {
    id: "refeitorio-admin",
    setor: "Refeitórios, Bibliotecas e Administração Escolar",
    resumo: "Mesas de refeitório com bancos acoplados, estações de trabalho, armários de aço e balcões sob medida.",
    detalhe:
      "Soluções completas para equipar diretoria, secretaria, sala dos professores e áreas de convivência com a mesma robustez do mobiliário de sala de aula.",
    normaOuDestaque: "Refeitório & Escritório · Peças sob medida",
    href: "/produtos?categoria=refeitorio",
    ctaLabel: "Explorar refeitório e administração",
  },
];

type PerfilAba = {
  id: string;
  numero: string;
  rotulo: string;
  citacao: string;
  subtitulo: string;
  metricas: { valor: string; legenda: string }[];
};

const ABAS_PERFIL: PerfilAba[] = [
  {
    id: "parque",
    numero: "01",
    rotulo: "Parque Fabril",
    citacao:
      "“Do corte da chapa e da dobra do tubo até a pintura epóxi-pó e a marcenaria: controlar cada etapa dentro da fábrica garante que o móvel entregue suporte anos de uso escolar.”",
    subtitulo: "Indústria metalúrgica e de marcenaria no Rio de Janeiro",
    metricas: [
      { valor: "1986", legenda: "ano de fundação em Rio de Janeiro" },
      { valor: "1,6 mm", legenda: "parede do tubo de aço SAE/ABNT 1006" },
      { valor: "6 etapas", legenda: "integradas na mesma planta industrial" },
    ],
  },
  {
    id: "publico",
    numero: "02",
    rotulo: "Setor Público",
    citacao:
      "“Conhecemos o rito das compras públicas: entregamos fichas técnicas claras, documentação de regularidade e mobiliário rigorosamente fiel ao termo de referência.”",
    subtitulo: "Fornecimento por licitação, dispensa e adesão a atas de registro de preços",
    metricas: [
      { valor: "4 faixas", legenda: "ergonômicas (Maternal, Infantil, Juvenil e Adulto)" },
      { valor: "NBR 8094", legenda: "e NBR 8095 — ensaios de névoa salina e câmara úmida" },
      { valor: "EPP", legenda: "porte empresarial ativo na Receita Federal" },
    ],
  },
  {
    id: "ambiental",
    numero: "03",
    rotulo: "Conformidade & Meio Ambiente",
    citacao:
      "“[texto institucional]”",
    subtitulo: "Responsabilidade ambiental e rastreabilidade de matérias-primas",
    metricas: [
      { valor: "[órgão]", legenda: "[documentação ambiental]" },
      { valor: "[órgão]", legenda: "[documentação ambiental]" },
      { valor: "100%", legenda: "tratamento químico antes da pintura epóxi-pó" },
    ],
  },
];

function IconeCapacidade({ tipo }: { tipo: CapacidadeFabril["icone"] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      {tipo === "tubo" && <path d="M4 7h16M4 17h16M7 7v10M17 7v10" />}
      {tipo === "solda" && <path d="M13 3L6 14h6l-1 7 7-11h-6l1-7z" />}
      {tipo === "pintura" && (
        <>
          <path d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4z" />
          <path d="M9.5 12.2l1.8 1.8 3.4-3.6" />
        </>
      )}
      {tipo === "madeira" && <path d="M4 6h16v12H4zM4 10h16M4 14h16M9 6v12" />}
      {tipo === "resina" && <path d="M12 2l9 5v10l-9 5-9-5V7l9-5zM12 22V12m0 0L3 7m9 5l9-5" />}
      {tipo === "atas" && <path d="M7 3h8l4 4v14H7V3zM15 3v4h4M10 12h6M10 16h4" />}
    </svg>
  );
}

/**
 * Inspetor Interativo de Engenharia & Rastreabilidade (inspirado em "Built for systems that get audited" do vídeo QED).
 * Ao clicar ou passar o mouse em uma capacidade à direita, a linha correspondente na ficha técnica à esquerda acende.
 */
export function InspetorFabril() {
  const [ativo, setAtivo] = useState<string>(CAPACIDADES[0].id);
  const indiceAtivo = Math.max(0, CAPACIDADES.findIndex((c) => c.id === ativo));
  const selecionado = CAPACIDADES[indiceAtivo];

  return (
    <div className="grid items-start gap-xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream">
      {/* Coluna Esquerda: ficha técnica interativa */}
      <div className="flex flex-col gap-lg lg:col-span-5 lg:pr-2xl">
        <div className="flex flex-col gap-xs">
          <span className={cn("text-link", CAPS)}>Padrão Fabril Auditável</span>
          <h2 className="font-sans text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-primary sm:text-4xl">
            Construído para ambientes que exigem conformidade.
          </h2>
          <p className="type-body text-secondary">
            Cada lote produzido pela AFFMOVEIS segue especificações verificáveis de aço, tratamento químico, pintura e marcenaria. Selecione uma etapa ao lado para ver o detalhe na ficha técnica.
          </p>
        </div>

        {/* Ficha técnica: a linha da etapa selecionada ao lado fica em destaque */}
        <div className="overflow-hidden rounded-lg border border-default bg-page shadow-card-hover">
          <div className="flex items-center justify-between gap-md border-b border-dashed border-cream px-lg py-md">
            <span className={cn("text-brand", CAPS)}>Ficha técnica</span>
            <span className={cn("tabular-nums text-secondary", CAPS)}>
              {String(indiceAtivo + 1).padStart(2, "0")} / {String(CAPACIDADES.length).padStart(2, "0")}
            </span>
          </div>

          <dl className="flex flex-col px-lg">
            {CAPACIDADES.map((cap) => {
              const emFoco = cap.id === ativo;
              return (
                <div
                  key={cap.id}
                  onMouseEnter={() => setAtivo(cap.id)}
                  className="group relative flex flex-col gap-2xs border-b border-dashed border-cream py-sm last:border-b-0"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1/2 -left-lg h-6 w-[2px] -translate-y-1/2 bg-brand transition-opacity duration-200",
                      emFoco ? "opacity-100" : "opacity-0",
                    )}
                  />
                  <dt
                    className={cn(
                      "shrink-0 transition-colors",
                      CAPS,
                      emFoco ? "text-brand" : "text-secondary group-hover:text-primary",
                    )}
                  >
                    {cap.campoFicha}
                  </dt>
                  <dd
                    className={cn(
                      "type-body-sm transition-colors",
                      emFoco ? "font-semibold text-primary" : "text-secondary",
                    )}
                  >
                    {cap.valorFicha}
                  </dd>
                </div>
              );
            })}
          </dl>

          <div className="flex items-start gap-sm border-t border-dashed border-cream bg-subtle px-lg py-md">
            <span aria-hidden="true" className="mt-[0.7em] block h-px w-6 shrink-0 bg-link" />
            <p aria-live="polite" className="type-body-sm text-primary">
              {selecionado.detalheFicha}
            </p>
          </div>
        </div>
      </div>

      {/* Coluna Direita: Grade 2x3 de Capacidades Interativas (estilo QED) */}
      <div className="grid grid-cols-1 border-t border-dashed border-cream sm:grid-cols-2 lg:col-span-7 lg:border-t-0">
        {CAPACIDADES.map((cap, idx) => {
          const emFoco = cap.id === ativo;
          return (
            <button
              key={cap.id}
              type="button"
              aria-pressed={emFoco}
              onClick={() => setAtivo(cap.id)}
              onMouseEnter={() => setAtivo(cap.id)}
              className={cn(
                "group flex flex-col items-start gap-sm border-b border-dashed border-cream p-lg text-left transition-all duration-200 sm:odd:border-r lg:p-xl",
                idx >= 4 && "sm:border-b-0",
                emFoco ? "bg-info/55" : "bg-page hover:bg-subtle",
              )}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={cn(
                    "inline-flex size-10 items-center justify-center rounded-md border transition-colors",
                    emFoco
                      ? "border-brand bg-brand text-on-brand"
                      : "border-default bg-subtle text-brand group-hover:border-brand",
                  )}
                >
                  <IconeCapacidade tipo={cap.icone} />
                </span>
                <span className={cn("tabular-nums", CAPS, emFoco ? "text-brand" : "text-secondary")}>
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-xs font-sans text-lg font-semibold text-primary">{cap.titulo}</h3>
              <p className="type-body-sm text-secondary">{cap.descricao}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Seletor Interativo de Ambientes Atendidos (inspirado em "Where being wrong is expensive" do vídeo QED).
 */
export function SeletorAmbientes() {
  const [aberto, setAberto] = useState<string>(AMBIENTES[0].id);
  const baseId = useId();

  return (
    <div className="flex flex-col border-t border-dashed border-cream">
      {AMBIENTES.map((amb) => {
        const ativo = amb.id === aberto;
        const painelId = `${baseId}-ambiente-${amb.id}`;
        return (
          <div key={amb.id} className="border-b border-dashed border-cream transition-colors">
            <button
              type="button"
              aria-expanded={ativo}
              aria-controls={painelId}
              onClick={() => setAberto(ativo ? "" : amb.id)}
              className={cn(
                "flex w-full flex-col gap-xs py-lg text-left transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-xl lg:px-md",
                ativo ? "bg-info/40" : "hover:bg-subtle",
              )}
            >
              <span className="font-sans text-xl font-semibold text-primary sm:w-[36%] sm:shrink-0">
                {amb.setor}
              </span>
              <span className="flex-1 type-body text-secondary">{amb.resumo}</span>
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex size-9 shrink-0 items-center justify-center rounded-full border text-sm transition-transform duration-300",
                  ativo
                    ? "rotate-90 border-brand bg-brand text-on-brand"
                    : "border-default bg-page text-primary",
                )}
              >
                →
              </span>
            </button>

            <div id={painelId} data-open={ativo ? "" : undefined} inert={!ativo} className="hm-collapse">
              <div>
                <div className="flex flex-col justify-between gap-md border-t border-dashed border-cream bg-subtle/60 px-md py-lg sm:flex-row sm:items-center">
                  <div className="flex max-w-[680px] flex-col gap-xs">
                    <span className={cn("text-link", CAPS)}>{amb.normaOuDestaque}</span>
                    <p className="type-body-sm text-primary">{amb.detalhe}</p>
                  </div>
                  <Link
                    href={amb.href}
                    className="inline-flex min-h-10 shrink-0 items-center gap-xs rounded-md bg-brand px-md py-xs type-body-sm font-semibold text-on-brand transition-colors hover:bg-action-hover"
                  >
                    <span>{amb.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Painel de Credenciais e Métricas com Abas Laterais (inspirado no bloco "01 / 02 / 03 + 3.2M / 100%" do vídeo QED).
 */
export function PainelCredenciais() {
  const [abaIdx, setAbaIdx] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const atual = ABAS_PERFIL[abaIdx] ?? ABAS_PERFIL[0];
  const painelId = `${baseId}-painel`;

  const focarAba = (idx: number) => {
    const proximo = (idx + ABAS_PERFIL.length) % ABAS_PERFIL.length;
    setAbaIdx(proximo);
    tabRefs.current[proximo]?.focus();
  };

  const aoTeclar = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") focarAba(abaIdx + 1);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") focarAba(abaIdx - 1);
    else if (e.key === "Home") focarAba(0);
    else if (e.key === "End") focarAba(ABAS_PERFIL.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className="grid gap-xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-cream">
      {/* Navegação lateral 01 / 02 / 03 */}
      <div className="flex flex-col justify-between gap-lg lg:col-span-3 lg:pr-xl">
        <div className="flex flex-col gap-xs">
          <span className={cn("text-link", CAPS)}>Em operação contínua</span>
          <p className="type-body-sm text-secondary">
            Selecione uma dimensão da operação fabril da AFFMOVEIS:
          </p>
        </div>

        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Dimensões da AFFMOVEIS"
          onKeyDown={aoTeclar}
          className="flex flex-col border-t border-dashed border-cream"
        >
          {ABAS_PERFIL.map((aba, i) => {
            const selecionada = i === abaIdx;
            return (
              <button
                key={aba.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${aba.id}`}
                aria-selected={selecionada}
                aria-controls={painelId}
                tabIndex={selecionada ? 0 : -1}
                onClick={() => setAbaIdx(i)}
                className={cn(
                  "flex items-center justify-between border-b border-dashed border-cream px-sm py-md text-left transition-colors",
                  selecionada
                    ? "bg-info/60 font-semibold text-primary"
                    : "text-secondary hover:bg-subtle hover:text-primary",
                )}
              >
                <span className="flex items-center gap-sm">
                  <span className="font-mono text-xs text-link">{aba.numero}</span>
                  <span className="type-body-sm">{aba.rotulo}</span>
                </span>
                <span aria-hidden="true" className={selecionada ? "text-brand" : "opacity-0"}>
                  →
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Destaque e contadores grandes */}
      <div
        id={painelId}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${atual.id}`}
        tabIndex={0}
        className="flex flex-col justify-between gap-2xl lg:col-span-9 lg:pl-2xl"
      >
        <div key={atual.id} className="hm-swap-text flex flex-col gap-sm">
          <blockquote className="font-sans text-2xl leading-[1.3] font-medium tracking-[-0.015em] text-primary sm:text-3xl">
            {atual.citacao}
          </blockquote>
          <p className="type-body-sm font-medium text-link">{atual.subtitulo}</p>
        </div>

        <dl className="grid gap-lg border-t border-dashed border-cream pt-xl sm:grid-cols-3">
          {atual.metricas.map((m) => (
            <div key={m.valor} className="flex flex-col gap-1">
              <dt className="order-2 type-body-sm text-secondary">{m.legenda}</dt>
              <dd className="order-1 font-sans text-4xl font-semibold tracking-[-0.03em] tabular-nums text-primary sm:text-5xl">
                {m.valor}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/**
 * Seletor de imagem em alta definição do Hero da página Sobre, permitindo alternar entre
 * Metalurgia (Corte e Dobra), Marcenaria Industrial e Ambiente Escolar.
 */
const GALERIA_SOBRE = [
  {
    id: "metalurgia",
    rotulo: "01 · Metalurgia & Dobra",
    src: "/images/home/metalurgia-fabril.webp",
    alt: "Conformação e dobra de precisão em chapas e estruturas metálicas na fábrica da AFFMOVEIS",
    legenda: "Conformação e dobra de precisão em chapas e estruturas metálicas.",
  },
  {
    id: "marcenaria",
    rotulo: "02 · Marcenaria Própria",
    src: "/images/home/marcenaria-industrial.webp",
    alt: "Usinagem e acabamento de tampos e componentes em madeira na marcenaria própria",
    legenda: "Usinagem e acabamento de tampos e componentes em madeira de reflorestamento.",
  },
  {
    id: "ambiente",
    rotulo: "03 · Ambiente Escolar",
    src: "/images/home/hero-ambiente.webp",
    alt: "Sala de aula equipada com conjuntos escolares padronizados da AFFMOVEIS",
    legenda: "Mobiliário padronizado pronto para salas de aula, bibliotecas e instituições.",
  },
];

export function ShowcaseFabril() {
  const [ativo, setAtivo] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = GALERIA_SOBRE[ativo] ?? GALERIA_SOBRE[0];
  const painelId = `${baseId}-galeria-painel`;

  const focarItem = (idx: number) => {
    const proximo = (idx + GALERIA_SOBRE.length) % GALERIA_SOBRE.length;
    setAtivo(proximo);
    tabRefs.current[proximo]?.focus();
  };

  const aoTeclar = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") focarItem(ativo + 1);
    else if (e.key === "ArrowLeft") focarItem(ativo - 1);
    else if (e.key === "Home") focarItem(0);
    else if (e.key === "End") focarItem(GALERIA_SOBRE.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-default bg-page shadow-card-hover">
      {/* Barra de seleção de etapa/ambiente */}
      <div className="flex flex-wrap items-center justify-between gap-sm border-b border-default bg-subtle px-md py-xs">
        <div
          className="flex flex-wrap gap-xs"
          role="tablist"
          aria-label="Imagens do processo e ambientes"
          onKeyDown={aoTeclar}
        >
          {GALERIA_SOBRE.map((v, i) => {
            const selecionado = i === ativo;
            return (
              <button
                key={v.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${v.id}`}
                aria-selected={selecionado}
                aria-controls={painelId}
                tabIndex={selecionado ? 0 : -1}
                onClick={() => setAtivo(i)}
                className={cn(
                  "inline-flex min-h-9 items-center rounded-md px-sm py-1 text-xs font-semibold uppercase tracking-[0.12em] transition-colors",
                  selecionado
                    ? "bg-brand text-on-brand"
                    : "bg-page text-secondary hover:bg-info hover:text-primary",
                )}
              >
                {v.rotulo}
              </button>
            );
          })}
        </div>
        <span className="hidden items-center gap-1.5 font-mono text-xs text-link sm:inline-flex">
          <span aria-hidden="true" className="size-2 rounded-full bg-link" />
          RIO DE JANEIRO
        </span>
      </div>

      {/* Fotografia em destaque */}
      <div
        id={painelId}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${item.id}`}
        tabIndex={0}
        className="relative aspect-[21/9] min-h-[240px] w-full overflow-hidden bg-subtle"
      >
        <Image
          key={item.id}
          src={item.src}
          alt={item.alt}
          fill
          preload={ativo === 0}
          sizes="(max-width: 1060px) 100vw, 1060px"
          className="hm-swap object-cover"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-page/95 via-page/60 to-transparent px-md py-sm">
          <p className="type-body-sm font-medium text-primary">{item.legenda}</p>
        </div>
      </div>

      {/* Miniaturas estáticas do parque e salas */}
      <div className="grid grid-cols-1 divide-y divide-dashed divide-cream border-t border-dashed border-cream bg-page sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="flex items-center gap-sm p-sm">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-sm border border-default bg-subtle">
            <Image
              src="/images/home/detail-macro.webp"
              alt="Acabamento epóxi-pó e fórmica"
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-primary">Aço SAE/ABNT 1006</p>
            <p className="truncate text-xs text-secondary">Parede 1,6 mm</p>
          </div>
        </div>
        <div className="flex items-center gap-sm p-sm">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-sm border border-default bg-subtle">
            <Image
              src="/images/home/collage-sala.webp"
              alt="Conjuntos padronizados em sala"
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-primary">Pintura Epóxi-Pó</p>
            <p className="truncate text-xs text-secondary">NBR 8094 e 8095</p>
          </div>
        </div>
        <div className="flex items-center gap-sm p-sm">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-sm border border-default bg-subtle">
            <Image
              src="/images/home/welcome-ambiente.webp"
              alt="Ambiente escolar completo"
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-primary">Desde 1986</p>
            <p className="truncate text-xs text-secondary">Indústria própria</p>
          </div>
        </div>
      </div>
    </div>
  );
}
