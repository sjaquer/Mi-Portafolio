"use client";

import { useState, type ReactNode } from "react";

/**
 * Panel visual de una tarjeta de proyecto (v8.0): interfaz real en reposo y arquitectura
 * al pasar el mouse por la tarjeta (CSS, `.case-card:hover` / `:focus-within`).
 * En pantallas táctiles no hay hover: un botón sobre el panel alterna las dos vistas.
 * Ambas vistas están siempre en el DOM (la imagen con `alt`, el diagrama con su etiqueta).
 */
export function CaseVisual({
  slug,
  ui,
  architecture,
}: {
  slug: string;
  ui: ReactNode;
  architecture: ReactNode;
}) {
  const [showArch, setShowArch] = useState(false);
  return (
    <div
      data-view={showArch ? "architecture" : "interface"}
      className="case-visual relative aspect-square overflow-hidden rounded-lg border border-border bg-surface-muted sm:aspect-video"
    >
      <div className="case-visual-ui absolute inset-0">{ui}</div>
      <div className="case-visual-arch absolute inset-0 bg-surface">{architecture}</div>
      <button
        type="button"
        aria-pressed={showArch}
        data-cta={`case_visual_${slug}`}
        onClick={() => setShowArch((v) => !v)}
        className="case-visual-toggle absolute inset-0 flex items-end justify-start p-3 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-focus"
      >
        <span className="sr-only">Ver arquitectura</span>
        <span
          aria-hidden
          className="inline-flex min-h-control-sm items-center rounded-full border border-border bg-surface px-3 font-mono text-label text-ink-700 shadow-sm"
        >
          {showArch ? "Toca para ver la interfaz" : "Toca para ver la arquitectura"}
        </span>
      </button>
    </div>
  );
}
