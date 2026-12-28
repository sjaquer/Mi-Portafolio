import { IconArrowRight } from "@tabler/icons-react";
import Image from "next/image";
import { type CSSProperties, ViewTransition } from "react";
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
 * Capítulo de proyecto. Mismas piezas, tres composiciones (`meta.layout`) para que la portada
 * tenga ritmo: `wide` (captura a todo el ancho), `phones` (pantallas de celular a tamaño real
 * sobre una franja) y `split` (contexto fijo a la izquierda). En móvil el orden es siempre
 * título → captura → resultado → arquitectura → caso.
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

  const index = (
    <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
      <span className="shrink-0 font-display text-h3 font-bold whitespace-nowrap text-accent-600 tabular-nums">
        {num}
        <span className="text-ink-500"> / {String(totalChapters).padStart(2, "0")}</span>
      </span>
      <span className="text-right text-micro text-ink-500">
        {client} · {c.status === "desarrollo" ? "en desarrollo, 2027" : c.year}
      </span>
    </div>
  );

  const title = (
    <RevealMask>
      <h3 id={`${anchorId}-title`} className="text-chapter text-ink-900">
        {c.showcase.name}
      </h3>
    </RevealMask>
  );

  const summary = <p className="max-w-prose text-body text-ink-700">{c.showcase.summary}</p>;

  const result = (
    <div className="border-l-2 border-accent-600 pl-5">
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
  );

  const action = (
    <div className="flex flex-col items-start gap-4">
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
  );

  // En celular se amplía una zona de la misma captura para que se lea.
  const { width, height, crop } = meta.figure;
  const cropStyle = crop && {
    "--crop-width": `${(width / crop.width) * 100}%`,
    "--crop-shift": `${(-crop.x / width) * 100}% ${(-crop.y / height) * 100}%`,
  };
  const cropSizes = crop ? `(max-width: 639px) ${Math.round((width / crop.width) * 100)}vw, ` : "";

  const capture = (sizes: string, frameClass: string, imageClass: string) => (
    <ViewTransition name={`case-media-${c.slug}`} share="morph" default="none">
      <div className={`capture-in ${frameClass} ${crop ? "max-sm:aspect-[4/5]" : ""}`}>
        <Image
          src={c.showcase.image.src}
          alt={c.showcase.image.alt}
          width={width}
          height={height}
          sizes={`${cropSizes}${sizes}`}
          loading="lazy"
          decoding="async"
          style={cropStyle as CSSProperties | undefined}
          className={`h-auto ${imageClass} ${
            crop
              ? "max-sm:w-(--crop-width) max-sm:max-w-none max-sm:[translate:var(--crop-shift)]"
              : ""
          }`}
        />
      </div>
    </ViewTransition>
  );
  const framed = "overflow-hidden rounded-sm border border-border bg-surface-muted";
  const caption = <figcaption className="text-micro text-ink-500">{meta.caption}</figcaption>;

  const flow = <ArchitectureFlow label={meta.flowLabel} steps={meta.steps} />;

  const body = {
    wide: (
      <Container>
        {index}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          <header className="flex flex-col gap-4 lg:col-span-7">
            {title}
            {summary}
          </header>
          <figure className="flex flex-col gap-3 lg:order-2 lg:col-span-12">
            {capture("(min-width: 1360px) 1264px, 100vw", framed, "w-full")}
            {caption}
          </figure>
          <div className="lg:order-1 lg:col-span-5">{result}</div>
          <div className="lg:order-3 lg:col-span-7">{flow}</div>
          <div className="lg:order-4 lg:col-span-5 lg:self-end">{action}</div>
        </div>
      </Container>
    ),
    phones: (
      <>
        <Container>
          {index}
          <header className="mt-6 grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-7">
            <div className="lg:col-span-7">{title}</div>
            <div className="lg:col-span-5">{summary}</div>
          </header>
        </Container>
        <figure className="mt-6 flex flex-col gap-3 lg:mt-7">
          {/* En móvil las pantallas conservan su tamaño y se deslizan. */}
          <div className="scroll-fade-x overflow-x-auto border-y border-border bg-surface-muted py-5 lg:py-7">
            <div className="mx-auto w-max max-w-editorial px-5 sm:px-6 lg:w-full lg:px-7">
              {capture(
                "(min-width: 1360px) 1264px, (min-width: 1024px) 100vw, 800px",
                "",
                "w-[800px] max-w-none lg:w-full",
              )}
            </div>
          </div>
          <Container>{caption}</Container>
        </figure>
        <Container className="mt-6 grid grid-cols-1 gap-6 lg:mt-7 lg:grid-cols-12 lg:gap-7">
          <div className="contents lg:col-span-5 lg:flex lg:flex-col lg:gap-6">
            {result}
            <div className="order-last">{action}</div>
          </div>
          <div className="lg:col-span-7">{flow}</div>
        </Container>
      </>
    ),
    split: (
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-7">
          <div className="contents lg:sticky lg:top-9 lg:col-span-5 lg:flex lg:flex-col lg:gap-6 lg:self-start">
            <header className="order-1 flex flex-col gap-4 lg:order-none">
              {index}
              {title}
              {summary}
            </header>
            <div className="order-3 lg:order-none">{result}</div>
            <div className="order-5 lg:order-none">{action}</div>
          </div>
          <div className="contents lg:col-span-7 lg:flex lg:flex-col lg:gap-9 lg:pb-7">
            <figure className="order-2 flex flex-col gap-3 lg:order-none">
              {capture("(min-width: 1024px) 740px, 100vw", framed, "w-full")}
              {caption}
            </figure>
            <div className="order-4 lg:order-none">{flow}</div>
          </div>
        </div>
      </Container>
    ),
  }[meta.layout];

  return (
    <article
      id={anchorId}
      tabIndex={-1}
      aria-labelledby={`${anchorId}-title`}
      className="scroll-mt-8 border-t border-border py-8 lg:py-10"
    >
      {body}
    </article>
  );
}
