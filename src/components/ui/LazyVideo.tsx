"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

export type LazyVideoProps = {
  src: string;
  poster: string;
  alt?: string;
  sizes?: string;
  /** Quando true (ex.: vídeo principal do hero), prioriza o pôster como LCP e inicia assim que visível. */
  eager?: boolean;
  className?: string;
};

const MEDIA_REDUZIDA = "(prefers-reduced-motion: reduce)";

function assinarMovimentoReduzido(cb: () => void) {
  const mq = window.matchMedia(MEDIA_REDUZIDA);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

const lerMovimentoReduzido = () => window.matchMedia(MEDIA_REDUZIDA).matches;
const semMovimentoReduzidoNoServidor = () => false;

/**
 * LazyVideo — Renderiza pôster otimizado via next/image para LCP instantâneo e zero CLS.
 * O arquivo .mp4 só é baixado quando entra próximo à viewport e o usuário não prefere
 * movimento reduzido (`prefers-reduced-motion: reduce`).
 */
export function LazyVideo({
  src,
  poster,
  alt = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  eager = false,
  className,
}: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const movimentoReduzido = useSyncExternalStore(
    assinarMovimentoReduzido,
    lerMovimentoReduzido,
    semMovimentoReduzidoNoServidor,
  );
  const [deveCarregar, setDeveCarregar] = useState(false);
  const [videoProntoSrc, setVideoProntoSrc] = useState<string | null>(null);

  useEffect(() => {
    if (movimentoReduzido || deveCarregar) return;

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const raf = window.requestAnimationFrame(() => setDeveCarregar(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDeveCarregar(true);
          observer.disconnect();
        }
      },
      { rootMargin: eager ? "0px" : "200px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [deveCarregar, eager, movimentoReduzido]);

  const exibirVideo = deveCarregar && !movimentoReduzido;
  const videoPronto = videoProntoSrc === src;

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden bg-subtle", className)}>
      <Image
        src={poster}
        alt={alt}
        fill
        sizes={sizes}
        preload={eager}
        className="object-cover"
      />
      {exibirVideo && (
        <video
          key={src}
          ref={(el) => {
            if (el && el.readyState >= 3 && videoProntoSrc !== src) {
              setVideoProntoSrc(src);
            }
          }}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setVideoProntoSrc(src)}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-500",
            videoPronto ? "opacity-100" : "opacity-0",
          )}
        />
      )}
    </div>
  );
}
