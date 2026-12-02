"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { homeEditorial } from "@/content/home";
import { cn } from "@/lib/cn";

type Sequencia = typeof homeEditorial.sequencia;

/** Fração do passo em que o produto fica parado antes de começar a trocar. */
const PAUSA = 0.2;

const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Posição de um produto na troca: 0 = parado em cena, -1 = ainda abaixo, +1 = já saiu por cima. */
function posicao(distancia: number) {
  const m = limitar((Math.abs(distancia) - PAUSA) / (1 - 2 * PAUSA), 0, 1);
  return distancia < 0 ? -m : m;
}

/**
 * Abertura da Home: um palco que fica fixo (sticky) sob o header enquanto a página rola, e o produto
 * troca a cada trecho de rolagem (AFF 03, AFF 18, AFF 05, AFF 08). Ao fim da sequência o palco "solta".
 *
 * A altura do wrapper = palco + (n - 1) passos de 80svh. O progresso (0..n-1) sai da posição do wrapper,
 * lida uma vez por quadro (rAF, listener passivo); só opacity e transform são escritos.
 * Com prefers-reduced-motion: reduce, o CSS empilha os produtos estáticos e nada disso roda.
 * O primeiro produto (LCP) nasce visível, sem animação, e a imagem dele tem preload.
 */
export function ProductSequence({ textos }: { textos: Sequencia }) {
  const { itens, ver, rolar, titulo } = textos;
  const raizRef = useRef<HTMLElement>(null);
  const palcoRef = useRef<HTMLDivElement>(null);
  const itensRef = useRef<(HTMLDivElement | null)[]>([]);
  const dicaRef = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const raiz = raizRef.current;
    const palco = palcoRef.current;
    if (!raiz || !palco) return;

    const ultimo = itens.length - 1;
    let cabecalho = 0;
    let percurso = 1;
    let quadro = 0;
    let tAnterior = -1;
    let ativoAnterior = 0;

    const medir = () => {
      cabecalho = Number.parseFloat(getComputedStyle(palco).top) || 0;
      percurso = Math.max(1, raiz.offsetHeight - palco.offsetHeight);
    };

    const desenhar = () => {
      quadro = 0;
      const t = limitar(((cabecalho - raiz.getBoundingClientRect().top) / percurso) * ultimo, 0, ultimo);
      if (Math.abs(t - tAnterior) < 0.0005) return;
      tAnterior = t;

      itensRef.current.forEach((el, i) => {
        if (!el) return;
        const x = posicao(t - i);
        const opacidade = 1 - Math.abs(x);
        el.style.opacity = opacidade.toFixed(3);
        el.style.visibility = opacidade > 0.01 ? "visible" : "hidden";
        el.style.pointerEvents = opacidade > 0.5 ? "auto" : "none";
        el.style.transform = `translate3d(0, ${(-x * 9).toFixed(2)}%, 0) scale(${(1 - 0.1 * Math.abs(x)).toFixed(3)})`;
      });
      if (dicaRef.current) dicaRef.current.style.opacity = String(limitar(1 - t * 6, 0, 1));

      const proximo = Math.round(t);
      if (proximo !== ativoAnterior) {
        ativoAnterior = proximo;
        setAtivo(proximo);
      }
    };

    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(desenhar);
    };
    const remedir = () => {
      medir();
      tAnterior = -1;
      pedir();
    };

    medir();
    pedir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", remedir);
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", remedir);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, [itens.length]);

  const numero = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      ref={raizRef}
      id="hero"
      data-tone="dark"
      aria-labelledby="sequencia-titulo"
      style={{ "--seq-n": itens.length } as CSSProperties}
      className="seq relative text-primary"
    >
      <div ref={palcoRef} className="seq-stage brand-hero">
        <h2 id="sequencia-titulo" className="sr-only">
          {titulo}
        </h2>

        {/* Fundo em degradê azul e lâminas decorativas */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="brand-hero-panel--a" />
          <div className="brand-hero-stripe" />
        </div>

        {itens.map((item, i) => (
          <div
            key={item.codigo}
            ref={(el) => {
              itensRef.current[i] = el;
            }}
            data-i={i}
            style={{ "--ar": item.largura / item.altura } as CSSProperties}
            className="seq-item z-10"
          >
            <div className="seq-slide brand-hero-slide">
              <span aria-hidden="true" className="brand-hero-floor" />
              <Image
                src={item.src}
                alt={item.alt}
                fill
                preload={i === 0}
                loading={i === 0 ? undefined : "lazy"}
                sizes="(min-width: 1024px) 56vw, 90vw"
                className="object-contain object-bottom"
              />
            </div>
            <Link
              href={item.href}
              aria-label={`${ver} ${item.codigo}: ${item.nome}`}
              className="brand-hero-tag relative mt-md"
            >
              <span aria-hidden="true">
                <strong>{item.codigo}</strong> · {item.nome}
              </span>
            </Link>
          </div>
        ))}

        {/* Progresso e dica de rolagem (somem com movimento reduzido) */}
        <div
          aria-hidden="true"
          className="seq-ui pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-md pb-md lg:px-xl"
        >
          <div
            ref={dicaRef}
            className="flex flex-col items-center gap-xs text-xs font-semibold uppercase tracking-[0.06em] text-brand-deep"
          >
            <span>{rolar}</span>
            <span className="hm-cue-line" />
          </div>
          <div className="flex items-center gap-sm text-xs font-semibold tabular-nums text-brand-deep">
            <span className="flex gap-1">
              {itens.map((item, i) => (
                <span
                  key={item.codigo}
                  className={cn(
                    "block h-1 w-5 rounded-full transition-colors duration-300",
                    i === ativo ? "bg-action" : "bg-brand-deep/25",
                  )}
                />
              ))}
            </span>
            <span>
              {numero(ativo + 1)} / {numero(itens.length)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
