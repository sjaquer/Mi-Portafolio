import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { CaseTracker } from "@/components/analytics/case-tracker";
import { CvButton } from "@/components/sections/cv-button";
import { Button } from "@/components/ui/button";
import { CaseFacts } from "@/components/ui/case-facts";
import { CaseCover } from "@/components/ui/case-cover";
import { MediaFrame } from "@/components/ui/media-frame";
import { Metric } from "@/components/ui/metric";
import { ArticleToc } from "@/components/ui/article-toc";
import { DraftNotice } from "@/components/ui/draft-notice";
import { Container } from "@/components/ui/container";
import { caseTypeLabel, caseTypeTone, cases, getCase, toneBorder, toneText } from "@/content/casos";
import { profile } from "@/content/profile";
import { headingsOf } from "@/lib/headings";
import { jsonLdGraph, toIsoDateTime } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const c = getCase((await params).slug)!;
  return pageMetadata({
    title: c.seo.title,
    description: c.seo.description,
    path: `/proyectos/${c.slug}`,
  });
}

// Plantilla obligatoria de caso (02-PRD.md §8.3).
export default async function CasePage({ params }: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();

  const { default: Body } = await import(`@/content/casos/${slug}.mdx`);
  // Índice desde los títulos reales (02-PRD.md §8.3): antes era una lista fija y en los
  // casos con títulos propios (p. ej. "Contexto de negocio") los enlaces no llevaban a nada.
  const headings = headingsOf(slug, "casos");
  // Siguiente caso solo si hay otro publicado.
  const next = cases.length > 1 ? cases[(cases.indexOf(c) + 1) % cases.length] : null;
  const url = `${profile.siteUrl}/proyectos/${c.slug}`;

  const jsonLd = jsonLdGraph(
    {
      "@type": "CreativeWork",
      name: c.title,
      description: c.subtitle,
      url,
      dateModified: toIsoDateTime(c.updatedAt),
      inLanguage: "es-PE",
      author: { "@id": `${profile.siteUrl}/#person` },
      keywords: c.stack.join(", "),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: profile.siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Proyectos",
          item: `${profile.siteUrl}/proyectos`,
        },
        { "@type": "ListItem", position: 3, name: c.title, item: url },
      ],
    },
  );

  return (
    <article>
      <CaseTracker slug={c.slug} type={c.type} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="hero-ambient border-b border-border">
        <Container className="pt-6 pb-7">
          <Button
            href="/proyectos"
            variant="ghost"
            size="sm"
            cta="case_back"
            className="mb-6 -ml-4"
          >
            <IconArrowLeft size={16} stroke={1.5} aria-hidden />
            Proyectos
          </Button>
          <div className="mb-4 empty:hidden">
            <DraftNotice item={c} />
          </div>
          {/* Lo primero que ve un reclutador: qué es y qué resultado tuvo (02-PRD.md §8.3). */}
          <header className="grid gap-7 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-3 text-label-mono text-ink-500">
                Caso ·{" "}
                <span className={toneText[caseTypeTone[c.type]]}>{caseTypeLabel[c.type]}</span> ·{" "}
                {c.year}
              </p>
              <h1 className="max-w-prose text-h1">{c.title}</h1>
              {/* Resumen en 3 piezas (06-CONTENIDO.md §4.2): antes → qué construí → resultado (a la derecha). */}
              <dl className="mt-5 flex max-w-prose flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <dt className="text-label-mono text-ink-500">Antes</dt>
                  <dd className="text-ink-700">{c.problem}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-label-mono text-ink-500">Qué construí</dt>
                  <dd className="text-lead text-ink-900">{c.subtitle}</dd>
                </div>
              </dl>
            </div>
            <div className={`border-l-2 pl-5 lg:col-span-4 ${toneBorder[caseTypeTone[c.type]]}`}>
              <p className="mb-2 text-label-mono text-ink-500">Resultado</p>
              <Metric {...c.result} />
            </div>
          </header>
          {c.showcase?.image ? (
            <MediaFrame
              src={c.showcase.image.src}
              alt={c.showcase.image.alt}
              ratio="video"
              priority
              transitionName={`case-media-${c.slug}`}
              sizes="(min-width: 1360px) 1264px, 100vw"
              className="mt-7"
            />
          ) : (
            <ViewTransition name={`case-media-${c.slug}`} share="morph" default="none">
              <CaseCover c={c} labelled className="mt-7" />
            </ViewTransition>
          )}
        </Container>
      </div>

      <Container className="py-8 lg:py-9">
        <CaseFacts c={c} />

        {/* En el celular el bloque no es grilla: la tira de chips queda fija mientras
            dura el cuerpo. Desde lg, índice en columna lateral. */}
        <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-8">
          <ArticleToc headings={headings} variant="mobile" />
          <div className="article-body text-body lg:col-span-8">
            <Body />
          </div>
          <aside className="hidden lg:col-span-3 lg:col-start-10 lg:block">
            <ArticleToc headings={headings} variant="desktop" />
          </aside>
        </div>
      </Container>

      <nav aria-label="Siguiente paso" className="border-t border-border bg-surface py-8">
        <Container className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-prose">
            <p className="mb-2 text-label-mono text-ink-500">
              {next ? "Siguiente caso" : "¿Te sirve este perfil?"}
            </p>
            <p className="text-h3 font-semibold text-ink-900">
              {next ? next.title : "Descarga el CV o revisa los demás proyectos."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href={next ? `/proyectos/${next.slug}` : "/proyectos"}
              variant="secondary"
              size="lg"
              cta="case_next"
              icon={<IconArrowRight size={20} stroke={1.5} aria-hidden />}
            >
              {next ? "Ver el caso" : "Ver proyectos"}
            </Button>
            <CvButton location="case" />
          </div>
        </Container>
      </nav>
    </article>
  );
}
