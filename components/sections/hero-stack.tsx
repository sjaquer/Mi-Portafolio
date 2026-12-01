import {
  IconBrandFirebase,
  IconBrandNextjs,
  IconBrandPython,
  IconBrandTypescript,
  IconDatabase,
  IconMasksTheater,
  type Icon,
} from "@tabler/icons-react";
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
 * Stack del hero (v8.0): fila discreta de íconos con tooltip que dice en qué proyecto se usó.
 * Solo CSS: el tooltip aparece con hover o foco (también al tocar en el celular, que enfoca).
 * El nombre y el uso están en el DOM para lectores de pantalla.
 */
export function HeroStack() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <p id="hero-stack-label" className="text-label-mono text-ink-500">
        Stack en uso
      </p>
      <ul aria-labelledby="hero-stack-label" className="-ml-2 flex flex-wrap items-center gap-1">
        {profile.heroStack.map(({ name, usedIn }) => {
          const Glyph = icons[name];
          const tipId = `stack-tip-${slug(name)}`;
          return (
            <li key={name} className="group/stack relative">
              <span
                tabIndex={0}
                aria-describedby={tipId}
                className="inline-flex size-control-md items-center justify-center rounded-md text-ink-500 transition-colors duration-150 ease-standard group-hover/stack:text-ink-900 focus-visible:text-ink-900"
              >
                <Glyph size={22} stroke={1.5} aria-hidden />
                <span className="sr-only">{name}</span>
              </span>
              <span
                role="tooltip"
                id={tipId}
                className="invisible absolute top-full left-0 z-10 w-max max-w-chip pt-2 group-focus-within/stack:visible group-hover/stack:visible"
              >
                <span className="block rounded-md border border-border bg-surface px-3 py-2 text-small text-ink-700 shadow-md">
                  <span className="block font-mono text-label text-ink-900 uppercase">{name}</span>
                  {usedIn}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
