import Image from "next/image";
import Link from "next/link";
import { MainNav } from "@/components/MainNav";
import { Container } from "@/components/ui/Container";
import { empresa, type NavLink } from "@/content/site";

const navExpandida: NavLink[] = [
  { label: "Produtos", href: "/produtos" },
  { label: "Órgãos Públicos", href: "/orgaos-publicos" },
  { label: "Qualidade", href: "/qualidade" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

/**
 * Header — Barra branca com a logo sobre um bloco azul-céu em corte diagonal
 * (estilos em src/styles/brand.css e home-motion.css).
 */
export function Header() {
  return (
    <header className="site-header sticky top-0 z-40 print:hidden">
      <a
        href="#conteudo"
        className="sr-only z-30 rounded-md bg-page px-md py-sm type-button text-link focus:not-sr-only focus:absolute focus:top-xs focus:left-xs"
      >
        Pular para o conteúdo
      </a>

      <Container className="relative z-10 flex items-center justify-between gap-md py-sm">
        <Link
          href="/"
          className="brand-logo-plate inline-flex min-h-12 shrink-0 items-center"
          aria-label={`${empresa.nome} — página inicial`}
        >
          <Image
            src="/images/logo-aff.webp"
            alt="AFF Móveis Escolares"
            width={132}
            height={67}
            preload
            className="site-logo h-10 w-auto sm:h-11"
          />
        </Link>
        <MainNav links={navExpandida} />
      </Container>
    </header>
  );
}
