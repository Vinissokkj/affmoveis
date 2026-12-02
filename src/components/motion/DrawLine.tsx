"use client";

import { motion } from "motion/react";

/** Traço que se desenha da esquerda para a direita ao entrar na tela. */
export function DrawLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      data-reveal=""
      className={className}
      style={{ originX: 0 }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay }}
    />
  );
}
