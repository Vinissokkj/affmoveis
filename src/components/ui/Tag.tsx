import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Etiqueta informativa (Produto › Tags, nó 7:42): fundo bg-info, raio full. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex rounded-full border border-sky bg-sky px-sm py-2xs type-body-sm text-primary", className)}>
      {children}
    </span>
  );
}
