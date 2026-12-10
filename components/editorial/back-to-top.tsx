"use client";

import { IconArrowUp } from "@tabler/icons-react";

/**
 * Botón accesible para volver al inicio respetando `prefers-reduced-motion`.
 */
export function BackToTop() {
  function scrollTop() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <button
      type="button"
      onClick={scrollTop}
      data-cta="footer_back_to_top"
      className="inline-flex min-h-control-md items-center gap-2 self-start rounded-md border border-border bg-surface px-4 text-small font-semibold text-ink-700 transition-colors duration-150 ease-standard hover:border-border-strong hover:text-ink-900 lg:self-auto"
    >
      <span>Volver arriba</span>
      <IconArrowUp size={16} stroke={1.6} aria-hidden="true" />
    </button>
  );
}
