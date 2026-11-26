"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { CAPS } from "@/components/home/EditorialTitle";
import { cn } from "@/lib/cn";

/**
 * Abas de detalhes do produto (nó 7:78). Padrão ARIA de abas:
 * setas ←/→, Home e End movem entre abas; Tab entra no painel.
 * Aba ativa: indicador deslizante (.hm-tab-ink) alinhado à regra horizontal.
 * Todos os painéis ficam no HTML (bom para SEO); os inativos ficam ocultos.
 */
export type TabItem = { id: string; label: string; content: ReactNode };

export function ProductTabs({ tabs }: { tabs: TabItem[] }) {
  const [ativa, setAtiva] = useState(0);
  const baseId = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const inkRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const posicionar = () => {
      const atual = refs.current[ativa];
      const ink = inkRef.current;
      if (!atual || !ink) return;
      ink.style.transform = `translate3d(${atual.offsetLeft}px, 0, 0)`;
      ink.style.width = `${atual.offsetWidth}px`;
    };
    posicionar();
    window.addEventListener("resize", posicionar);
    document.fonts?.ready.then(posicionar).catch(() => {});

    const lista = listRef.current;
    const ro =
      lista && typeof ResizeObserver !== "undefined" ? new ResizeObserver(posicionar) : null;
    if (ro && lista) ro.observe(lista);

    return () => {
      window.removeEventListener("resize", posicionar);
      ro?.disconnect();
    };
  }, [ativa, tabs.length]);

  const focar = (i: number) => {
    const n = (i + tabs.length) % tabs.length;
    setAtiva(n);
    refs.current[n]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") focar(ativa + 1);
    else if (e.key === "ArrowLeft") focar(ativa - 1);
    else if (e.key === "Home") focar(0);
    else if (e.key === "End") focar(tabs.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div className="flex flex-col gap-lg">
      <div
        ref={listRef}
        role="tablist"
        aria-label="Detalhes do produto"
        onKeyDown={onKeyDown}
        className="relative flex flex-wrap gap-x-md gap-y-xs border-b border-sky lg:gap-x-lg xl:flex-nowrap xl:gap-xl"
      >
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${t.id}`}
            aria-selected={ativa === i}
            aria-controls={`${baseId}-painel-${t.id}`}
            tabIndex={ativa === i ? 0 : -1}
            onClick={() => setAtiva(i)}
            className={cn(
              "-mb-px min-h-11 shrink-0 border-b-[3px] whitespace-nowrap px-2xs py-sm transition-colors duration-300 xl:mb-0 xl:border-b-0",
              CAPS,
              ativa === i
                ? "border-accent bg-sky-soft text-brand"
                : "border-transparent text-secondary hover:bg-sky-soft hover:text-primary",
            )}
          >
            {t.label}
          </button>
        ))}
        <span
          ref={inkRef}
          aria-hidden="true"
          className="hm-tab-ink pointer-events-none absolute bottom-0 left-0 hidden h-[3px] bg-accent xl:block"
        />
      </div>

      {tabs.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${baseId}-painel-${t.id}`}
          aria-labelledby={`${baseId}-tab-${t.id}`}
          hidden={ativa !== i}
          tabIndex={0}
        >
          <div key={ativa === i ? `active-${t.id}` : t.id} className={ativa === i ? "hm-swap-text" : undefined}>
            {t.content}
          </div>
        </div>
      ))}
    </div>
  );
}
