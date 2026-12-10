import { IconArrowDown } from "@tabler/icons-react";
import { Container } from "@/components/ui/container";

export interface ProjectIndexEntry {
  index: string;
  anchorId: string;
  title: string;
  orgAndYear: string;
  shortMetric: string;
}

/**
 * Índice compacto de los 3 capítulos de proyecto: anticipa el recorrido y resalta
 * la fila activa atenuando las demás únicamente en dispositivos con hover real.
 */
export function ProjectIndex({ items }: { items: readonly ProjectIndexEntry[] }) {
  if (items.length === 0) return null;

  return (
    <Container editorial className="pt-8 pb-7 lg:pt-9 lg:pb-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-micro text-accent-600">Casos de estudio</p>
          <h2 className="mt-2 text-chapter text-ink-900">Proyectos con resultado</h2>
        </div>
        <p className="max-w-prose text-body text-ink-700">
          El problema real, las decisiones que tomé y la arquitectura en producción.
        </p>
      </div>

      <ol className="editorial-focus-list mt-7 divide-y divide-border border-y border-border">
        {items.map((item) => (
          <li key={item.anchorId} className="editorial-focus-row">
            <a
              href={`#${item.anchorId}`}
              data-cta={`index_jump_${item.anchorId}`}
              className="group flex min-h-[56px] flex-col gap-1 py-4 lg:grid lg:grid-cols-12 lg:items-center lg:gap-4"
            >
              <div className="flex items-center justify-between gap-3 lg:contents">
                <div className="flex min-w-0 items-baseline gap-3 lg:contents">
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-micro font-medium text-ink-500 lg:col-span-1"
                  >
                    {item.index}
                  </span>
                  <span className="font-display text-[1.125rem] font-bold text-ink-900 transition-transform duration-300 ease-standard group-hover:translate-x-2 motion-reduce:transform-none lg:col-span-5 lg:text-[1.25rem]">
                    {item.title}
                  </span>
                </div>
                <IconArrowDown
                  size={18}
                  stroke={1.6}
                  aria-hidden="true"
                  className="shrink-0 text-accent-600 transition-transform duration-200 ease-standard group-hover:translate-y-1 motion-reduce:transform-none lg:order-last lg:col-span-1 lg:ml-auto"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-2 text-micro text-ink-500 lg:contents">
                <span className="lg:col-span-3">{item.orgAndYear}</span>
                <span aria-hidden="true" className="lg:hidden">
                  ·
                </span>
                <span className="font-semibold text-ink-700 lg:col-span-2">{item.shortMetric}</span>
              </div>
            </a>
          </li>
        ))}
      </ol>
    </Container>
  );
}
