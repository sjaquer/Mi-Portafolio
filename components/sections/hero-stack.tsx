"use client";

import {
  IconBrandFirebase,
  IconBrandNextjs,
  IconBrandPython,
  IconBrandTypescript,
  IconDatabase,
  IconMasksTheater,
  type Icon,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";

type StackName = (typeof profile.heroStack)[number]["name"];

/** Íconos monocromáticos (Tabler no trae logo de PostgreSQL ni Playwright: se usan sus metáforas). */
const icons: Record<StackName, Icon> = {
  "Next.js": IconBrandNextjs,
  TypeScript: IconBrandTypescript,
  Python: IconBrandPython,
  PostgreSQL: IconDatabase,
  Firebase: IconBrandFirebase,
  Playwright: IconMasksTheater,
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/**
 * Stack del hero (v8.1): fila discreta de íconos monocromáticos que indica en qué
 * proyecto real se usó cada tecnología.
 * - Escritorio (md+): tooltip flotante `.glass-surface` al pasar el mouse o enfocar,
 *   descartable con Escape (WCAG 1.4.13) y alineado a derecha en los extremos para no recortar.
 * - Móvil (< md): panel inline `.glass-panel` debajo de la fila al tocar un ícono.
 */
export function HeroStack() {
  const [hovered, setHovered] = useState<StackName | null>(null);
  const [focused, setFocused] = useState<StackName | null>(null);
  const [selected, setSelected] = useState<StackName | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedItem = profile.heroStack.find((item) => item.name === selected) ?? null;
  const anyOpen = !dismissed && (hovered !== null || focused !== null || selected !== null);

  useEffect(() => {
    if (!anyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDismissed(true);
        setHovered(null);
        setSelected(null);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setSelected(null);
        setHovered(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [anyOpen]);

  return (
    <div ref={rootRef} className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <p id="hero-stack-label" className="text-small font-semibold text-ink-700">
          Stack en uso
        </p>
        <ul
          aria-labelledby="hero-stack-label"
          className="flex flex-wrap items-start gap-x-4 gap-y-3"
        >
          {profile.heroStack.map(({ name, usedIn }, idx) => {
            const Glyph = icons[name];
            const tipId = `stack-tip-${slug(name)}`;
            const isSelected = selected === name;
            const isOpen =
              !dismissed && (hovered === name || focused === name || selected === name);
            const alignRight = idx >= profile.heroStack.length - 2;

            return (
              <li
                key={name}
                className="relative flex flex-col items-center gap-2"
                onMouseEnter={() => {
                  setDismissed(false);
                  setHovered(name);
                }}
                onMouseLeave={() => {
                  setHovered((cur) => (cur === name ? null : cur));
                }}
              >
                <button
                  type="button"
                  aria-label={name}
                  aria-pressed={isSelected}
                  aria-describedby={tipId}
                  onFocus={() => {
                    setDismissed(false);
                    setFocused(name);
                  }}
                  onBlur={() => {
                    setFocused((cur) => (cur === name ? null : cur));
                  }}
                  onClick={() => {
                    setDismissed(false);
                    setSelected((cur) => (cur === name ? null : name));
                  }}
                  className={`inline-flex size-control-lg items-center justify-center rounded-md border transition-colors duration-150 ease-standard ${
                    isSelected
                      ? "border-accent-600 bg-accent-50 text-accent-600"
                      : "border-border bg-surface text-ink-700 hover:border-ink-900 hover:text-ink-900"
                  }`}
                >
                  <Glyph size={26} stroke={1.5} aria-hidden />
                </button>
                <span aria-hidden className="text-label font-medium text-ink-700">
                  {name}
                </span>

                {/* Tooltip flotante hacia arriba en escritorio (md+): no tapa ni colisiona con el borde inferior. */}
                <span
                  role="tooltip"
                  id={tipId}
                  aria-hidden={!isOpen}
                  className={`absolute bottom-full z-20 hidden w-max max-w-chip pb-2 md:block ${
                    alignRight ? "right-0" : "left-0"
                  } ${isOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"} transition-opacity duration-150 ease-standard`}
                >
                  <span className="glass-surface block rounded-md px-3 py-2 text-small text-ink-700">
                    <span className="block font-sans text-small font-bold text-ink-900">
                      {name}
                    </span>
                    {usedIn}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Lectura táctil en móvil (< md): evita cualquier recorte lateral de tooltips */}
      <div
        aria-live="polite"
        className="glass-well rounded-md px-4 py-3 text-small text-ink-700 md:hidden"
      >
        {selectedItem ? (
          <p>
            <span className="font-sans font-bold text-ink-900">{selectedItem.name}</span>
            <span className="mx-2 text-border-strong" aria-hidden>
              ·
            </span>
            <span>{selectedItem.usedIn}</span>
          </p>
        ) : (
          <p className="text-label font-medium text-ink-700">
            Toca un ícono para ver dónde lo usé en producción.
          </p>
        )}
      </div>
    </div>
  );
}
