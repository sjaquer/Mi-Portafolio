import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import Link from "next/link";
import { Monogram } from "@/components/brand/wordmark";
import { HeaderNav } from "@/components/editorial/header-nav";
import { ScrollProgressBar } from "@/components/editorial/scroll-progress-bar";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { profile } from "@/content/profile";
import { hasCvPdf } from "@/lib/cv";

const socialButton =
  "inline-flex size-control-md items-center justify-center rounded-md text-ink-700 transition-colors duration-150 ease-standard hover:bg-surface-muted hover:text-accent-600";

/** Cabecera fija editorial a ancho completo con barra de progreso de lectura de 2 px. */
export function Header() {
  return (
    <header className="site-header-sticky sticky top-0 z-40">
      {/* El nombre de transición va en la barra: en un ancestro aislaría el vidrio y no desenfocaría. */}
      <div
        className="header-bar header-glass relative"
        style={{ viewTransitionName: "site-header" }}
      >
        <Container className="flex h-header items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              data-cta="nav_home"
              className="flex min-h-control-md items-center gap-3 text-ink-900"
            >
              <Monogram className="size-6 shrink-0" labelled={false} small />
              <span className="font-display text-body font-bold tracking-[-0.02em]">
                {profile.handle}
              </span>
            </Link>
            <span aria-hidden className="hidden text-micro text-ink-700 xl:inline">
              · Lima · Remoto
            </span>
          </div>

          <HeaderNav />

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 lg:flex">
              <ThemeToggle />
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-cta="header_linkedin"
                className={socialButton}
              >
                <IconBrandLinkedin size={18} stroke={1.6} aria-hidden />
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                data-cta="header_github"
                className={socialButton}
              >
                <IconBrandGithub size={18} stroke={1.6} aria-hidden />
              </a>
              <Button
                href="/contacto"
                variant="secondary"
                size="sm"
                cta="header_contact"
                className="min-h-control-md rounded-md px-4"
              >
                Escribirme
              </Button>
            </div>
            <Button
              href="/contacto"
              variant="secondary"
              size="sm"
              cta="header_contact_mobile"
              className="min-h-control-md rounded-md px-3 lg:hidden"
            >
              Escribirme
            </Button>
            <MobileMenu hasCvPdf={hasCvPdf} />
          </div>
        </Container>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden">
          <ScrollProgressBar />
        </div>
      </div>
    </header>
  );
}
