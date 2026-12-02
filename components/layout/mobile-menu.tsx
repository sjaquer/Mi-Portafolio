"use client";

import {
  IconArrowRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMenu2,
  IconX,
} from "@tabler/icons-react";
import { useRef } from "react";
import { NavLink } from "@/components/layout/nav-link";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { mainNav } from "@/lib/nav";

const iconButton =
  "inline-flex size-control-md items-center justify-center rounded-full text-ink-900 transition-colors duration-150 ease-standard hover:bg-surface-muted";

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

const mobileLinks = [{ href: "/", label: "Inicio", cta: "inicio" }, ...mainNav] as const;

/**
 * Menú móvil con <dialog> modal flotante en vidrio técnico (v8.1): trampa de foco, Escape
 * y fondo inerte nativos, enlaces amplios de 52 px y acciones duales al pie.
 */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);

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
    <div className="md:hidden">
      <button
        type="button"
        className={iconButton}
        aria-haspopup="dialog"
        aria-label="Abrir menú"
        data-cta="nav_menu_open"
        onClick={() => dialog.current?.showModal()}
      >
        <IconMenu2 size={24} stroke={1.5} aria-hidden />
      </button>

      <dialog
        ref={dialog}
        aria-label="Menú"
        className="mobile-sheet glass-surface mx-auto mt-3 mb-auto w-[calc(100%-1.5rem)] max-w-md rounded-lg p-0 text-ink-900"
        onCancel={(e) => {
          e.preventDefault();
          void closeMenu();
        }}
        onClick={(e) => e.target === e.currentTarget && void closeMenu()}
      >
        <div className="flex h-header items-center justify-between border-b border-border px-5">
          <span className="font-sans text-small font-semibold text-ink-700">Navegación</span>
          <button
            type="button"
            className={iconButton}
            aria-label="Cerrar menú"
            data-cta="nav_menu_close"
            onClick={() => void closeMenu()}
            autoFocus
          >
            <IconX size={24} stroke={1.5} aria-hidden />
          </button>
        </div>
        <nav aria-label="Principal" className="p-4">
          <ul className="flex flex-col gap-1">
            {mobileLinks.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  cta={`nav_${item.cta}`}
                  className="flex min-h-control-lg items-center justify-between rounded-md px-4 text-h3 font-semibold text-ink-900 transition-colors duration-150 ease-standard hover:bg-surface-muted aria-[current=page]:bg-accent-50 aria-[current=page]:text-accent-600"
                  onClick={() => void closeMenu()}
                >
                  <span>{item.label}</span>
                  <IconArrowRight size={18} stroke={1.5} className="text-ink-500" aria-hidden />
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
            className="inline-flex size-control-md shrink-0 items-center justify-center rounded-md border border-border bg-surface text-ink-700 transition-colors duration-150 ease-standard hover:border-border-strong hover:text-accent-600"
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
            className="inline-flex size-control-md shrink-0 items-center justify-center rounded-md border border-border bg-surface text-ink-700 transition-colors duration-150 ease-standard hover:border-border-strong hover:text-accent-600"
            onClick={() => void closeMenu()}
          >
            <IconBrandGithub size={20} stroke={1.6} aria-hidden />
          </a>
          <Button
            href="/contacto"
            variant="primary"
            size="md"
            cta="mobile_menu_contact"
            className="flex-1"
            onClick={() => void closeMenu()}
          >
            Escribirme
          </Button>
        </div>
      </dialog>
    </div>
  );
}
