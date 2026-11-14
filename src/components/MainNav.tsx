"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CAPS } from "@/components/home/EditorialTitle";
import { Button } from "@/components/ui/Button";
import type { NavLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { EVENTO_IR_AMBIENTE } from "@/lib/eventos";
import { useItensOrcamento } from "@/lib/orcamento";

/**
 * Parte interativa do Header: menu principal com sublinhado animado,
 * botão "Orçamento (n)" com preenchimento animado (.hm-btn) e drawer mobile editorial.
 */
export type MainNavProps = {
  links: NavLink[];
};

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MainNav({ links }: MainNavProps) {
  const pathname = usePathname();
  const quoteCount = useItensOrcamento().length;
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const header = document.querySelector(".site-header");
    header?.setAttribute("data-menu-open", "");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      header?.removeAttribute("data-menu-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const quoteLabel = `Meu orçamento: ${quoteCount} ${quoteCount === 1 ? "item" : "itens"}`;

  const onLinkClick = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    const [caminho, ancora] = href.split("#");
    if (!ancora || pathname !== caminho) return;
    e.preventDefault();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}#${ancora}`,
    );
    window.dispatchEvent(new Event(EVENTO_IR_AMBIENTE));
  };

  return (
    <div className="flex items-center gap-xs lg:contents">
      {/* Menu desktop */}
      <nav aria-label="Principal" className="hidden lg:block">
        <ul className="flex items-center gap-lg xl:gap-xl">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onLinkClick(link.href)}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                className={cn(
                  "site-nav-link relative inline-flex min-h-11 items-center whitespace-nowrap text-primary transition-colors hover:text-link aria-[current=page]:text-link",
                  "after:absolute after:inset-x-0 after:bottom-2 after:h-[2px] after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
                  CAPS,
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Button
        href="/orcamento"
        variant="tertiary"
        aria-label={quoteLabel}
        className={cn(
          "site-quote-btn hm-btn shrink-0 rounded-sm border border-brand bg-brand px-md py-xs text-on-brand [--btn-fill:var(--color-bg-info)] [--btn-fill-text:var(--color-text-primary)]",
          CAPS,
        )}
      >
        <span className="hidden sm:inline">Orçamento ({quoteCount})</span>
        <span className="sm:hidden">Orç. ({quoteCount})</span>
      </Button>

      {/* Menu mobile/tablet */}
      <button
        ref={menuBtnRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="site-menu-btn inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-default text-primary transition-colors hover:border-brand hover:bg-subtle lg:hidden"
      >
        <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
        <svg
          aria-hidden="true"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      <nav
        id={panelId}
        aria-label="Principal (celular)"
        hidden={!open}
        className="absolute inset-x-0 top-full z-20 border-b border-default bg-page/98 shadow-card-hover backdrop-blur-md lg:hidden"
      >
        <ul className="mx-auto box-content max-w-site px-md py-sm md:px-xl">
          {links.map((link, i) => (
            <li key={link.href} className="border-b border-default last:border-b-0">
              <Link
                href={link.href}
                onClick={onLinkClick(link.href)}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                className="flex min-h-12 items-center justify-between gap-md py-sm text-primary transition-colors hover:text-link aria-[current=page]:text-link"
              >
                <span className="flex items-center gap-md">
                  <span className={cn("text-link tabular-nums", CAPS)}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-editorial text-xl font-medium tracking-[0.04em]">
                    {link.label}
                  </span>
                </span>
                <span aria-hidden="true" className="text-secondary">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
