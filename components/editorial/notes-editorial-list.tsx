import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { pillarLabel, type Note } from "@/content/notas";
import { formatDate } from "@/lib/format";

export interface EditorialNoteRow {
  note: Note;
  minutes: number;
}

/**
 * Índice editorial de notas técnicas (v12.0): filas limpias a ancho completo con foco
 * por atenuación únicamente en dispositivos con cursor real, y bloques táctiles limpios en móvil.
 */
export function NotesEditorialList({ items }: { items: readonly EditorialNoteRow[] }) {
  if (items.length === 0) return null;

  return (
    <section
      id="notas"
      tabIndex={-1}
      aria-labelledby="notas-title"
      className="cv-auto scroll-mt-8 border-t border-border py-8 lg:py-9"
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-micro text-accent-600">Notas técnicas</p>
            <h2 id="notas-title" className="mt-2 text-chapter text-ink-900">
              Decisiones y aprendizajes
            </h2>
          </div>
          <Link
            href="/notas"
            data-cta="home_all_notes"
            className="inline-flex min-h-control-md items-center gap-2 self-start text-small font-semibold text-accent-600 underline-offset-4 hover:underline sm:self-auto"
          >
            <span>Ver todas las notas</span>
            <IconArrowRight size={16} stroke={1.6} aria-hidden="true" />
          </Link>
        </div>

        <ol className="editorial-focus-list mt-7 divide-y divide-border border-y border-border">
          {items.map(({ note, minutes }) => (
            <li key={note.slug} className="editorial-focus-row">
              <Link
                href={`/notas/${note.slug}`}
                data-cta={`home_note_row_${note.slug}`}
                className="group block min-h-[56px] py-5 active:opacity-70 lg:grid lg:grid-cols-12 lg:items-baseline lg:gap-x-6 lg:gap-y-1 lg:py-6 lg:active:opacity-100"
              >
                {/* Móvil: metadato arriba */}
                <p className="mb-1 text-micro text-ink-500 lg:col-span-3 lg:mb-0">
                  <span className="font-semibold text-accent-600">{pillarLabel[note.pillar]}</span>
                  {" · "}
                  <time dateTime={note.date}>{formatDate(note.date)}</time>
                  <span className="lg:hidden"> · {minutes} min</span>
                </p>

                {/* Título + extracto en desktop; fila título + flecha en móvil */}
                <div className="flex items-start justify-between gap-3 lg:col-span-7 lg:block">
                  <h3 className="font-display text-[1.125rem] leading-[1.3] font-semibold text-ink-900 transition-transform duration-300 ease-standard motion-reduce:transform-none lg:text-[1.375rem] lg:group-hover:translate-x-2">
                    {note.title}
                  </h3>
                  <IconArrowUpRight
                    size={18}
                    stroke={1.6}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-ink-500 lg:hidden"
                  />
                </div>

                {/* Extracto discreto solo en desktop para mantener limpio el móvil */}
                <p className="mt-1 hidden text-small text-ink-500 lg:col-span-7 lg:col-start-4 lg:line-clamp-1 lg:block">
                  {note.description}
                </p>

                <span className="hidden items-center justify-end gap-2 text-micro text-ink-500 lg:col-span-2 lg:col-start-11 lg:row-start-1 lg:flex">
                  <span>{minutes} min</span>
                  <IconArrowUpRight
                    size={16}
                    stroke={1.6}
                    aria-hidden="true"
                    className="transition-transform duration-200 ease-standard group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
