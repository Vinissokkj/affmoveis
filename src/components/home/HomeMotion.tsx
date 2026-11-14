"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Motor global de animação da AFFMOVEIS (sem bibliotecas externas), otimizado para performance:
 *
 * O que ele faz, sempre dentro de [data-home-root]:
 *   1. Header elevado ao rolar (.site-header[data-scrolled]).
 *   2. Revelação na rolagem: [data-reveal] recebe data-in ao entrar na tela (inclusive nós dinâmicos via MutationObserver).
 *   3. Parallax leve sem layout thrashing: [data-parallax="0.1"] usa posições cacheadas fora do loop de scroll.
 *   4. Progresso: --hero-p no hero (0 → 1) e --scroll-p apenas no indicador .hm-rail-fill (0 → 1).
 *   5. Rolagem 100% nativa (compositor thread, sem interceptar wheel) e âncoras suaves com gestão de foco.
 *
 * Com "reduzir movimento" ativado no sistema, só o item 1 e o foco de âncoras rodam.
 * Os estilos correspondentes estão em src/styles/home-motion.css.
 */

type ItemParallax = {
  el: HTMLElement;
  velocidade: number;
  eixoX: boolean;
  topoDoc: number;
  altura: number;
  atual: number;
  visivel: boolean;
};

const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function HomeMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    const raiz = document.querySelector<HTMLElement>("[data-home-root]");
    if (!raiz) return;

    const header = document.querySelector<HTMLElement>(".site-header");
    const hero = raiz.querySelector<HTMLElement>("[data-hero]");
    const heroMedia = hero?.querySelector<HTMLElement>(".hm-hero-media") ?? null;
    const avaliacoes = raiz.querySelector<HTMLElement>("#avaliacoes");
    const railFill = raiz.querySelector<HTMLElement>(".hm-rail-fill");
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let headerH = header?.offsetHeight ?? 0;
    let heroH = hero?.offsetHeight ?? 0;
    let viewportH = window.innerHeight;
    let maxScroll = Math.max(0, html.scrollHeight - viewportH);
    let scrolledAtual: boolean | null = null;

    const itens: ItemParallax[] = [];
    const porElemento = new Map<Element, ItemParallax>();

    const medirItemParallax = (item: ItemParallax, scrollY: number) => {
      const r = item.el.getBoundingClientRect();
      item.topoDoc = r.top + scrollY - (item.eixoX ? 0 : item.atual);
      item.altura = r.height;
    };

    const medirLayout = () => {
      const y = window.scrollY;
      headerH = header?.offsetHeight ?? 0;
      heroH = hero?.offsetHeight ?? 0;
      viewportH = window.innerHeight;
      maxScroll = Math.max(0, html.scrollHeight - viewportH);
      if (header) html.style.setProperty("--header-h", `${headerH}px`);
      for (const item of itens) {
        medirItemParallax(item, y);
      }
    };
    medirLayout();

    /** Header ganha elevação sutil ao rolar (sempre em tema claro). */
    const atualizarHeader = (y = window.scrollY) => {
      if (!header) return;
      const scrolled = y > 12;
      if (scrolled !== scrolledAtual) {
        scrolledAtual = scrolled;
        header.toggleAttribute("data-scrolled", scrolled);
      }
    };

    /** Links de âncora (#secao) descontam a altura do header fixo e levam o foco ao destino. */
    const aoClicar = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      let id = "";
      try {
        id = decodeURIComponent(link.hash.slice(1));
      } catch {
        return;
      }
      const destino = id ? document.getElementById(id) : null;
      if (!destino || !raiz.contains(destino)) return;
      e.preventDefault();
      const topo = limitar(
        destino.getBoundingClientRect().top + window.scrollY - headerH,
        0,
        maxScroll,
      );
      window.scrollTo({ top: topo, behavior: reduzir ? "auto" : "smooth" });
      window.history.replaceState(null, "", `#${id}`);
      if (!destino.hasAttribute("tabindex")) destino.setAttribute("tabindex", "-1");
      destino.focus({ preventScroll: true });
    };

    if (reduzir) {
      html.dataset.homeMotion = "reduced";
      atualizarHeader();
      const aoRolarReduzido = () => atualizarHeader();
      const aoRedimensionarReduzido = () => {
        medirLayout();
        atualizarHeader();
      };
      window.addEventListener("scroll", aoRolarReduzido, { passive: true });
      window.addEventListener("resize", aoRedimensionarReduzido, { passive: true });
      document.addEventListener("click", aoClicar);
      return () => {
        window.removeEventListener("scroll", aoRolarReduzido);
        window.removeEventListener("resize", aoRedimensionarReduzido);
        document.removeEventListener("click", aoClicar);
        header?.removeAttribute("data-overlay");
        header?.removeAttribute("data-scrolled");
        html.style.removeProperty("--header-h");
        delete html.dataset.homeMotion;
      };
    }

    // ---------- 2. Revelação (leituras em lote antes das escritas no DOM) ----------
    const alvosPorObservado = new Map<Element, HTMLElement[]>();
    const registrados = new WeakSet<HTMLElement>();

    const observadorReveal = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          for (const alvoEl of alvosPorObservado.get(entrada.target) ?? []) {
            alvoEl.setAttribute("data-in", "");
          }
          alvosPorObservado.delete(entrada.target);
          observadorReveal.unobserve(entrada.target);
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -1% 0px" },
    );

    const registrarLoteReveal = (elementos: Iterable<HTMLElement>) => {
      const pendentes: HTMLElement[] = [];
      for (const el of elementos) {
        if (registrados.has(el) || el.hasAttribute("data-in")) continue;
        registrados.add(el);
        pendentes.push(el);
      }
      if (pendentes.length === 0) return;

      // 1) Fase de leitura única (evita layout thrashing quando muitos nós entram via filtro)
      const limiteVisivel = window.innerHeight * 0.98;
      const visiveisAgora: HTMLElement[] = [];
      const observarDepois: HTMLElement[] = [];
      for (const el of pendentes) {
        const r = el.getBoundingClientRect();
        if (r.top < limiteVisivel && r.bottom > 0) {
          visiveisAgora.push(el);
        } else {
          observarDepois.push(el);
        }
      }

      // 2) Fase de escrita
      for (const el of visiveisAgora) {
        el.setAttribute("data-in", "");
      }
      for (const el of observarDepois) {
        const comMascara = el.dataset.reveal?.startsWith("mask");
        const observado = comMascara && el.parentElement ? el.parentElement : el;
        const lista = alvosPorObservado.get(observado);
        if (lista) lista.push(el);
        else {
          alvosPorObservado.set(observado, [el]);
          observadorReveal.observe(observado);
        }
      }
    };

    registrarLoteReveal(raiz.querySelectorAll<HTMLElement>("[data-reveal]"));
    html.dataset.homeMotion = "on";

    // Pausa animações contínuas (traço do hero e carrossel de avaliações) quando fora da tela
    const observadorOffscreen = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        (entrada.target as HTMLElement).toggleAttribute("data-offscreen", !entrada.isIntersecting);
      }
    });
    if (hero) observadorOffscreen.observe(hero);
    if (avaliacoes) observadorOffscreen.observe(avaliacoes);

    // ---------- 3. Parallax ----------
    let quadro = 0;
    function pedirQuadro() {
      if (!quadro) quadro = window.requestAnimationFrame(desenhar);
    }

    const observadorParallax = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          const item = porElemento.get(entrada.target);
          if (item) item.visivel = entrada.isIntersecting;
        }
        pedirQuadro();
      },
      { rootMargin: "25% 0px 25% 0px" },
    );

    const registrarParallax = (el: HTMLElement) => {
      if (porElemento.has(el)) return;
      const item: ItemParallax = {
        el,
        velocidade: Number.parseFloat(el.dataset.parallax ?? "0") || 0,
        eixoX: el.dataset.parallaxAxis === "x",
        topoDoc: 0,
        altura: 0,
        atual: 0,
        visivel: false,
      };
      medirItemParallax(item, window.scrollY);
      itens.push(item);
      porElemento.set(el, item);
      observadorParallax.observe(el);
    };

    for (const el of raiz.querySelectorAll<HTMLElement>("[data-parallax]")) {
      registrarParallax(el);
    }

    // Observa mudanças no DOM (filtros do catálogo, hidratação de orçamento, etc.)
    const observadorMutacao = new MutationObserver((mutacoes) => {
      const novosReveal: HTMLElement[] = [];
      const novosParallax: HTMLElement[] = [];
      for (const m of mutacoes) {
        for (const no of m.addedNodes) {
          if (no.nodeType !== 1 || !(no instanceof HTMLElement)) continue;
          if (no.hasAttribute("data-reveal")) novosReveal.push(no);
          if (no.hasAttribute("data-parallax")) novosParallax.push(no);
          if (no.children.length === 0) continue;
          for (const desc of no.querySelectorAll<HTMLElement>("[data-reveal]")) {
            novosReveal.push(desc);
          }
          for (const descP of no.querySelectorAll<HTMLElement>("[data-parallax]")) {
            novosParallax.push(descP);
          }
        }
      }
      if (novosReveal.length > 0) registrarLoteReveal(novosReveal);
      for (const elP of novosParallax) registrarParallax(elP);
    });
    observadorMutacao.observe(raiz, { childList: true, subtree: true });

    // Mantém métricas de altura em cache sem forçar layout dentro do loop de scroll.
    const observadorResize =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            medirLayout();
            pedirQuadro();
          })
        : null;
    if (observadorResize) {
      observadorResize.observe(document.body);
      observadorResize.observe(raiz);
      if (header) observadorResize.observe(header);
      if (hero) observadorResize.observe(hero);
    }

    // Em telas pequenas o parallax fica desligado (colunas empilhadas, pouco espaço).
    const telaLarga = window.matchMedia("(min-width: 768px)");

    let ultimoHeroP = "";
    let ultimoScrollP = "";

    function desenhar() {
      quadro = 0;
      const y = window.scrollY;
      atualizarHeader(y);

      if (heroMedia && (y <= heroH * 1.2 || ultimoHeroP !== "1.000")) {
        const p = limitar(y / Math.max(1, heroH), 0, 1).toFixed(3);
        if (p !== ultimoHeroP) {
          ultimoHeroP = p;
          heroMedia.style.setProperty("--hero-p", p);
        }
      }

      if (railFill) {
        const scrollP = (maxScroll > 0 ? limitar(y / maxScroll, 0, 1) : 0).toFixed(3);
        if (scrollP !== ultimoScrollP) {
          ultimoScrollP = scrollP;
          railFill.style.setProperty("--scroll-p", scrollP);
        }
      }

      const ativo = telaLarga.matches;
      for (const item of itens) {
        if (!item.visivel && item.atual === 0) continue;
        const topoTela = item.topoDoc - y;
        const distancia = topoTela + item.altura / 2 - viewportH / 2;
        const destino = ativo && item.visivel ? Math.round(distancia * item.velocidade * 10) / 10 : 0;
        if (destino === item.atual) continue;
        item.atual = destino;
        item.el.style.transform =
          destino === 0
            ? ""
            : item.eixoX
              ? `translate3d(${destino}px, 0, 0)`
              : `translate3d(0, ${destino}px, 0)`;
      }
    }

    const aoRolar = () => {
      pedirQuadro();
    };

    const aoRedimensionar = () => {
      medirLayout();
      pedirQuadro();
    };

    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRedimensionar, { passive: true });
    document.addEventListener("click", aoClicar);
    atualizarHeader();
    pedirQuadro();

    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRedimensionar);
      document.removeEventListener("click", aoClicar);
      if (quadro) window.cancelAnimationFrame(quadro);
      observadorReveal.disconnect();
      observadorOffscreen.disconnect();
      observadorParallax.disconnect();
      observadorMutacao.disconnect();
      observadorResize?.disconnect();
      for (const item of itens) {
        item.el.style.transform = "";
      }
      hero?.removeAttribute("data-offscreen");
      avaliacoes?.removeAttribute("data-offscreen");
      heroMedia?.style.removeProperty("--hero-p");
      railFill?.style.removeProperty("--scroll-p");
      header?.removeAttribute("data-overlay");
      header?.removeAttribute("data-scrolled");
      html.style.removeProperty("--header-h");
      delete html.dataset.homeMotion;
    };
  }, [pathname]);

  return null;
}
