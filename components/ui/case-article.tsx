import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { ViewTransition } from "react";
import { CaseCover } from "@/components/ui/case-cover";
import { DraftNotice } from "@/components/ui/draft-notice";
import { MediaFrame } from "@/components/ui/media-frame";
import { caseTypeLabel, caseTypeTone, toneText, type CaseStudy } from "@/content/casos";
import { isMeasured } from "@/content/profile";

interface Props {
  c: CaseStudy;
  /** featured: portada grande al lado · row: miniatura al lado · card: portada arriba. */
  variant?: "featured" | "row" | "card";
  headingLevel?: "h2" | "h3";
}

/**
 * Caso en formato de artículo (03-DESIGN.md §19.2): portada (captura o plano del flujo), antetítulo
 * (tipo · año · lectura), titular, bajada y resultado. Toda la pieza es clicable con un solo enlace.
 */
export function CaseArticle({ c, variant = "row", headingLevel = "h3" }: Props) {
  const Heading = headingLevel;
  const featured = variant === "featured";
  const layout = {
    featured: {
      root: "md:grid-cols-12 md:items-center md:gap-7",
      media: "md:col-span-6",
      body: "md:col-span-6",
    },
    row: {
      root: "sm:grid-cols-12 sm:gap-6",
      media: "sm:col-span-5 lg:col-span-4",
      body: "sm:col-span-7 lg:col-span-8",
    },
    card: { root: "grid-rows-[auto_1fr]", media: "", body: "h-full" },
  }[variant];
  const image = c.showcase?.image.src ?? c.listImage;
  const measured = isMeasured(c.result);
  const tone = toneText[caseTypeTone[c.type]];

  return (
    <article className={`group relative grid h-full gap-5 ${layout.root}`}>
      {/* Captura real si existe (decorativa: el titular ya la nombra); si no, el plano del flujo. */}
      {image ? (
        <MediaFrame
          src={image}
          alt=""
          ratio="video"
          priority={featured}
          transitionName={`case-media-${c.slug}`}
          sizes={
            featured
              ? "(min-width: 768px) 50vw, calc(100vw - 48px)"
              : "(min-width: 1024px) 410px, (min-width: 640px) 40vw, 100vw"
          }
          className={`self-start ${layout.media}`}
        />
      ) : (
        <ViewTransition name={`case-media-${c.slug}`} share="morph" default="none">
          <CaseCover
            c={c}
            showMetric={false}
            className={variant === "row" ? `hidden sm:block ${layout.media}` : layout.media}
          />
        </ViewTransition>
      )}
      <div className={`flex flex-col gap-3 ${layout.body}`}>
        <DraftNotice item={c} />
        <p className="text-label-mono text-ink-500">
          <span className={`font-semibold ${tone}`}>{caseTypeLabel[c.type]}</span> · {c.year}
        </p>
        <Heading className={featured ? "text-h2" : "text-h3"}>
          <Link
            href={`/proyectos/${c.slug}`}
            data-cta={`case_article_${c.slug}`}
            className="decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-focus"
          >
            {c.title}
          </Link>
        </Heading>
        <p
          className={
            featured
              ? "text-lead text-ink-700"
              : variant === "card"
                ? "line-clamp-3 text-small text-ink-700"
                : "hidden text-small text-ink-700 sm:block"
          }
        >
          {c.subtitle}
        </p>
        <p className="border-t border-border pt-3 text-small text-ink-500">
          <span
            className={`mr-2 text-lead font-semibold tabular-nums ${measured ? "text-success-700" : "text-ink-900"}`}
          >
            {c.result.before && (
              <span className="font-medium text-ink-500">{c.result.before} → </span>
            )}
            {c.result.value}
          </span>
          {c.result.label}
        </p>
        <span
          aria-hidden
          className={`${layout.body === "h-full" ? "mt-auto" : "mt-1"} inline-flex items-center gap-2 text-small font-semibold text-accent-600`}
        >
          Leer el caso
          <IconArrowRight
            size={16}
            stroke={1.5}
            className="transition-transform duration-200 ease-standard group-hover:translate-x-1 motion-reduce:transform-none"
          />
        </span>
      </div>
    </article>
  );
}
