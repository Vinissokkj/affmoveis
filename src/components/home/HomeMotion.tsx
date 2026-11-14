"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Motor global de animação da AFFMOVEIS (sem bibliotecas externas).
 *
 * O que ele faz, sempre dentro de [data-home-root]:
 *   1. Header elevado ao rolar (.site-header[data-scrolled]) e transparente somente se houver [data-hero="dark"].
 *   2. Revelação na rolagem: [data-reveal] recebe data-in ao entrar na tela (inclusive nós dinâmicos via MutationObserver).
 *   3. Parallax: [data-parallax="0.1"] desloca o elemento conforme a posição na tela
 *      (data-parallax-axis="x" para o eixo horizontal).
 *   4. Progresso: --hero-p no hero (0 → 1) e --scroll-p na página (0 → 1).
 *   5. Rolagem suave com inércia (roda do mouse) e rolagem animada dos links de âncora.
 *
 * Com "reduzir movimento" ativado no sistema, só o item 1 roda.
 * Os estilos correspondentes estão em src/styles/home-motion.css.
 */

type ItemParallax = {
  el: HTMLElement;
  velocidade: number;
  eixoX: boolean;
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
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let headerH = header?.offsetHeight ?? 0;
    let heroH = hero?.offsetHeight ?? 0;
    let viewportH = window.innerHeight;
    let maxScroll = Math.max(0, html.scrollHeight - viewportH);
    let scrolledAtual: boolean | null = null;

    const medirLayout = () => {
      headerH = header?.offsetHeight ?? 0;
      heroH = hero?.offsetHeight ?? 0;
      viewportH = window.innerHeight;
      maxScroll = Math.max(0, html.scrollHeight - viewportH);
      if (header) html.style.setProperty("--header-h", `${headerH}px`);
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
      return () => {
        window.removeEventListener("scroll", aoRolarReduzido);
        window.removeEventListener("resize", aoRedimensionarReduzido);
        header?.removeAttribute("data-overlay");
        header?.removeAttribute("data-scrolled");
        html.style.removeProperty("--header-h");
        delete html.dataset.homeMotion;
      };
    }

    // ---------- 2. Revelação ----------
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

    const registrarReveal = (el: HTMLElement) => {
      if (registrados.has(el) || el.hasAttribute("data-in")) return;
      registrados.add(el);
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.98 && r.bottom > 0) {
        el.setAttribute("data-in", "");
        return;
      }
      const comMascara = el.dataset.reveal?.startsWith("mask");
      const observado = comMascara && el.parentElement ? el.parentElement : el;
      const lista = alvosPorObservado.get(observado);
      if (lista) lista.push(el);
      else {
        alvosPorObservado.set(observado, [el]);
        observadorReveal.observe(observado);
      }
    };

    for (const el of raiz.querySelectorAll<HTMLElement>("[data-reveal]")) {
      registrarReveal(el);
    }
    html.dataset.homeMotion = "on";

    // ---------- 3. Parallax ----------
    const itens: ItemParallax[] = [];
    const porElemento = new Map<Element, ItemParallax>();

    const observadorParallax = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          const item = porElemento.get(entrada.target);
          if (item) item.visivel = entrada.isIntersecting;
        }
        pedirQuadro();
      },
      { rootMargin: "35% 0px 35% 0px" },
    );

    const registrarParallax = (el: HTMLElement) => {
      if (porElemento.has(el)) return;
      const item: ItemParallax = {
        el,
        velocidade: Number.parseFloat(el.dataset.parallax ?? "0") || 0,
        eixoX: el.dataset.parallaxAxis === "x",
        atual: 0,
        visivel: false,
      };
      itens.push(item);
      porElemento.set(el, item);
      observadorParallax.observe(el);
    };

    for (const el of raiz.querySelectorAll<HTMLElement>("[data-parallax]")) {
      registrarParallax(el);
    }

    // Observa mudanças no DOM (filtros do catálogo, hidratação de orçamento, etc.)
    const observadorMutacao = new MutationObserver((mutacoes) => {
      for (const m of mutacoes) {
        for (const no of m.addedNodes) {
          if (no.nodeType !== 1 || !(no instanceof HTMLElement)) continue;
          if (no.hasAttribute("data-reveal")) registrarReveal(no);
          if (no.hasAttribute("data-parallax")) registrarParallax(no);
          if (no.children.length === 0) continue;
          for (const desc of no.querySelectorAll<HTMLElement>("[data-reveal]")) {
            registrarReveal(desc);
          }
          for (const descP of no.querySelectorAll<HTMLElement>("[data-parallax]")) {
            registrarParallax(descP);
          }
        }
      }
    });
    observadorMutacao.observe(raiz, { childList: true, subtree: true });

    // Mantém métricas de altura em cache sem forçar layout dentro do loop de animação.
    const observadorResize =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            medirLayout();
            pedirQuadro();
          })
        : null;
    if (observadorResize) {
      observadorResize.observe(document.body);
      if (header) observadorResize.observe(header);
      if (hero) observadorResize.observe(hero);
    }

    // Em telas pequenas o parallax fica desligado (colunas empilhadas, pouco espaço).
    const telaLarga = window.matchMedia("(min-width: 768px)");

    // ---------- 5. Rolagem suave ----------
    const ponteiroFino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let alvo = window.scrollY;
    let posicao = window.scrollY;
    let rolando = false;
    let fator = 0.1;
    let ultimoHeroP = "";
    let ultimoScrollP = "";
    html.style.scrollBehavior = "auto";

    let quadro = 0;
    function pedirQuadro() {
      if (!quadro) quadro = window.requestAnimationFrame(desenhar);
    }

    let ultimoQuadro = 0;
    const suavizar = (taxa: number, dt: number) => 1 - Math.pow(1 - taxa, dt / 16.67);

    function desenhar(agora: number) {
      quadro = 0;
      let emMovimento = false;
      const dt = ultimoQuadro ? limitar(agora - ultimoQuadro, 1, 64) : 16.67;
      ultimoQuadro = agora;

      // 1) Leitura em lote (antes de escrever transforms)
      const ativo = telaLarga.matches;
      const leiturasParallax: { item: ItemParallax; distancia: number }[] = [];
      for (const item of itens) {
        if (!item.visivel && item.atual === 0) continue;
        const r = item.el.getBoundingClientRect();
        const topoNatural = item.eixoX ? r.top : r.top - item.atual;
        const distancia = topoNatural + r.height / 2 - viewportH / 2;
        leiturasParallax.push({ item, distancia });
      }

      // 2) Escritas de rolagem e variáveis CSS
      if (rolando) {
        posicao += (alvo - posicao) * suavizar(fator, dt);
        if (Math.abs(alvo - posicao) < 0.5) {
          posicao = alvo;
          rolando = false;
        } else {
          emMovimento = true;
        }
        window.scrollTo(0, posicao);
      }

      const y = rolando ? posicao : window.scrollY;
      atualizarHeader(y);

      if (hero) {
        const p = limitar(y / Math.max(1, heroH), 0, 1).toFixed(4);
        if (p !== ultimoHeroP) {
          ultimoHeroP = p;
          hero.style.setProperty("--hero-p", p);
        }
      }

      const scrollP = (maxScroll > 0 ? limitar(y / maxScroll, 0, 1) : 0).toFixed(4);
      if (scrollP !== ultimoScrollP) {
        ultimoScrollP = scrollP;
        raiz!.style.setProperty("--scroll-p", scrollP);
      }

      for (const { item, distancia } of leiturasParallax) {
        const destino = ativo && item.visivel ? distancia * item.velocidade : 0;
        item.atual += (destino - item.atual) * suavizar(0.14, dt);
        if (Math.abs(destino - item.atual) < 0.1) item.atual = destino;
        else emMovimento = true;
        item.el.style.transform =
          item.atual === 0 && !item.visivel
            ? ""
            : item.eixoX
              ? `translate3d(${item.atual.toFixed(2)}px, 0, 0)`
              : `translate3d(0, ${item.atual.toFixed(2)}px, 0)`;
      }

      if (emMovimento) pedirQuadro();
      else ultimoQuadro = 0;
    }

    const aoRolar = () => {
      if (!rolando) {
        alvo = window.scrollY;
        posicao = window.scrollY;
      }
      pedirQuadro();
    };

    const temAncestralRolavel = (alvoEl: EventTarget | null, deltaY: number): boolean => {
      let el =
        alvoEl instanceof Element ? alvoEl : alvoEl instanceof Node ? alvoEl.parentElement : null;
      while (el && el !== raiz && el !== document.body) {
        const estilo = window.getComputedStyle(el);
        const overflowY = estilo.overflowY;
        if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight + 1) {
          const podeSubir = deltaY < 0 && el.scrollTop > 0;
          const podeDescer = deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1;
          if (podeSubir || podeDescer) return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const aoGirarRoda = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 36;
      else if (e.deltaMode === 2) delta *= viewportH;
      if (temAncestralRolavel(e.target, delta)) return;
      e.preventDefault();
      if (!rolando) {
        alvo = window.scrollY;
        posicao = window.scrollY;
      }
      alvo = limitar(alvo + delta, 0, maxScroll);
      fator = 0.1;
      rolando = true;
      pedirQuadro();
    };

    /** Teclado, toque ou barra de rolagem: devolve o controle ao navegador. */
    const interromper = () => {
      rolando = false;
    };

    /** Links de âncora (#secao) rolam com a mesma suavidade e levam o foco ao destino. */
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
      if (!destino || !raiz!.contains(destino)) return;
      e.preventDefault();
      const topo = destino.getBoundingClientRect().top + window.scrollY - headerH;
      alvo = limitar(topo, 0, maxScroll);
      posicao = window.scrollY;
      fator = 0.075;
      rolando = true;
      pedirQuadro();
      window.history.replaceState(null, "", `#${id}`);
      if (!destino.hasAttribute("tabindex")) destino.setAttribute("tabindex", "-1");
      destino.focus({ preventScroll: true });
    };

    window.addEventListener("scroll", aoRolar, { passive: true });
    const aoRedimensionar = () => {
      medirLayout();
      pedirQuadro();
    };
    window.addEventListener("resize", aoRedimensionar, { passive: true });
    window.addEventListener("keydown", interromper);
    window.addEventListener("pointerdown", interromper);
    window.addEventListener("touchstart", interromper, { passive: true });
    document.addEventListener("click", aoClicar);
    if (ponteiroFino) window.addEventListener("wheel", aoGirarRoda, { passive: false });
    atualizarHeader();
    pedirQuadro();

    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRedimensionar);
      window.removeEventListener("keydown", interromper);
      window.removeEventListener("pointerdown", interromper);
      window.removeEventListener("touchstart", interromper);
      document.removeEventListener("click", aoClicar);
      window.removeEventListener("wheel", aoGirarRoda);
      if (quadro) window.cancelAnimationFrame(quadro);
      observadorReveal.disconnect();
      observadorParallax.disconnect();
      observadorMutacao.disconnect();
      observadorResize?.disconnect();
      for (const item of itens) {
        item.el.style.transform = "";
      }
      hero?.style.removeProperty("--hero-p");
      raiz.style.removeProperty("--scroll-p");
      header?.removeAttribute("data-overlay");
      header?.removeAttribute("data-scrolled");
      html.style.scrollBehavior = "";
      html.style.removeProperty("--header-h");
      delete html.dataset.homeMotion;
    };
  }, [pathname]);

  return null;
}
