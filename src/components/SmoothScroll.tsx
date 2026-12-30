"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { cancelFrame, frame } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const CHAVE = "affmoveis:scroll";

function lerPosicoes(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(CHAVE) ?? "{}");
  } catch {
    return {};
  }
}

/**
 * Rolagem suave (Lenis) no site todo, movida pelo mesmo relógio do Motion (frame.update).
 * Desligada com prefers-reduced-motion. Âncoras (#id) param abaixo do header sticky (84px desktop / 80px mobile).
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const voltando = useRef(false);
  const primeira = useRef(true);

  // Nova rota abre no topo; Voltar/Avançar (popstate) mantém a posição restaurada pelo navegador/Next.
  useEffect(() => {
    const aoVoltar = () => {
      voltando.current = true;
    };
    // Guarda a posição por URL: o Voltar restaura sozinho só sem Lenis, então fazemos isso aqui.
    let t: number | undefined;
    let trava: number | undefined;
    let travado = false;
    const gravar = (ignorarTopo = false) => {
      const mapa = lerPosicoes();
      const chave = window.location.pathname + window.location.search;
      if (ignorarTopo && window.scrollY === 0 && mapa[chave]) return;
      mapa[chave] = Math.round(window.scrollY);
      try {
        sessionStorage.setItem(CHAVE, JSON.stringify(mapa));
      } catch {}
    };
    const salvar = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        if (!travado) gravar();
      }, 100);
    };
    // Clique em link interno: grava já e congela o registro até a nova rota assumir (evita gravar o 0 do reset).
    const aoClicar = (e: MouseEvent) => {
      // Âncora: acerta a posição do Lenis com a real antes de ele calcular o destino (senão para no lugar errado).
      if ((e.target as Element | null)?.closest?.("a[href*='#']")) {
        lenisRef.current?.scrollTo(window.scrollY, { immediate: true, force: true });
      }
      if ((e.target as Element | null)?.closest?.("a[href^='/']")) {
        gravar(true);
        travado = true;
        window.clearTimeout(trava);
        trava = window.setTimeout(() => {
          travado = false;
        }, 1500);
      }
    };
    document.addEventListener("click", aoClicar, true);
    window.addEventListener("popstate", aoVoltar);
    window.addEventListener("scroll", salvar, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(trava);
      document.removeEventListener("click", aoClicar, true);
      window.removeEventListener("popstate", aoVoltar);
      window.removeEventListener("scroll", salvar);
    };
  }, []);

  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    const veioDeVoltar = voltando.current;
    voltando.current = false;
    if (!veioDeVoltar && window.location.hash) return;
    const alvo = veioDeVoltar ? lerPosicoes()[window.location.pathname + window.location.search] ?? 0 : 0;
    const topo = () => {
      if (lenisRef.current) lenisRef.current.scrollTo(alvo, { immediate: true, force: true });
      else window.scrollTo(0, alvo);
    };
    // Repete por alguns quadros: a página pode ainda estar sendo exibida/medida quando o efeito roda.
    let id = 0;
    let quadros = 0;
    const tentar = () => {
      if (Math.abs(window.scrollY - alvo) > 2) topo();
      if (++quadros < (veioDeVoltar ? 30 : 3)) id = requestAnimationFrame(tentar);
    };
    topo();
    id = requestAnimationFrame(tentar);
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduzir.matches) return;

    const alturaHeader = () => (window.matchMedia("(min-width: 1024px)").matches ? 84 : 80);
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      anchors: { offset: -alturaHeader() - 8 },
    });
    const atualizar = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.update(atualizar, true);
    lenisRef.current = lenis;

    // Menu mobile aberto (MainNav marca o header): pausa a rolagem suave.
    const header = document.querySelector(".site-header");
    const observador = new MutationObserver(() => {
      if (header?.hasAttribute("data-menu-open")) lenis.stop();
      else if (!reduzir.matches) lenis.start();
    });
    if (header) observador.observe(header, { attributes: true, attributeFilter: ["data-menu-open"] });

    const aoMudarMovimento = () => {
      if (reduzir.matches) lenis.stop();
      else lenis.start();
    };
    reduzir.addEventListener("change", aoMudarMovimento);

    return () => {
      reduzir.removeEventListener("change", aoMudarMovimento);
      observador.disconnect();
      lenisRef.current = null;
      cancelFrame(atualizar);
      lenis.destroy();
    };
  }, []);

  return null;
}
