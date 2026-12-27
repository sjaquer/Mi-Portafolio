import type { CSSProperties } from "react";
import type { FlowStep } from "@/content/casos/portada";

/**
 * Plano de arquitectura siempre visible, sin cajas: una línea por paso que se ilumina
 * en orden al hacer scroll (solo CSS). Vertical en móvil, 2 × 2 en escritorio.
 */
export function ArchitectureFlow({ steps, label }: { steps: readonly FlowStep[]; label: string }) {
  return (
    <div className="border-t border-border pt-5">
      <p className="mb-5 text-micro text-ink-500">{label}</p>
      <ol className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-x-6 lg:gap-y-7">
        {steps.map((step, i) => (
          <li
            key={step.title}
            style={{ "--i": i } as CSSProperties}
            className={`flow-step flex flex-col gap-1 pb-4 pl-5 last:pb-0 lg:pt-4 lg:pb-0 lg:pl-0 ${
              step.highlight ? "flow-step-key" : ""
            }`}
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
