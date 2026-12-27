"use client";

import { useEffect, useRef } from "react";
import type { Heading } from "@/lib/headings";

/** En el chip móvil se ve la parte antes de ":" ("El problema: no es…" → "El problema");
 *  el resto va como texto solo para lectores, así el nombre accesible es el título entero. */
const split = (t: string) => {
  const i = t.indexOf(":");
  return i === -1 ? [t, ""] : [t.slice(0, i), t.slice(i)];
};

/**
 * Índice "En esta página" de casos y notas (v10.0), desde los títulos reales del MDX.
 * Usa `scroll-target-group: auto` + `:target-current` donde está disponible (Chrome/Edge 140+)
 * con sincronización de `aria-current`, y respaldo `IntersectionObserver` para Firefox/Safari.
 */
export function ArticleToc({
  headings,
  variant,
}: {
  headings: Heading[];
  variant: "mobile" | "desktop";
}) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || headings.length < 2) return;
    const links = Array.from(list.querySelectorAll<HTMLAnchorElement>("a[href^='#']"));
    if (links.length === 0) return;

    const supportsNative = window.CSS?.supports?.("scroll-target-group: auto");

    if (supportsNative) {
      const syncAria = () => {
        const current = list.querySelector<HTMLAnchorElement>("a:target-current");
        for (const link of links) {
          if (link === current) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        }
      };
      syncAria();
      document.addEventListener("scrollend", syncAria, { passive: true });
      return () => document.removeEventListener("scrollend", syncAria);
    }

    const targets = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (targets.length === 0) return;

    const setActive = (id: string) => {
      for (const link of links) {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("target-current", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "true");
          if (variant === "mobile") {
            link.scrollIntoView({ behavior: "auto", inline: "nearest", block: "nearest" });
          }
        } else {
          link.removeAttribute("aria-current");
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings, variant]);

  if (headings.length < 2) return null;

  if (variant === "mobile") {
    return (
      <nav
        aria-label="En esta página"
        className="glass-surface sticky top-[calc(var(--spacing-header)+0.75rem)] z-10 mb-6 max-w-full overflow-hidden rounded-lg px-3 py-2 lg:hidden"
      >
        <ol
          ref={listRef}
          className="toc-group scroll-fade-x flex w-full min-w-0 snap-x [scrollbar-width:none] gap-2 overflow-x-auto"
        >
          {headings.map((h) => (
            <li key={h.id} className="shrink-0 snap-start">
              <a
                href={`#${h.id}`}
                className="toc-chip inline-flex min-h-control-md items-center rounded-md border border-border bg-surface px-4 text-small whitespace-nowrap text-ink-700 transition-colors duration-150 ease-standard hover:border-accent-600 hover:text-ink-900"
              >
                <span className="max-w-chip truncate">
                  {split(h.text)[0]}
                  <span className="sr-only">{split(h.text)[1]}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    );
  }

  return (
    <nav aria-label="En esta página" className="sticky top-[calc(var(--spacing-header)+2rem)]">
      <p className="mb-3 text-small font-semibold text-ink-500">En esta página</p>
      <ol ref={listRef} className="toc-group flex flex-col border-l border-border">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className="toc-link -ml-px flex min-h-control-sm items-baseline border-l-2 border-transparent py-2 pl-4 text-small text-ink-700 transition-colors duration-150 ease-standard hover:border-accent-600 hover:text-ink-900"
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
