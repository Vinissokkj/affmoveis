import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Button — Figma "Components" › Button (nó 2:16).
 * Variantes: primary (ação de orçamento), secondary (contorno) e tertiary (texto).
 * O estado "Hover" do Figma é aplicado via CSS (:hover).
 *
 * Regra de contraste: o primário usa texto azul-escuro (text-on-action) sobre o laranja;
 * no hover, fundo laranja-escuro com texto branco.
 */
export type ButtonVariant = "primary" | "secondary" | "tertiary";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-action text-on-action hover:bg-action-hover hover:text-on-action-hover",
  // Contorno como sombra interna: igual ao traço "inside" do Figma, sem somar altura.
  secondary:
    "bg-page text-primary shadow-[inset_0_0_0_1.5px_var(--color-border-brand)] hover:bg-sky",
  tertiary: "text-link hover:bg-sky",
};

export function buttonClasses({
  variant = "primary",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  className?: string;
} = {}) {
  return cn(
    "inline-flex min-h-2xl items-center justify-center gap-xs rounded-md px-lg py-sm text-center type-button transition-colors",
    "disabled:pointer-events-none disabled:opacity-60 aria-disabled:pointer-events-none aria-disabled:opacity-60",
    variantClasses[variant],
    fullWidth && "w-full",
    className,
  );
}

type CommonProps = {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof CommonProps | "href"> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/** Links externos e arquivos (ex.: .pdf) usam <a> comum, sem o roteamento do Next. */
const isExternal = (href: string) =>
  /^(https?:|mailto:|tel:)/.test(href) || /\.[a-z0-9]+($|[?#])/i.test(href);

export function Button({ variant, fullWidth, className, children, ...rest }: ButtonProps) {
  const classes = buttonClasses({ variant, fullWidth, className });

  if (rest.href !== undefined) {
    const { href, ...anchorProps } = rest as Omit<ButtonAsLink, keyof CommonProps>;
    if (isExternal(href)) {
      const external = href.startsWith("http");
      const opensNewTab =
        anchorProps.target === "_blank" || (external && anchorProps.target === undefined);
      return (
        <a
          href={href}
          className={classes}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...anchorProps}
        >
          {children}
          {opensNewTab && <span className="sr-only"> (abre em nova aba)</span>}
        </a>
      );
    }
    const opensNewTab = anchorProps.target === "_blank";
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
        {opensNewTab && <span className="sr-only"> (abre em nova aba)</span>}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as Omit<ButtonAsButton, keyof CommonProps>;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
