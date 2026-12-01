import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { MeasureRule } from "@/components/brand/measure-rule";
import { PillarMotif } from "@/components/brand/pillar-motif";
import { ChapterRail } from "@/components/sections/chapter-rail";
import { CvButton } from "@/components/sections/cv-button";
import { FeaturedCase } from "@/components/sections/featured-case";
import { HeroStack } from "@/components/sections/hero-stack";
import { ImpactCards, type ImpactCard } from "@/components/sections/impact-cards";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { Section, SectionHeader } from "@/components/ui/section";
import { Timeline } from "@/components/ui/timeline";
import { featuredCases, getCase } from "@/content/casos";
import { notes, pillarLabel } from "@/content/notas";
import { profile } from "@/content/profile";
import { formatDate } from "@/lib/format";
import { jsonLdGraph, profilePageJsonLd } from "@/lib/jsonld";
import { readingTime } from "@/lib/reading-time";

// Home (v8.0 — newsletter técnico articulado por proyectos, 03-DESIGN.md §25).

// Impacto: 1 tarjeta = 1 proyecto; la cifra y su fuente salen del caso (content/casos).
const impactSpec = [
  { slug: "pedidos-big-jack", org: "Big Jack Burgers · Pedidos", motion: "lanes" },
  { slug: "difusion-correo-wiener", org: "U. Norbert Wiener · Difusión", motion: "batches" },
  { slug: "bolsa-de-trabajo-wiener", org: "U. Norbert Wiener · Empleabilidad", motion: "converge" },
] as const;
const impactItems: ImpactCard[] = impactSpec.flatMap(({ slug, org, motion }) => {
  const c = getCase(slug);
  return c ? [{ c, org, motion }] : [];
});

const chapters = [
  { id: "inicio", num: "00", label: "Inicio" },
  ...(impactItems.length > 0 ? [{ id: "resultados", num: "01", label: "Impacto" }] : []),
  ...(featuredCases.length > 0 ? [{ id: "casos", num: "02", label: "Proyectos" }] : []),
  { id: "experiencia", num: "03", label: "Trayectoria" },
  ...(notes.length > 0 ? [{ id: "notas", num: "04", label: "Notas" }] : []),
];

