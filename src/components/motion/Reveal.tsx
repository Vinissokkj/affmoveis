"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

const TAGS = { div: motion.div, li: motion.li } as const;

/**
 * Entrada ao rolar: sobe e aparece uma vez. `delay` permite escalonar irmãos (stagger).
 * Com "reduzir movimento", o CSS (home-motion.css) força o estado final visível.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 32,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: keyof typeof TAGS;
}) {
  const Tag = TAGS[as];
  return (
    <Tag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

/** Texto revelado por palavras (cada uma sobe de dentro de uma máscara). Mantém o texto real no DOM. */
export function WordReveal({
  texto,
  className,
  inicio = 0,
}: {
  texto: string;
  className?: string;
  inicio?: number;
}) {
  const palavras = texto.split(" ").filter(Boolean);
  return (
    <span className={className}>
      {palavras.map((palavra, i) => (
        <span key={`${palavra}-${i}`}>
          <span
            className="inline-block overflow-hidden align-top"
            style={{ margin: "-0.15em -0.05em", padding: "0.15em 0.05em" }}
          >
            <motion.span
              data-reveal=""
              className="inline-block"
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease: EASE, delay: (inicio + i) * 0.06 }}
            >
              {palavra}
            </motion.span>
          </span>
          {i < palavras.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
