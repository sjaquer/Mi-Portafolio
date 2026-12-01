import { isMeasured, type Experience } from "@/content/profile";
import { formatRange } from "@/lib/format";

/**
 * Experiencia con cargos reales (§19.2). Raíl vertical con un punto por puesto; el
 * puesto actual va relleno. `compact` (home, v8.0) muestra alcance + responsabilidades, sin cifras.
 */
export function Timeline({
  items,
  compact = false,
  animatedRail = false,
}: {
  items: readonly Experience[];
  compact?: boolean;
  /** Dibuja el eje vertical progresivamente con el scroll en la home (v5.0). */
  animatedRail?: boolean;
}) {
  return (
    <ol className={`flex flex-col ${animatedRail ? "timeline-track relative" : ""}`}>
      {items.map((e) => {
        const current = e.to === null;
        return (
          <li
            key={`${e.org}-${e.from}`}
            className={`grid gap-2 md:grid-cols-12 md:gap-5 ${animatedRail ? "reveal" : ""}`}
          >
            <p className="pt-px font-mono text-small text-ink-500 tabular-nums md:col-span-3 md:text-right">
              {formatRange(e.from, e.to)}
            </p>
            <div className="relative flex flex-col gap-2 border-l border-border pb-7 pl-6 md:col-span-9">
              {animatedRail && (
                <span
                  aria-hidden
                  className="timeline-spine-fill w-0.5 pointer-events-none absolute top-0 bottom-0 -left-px bg-brand"
                />
              )}
              <span aria-hidden className="absolute top-1 left-0 size-3 -translate-x-1/2">
                {current && (
                  <span className="pulse-ring absolute inset-0 rounded-full border-2 border-accent-600" />
                )}
                <span
                  className={`absolute inset-0 rounded-full border-2 ${
                    current ? "border-ink-900 bg-ink-900" : "border-border-strong bg-bg"
                  }`}
                />
              </span>
              <h3 className="text-h3">
                {e.title}
                {/* Separador para lectores de pantalla y buscadores: sin él se lee "AlumniUniversidad". */}
                <span className="sr-only"> · </span>
                <span className="block font-normal text-ink-500">{e.org}</span>
              </h3>
              {compact ? (
                <>
                  <p className="max-w-prose text-ink-700">{e.scope}</p>
                  <ul aria-label="Responsabilidades" className="mt-1 flex flex-wrap gap-2">
                    {e.focus.map((f) => (
                      <li
                        key={f}
                        className="inline-flex items-center rounded-sm border border-border px-3 py-1 font-mono text-label text-ink-700"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <ul className="flex flex-col gap-1 text-ink-700">
                  {e.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
              {!compact && e.metric && (
                <p className="text-small text-ink-700">
                  <span
                    className={`font-mono font-semibold ${isMeasured(e.metric) ? "text-success-700" : "text-ink-900"}`}
                  >
                    {e.metric.before && `${e.metric.before} → `}
                    {e.metric.value}
                  </span>{" "}
                  {e.metric.label}
                  <span className="text-ink-500"> · {e.metric.context}</span>
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
