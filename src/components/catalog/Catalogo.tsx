"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import { BotaoPdf, CatalogoHero, CatalogoHeroCompacto } from "@/components/catalog/CatalogoHero";
import { DestaquesCarrossel } from "@/components/catalog/DestaquesCarrossel";
import { LinhasCards } from "@/components/catalog/LinhasCards";
import { TituloContraste } from "@/components/catalog/TituloContraste";
import { FinalCta } from "@/components/FinalCta";
import { Eyebrow } from "@/components/home/EditorialTitle";
import { ProductCard } from "@/components/ProductCard";
import { Checkbox } from "@/components/ui/Checkbox";
import { Container } from "@/components/ui/Container";
import { FilterChip } from "@/components/ui/FilterChip";
import { catalogoGeral, getLinha, linhas, produtos } from "@/content/products";
import {
  contarFiltros,
  ehQsInterna,
  escreverFiltros,
  filtrarProdutos,
  filtrosVazios,
  gruposFiltro,
  lerFiltros,
  marcarQsInterna,
  nomeOpcao,
  ordens,
  type Filtros,
  type GrupoFiltro,
  type Ordem,
} from "@/lib/catalogo";
import { EVENTO_IR_AMBIENTE } from "@/lib/eventos";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Catálogo: herói editorial, carrossel de destaques, "as LINHAS" e grade com filtros.
 * O estado dos filtros vive na URL (?faixa=…&q=…), então a busca pode ser compartilhada.
 * Com filtro/busca na URL, mostra só um cabeçalho compacto e a grade (sem rolar herói+carrossel+linhas).
 */

function normalizarBusca(texto: string) {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const temFiltro = (f: Filtros, busca: string) => Boolean(f.categoria) || contarFiltros(f) > 0 || busca.trim() !== "";

/** Lê os filtros da URL. Deve ficar dentro de <Suspense> (ver page.tsx). */
export function Catalogo() {
  const searchParams = useSearchParams();
  const filtros = useMemo(() => lerFiltros(searchParams), [searchParams]);
  const busca = searchParams.get("q") ?? "";
  const chave = searchParams.toString();

  // Modo compacto: decidido pela URL ao abrir ou ao chegar por link externo; mudanças feitas aqui dentro
  // não trocam o layout (a página não "pula" sob o dedo).
  const [compacto, setCompacto] = useState(() => temFiltro(filtros, busca));
  const [visto, setVisto] = useState(chave);
  if (visto !== chave) {
    setVisto(chave);
    if (!ehQsInterna(chave)) setCompacto(temFiltro(filtros, busca));
  }

  return <CatalogoView filtros={filtros} busca={busca} compacto={compacto} />;
}

/** Versão sem filtros, usada no HTML inicial (pré-renderizado). */
export function CatalogoInicial() {
  return <CatalogoView filtros={filtrosVazios} busca="" compacto={false} />;
}

const ANCORA_AMBIENTE = "#filtro-ambiente";
const ID_GRADE = "catalogo-grade";

/** Rola até o grupo "Ambiente" e leva o foco para ele (teclado e leitores de tela). */
function irParaAmbiente() {
  const grupo = document.getElementById(ANCORA_AMBIENTE.slice(1));
  if (!grupo) return;
  grupo.scrollIntoView({ block: "start" });
  grupo.focus({ preventScroll: true });
}

/** Hash atual da URL (ex.: "#filtro-ambiente"), atualizado quando muda. */
function useHash() {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("hashchange", cb);
      return () => window.removeEventListener("hashchange", cb);
    },
    () => window.location.hash,
    () => "",
  );
}

