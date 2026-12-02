"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** Número que conta de 0 até `valor` ao entrar na tela (renderiza o valor final antes disso). */
export function CountNumber({ valor, className }: { valor: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { once: true, amount: 0.6 });
  const reduzir = useReducedMotion();
  const [n, setN] = useState(valor);

  useEffect(() => {
    if (!visivel || reduzir) return;
    const controles = animate(0, valor, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controles.stop();
  }, [visivel, reduzir, valor]);

  return (
    <span ref={ref} aria-hidden="true" className={className}>
      {String(n).padStart(2, "0")}
    </span>
  );
}
