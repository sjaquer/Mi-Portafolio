import { IconArrowRight } from "@tabler/icons-react";
import Image from "next/image";
import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import { CaseCover } from "@/components/ui/case-cover";
import { CaseVisual } from "@/components/ui/case-visual";
import { DraftNotice } from "@/components/ui/draft-notice";
import type { CaseStudy } from "@/content/casos";

type Featured = CaseStudy & Required<Pick<CaseStudy, "showcase">>;

/**
 * Proyecto destacado de la home (v8.0): interfaz real → arquitectura al pasar el mouse,
 * nombre humano, resumen de 2 líneas, stack en texto y un único CTA al artículo completo.
 */
export function FeaturedCase({ c, index, total }: { c: Featured; index: number; total: number }) {
  const { name, summary, teaser, image } = c.showcase;
  const client = c.context.split(" · ")[0];
  return (
    <article className="case-card grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-7">
      <div className="lg:col-span-7">
        <CaseVisual
          slug={c.slug}
          ui={
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 620px, 100vw"
              className="object-contain object-top sm:object-cover"
            />
          }
          architecture={<CaseCover c={c} labelled showMetric={false} className="h-full" />}
        />
      </div>

      <div className="flex flex-col gap-3 lg:col-span-5">
        <DraftNotice item={c} />
        <p className="text-label-mono text-ink-500 tabular-nums">
          0{index + 1} / 0{total} · {client} · {c.year}
        </p>
        <h3 className="text-h3">{name}</h3>
        <p className="text-body text-ink-700">{summary}</p>
        <p className="font-mono text-small text-ink-500">
          <span className="sr-only">Stack: </span>
          {/* El punto va pegado al ítem y el espacio fuera: al saltar de línea nunca empieza por "·". */}
          {c.stack.map((s, i) => (
            <Fragment key={s}>
              <span className="whitespace-nowrap">
                {s}
                {i < c.stack.length - 1 && " ·"}
              </span>
              {i < c.stack.length - 1 && " "}
            </Fragment>
          ))}
        </p>
        <div className="mt-2 border-t border-border pt-4">
          <Button
            href={`/proyectos/${c.slug}`}
            variant="secondary"
            cta={`home_case_read_${c.slug}`}
            className="w-full sm:w-auto"
            aria-describedby={`teaser-${c.slug}`}
            icon={<IconArrowRight size={20} stroke={1.5} aria-hidden />}
          >
            Leer artículo completo
            <span className="sr-only">: {name}</span>
          </Button>
          <p id={`teaser-${c.slug}`} className="mt-3 text-small text-ink-500">
            {teaser}
          </p>
        </div>
      </div>
    </article>
  );
}
