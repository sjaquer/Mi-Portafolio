import type { ComponentProps, ReactNode } from "react";
import { Container } from "@/components/ui/container";

/** Ritmo vertical entre secciones: 64 px móvil / 96 px escritorio (§17.1).
 *  `tight` reduce solo el margen superior: para la primera sección (cabecera) de una
 *  página, que no debe heredar el aire entre secciones bajo el header fijo. */
export function Section({
  className = "",
  tight = false,
  children,
  ...props
}: ComponentProps<"section"> & { tight?: boolean }) {
  const pt = tight ? "pt-6 lg:pt-8" : "pt-8 lg:pt-9";
  return (
    <section className={`${pt} pb-8 lg:pb-9 ${className}`} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

/** Color del nodo de sección (03-DESIGN §15.3): wayfinding por tipo de contenido
 *  — métricas/casos (índigo acento), notas (cian luminoso), apoyo (neutro). */
export type SectionTone = "neutral" | "accent" | "cyan" | "teal" | "amber";

const toneClass: Record<SectionTone, string> = {
  neutral: "border-border bg-surface/75 text-ink-700",
  accent: "border-accent-600/20 bg-accent-50/90 text-accent-600",
  cyan: "border-cyan-600/20 bg-surface/75 text-cyan-600",
  teal: "border-success-700/20 bg-surface/75 text-chart-3-text",
  amber: "border-cyan-600/20 bg-surface/75 text-chart-2-text",
};

interface SectionHeaderProps {
  label: string;
  title: string;
  lead?: ReactNode;
  /** id del h2, para `aria-labelledby` de la sección. */
  id?: string;
  /** Sin margen inferior (cuando va en una fila con una acción al lado). */
  flush?: boolean;
  /** Color del kicker editorial. */
  tone?: SectionTone;
}

/** Kicker limpio en sans + h2 bold + lead opcional (v9.0). */
export function SectionHeader({
  label,
  title,
  lead,
  id,
  flush,
  tone = "neutral",
}: SectionHeaderProps) {
  return (
    <header className={`max-w-prose ${flush ? "" : "mb-7"}`}>
      <p
        className={`mb-3 inline-flex items-center rounded-full border px-3 py-1 text-label font-semibold backdrop-blur-md ${toneClass[tone]}`}
      >
        {label}
      </p>
      <h2 id={id} className="text-h2 font-bold text-ink-900">
        {title}
      </h2>
      {lead && <p className="mt-3 text-lead text-ink-700">{lead}</p>}
    </header>
  );
}
