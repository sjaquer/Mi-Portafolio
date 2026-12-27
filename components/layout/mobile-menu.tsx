"use client";

import {
  IconArrowRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconDownload,
  IconMenu2,
  IconX,
} from "@tabler/icons-react";
import { useRef, useState } from "react";
import { NavLink } from "@/components/layout/nav-link";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { cvPdfPath } from "@/lib/cv-path";
import { mainNav } from "@/lib/nav";

const iconButton =
  "inline-flex min-h-control-md min-w-control-md items-center justify-center rounded-md border border-border bg-surface text-ink-900 transition-colors duration-150 ease-standard hover:border-border-strong hover:bg-surface-muted";

let supportsDisplayTransition: boolean | undefined;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  probe.getBoundingClientRect();
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

const mobileLinks = [
  { href: "/", label: "Inicio", cta: "inicio" },
  ...mainNav,
  { href: "/contacto", label: "Contacto", cta: "contacto" },
] as const;

/**
 * Menú móvil editorial (< 1024 px) con <dialog> nativo: foco accesible, cierre con Escape,
 * enlaces grandes y acciones directas de CV y redes.
 */
export function MobileMenu({ hasCvPdf }: { hasCvPdf: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const openMenu = () => {
    const el = dialog.current;
    if (!el || el.open) return;
    el.showModal();
    setOpen(true);
  };

  const closeMenu = async () => {
    const el = dialog.current;
    if (!el || !el.open) return;
    if (!supportsTopLayerExit()) {
      el.setAttribute("data-closing", "");
      const animations = el.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 400)),
        ]);
      }
      if (!el.hasAttribute("data-closing")) return;
      el.removeAttribute("data-closing");
    }
    el.close();
  };

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className={iconButton}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-nav-dialog"
        aria-label="Abrir menú"
        data-cta="nav_menu_open"
        onClick={openMenu}
      >
        <IconMenu2 size={22} stroke={1.6} aria-hidden />
      </button>

      <dialog
        id="mobile-nav-dialog"
        ref={dialog}
        aria-label="Menú"
        {...({ closedby: "any" } as Record<string, string>)}
        className="mobile-sheet glass-surface mx-auto mt-3 mb-auto w-[calc(100%-1.5rem)] max-w-md rounded-lg p-0 text-ink-900"
        onClose={() => setOpen(false)}
        onCancel={(e) => {
          if (e.cancelable) {
            e.preventDefault();
            void closeMenu();
          }
        }}
        onClick={(e) => {
          const el = e.currentTarget;
          if (e.target !== el) return;
          if ("closedBy" in HTMLDialogElement.prototype) {
            void closeMenu();
            return;
          }
          const rect = el.getBoundingClientRect();
          const inside =
            rect.top <= e.clientY &&
            e.clientY <= rect.top + rect.height &&
            rect.left <= e.clientX &&
            e.clientX <= rect.left + rect.width;
          if (!inside) void closeMenu();
        }}
      >
        <div className="flex h-header items-center justify-between border-b border-border px-5">
          <ThemeToggle />
          <button
            type="button"
            className={iconButton}
            aria-label="Cerrar menú"
            data-cta="nav_menu_close"
            onClick={() => void closeMenu()}
            autoFocus
          >
            <IconX size={22} stroke={1.6} aria-hidden />
          </button>
        </div>
        <nav aria-label="Principal" className="p-4">
          <ul className="flex flex-col divide-y divide-border">
            {mobileLinks.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  cta={`nav_${item.cta}`}
                  className="flex min-h-[52px] items-center justify-between px-2 font-display text-h3 font-bold text-ink-900 transition-colors duration-150 ease-standard hover:text-accent-600 aria-[current=page]:text-accent-600"
                  onClick={() => void closeMenu()}
                >
                  <span>{item.label}</span>
                  <IconArrowRight size={20} stroke={1.5} className="text-ink-500" aria-hidden />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3 border-t border-border p-4">
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            data-cta="mobile_menu_linkedin"
            className="inline-flex min-h-control-md min-w-control-md shrink-0 items-center justify-center rounded-md border border-border bg-surface text-ink-700 transition-colors duration-150 ease-standard hover:border-border-strong hover:text-accent-600"
            onClick={() => void closeMenu()}
          >
            <IconBrandLinkedin size={20} stroke={1.6} aria-hidden />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            data-cta="mobile_menu_github"
            className="inline-flex min-h-control-md min-w-control-md shrink-0 items-center justify-center rounded-md border border-border bg-surface text-ink-700 transition-colors duration-150 ease-standard hover:border-border-strong hover:text-accent-600"
            onClick={() => void closeMenu()}
          >
            <IconBrandGithub size={20} stroke={1.6} aria-hidden />
          </a>
          {hasCvPdf ? (
            <Button
              href={cvPdfPath}
              download
              variant="primary"
              size="md"
              cta="mobile_menu_cv_pdf"
              className="min-h-control-md flex-1"
              icon={<IconDownload size={18} stroke={1.5} aria-hidden />}
              onClick={() => void closeMenu()}
            >
              Descargar CV
            </Button>
          ) : (
            <Button
              href="/cv"
              variant="primary"
              size="md"
              cta="mobile_menu_cv"
              className="min-h-control-md flex-1"
              onClick={() => void closeMenu()}
            >
              Ver CV
            </Button>
          )}
        </div>
      </dialog>
    </div>
  );
}
