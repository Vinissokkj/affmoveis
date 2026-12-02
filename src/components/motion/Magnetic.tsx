"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { ReactNode } from "react";

/** Envolve um botão/link e o puxa levemente em direção ao ponteiro (efeito magnético). */
export function Magnetic({
  children,
  className,
  forca = 0.25,
}: {
  children: ReactNode;
  className?: string;
  forca?: number;
}) {
  const reduzir = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.5 });

  if (reduzir) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * forca);
        y.set((e.clientY - (r.top + r.height / 2)) * forca);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
