import { IconArrowRight } from "@tabler/icons-react";
import Image from "next/image";
import { ViewTransition } from "react";
import { ArchitectureFlow } from "@/components/editorial/architecture-flow";
import { RevealMask } from "@/components/editorial/reveal-mask";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { CaseStudy } from "@/content/casos";
import type { ChapterContent } from "@/content/casos/portada";
import { isMeasured } from "@/content/profile";

export interface ProjectChapterProps {
  c: CaseStudy & Required<Pick<CaseStudy, "showcase">>;
  meta: ChapterContent;
  chapterIndex: number;
  totalChapters: number;
  anchorId: string;
}

/**
 * Capítulo de proyecto: columna izquierda fija con el contexto y, a la derecha, la
 * captura completa y el plano de arquitectura. En móvil fluye en orden de lectura.
 */
export function ProjectChapter({
  c,
  meta,
  chapterIndex,
  totalChapters,
  anchorId,
}: ProjectChapterProps) {
  const num = String(chapterIndex).padStart(2, "0");
  const client = c.context.split(" · ")[0];

  return (
    <article
      id={anchorId}
      tabIndex={-1}
      aria-labelledby={`${anchorId}-title`}
      className="scroll-mt-8 border-t border-border py-8 lg:py-10"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-7">
          <div className="contents lg:sticky lg:top-9 lg:col-span-5 lg:flex lg:flex-col lg:gap-6 lg:self-start">
            <header className="order-1 flex flex-col gap-4 lg:order-none">
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
                <span className="shrink-0 font-display text-h3 font-bold whitespace-nowrap text-accent-600 tabular-nums">
                  {num}
                  <span className="text-ink-500"> / {String(totalChapters).padStart(2, "0")}</span>
                </span>
                <span className="text-right text-micro text-ink-500">
                  {client} · {c.status === "desarrollo" ? "en desarrollo, 2027" : c.year}
                </span>
              </div>
              <RevealMask>
                <h3 id={`${anchorId}-title`} className="text-chapter text-ink-900">
                  {c.showcase.name}
                </h3>
              </RevealMask>
              <p className="max-w-prose text-body text-ink-700">{c.showcase.summary}</p>
            </header>

            <div className="order-3 border-l-2 border-accent-600 pl-5 lg:order-none">
              <p
                className={`font-display text-h2 font-bold tabular-nums ${
                  isMeasured(c.result) ? "text-success-700" : "text-accent-600"
                }`}
              >
                {c.result.value}
              </p>
              <p className="text-small font-semibold text-ink-900">{c.result.label}</p>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-small">
                <dt className="text-ink-500">Antes</dt>
                <dd className="text-ink-500">{meta.before}</dd>
                <dt className="font-semibold text-ink-900">Después</dt>
                <dd className="font-semibold text-ink-900">{meta.after}</dd>
              </dl>
              <p className="mt-3 text-micro text-ink-500">* Fuente: {c.result.context}</p>
            </div>

            <div className="order-5 flex flex-col items-start gap-4 lg:order-none">
              <p className="text-micro text-ink-500">
                <span className="sr-only">Stack técnico: </span>
                {c.stack.join(" · ")}
              </p>
              <Button
                href={`/proyectos/${c.slug}`}
                variant="secondary"
                size="md"
                cta={`chapter_read_${c.slug}`}
                className="w-full justify-between lg:w-auto"
                icon={<IconArrowRight size={18} stroke={1.5} aria-hidden />}
              >
                <span>
                  Leer caso de estudio completo
                  <span className="sr-only">: {c.showcase.name}</span>
                </span>
              </Button>
            </div>
          </div>

          <div className="contents lg:col-span-7 lg:flex lg:flex-col lg:gap-9 lg:pb-7">
            <figure className="order-2 flex flex-col gap-3 lg:order-none">
              <ViewTransition name={`case-media-${c.slug}`} share="morph" default="none">
                <div className="capture-in overflow-hidden rounded-sm border border-border bg-surface-muted">
                  <Image
                    src={c.showcase.image.src}
                    alt={c.showcase.image.alt}
                    width={meta.figure.width}
                    height={meta.figure.height}
                    sizes="(min-width: 1024px) 740px, 100vw"
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </div>
              </ViewTransition>
              <figcaption className="text-micro text-ink-500">{meta.caption}</figcaption>
            </figure>

            <div className="order-4 lg:order-none">
              <ArchitectureFlow label={meta.flowLabel} steps={meta.steps} />
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
