import type { Heading } from "@/lib/headings";

/** En el chip móvil se ve la parte antes de ":" ("El problema: no es…" → "El problema");
 *  el resto va como texto solo para lectores, así el nombre accesible es el título entero. */
const split = (t: string) => {
  const i = t.indexOf(":");
  return i === -1 ? [t, ""] : [t.slice(0, i), t.slice(i)];
};

/**
 * Índice "En esta página" de casos y notas (v10.0), desde los títulos reales del MDX.
 * Sin numeración monospace robótica.
 */
export function ArticleToc({
  headings,
  variant,
}: {
  headings: Heading[];
  variant: "mobile" | "desktop";
}) {
  if (headings.length < 2) return null;

  if (variant === "mobile") {
    return (
      <nav
        aria-label="En esta página"
        className="glass-surface sticky top-[calc(var(--spacing-header)+0.75rem)] z-10 mb-6 max-w-full overflow-hidden rounded-lg px-3 py-2 lg:hidden"
      >
        <ol className="toc-group flex w-full min-w-0 snap-x [scrollbar-width:none] gap-2 overflow-x-auto">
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
      <ol className="toc-group flex flex-col border-l border-border">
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
