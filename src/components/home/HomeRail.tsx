"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Régua lateral fixa (telas a partir de 1280 px): rótulo vertical, número da cena atual
 * e um traço que se preenche com o progresso da rolagem (variável --scroll-p do HomeMotion).
 * A cor acompanha o tom da seção que está no meio da tela (data-tone="dark" | "light").
 * É decorativa: fica fora da leitura de tela e da navegação por teclado.
 */
export function HomeRail({ rotulo }: { rotulo: string }) {
  const [cena, setCena] = useState(0);
  const [total, setTotal] = useState(0);
  const [escuro, setEscuro] = useState(false);
  const [oculta, setOculta] = useState(false);

  useEffect(() => {
    const secoes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-home-root] [data-tone]"),
    );
    if (secoes.length === 0) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          const alvo = entrada.target as HTMLElement;
          setCena(secoes.indexOf(alvo));
          setTotal(secoes.length);
          setEscuro(alvo.dataset.tone === "dark");
        }
      },
      // Uma linha no meio da tela: vale a seção que a cruza.
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    for (const secao of secoes) observador.observe(secao);

    // A régua some quando o rodapé sobe até a altura dela.
    const rodape = document.querySelector("footer");
    const observadorRodape = new IntersectionObserver(
      ([entrada]) => setOculta(entrada.isIntersecting),
      { rootMargin: "0px 0px -25% 0px" },
    );
    if (rodape) observadorRodape.observe(rodape);

    return () => {
      observador.disconnect();
      observadorRodape.disconnect();
    };
  }, []);

  const numero = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed top-1/2 left-sm z-30 hidden -translate-y-1/2 flex-col items-center gap-md rounded-full border px-2 py-md backdrop-blur-md shadow-floor transition-[color,background-color,border-color,opacity] duration-500 xl:flex",
        oculta && "opacity-0",
        escuro
          ? "border-on-brand/15 bg-brand-deep/85 text-on-brand"
          : "border-default bg-page/90 text-primary",
      )}
    >
      <span className="text-xs font-semibold tracking-[0.14em] tabular-nums">
        {numero(cena + 1)}
      </span>
      <span className="relative block h-20 w-px bg-current/25">
        <span className="hm-rail-fill absolute inset-0 bg-current" />
      </span>
      <span className="text-xs tracking-[0.14em] tabular-nums opacity-80">
        {total > 0 ? numero(total) : ""}
      </span>
      <span className="mt-2xs rotate-180 text-xs font-semibold tracking-[0.16em] uppercase opacity-90 [writing-mode:vertical-rl]">
        {rotulo}
      </span>
    </div>
  );
}
