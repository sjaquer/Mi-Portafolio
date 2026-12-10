import { IconArrowRight } from "@tabler/icons-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CaseCover } from "@/components/ui/case-cover";
import { CaseVisual } from "@/components/ui/case-visual";
import { DraftNotice } from "@/components/ui/draft-notice";
import type { CaseStudy } from "@/content/casos";

type Featured = CaseStudy & Required<Pick<CaseStudy, "showcase">>;

/**
 * Tarjeta vertical de proyecto destacado (v10.0 Editorial Craft):
 * captura arriba, metadatos tipográficos sin píldoras, resumen conciso, stack en línea limpia
 * y CTA alineado al pie.
 */
export function FeaturedCase({ c }: { c: Featured }) {
  const { name, summary, image } = c.showcase;
  const client = c.context.split(" · ")[0];

  return (
    <article className="case-card flex h-full flex-col">
      <CaseVisual
        slug={c.slug}
        ui={
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 46vw, 100vw"
            className="object-cover object-top"
          />
        }
        architecture={
          <CaseCover c={c} labelled showMetric={false} embedded className="h-full w-full" />
        }
      />

      <div className="flex flex-1 flex-col px-2 pt-5 pb-1">
        <DraftNotice item={c} />
        <p className="text-label font-semibold text-accent-600">
          {client} · {c.year}
          {c.status === "desarrollo" && (
            <span className="font-medium text-ink-500"> · En desarrollo (2027)</span>
          )}
        </p>
        <h3 className="mt-2 font-display text-h3 font-bold text-ink-900">{name}</h3>
        <p className="mt-2 text-small text-ink-700">{summary}</p>
        <p className="mt-3 text-label text-ink-500">
          <span className="sr-only">Stack: </span>
          {c.stack.join(" · ")}
        </p>

        <div className="mt-auto pt-5">
          <div className="border-t border-border pt-4">
            <Button
              href={`/proyectos/${c.slug}`}
              variant="secondary"
              size="md"
              cta={`home_case_read_${c.slug}`}
              className="w-full justify-between"
              icon={<IconArrowRight size={18} stroke={1.5} aria-hidden />}
            >
              <span>
                Ver el caso
                <span className="sr-only">: {name}</span>
              </span>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
