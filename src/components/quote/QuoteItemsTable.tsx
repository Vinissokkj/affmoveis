"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { descreverCores, orcamento, type ItemOrcamento } from "@/lib/orcamento";

export type MiniaturaProduto = {
  src: string;
  alt: string;
};

/**
 * Lista de itens do orçamento no estilo checkout "Pattern":
 * - Miniatura quadrada arredondada (rounded-lg bg-subtle border border-default)
 * - Badge circular flutuante no canto superior direito (-top-2 -right-2) com a quantidade
 * - Título forte em sans-serif + subtítulo secundário (código + cores)
 * - Controle de quantidade compacto e ação de remoção à direita
 * - Pílula flutuante "Rolar para ver mais itens ↓" quando a lista ultrapassa a área visível
 */
export function QuoteItemsTable({
  itens,
  imagensPorSlug,
}: {
  itens: ItemOrcamento[];
  imagensPorSlug: Record<string, MiniaturaProduto>;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [mostrarPilulaRolagem, setMostrarPilulaRolagem] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const verificar = () => {
      const temOverflow = el.scrollHeight - el.clientHeight > 16;
      const noFim = el.scrollTop + el.clientHeight >= el.scrollHeight - 20;
      setMostrarPilulaRolagem(temOverflow && !noFim);
    };
    verificar();
    el.addEventListener("scroll", verificar, { passive: true });
    window.addEventListener("resize", verificar);
    return () => {
      el.removeEventListener("scroll", verificar);
      window.removeEventListener("resize", verificar);
    };
  }, [itens.length]);

  const rolarMais = () => {
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollRef.current?.scrollBy({ top: 180, behavior: reduzido ? "auto" : "smooth" });
  };

  return (
    <div className="relative">
      {/* Versão somente para impressão / PDF */}
      <table className="hidden w-full border-collapse print:table">
        <thead>
          <tr className="border-b border-default text-left type-body-sm font-semibold text-primary">
            <th className="py-xs">Produto</th>
            <th className="py-xs">Cor</th>
            <th className="py-xs text-right">Quantidade</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item) => (
            <tr key={item.id} className="border-b border-default type-body-sm">
              <td className="py-sm">
                <strong>COD. {item.codigo}</strong> — {item.nome}
              </td>
              <td className="py-sm text-secondary">{descreverCores(item)}</td>
              <td className="py-sm text-right font-semibold">{item.quantidade} un.</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Lista interativa estilo Pattern */}
      <div
        ref={scrollRef}
        className="flex max-h-[520px] flex-col gap-md overflow-y-auto pt-xs pr-xs pb-sm print:hidden"
      >
        {itens.map((item) => {
          const imagem = imagensPorSlug[item.slug];
          const cores = descreverCores(item);

          return (
            <div
              key={item.id}
              className="group flex min-w-0 flex-col gap-sm rounded-lg border border-sky/60 bg-page/70 p-sm transition-colors hover:border-sky hover:bg-page sm:border-transparent sm:bg-transparent sm:p-xs"
            >
              <div className="flex min-w-0 items-center gap-md">
                {/* Miniatura com badge numérico circular no canto superior direito */}
                <div className="relative size-16 shrink-0 rounded-lg border border-sky bg-page p-1.5">
                  {imagem?.src ? (
                    <Image
                      src={imagem.src}
                      alt={imagem.alt || item.nome}
                      fill
                      sizes="64px"
                      className="object-contain p-1 mix-blend-multiply"
                    />
                  ) : (
                    <span className="flex size-full items-center justify-center type-caption text-secondary">
                      AFF
                    </span>
                  )}
                  <span
                    aria-label={`Quantidade: ${item.quantidade}`}
                    className="absolute -top-2 -right-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-brand px-1.5 text-[0.75rem] leading-none font-semibold tabular-nums text-on-brand shadow-xs"
                  >
                    {item.quantidade}
                  </span>
                </div>

                {/* Descrição do item */}
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <Link
                    href={`/produtos/${item.slug}`}
                    className="line-clamp-2 type-body-strong text-primary transition-colors hover:text-link hover:underline sm:truncate"
                  >
                    {item.nome}
                  </Link>
                  <p className="type-body-sm text-secondary">
                    COD. {item.codigo}
                    {cores ? ` · ${cores}` : ""}
                  </p>
                </div>
              </div>

              {/* Controles de quantidade e remoção */}
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-sm border-t border-sky/60 pt-sm sm:justify-end sm:border-t-0 sm:pt-0">
                <QuantityStepper
                  compact
                  value={item.quantidade}
                  onChange={(q) => orcamento.atualizarQuantidade(item.id, q)}
                  label={`Quantidade de ${item.nome}`}
                />
                <button
                  type="button"
                  onClick={() => orcamento.remover(item.id)}
                  className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-md px-sm text-sm font-medium text-secondary transition-colors hover:bg-sky-soft hover:text-error"
                  aria-label={`Remover ${item.nome} do orçamento`}
                >
                  Remover
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pílula flutuante "Scroll for more items ↓" da imagem de referência */}
      {mostrarPilulaRolagem && (
        <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center print:hidden">
          <button
            type="button"
            onClick={rolarMais}
            className="pointer-events-auto inline-flex min-h-11 cursor-pointer items-center gap-xs rounded-full bg-brand/95 px-md py-xs text-sm font-medium text-on-brand shadow-card-hover backdrop-blur-xs transition-transform hover:scale-105"
          >
            <span>Rolar para ver mais itens</span>
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      )}
    </div>
  );
}