function IconeBusca() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-md size-5 -translate-y-1/2 text-brand" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function CatalogoView({
  filtros,
  busca = "",
  compacto,
}: {
  filtros: Filtros;
  busca?: string;
  compacto: boolean;
}) {
  const hash = useHash();
  const [painelAlternado, setPainelAberto] = useState<boolean | null>(null);
  // Vindo do menu "Ambientes", o painel de filtros já abre (inclusive no celular).
  const painelAberto = painelAlternado ?? hash === ANCORA_AMBIENTE;
  const painelId = useId();
  const buscaId = useId();

  useEffect(() => {
    if (hash === ANCORA_AMBIENTE) irParaAmbiente();
  }, [hash]);

  // Clique em "Ambientes" estando já no catálogo (o hash não muda, então não há navegação):
  // o menu dispara este evento e o catálogo reabre o painel e rola até o grupo.
  useEffect(() => {
    const onIr = () => {
      setPainelAberto(true);
      requestAnimationFrame(irParaAmbiente);
    };
    window.addEventListener(EVENTO_IR_AMBIENTE, onIr);
    return () => window.removeEventListener(EVENTO_IR_AMBIENTE, onIr);
  }, []);

  const aplicar = (novo: Filtros, novaBusca: string = busca) => {
    const params = new URLSearchParams(escreverFiltros(novo));
    const termo = novaBusca.trim();
    if (termo) params.set("q", termo);
    const qs = params.toString();
    marcarQsInterna(qs);
    // replaceState mantém o histórico limpo e é sincronizado com useSearchParams pelo Next.
    window.history.replaceState(null, "", (qs ? `/produtos?${qs}` : "/produtos") + window.location.hash);
  };

  const alternar = (chave: GrupoFiltro, slug: string) => {
    const atual = filtros[chave];
    aplicar({ ...filtros, [chave]: atual.includes(slug) ? atual.filter((v) => v !== slug) : [...atual, slug] });
  };

  const limpar = () => aplicar({ ...filtrosVazios, categoria: filtros.categoria, ordem: filtros.ordem }, "");

  /** Clique num card de "as LINHAS": aplica o filtro e rola até a grade de resultados. */
  const escolherLinha = (slug: string) => {
    aplicar({ ...filtros, categoria: slug });
    requestAnimationFrame(() =>
      document.getElementById(ID_GRADE)?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  const lista = useMemo(() => {
    const base = filtrarProdutos(produtos, filtros);
    const q = normalizarBusca(busca);
    if (!q) return base;
    return base.filter((p) => normalizarBusca(`${p.codigo} ${p.nome} ${p.resumo}`).includes(q));
  }, [filtros, busca]);
  const linha = getLinha(filtros.categoria);
  const totalFiltros = contarFiltros(filtros);

  const ativos: { chave: GrupoFiltro; slug: string; nome: string }[] = [
    ...gruposFiltro.flatMap((g) =>
      filtros[g.chave].map((slug) => ({ chave: g.chave, slug, nome: nomeOpcao(g.chave, slug) })),
    ),
  ];

  const whatsapp = whatsappUrl("Olá! Não encontrei no catálogo o item que procuro. Podem me ajudar?");

  return (
    <>
      {compacto ? (
        <CatalogoHeroCompacto
          breadcrumb={[
            { label: "Início", href: "/" },
            { label: "Produtos", href: "/produtos" },
            ...(linha ? [{ label: linha.nome }] : []),
          ]}
          pequeno={linha ? "a linha" : "o nosso"}
          grande={linha ? linha.nome : "Catálogo"}
          descricao={linha?.descricao ?? catalogoGeral.descricao}
        />
      ) : (
        <>
          <CatalogoHero />
          <DestaquesCarrossel />
          <LinhasCards categoria={filtros.categoria} onEscolher={escolherLinha} />
        </>
      )}

      <section id={ID_GRADE} aria-label="Catálogo de produtos" className="brand-page scroll-mt-20">
        <Container className="flex flex-col gap-lg py-xl lg:py-2xl">
          {compacto ? (
            <h2 className="sr-only">Resultados</h2>
          ) : (
            <div className="flex flex-wrap items-end justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <TituloContraste
                  as="h2"
                  pequeno={linha ? "a linha" : "todos os"}
                  grande={linha ? linha.nome : "Modelos"}
                />
                {linha && <p className="max-w-[640px] type-body text-secondary">{linha.descricao}</p>}
              </div>
              <BotaoPdf />
            </div>
          )}

          {/* Barra de filtros: busca, linhas, ordenação */}
          <div className="flex flex-col gap-sm rounded-[28px] border border-sky bg-page/70 p-sm shadow-[var(--shadow-card-hover)] backdrop-blur-sm sm:p-md">
            <div className="flex flex-wrap items-center gap-xs">
              <label htmlFor={buscaId} className="sr-only">
                Buscar por código ou nome
              </label>
              <div className="relative min-w-[200px] flex-1">
                <IconeBusca />
                <input
                  id={buscaId}
                  type="search"
                  value={busca}
                  onChange={(e) => aplicar(filtros, e.target.value)}
                  placeholder="Buscar por código ou nome, ex.: AFF 05"
                  className="min-h-11 w-full rounded-full border border-input bg-page py-xs pr-md pl-[2.75rem] type-body text-primary placeholder:text-secondary transition-colors hover:border-brand focus:border-focus focus:shadow-[inset_0_0_0_1px_var(--color-border-focus)] focus-visible:outline-none"
                />
              </div>
              {busca.trim() !== "" && (
                <button
                  type="button"
                  onClick={() => aplicar(filtros, "")}
                  className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-sky bg-page px-md text-sm font-semibold text-link transition-colors hover:border-brand hover:bg-sky hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  Limpar busca
                </button>
              )}
              <label className="flex items-center gap-xs text-secondary">
                <span className="text-sm font-medium">Ordenar por</span>
                <select
                  value={filtros.ordem}
                  onChange={(e) => aplicar({ ...filtros, ordem: e.target.value as Ordem })}
                  className="min-h-11 cursor-pointer rounded-full border border-input bg-page px-md py-2xs type-body-sm text-primary transition-colors hover:border-brand focus-visible:border-focus"
                >
                  {ordens.map((o) => (
                    <option key={o.slug} value={o.slug}>
                      {o.nome}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-xs rounded-full border border-brand bg-page px-md text-sm font-semibold text-brand-deep transition-colors hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:hidden"
                aria-expanded={painelAberto}
                aria-controls={painelId}
                onClick={() => setPainelAberto(!painelAberto)}
              >
                {painelAberto ? "Ocultar filtros" : "Mais filtros"}
                {totalFiltros > 0 && ` (${totalFiltros})`}
              </button>
            </div>

            <nav
              aria-label="Filtrar por linha"
              className="-mx-sm flex flex-nowrap gap-xs overflow-x-auto px-sm pb-2xs [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              <FilterChip
                label="Todas as linhas"
                selected={!filtros.categoria}
                onClick={() => aplicar({ ...filtros, categoria: null })}
                className="shrink-0"
              />
              {linhas.map((l) => (
                <FilterChip
                  key={l.slug}
                  label={l.nome}
                  selected={filtros.categoria === l.slug}
                  onClick={() => aplicar({ ...filtros, categoria: l.slug })}
                  className="shrink-0"
                />
              ))}
            </nav>

            {ativos.length > 0 && (
              <div className="flex flex-wrap items-center gap-xs border-t border-sky pt-sm">
                {ativos.map((a) => (
                  <FilterChip
                    key={`${a.chave}-${a.slug}`}
                    label={a.nome}
                    selected
                    removable
                    onClick={() => alternar(a.chave, a.slug)}
                  />
                ))}
                <button
                  type="button"
                  onClick={limpar}
                  className="min-h-11 cursor-pointer px-2xs type-body-sm text-link hover:underline"
                >
                  Limpar tudo
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-lg lg:flex-row lg:items-start lg:gap-2xl">
            {/* Filtros laterais (painel recolhível abaixo de 1024 px) */}
            <aside
              id={painelId}
              aria-label="Filtros"
              className={`${painelAberto ? "flex" : "hidden"} flex-col gap-lg rounded-[24px] brand-surface p-lg lg:sticky lg:top-24 lg:flex lg:w-[256px] lg:shrink-0`}
            >
              <div className="flex items-center justify-between gap-xs border-b border-sky pb-sm">
                <h2 className="font-sans text-xl font-extrabold text-brand-deep">Filtros</h2>
                <button
                  type="button"
                  onClick={limpar}
                  className="min-h-11 cursor-pointer type-body-sm font-medium text-link transition-colors hover:text-primary hover:underline"
                >
                  Limpar tudo
                </button>
              </div>

              {gruposFiltro.map((grupo) => (
                <fieldset
                  key={grupo.chave}
                  id={`filtro-${grupo.chave}`}
                  tabIndex={-1}
                  className="scroll-mt-24 border-b border-sky pb-sm"
                >
                  <legend className="mb-xs text-xs font-semibold uppercase tracking-[0.06em] text-brand">
                    {grupo.titulo}
                  </legend>
                  <div className="flex flex-col lg:gap-xs">
                    {grupo.opcoes.map((opcao) => (
                      <Checkbox
                        key={opcao.slug}
                        label={opcao.nome}
                        name={grupo.chave}
                        value={opcao.slug}
                        checked={filtros[grupo.chave].includes(opcao.slug)}
                        onChange={() => alternar(grupo.chave, opcao.slug)}
                      />
                    ))}
                  </div>
                </fieldset>
              ))}
            </aside>

            {/* Resultados */}
            <section aria-label="Resultados" className="flex min-w-0 flex-1 flex-col gap-lg">
              <p aria-live="polite" className="flex items-baseline gap-xs text-primary">
                <span className="font-sans text-3xl font-extrabold tabular-nums text-brand">{lista.length}</span>
                <span className="text-sm font-medium text-secondary">
                  {lista.length === 1 ? "produto listado" : "produtos listados"}
                </span>
                <span aria-hidden="true" className="ml-xs h-[3px] w-8 self-center rounded-full bg-accent" />
              </p>

              {lista.length > 0 ? (
                <ul role="list" className="grid gap-x-lg gap-y-xl sm:grid-cols-2 xl:grid-cols-3">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {lista.map((p, i) => (
                      <motion.li
                        key={p.slug}
                        layout
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="flex"
                      >
                        <ProductCard
                          produto={p}
                          index={i}
                          prioridade={compacto && i < 3}
                          className="w-full"
                        />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              ) : (
                <div className="brand-surface flex flex-col items-start gap-sm rounded-[24px] p-xl">
                  <h2 className="font-sans text-xl font-extrabold text-brand-deep">Nenhum produto encontrado</h2>
                  <p className="type-body text-secondary">
                    Tente ajustar o termo de busca ou limpe os filtros para ver o catálogo completo.
                  </p>
                  <button
                    type="button"
                    onClick={limpar}
                    className="hm-btn inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-brand bg-page px-lg py-sm text-sm font-semibold text-primary"
                  >
                    Limpar filtros
                  </button>
                </div>
              )}

              {/* Banner "Não encontrou o que procura?" */}
              <div className="brand-surface-tint flex flex-col gap-lg rounded-[24px] px-lg py-lg md:flex-row md:items-center md:justify-between md:px-xl">
                <div className="flex flex-1 flex-col gap-xs">
                  <Eyebrow>Sob medida</Eyebrow>
                  <h2 className="font-sans text-2xl font-extrabold text-brand-deep">
                    Não encontrou o que procura?
                  </h2>
                  <p className="type-body-sm text-secondary">
                    Fale com nosso time comercial: também fabricamos peças sob medida, como balcões, quadros e armários.
                  </p>
                </div>
                {whatsapp ? (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hm-btn inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-transparent bg-action px-lg py-sm text-sm font-semibold text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action-hover)]"
                  >
                    Falar com o comercial
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                ) : (
                  <Link
                    href="/contato"
                    className="hm-btn inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-transparent bg-action px-lg py-sm text-sm font-semibold text-on-action [--btn-fill:var(--color-bg-action-hover)] [--btn-fill-text:var(--color-text-on-action-hover)]"
                  >
                    Falar com o comercial
                  </Link>
                )}
              </div>
            </section>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
