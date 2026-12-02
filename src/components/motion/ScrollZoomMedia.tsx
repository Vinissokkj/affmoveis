"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";

/**
 * Moldura de foto com revelação por máscara (clip-path), zoom lento e parallax ligados à rolagem.
 * `children` deve ser uma <Image fill />.
 */
export function ScrollZoomMedia({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const escala = useTransform(scrollYProgress, [0, 0.5, 1], [1.28, 1.12, 1.02]);
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <motion.div
      ref={ref}
      data-reveal=""
      className={className}
      initial={{ clipPath: "inset(14% 10% 14% 10% round 32px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 8px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div data-reveal="" className="absolute inset-0" style={{ scale: escala, y, willChange: "transform" }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
