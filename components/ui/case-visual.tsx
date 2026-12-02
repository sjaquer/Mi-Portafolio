"use client";

import { IconBrowser, IconHierarchy2 } from "@tabler/icons-react";
import { useState, type ReactNode } from "react";

type ViewMode = "auto" | "interface" | "architecture";

/**
 * Escenario visual limpio para tarjetas verticales de proyecto (v9.0):
 * captura edge-to-edge en reposo con botón flotante en vidrio (`.glass-chip`) para
 * alternar `Interfaz ↔ Arquitectura`. En escritorio el hover sobre `.case-card` revela
 * suavemente el plano de arquitectura (250 ms).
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
  const [viewMode, setViewMode] = useState<ViewMode>("auto");
  const isArchitecture = viewMode === "architecture";
  const toggleView = () =>
    setViewMode((cur) => (cur === "architecture" ? "interface" : "architecture"));

  return (
    <div
      data-view={isArchitecture ? "architecture" : "interface"}
      data-pinned={viewMode === "auto" ? "false" : "true"}
      className="case-visual relative aspect-[16/10] w-full overflow-hidden rounded-md border border-border/70 bg-surface-muted"
    >
      <div className="case-visual-ui absolute inset-0">{ui}</div>
      <div className="case-visual-arch absolute inset-0 bg-surface">{architecture}</div>

      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={toggleView}
        className="case-visual-tap absolute inset-0 cursor-pointer bg-transparent"
      />

      <button
        type="button"
        aria-pressed={isArchitecture}
        data-cta={`case_visual_${slug}`}
        onClick={toggleView}
        className="glass-chip absolute top-3 right-3 z-10 inline-flex min-h-control-sm items-center gap-2 rounded-full px-3 text-label font-semibold text-ink-900 transition-colors duration-150 ease-standard before:absolute before:-inset-1 before:content-[''] hover:text-accent-600"
      >
        {isArchitecture ? (
          <IconBrowser size={14} stroke={1.75} aria-hidden />
        ) : (
          <IconHierarchy2 size={14} stroke={1.75} aria-hidden />
        )}
        <span className="sr-only">
          {isArchitecture ? "Mostrar interfaz del producto" : "Mostrar diagrama de arquitectura"}
        </span>
        <span aria-hidden>{isArchitecture ? "Interfaz" : "Arquitectura"}</span>
      </button>
    </div>
  );
}
