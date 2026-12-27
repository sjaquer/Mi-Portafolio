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
import { useState } from "react";
import { profile } from "@/content/profile";

type StackName = (typeof profile.heroStack)[number]["name"];

const icons: Record<StackName, Icon> = {
  "Next.js": IconBrandNextjs,
  TypeScript: IconBrandTypescript,
  Python: IconBrandPython,
  PostgreSQL: IconDatabase,
  Firebase: IconBrandFirebase,
  Playwright: IconMasksTheater,
};

/**
 * Pie interactivo de portada: fila sobria de tecnologías donde la línea editorial de
 * uso real en producción permanece siempre visible (actualizada al pasar el cursor,
 * enfocar o tocar), sin depender de tooltips flotantes ni recortes en móvil.
 */
export function HeroStack() {
  const [activeName, setActiveName] = useState<StackName>(profile.heroStack[0].name);
  const activeItem =
    profile.heroStack.find((item) => item.name === activeName) ?? profile.heroStack[0];

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
        <p id="hero-stack-label" className="shrink-0 text-micro text-ink-500">
          Stack en uso
        </p>
        <ul
          aria-labelledby="hero-stack-label"
          className="scroll-fade-x flex snap-x [scrollbar-width:none] gap-x-5 overflow-x-auto sm:flex-wrap sm:overflow-visible"
        >
          {profile.heroStack.map(({ name }) => {
            const Glyph = icons[name];
            const isActive = activeName === name;

            return (
              <li key={name} className="shrink-0 snap-start">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveName(name)}
                  onFocus={() => setActiveName(name)}
                  onClick={() => setActiveName(name)}
                  className={`inline-flex min-h-control-md items-center gap-2 border-b-2 text-small font-medium whitespace-nowrap transition-colors duration-150 ease-standard ${
                    isActive
                      ? "border-accent-600 text-accent-600"
                      : "border-transparent text-ink-700 hover:text-ink-900"
                  }`}
                >
                  <Glyph size={18} stroke={1.6} aria-hidden />
                  <span>{name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <p aria-live="polite" className="text-small text-ink-700 lg:text-right">
        <span className="font-semibold text-ink-900">{activeItem.name}</span>
        <span aria-hidden className="mx-2 text-accent-600">
          →
        </span>
        <span>{activeItem.usedIn}</span>
      </p>
    </div>
  );
}
