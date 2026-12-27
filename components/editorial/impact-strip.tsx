import { RevealMask } from "@/components/editorial/reveal-mask";
import { Container } from "@/components/ui/container";
import type { CaseStudy } from "@/content/casos";
import { isMeasured } from "@/content/profile";

export interface EditorialImpactItem {
  c: CaseStudy;
  org: string;
  comparison: string;
}

/**
 * Tira de impacto: tres columnas separadas por filetes, cifra monumental,
 * contraste en una línea y fuente con asterisco.
 */
export function ImpactStrip({ items }: { items: readonly EditorialImpactItem[] }) {
  if (items.length === 0) return null;

  return (
    <section
      id="impacto"
      tabIndex={-1}
      aria-labelledby="impacto-title"
      className="scroll-mt-8 border-t border-border py-8 lg:py-9"
    >
      <Container>
        <h2 id="impacto-title" className="text-micro text-ink-500">
          Resultados, con su fuente
        </h2>

        <ul className="mt-5 grid grid-cols-1 divide-y divide-border border-y border-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {items.map(({ c, org, comparison }, idx) => {
            const m = c.result;
            return (
              <li
                key={c.slug}
                className="flex flex-col gap-4 py-6 lg:px-6 lg:py-7 lg:first:pl-0 lg:last:pr-0 xl:px-7"
              >
                <p className="text-micro">
                  <span className="font-semibold text-accent-600">{org}</span>
                  <span className="text-ink-500">
                    {c.status === "desarrollo" ? " · en desarrollo, 2027" : " · en producción"}
                  </span>
                </p>
                <RevealMask delayMs={idx * 90}>
                  <p
                    className={`text-monument font-bold whitespace-nowrap tabular-nums ${
                      isMeasured(m) ? "text-success-700" : "text-accent-600"
                    }`}
                  >
                    {m.value}
                  </p>
                </RevealMask>
                <p className="text-body text-ink-900">{m.label}</p>
                <div className="mt-auto flex flex-col gap-2">
                  <p className="text-small text-ink-700">{comparison}</p>
                  <p className="text-micro text-ink-500">* Fuente: {m.context}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
