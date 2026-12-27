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

interface SectionHeaderProps {
  title: string;
  lead?: ReactNode;
  /** id del h2, para `aria-labelledby` de la sección. */
  id?: string;
}

/** h2 + lead opcional. Sin antetítulo: el título ya dice qué es la sección. */
export function SectionHeader({ title, lead, id }: SectionHeaderProps) {
  return (
    <header className="mb-7 max-w-prose">
      <h2 id={id} className="text-h2 font-bold text-ink-900">
        {title}
      </h2>
      {lead && <p className="mt-3 text-lead text-ink-700">{lead}</p>}
    </header>
  );
}
