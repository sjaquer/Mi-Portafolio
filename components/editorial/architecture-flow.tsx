import type { FlowStep } from "@/content/casos/portada";

/**
 * Plano de arquitectura como la «Ruta» del logo: una sola línea recorre los cuatro pasos,
 * se dibuja al hacer scroll (solo CSS, `.route`) y termina en cobalto. En escritorio forma
 * una S sobre la retícula de 2 × 2; en móvil baja en vertical. Requiere cuatro pasos.
 */
export function ArchitectureFlow({ steps, label }: { steps: readonly FlowStep[]; label: string }) {
  return (
    <div className="border-t border-border pt-5">
      <p className="mb-5 text-micro text-ink-500">{label}</p>
      <ol className="route flex flex-col lg:grid lg:grid-cols-2 lg:gap-x-6 lg:gap-y-7">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="relative flex flex-col gap-1 pb-5 pl-5 last:pb-0 lg:pt-5 lg:pb-0 lg:pl-0 lg:even:pr-5"
          >
            <p className="text-micro">
              <span
                className={`font-semibold tabular-nums ${
                  step.highlight ? "text-accent-600" : "text-ink-500"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span aria-hidden className="mx-2 text-ink-500">
                ·
              </span>
              <span className={step.highlight ? "font-semibold text-accent-600" : "text-ink-500"}>
                {step.role}
              </span>
            </p>
            <p className="font-display text-body font-bold text-ink-900">{step.title}</p>
            <p className="text-small text-ink-500">{step.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
