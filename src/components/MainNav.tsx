"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { contato, type NavLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { EVENTO_IR_AMBIENTE } from "@/lib/eventos";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Parte interativa do Header: menu principal com sublinhado animado,
 * botão do WhatsApp comercial e drawer mobile editorial.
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
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const header = document.querySelector(".site-header");
    header?.setAttribute("data-menu-open", "");
    const overflowAnterior = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      header?.removeAttribute("data-menu-open");
      document.documentElement.style.overflow = overflowAnterior;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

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
        <ul className="flex items-center gap-md xl:gap-lg">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onLinkClick(link.href)}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                className={cn(
                  "site-nav-link relative inline-flex min-h-11 items-center whitespace-nowrap text-sm font-semibold text-brand-deep transition-colors hover:text-link aria-[current=page]:text-link",
                  "after:absolute after:inset-x-0 after:bottom-2 after:h-[2px] after:origin-left after:scale-x-0 after:bg-accent-sky after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <a
        href={whatsappUrl("Olá! Vim pelo site e gostaria de um orçamento.") ?? "/contato"}
        target="_blank"
        rel="noopener noreferrer"
        className="site-whatsapp-btn inline-flex min-h-11 shrink-0 items-center gap-xs rounded-md bg-brand px-sm py-2xs text-on-brand hover:bg-brand-deep sm:gap-sm sm:pr-md"
      >
        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-whatsapp sm:size-9">
          <WhatsAppIcon className="size-4 sm:size-5" />
        </span>
        <span className="text-sm font-semibold sm:hidden">WhatsApp</span>
        <span className="hidden flex-col leading-tight sm:flex">
          <span className="text-base font-semibold whitespace-nowrap tabular-nums">{contato.whatsapps[0].numero}</span>
          <span className="text-xs font-medium">Peça seu orçamento</span>
        </span>
        <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
      </a>

      {/* Menu mobile/tablet */}
      <button
        ref={menuBtnRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="site-menu-btn inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-brand bg-page text-brand-deep transition-colors hover:bg-sky lg:hidden"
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

      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 top-[var(--header-h)] z-10 bg-brand-darker/40 lg:hidden"
        />
      )}

      <nav
        id={panelId}
        aria-label="Principal (celular)"
        hidden={!open}
        className="absolute inset-x-0 top-full z-20 border-b border-sky bg-gradient-to-b from-sky-soft to-sky shadow-card-hover lg:hidden"
      >
        <ul className="mx-auto box-content max-w-site px-md py-sm md:px-xl">
          {links.map((link) => (
            <li key={link.href} className="border-b border-brand/20 last:border-b-0">
              <Link
                href={link.href}
                onClick={onLinkClick(link.href)}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                className="flex min-h-12 items-center justify-between gap-md py-sm text-base font-semibold text-brand-deep transition-colors hover:text-link aria-[current=page]:text-link"
              >
                <span>{link.label}</span>
                <span aria-hidden="true" className="text-secondary">
                  ›
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
