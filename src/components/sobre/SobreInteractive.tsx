"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { CAPS } from "@/components/home/EditorialTitle";
import { cn } from "@/lib/cn";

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
    resumo: "Conjuntos aluno e professor padronizados para redes públicas de ensino, com suporte a pregões.",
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
      "Projetadas para otimizar o espaço de circulação sem abrir mão da ergonomia em aulas de longa duração, com porta-livros integrado.",
    normaOuDestaque: "Linha Universitária",
    href: "/produtos?categoria=cadeira-universitaria",
    ctaLabel: "Explorar linha universitária",
  },
  {
    id: "infantil",
    setor: "Educação Infantil, Creches e Espaços de Leitura",
    resumo: "Conjuntos coletivos Cirandinha, mesas hexagonais, quadradas e estantes coloridas de fácil acesso.",
    detalhe:
      "Alturas dimensionadas para crianças de 0 a 5 anos (Maternal e Infantil), cantos arredondados e paleta de cores que estimula atividades pedagógicas em grupo.",
    normaOuDestaque: "Alturas 46 cm / 59 cm · Cores variadas",
    href: "/produtos?faixa=educacao-infantil",
    ctaLabel: "Explorar linha infantil",
  },
  {
    id: "refeitorio-admin",
    setor: "Refeitórios, Bibliotecas e Administração Escolar",
    resumo: "Mesas de refeitório com bancos acoplados, estações de trabalho, armários e balcões sob medida.",
    detalhe:
      "Soluções completas para equipar diretoria, secretaria, sala dos professores e áreas de convivência com a mesma robustez do mobiliário de sala de aula.",
    normaOuDestaque: "Refeitório & Escritório · Peças sob medida",
    href: "/produtos?categoria=refeitorio",
    ctaLabel: "Explorar refeitório e administração",
  },
];

type PerfilAba = {
  id: string;
  rotulo: string;
  citacao: string;
  subtitulo: string;
  metricas: { valor: string; legenda: string }[];
};

const ABAS_PERFIL: PerfilAba[] = [
  {
    id: "parque",
    rotulo: "Fabricante",
    citacao:
      "“Fabricamos mobiliário escolar e institucional desde 1986, pensando em anos de uso escolar.”",
    subtitulo: "Fabricação própria desde 1986",
    metricas: [
      { valor: "1986", legenda: "ano de fundação" },
      { valor: "Própria", legenda: "fabricação, do projeto à entrega" },
      { valor: "1 ano", legenda: "de garantia" },
    ],
  },
  {
    id: "publico",
    rotulo: "Setor Público",
    citacao:
      "“Conhecemos o rito das compras públicas: entregamos fichas técnicas claras, documentação de regularidade e mobiliário rigorosamente fiel ao termo de referência.”",
    subtitulo: "Fornecimento por licitação e dispensa",
    metricas: [
      { valor: "4 faixas", legenda: "ergonômicas (Maternal, Infantil, Juvenil e Adulto)" },
      { valor: "Brasil", legenda: "entrega para todo o país" },
      { valor: "1 ano", legenda: "de garantia" },
    ],
  },
  {
    id: "ambiental",
    rotulo: "Conformidade & Meio Ambiente",
    citacao:
      "“[texto institucional]”",
    subtitulo: "Responsabilidade ambiental e rastreabilidade de matérias-primas",
    metricas: [
      { valor: "[órgão]", legenda: "[documentação ambiental]" },
      { valor: "[órgão]", legenda: "[documentação ambiental]" },
      { valor: "Reciclado", legenda: "material reciclado nos componentes" },
    ],
  },
];

/**
 * Seletor Interativo de Ambientes Atendidos.
 */
