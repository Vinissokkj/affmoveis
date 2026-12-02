"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { ReactNode } from "react";

/**
 * Casca animada do card de produto: entrada em stagger ao aparecer, elevação no hover
 * e leve tilt 3D (só com mouse; em toque fica estático).
 */
export function TiltCard({
  children,
  className,
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const mola = { stiffness: 220, damping: 20, mass: 0.6 };
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-5, 5]), mola);
  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), mola);

  return (
    <motion.article
      data-reveal=""
      className={className}
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.08 }}
      whileHover={{ y: -8 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      {children}
    </motion.article>
  );
}