const leadNote = notes[0];
const listNotes = notes.slice(1, 4);

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdGraph(profilePageJsonLd())).replace(/</g, "\\u003c"),
        }}
      />

      <ChapterRail chapters={chapters} />

      {/* Hero (v8.0): limpio. Disponibilidad, H1, bajada de 2 líneas, CTAs y stack discreto. */}
      <section
        id="inicio"
        aria-labelledby="hero-title"
        className="hero-stage hero-ambient relative flex min-h-[calc(100svh-var(--spacing-header)-0.75rem)] flex-col justify-center overflow-x-clip py-8 lg:py-9"
      >
        <Container className="hero-compress flex flex-col justify-center">
          <div className="py-4 lg:py-6">
            <p className="hero-in mb-5 flex items-center gap-2 text-label-mono text-ink-500">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-success-700" />
              <span>{profile.availabilityShort}</span>
            </p>

            <h1 id="hero-title" className="hero-in max-w-[16ch] text-hero text-ink-900">
              Entiendo el problema.
              <br />
              <span className="hero-gradient-text">Construyo el producto.</span>
            </h1>

            <MeasureRule draw className="mt-6 lg:mt-7" />

            <div className="hero-in mt-6 grid gap-6 lg:mt-7 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="max-w-prose text-lead text-ink-900">{profile.tagline}</p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                <Button
                  href="#casos"
                  size="lg"
                  cta="hero_projects"
                  className="w-full sm:w-auto"
                  icon={<IconArrowRight size={20} stroke={1.5} aria-hidden />}
                >
                  Ver proyectos
                </Button>
                <CvButton location="hero" variant="secondary" className="w-full sm:w-auto" />
              </div>
            </div>

            <div className="hero-in mt-6 border-t border-border pt-4 lg:mt-7">
              <HeroStack />
            </div>
          </div>
        </Container>
      </section>

      {/* 01. Impacto: 1 tarjeta = 1 proyecto, fuente bajo la cifra y micro-animación antes/después. */}
      {impactItems.length > 0 && (
        <section
          id="resultados"
          aria-labelledby="resultados-title"
          className="surface-inverse band-ambient py-8 lg:py-9"
        >
          <Container>
            <p className="mb-3 text-label-mono text-cyan-600">01 / Impacto en producción</p>
            <h2 id="resultados-title" className="text-h2 text-ink-900">
              Resultados con base y periodo
            </h2>
            <MeasureRule className="mt-4 mb-6" />
            <ImpactCards items={impactItems} />
          </Container>
        </section>
      )}

      {/* 02. Proyectos destacados (máx. 3): interfaz → arquitectura al pasar el mouse y un CTA
          al artículo. Las tarjetas se apilan al bajar: sin overflow-hidden en ancestros (sticky). */}
      {featuredCases.length > 0 && (
        <Section id="casos" aria-labelledby="casos-title">
          <SectionHeader
            id="casos-title"
            label="02 / Proyectos destacados"
            title="Proyectos con resultado"
            lead={
              <>
                El problema real, las decisiones que tomé y lo que quedó en producción.
                <span className="hover-only">
                  {" "}
                  Pasa el cursor por una imagen para ver su arquitectura.
                </span>
              </>
            }
            tone="accent"
          />

          <div className="flex flex-col gap-6 lg:gap-8">
            {featuredCases.map((c, i) => (
              <div
                key={c.slug}
                className="case-stack-card case-card-surface rounded-lg border border-border bg-surface p-5 shadow-sm lg:sticky lg:p-6"
                style={{ top: `calc(var(--spacing-header) + ${2.5 + i * 1.5}rem)` }}
              >
                <FeaturedCase c={c} index={i} total={featuredCases.length} />
              </div>
            ))}
          </div>

          <div className="mt-7">
            <Button
              href="/proyectos"
              variant="secondary"
              cta="home_all_projects"
              className="w-full sm:w-auto"
              icon={<IconArrowRight size={20} stroke={1.5} aria-hidden />}
            >
              Ver más proyectos y notas técnicas
            </Button>
          </div>
        </Section>
      )}

      {/* 03. Trayectoria: rol, empresa, fechas, alcance y responsabilidades. Sin cifras (viven en Impacto). */}
      <Section
        id="experiencia"
        aria-labelledby="experiencia-title"
        className="border-t border-border"
      >
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            id="experiencia-title"
            label="03 / Trayectoria"
            title="Dónde he trabajado"
            flush
          />
          <Button
            href="/cv"
            variant="secondary"
            className="w-full sm:w-auto"
            cta="home_cv_html"
            icon={<IconArrowRight size={20} stroke={1.5} aria-hidden />}
          >
            Ver el CV completo
          </Button>
        </div>
        <Timeline items={profile.experience.slice(0, 3)} compact animatedRail />
      </Section>

      {/* 04. Notas: composición editorial asimétrica (1 protagonista + lista técnica). */}
      {notes.length > 0 && leadNote && (
        <Section id="notas" aria-labelledby="notas-title" className="border-t border-border">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <SectionHeader
              id="notas-title"
              label="04 / Notas"
              title="Lo que estoy aprendiendo"
              tone="cyan"
              flush
            />
            <Button
              href="/notas"
              variant="secondary"
              cta="home_all_notes"
              className="w-full sm:w-auto"
              icon={<IconArrowRight size={20} stroke={1.5} aria-hidden />}
            >
              Ver todas las notas
            </Button>
          </div>

          <div className="grid gap-7 lg:grid-cols-12 lg:items-start">
            <article className="group relative flex flex-col gap-4 lg:col-span-7">
              <div className="media-reveal">
                {leadNote.cover ? (
                  <MediaFrame
                    src={leadNote.cover}
                    alt=""
                    ratio="video"
                    sizes="(min-width: 1024px) 620px, 100vw"
                  />
                ) : (
                  <PillarMotif pillar={leadNote.pillar} />
                )}
              </div>
              <p className="text-label-mono text-ink-500 tabular-nums">
                {pillarLabel[leadNote.pillar]} ·{" "}
                <time dateTime={leadNote.date}>{formatDate(leadNote.date)}</time> ·{" "}
                {readingTime(leadNote.slug, "notas")} min
              </p>
              <h3 className="text-h2">
                <Link
                  href={`/notas/${leadNote.slug}`}
                  data-cta={`post_card_${leadNote.slug}`}
                  className="decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-focus"
                >
                  {leadNote.title}
                </Link>
              </h3>
              <p className="max-w-prose text-lead text-ink-700">{leadNote.description}</p>
              <span
                aria-hidden
                className="inline-flex items-center gap-2 text-small font-semibold text-accent-600"
              >
                Leer la nota
                <IconArrowRight
                  size={16}
                  stroke={1.5}
                  className="transition-transform duration-200 ease-standard group-hover:translate-x-1 motion-reduce:transform-none"
                />
              </span>
            </article>

            {listNotes.length > 0 && (
              <ol className="divide-y divide-border border-t border-border lg:col-span-5 lg:border-t-0">
                {listNotes.map((n) => (
                  <li key={n.slug} className="reveal py-5 first:pt-0 last:pb-0">
                    <article className="group relative flex items-start gap-4">
                      <div className="w-[6.5rem] shrink-0 sm:w-[7.5rem]">
                        {n.cover ? (
                          <MediaFrame src={n.cover} alt="" ratio="video" sizes="120px" />
                        ) : (
                          <PillarMotif pillar={n.pillar} />
                        )}
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <p className="text-label-mono text-ink-500 tabular-nums">
                          {pillarLabel[n.pillar]} ·{" "}
                          <time dateTime={n.date}>{formatDate(n.date)}</time> ·{" "}
                          {readingTime(n.slug, "notas")} min
                        </p>
                        <h3 className="text-body font-semibold text-ink-900">
                          <Link
                            href={`/notas/${n.slug}`}
                            data-cta={`home_note_list_${n.slug}`}
                            className="decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-focus"
                          >
                            {n.title}
                          </Link>
                        </h3>
                        <span
                          aria-hidden
                          className="inline-flex items-center gap-2 text-small font-semibold text-accent-600"
                        >
                          Leer
                          <IconArrowRight
                            size={14}
                            stroke={1.5}
                            className="transition-transform duration-200 ease-standard group-hover:translate-x-1 motion-reduce:transform-none"
                          />
                        </span>
                      </div>
                    </article>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </Section>
      )}

      {/* Cierre: panel arquitectónico con la regla de medición (kit de firma §6.9). */}
      <section aria-labelledby="cta-final" className="border-t border-border py-8 lg:py-9">
        <Container>
          <div className="reveal case-card-surface rounded-lg border border-border bg-surface p-6 lg:p-8">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-label-mono text-ink-500">
              <span>Disponible desde enero 2027</span>
              <span aria-hidden className="hidden text-border-strong sm:inline">
                /
              </span>
              <span>Respuesta en 1–2 días hábiles</span>
            </p>
            <MeasureRule className="mt-3" />
            <div className="mt-5 max-w-prose">
              <h2 id="cta-final" className="text-h2">
                ¿Buscas a alguien que entienda el problema y construya la solución?
              </h2>
              <p className="mt-4 text-lead">
                Busco mi primer rol formal en análisis de producto o desarrollo de soluciones, desde
                enero 2027. Si tu equipo necesita a alguien que baje un requerimiento complejo a un
                flujo claro, construya la herramienta y mida si funciona, conversemos.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
              <CvButton location="final" className="w-full sm:w-auto" />
              <Button
                href="/contacto"
                variant="secondary"
                size="lg"
                cta="final_contact"
                className="w-full sm:w-auto"
              >
                Escribirme
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
