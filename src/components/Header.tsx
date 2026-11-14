import Image from "next/image";
import Link from "next/link";
import { MainNav } from "@/components/MainNav";
import { Container } from "@/components/ui/Container";
import { empresa, navPrincipal } from "@/content/site";

/**
 * Header — Barra superior arquitetônica em branco puro e azul institucional da AFFMOVEIS,
 * com linhas guias tracejadas alinhadas ao contêiner do site.
 */
export function Header() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-dashed border-cream bg-page/95 backdrop-blur-md print:hidden">
      <a
        href="#conteudo"
        className="sr-only z-30 rounded-md bg-page px-md py-sm type-button text-link focus:not-sr-only focus:absolute focus:top-xs focus:left-xs"
      >
        Pular para o conteúdo
      </a>

      <Container className="flex items-center justify-between gap-md py-sm lg:border-x lg:border-dashed lg:border-cream">
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center"
          aria-label={`${empresa.nome} — página inicial`}
        >
          <Image
            src="/images/logo-aff.webp"
            alt="AFF Móveis Escolares"
            width={132}
            height={67}
            loading="eager"
            className="site-logo h-10 w-auto sm:h-11"
          />
        </Link>
        <MainNav links={navPrincipal} />
      </Container>
    </header>
  );
}