export function SeletorAmbientes() {
  const [aberto, setAberto] = useState<string>(AMBIENTES[0].id);
  const baseId = useId();

  return (
    <div className="flex flex-col border-t border-sky">
      {AMBIENTES.map((amb) => {
        const ativo = amb.id === aberto;
        const painelId = `${baseId}-ambiente-${amb.id}`;
        return (
          <div key={amb.id} className="border-b border-sky transition-colors">
            <button
              type="button"
              aria-expanded={ativo}
              aria-controls={painelId}
              onClick={() => setAberto(ativo ? "" : amb.id)}
              className={cn(
                "flex min-h-14 w-full flex-col gap-xs py-lg text-left transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-xl lg:px-md",
                ativo ? "bg-info/40" : "hover:bg-sky-soft",
              )}
            >
              <span className="font-sans text-xl font-semibold text-primary sm:w-[36%] sm:shrink-0">
                {amb.setor}
              </span>
              <span className="flex-1 type-body text-secondary">{amb.resumo}</span>
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-300",
                  ativo
                    ? "rotate-180 border-brand bg-brand text-on-brand"
                    : "border-sky bg-page text-primary",
                )}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>

            <div id={painelId} data-open={ativo ? "" : undefined} inert={!ativo} className="hm-collapse">
              <div>
                <div className="flex flex-col justify-between gap-md border-t border-sky bg-sky-soft px-md py-lg sm:flex-row sm:items-center">
                  <div className="flex max-w-[680px] flex-col gap-xs">
                    <span className={cn("text-link", CAPS)}>{amb.normaOuDestaque}</span>
                    <p className="type-body-sm text-primary">{amb.detalhe}</p>
                  </div>
                  <Link
                    href={amb.href}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md bg-brand px-lg py-xs type-body-sm font-semibold text-on-brand transition-colors hover:bg-brand-deep"
                  >
                    {amb.ctaLabel}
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
 * Painel de Credenciais e Métricas com Abas Laterais.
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
    <div className="grid gap-xl lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-sky">
      {/* Navegação lateral */}
      <div className="flex flex-col justify-between gap-lg lg:col-span-3 lg:pr-xl">
        <div className="flex flex-col gap-xs">
          <span className={cn("text-link", CAPS)}>Em operação contínua</span>
          <p className="type-body-sm text-secondary">
            Selecione uma dimensão da AFFMOVEIS:
          </p>
        </div>

        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Dimensões da AFFMOVEIS"
          onKeyDown={aoTeclar}
          className="flex flex-col border-t border-sky"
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
                  "flex min-h-11 items-center border-b border-sky border-l-2 px-sm py-sm text-left type-body-sm transition-colors",
                  selecionada
                    ? "border-l-brand bg-info/60 font-semibold text-primary"
                    : "border-l-transparent text-secondary hover:bg-sky-soft hover:text-primary",
                )}
              >
                {aba.rotulo}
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

        <dl className="grid gap-lg border-t border-sky pt-xl sm:grid-cols-3">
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
 * fotos reais de salas de aula e detalhes dos móveis AFFMOVEIS.
 */
const GALERIA_SOBRE = [
  {
    id: "sala",
    rotulo: "Sala de aula",
    subtitulo: "Mesas hexagonais e cadeiras",
    src: "/images/home/hero-ambiente.webp",
    alt: "Sala de aula equipada com mesas hexagonais brancas e cadeiras azuis da AFFMOVEIS",
  },
  {
    id: "infantil",
    rotulo: "Linha infantil",
    subtitulo: "Conjuntos escolares coloridos",
    src: "/images/home/collage-sala.webp",
    alt: "Conjuntos AFFMOVEIS coloridos em sala de aula de educação infantil",
  },
  {
    id: "detalhe",
    rotulo: "Detalhe e acabamento",
    subtitulo: "Conjunto Cirandinha (AFF 08)",
    src: "/images/home/detail-macro.webp",
    alt: "Detalhe do Conjunto Cirandinha (AFF 08) da AFFMOVEIS",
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
    <div className="flex flex-col overflow-hidden rounded-lg border border-sky bg-page shadow-card-blue">
      {/* Barra de seleção de etapa/ambiente */}
      <div className="flex flex-wrap items-center justify-between gap-sm border-b border-sky bg-sky-soft px-md py-xs">
        <div
          className="flex flex-wrap gap-xs"
          role="tablist"
          aria-label="Fotos dos móveis instalados"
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
                  "inline-flex min-h-11 items-center rounded-md px-md py-xs text-sm font-semibold transition-colors",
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
      </div>

      {/* Fotografia em destaque */}
      <div
        id={painelId}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${item.id}`}
        tabIndex={0}
        className="relative aspect-[21/9] min-h-[240px] w-full overflow-hidden bg-sky-soft"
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
      </div>

      {/* Miniaturas interativas para alternar a foto em destaque */}
      <div className="grid grid-cols-1 divide-y divide-sky border-t border-sky bg-page sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {GALERIA_SOBRE.map((v, i) => {
          const selecionado = i === ativo;
          return (
            <button
              key={v.id}
              type="button"
              aria-pressed={selecionado}
              onClick={() => setAtivo(i)}
              className={cn(
                "flex min-h-11 items-center gap-sm p-sm text-left transition-colors",
                selecionado
                  ? "bg-info/55 text-primary"
                  : "bg-page text-secondary hover:bg-sky-soft hover:text-primary",
              )}
            >
              <span className="relative size-12 shrink-0 overflow-hidden rounded-sm border border-sky bg-sky-soft">
                <Image
                  src={v.src}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-primary">{v.rotulo}</span>
                <span className="block truncate text-xs text-secondary">{v.subtitulo}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
