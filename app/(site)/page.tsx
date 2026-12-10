import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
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

// Home (v10.0 Editorial Craft — lienzo claro arquitectónico, cero badges/blobs IA).

// Impacto: 1 tarjeta = 1 proyecto; la cifra y su fuente salen del caso (content/casos).
// Orden por fuerza de la evidencia: conteo verificable → medido → estimado.
const impactSpec = [
  { slug: "bolsa-de-trabajo-wiener", org: "U. Norbert Wiener · Empleabilidad", motion: "converge" },
  { slug: "difusion-correo-wiener", org: "U. Norbert Wiener · Difusión", motion: "batches" },
  { slug: "pedidos-big-jack", org: "Big Jack Burgers · Pedidos", motion: "lanes" },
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

      {/* Hero (v10.0): jerarquía tipográfica limpia, un solo acento vivo cobalto y stack integrado. */}
      <section
        id="inicio"
        aria-labelledby="hero-title"
        className="hero-stage hero-ambient relative flex min-h-[calc(100svh-var(--spacing-header)-1rem)] flex-col justify-center overflow-x-clip py-6 sm:py-8 lg:py-10"
      >
        <Container className="hero-compress flex flex-col justify-center">
          <div className="py-2 sm:py-4 lg:py-6">
            <p className="hero-in mb-4 text-small font-semibold text-accent-600">
              Product Engineer · Automatización · Experiencia de usuario
            </p>

            <h1 id="hero-title" className="hero-in max-w-[16ch] text-hero text-ink-900">
              Entiendo el problema.
              <br />
              <span className="hero-gradient-text">Construyo el producto.</span>
            </h1>

            <div className="hero-in mt-6 grid gap-5 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-6">
              <div className="lg:col-span-7">
                <p className="max-w-prose text-lead text-ink-700">{profile.tagline}</p>
                {/* Quién y en qué etapa: se entiende en la primera pantalla. */}
                <div className="mt-5 flex max-w-prose flex-col gap-1 text-small text-ink-500">
                  {profile.openToWork && (
                    <p className="inline-flex items-center gap-2 font-semibold text-ink-900">
                      <span aria-hidden className="size-2 shrink-0 rounded-full bg-accent-600" />
                      {profile.availability}
                    </p>
                  )}
                  <p>{profile.summaryShort}</p>
                </div>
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

            <div className="hero-in mt-8 border-t border-border pt-6">
              <HeroStack />
            </div>
          </div>
        </Container>
      </section>

      {/* Resultados: cada cifra con su fuente y método (estimado, piloto o verificable). */}
      {impactItems.length > 0 && (
        <Section
          id="resultados"
          aria-labelledby="resultados-title"
          className="border-t border-border"
        >
          <SectionHeader
            id="resultados-title"
            label="Impacto"
            title="Resultados, con su método"
            tone="accent"
          />
          <ImpactCards items={impactItems} />
        </Section>
      )}

      {/* Proyectos destacados: grilla vertical de 3 columnas con captura y arquitectura. */}
      {featuredCases.length > 0 && (
        <Section id="casos" aria-labelledby="casos-title" className="border-t border-border">
          <SectionHeader
            id="casos-title"
            label="Proyectos destacados"
            title="Lo que construí y por qué"
            lead={
              <>
                El problema real, las decisiones que tomé y lo que quedó en producción.
                <span className="hover-only">
                  {" "}
                  Pasa el cursor por una tarjeta para ver su arquitectura.
                </span>
              </>
            }
            tone="accent"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCases.map((c) => (
              <div
                key={c.slug}
                className="glass-panel glass-panel-hover flex flex-col rounded-lg p-4"
              >
                <FeaturedCase c={c} />
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center sm:justify-start lg:mt-9">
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

      {/* Trayectoria: rol, empresa, fechas, alcance y responsabilidades. Sin cifras duplicadas. */}
      <Section
        id="experiencia"
        aria-labelledby="experiencia-title"
        className="border-t border-border"
      >
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 lg:mb-8">
          <SectionHeader
            id="experiencia-title"
            label="Experiencia"
            title="Trayectoria"
            tone="accent"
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

      {/* Notas técnicas: composición asimétrica con metadatos tipográficos limpios. */}
      {notes.length > 0 && leadNote && (
        <Section id="notas" aria-labelledby="notas-title" className="border-t border-border">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 lg:mb-8">
            <SectionHeader
              id="notas-title"
              label="Notas técnicas"
              title="Decisiones y aprendizajes"
              tone="accent"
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

          <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-7">
            <article className="glass-panel glass-panel-hover group relative flex flex-col gap-4 rounded-lg p-5 lg:col-span-7">
              <div className="media-reveal overflow-hidden rounded-md">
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
              <p className="text-label font-medium text-ink-500 tabular-nums">
                <span className="font-semibold text-accent-600">
                  {pillarLabel[leadNote.pillar]}
                </span>
                {" · "}
                <time dateTime={leadNote.date}>{formatDate(leadNote.date)}</time>
                {" · "}
                {readingTime(leadNote.slug, "notas")} min
              </p>
              <h3 className="font-display text-h2 font-bold text-ink-900">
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
              <ol className="flex flex-col gap-4 lg:col-span-5">
                {listNotes.map((n) => (
                  <li key={n.slug} className="reveal">
                    <article className="glass-panel glass-panel-hover group relative flex items-start gap-4 rounded-lg p-4">
                      <div className="w-[6.5rem] shrink-0 overflow-hidden rounded-sm sm:w-[7.5rem]">
                        {n.cover ? (
                          <MediaFrame src={n.cover} alt="" ratio="video" sizes="120px" />
                        ) : (
                          <PillarMotif pillar={n.pillar} />
                        )}
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <p className="text-label font-medium text-ink-500 tabular-nums">
                          <span className="font-semibold text-accent-600">
                            {pillarLabel[n.pillar]}
                          </span>
                          {" · "}
                          <time dateTime={n.date}>{formatDate(n.date)}</time>
                          {" · "}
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

      {/* Cierre editorial limpio */}
      <section aria-labelledby="cta-final" className="border-t border-border py-9 lg:py-10">
        <Container>
          <div className="reveal glass-panel rounded-lg p-6 sm:p-7 lg:p-8">
            <p className="text-small font-semibold text-accent-600">
              Contacto directo · Respuesta en 1–2 días hábiles
            </p>
            <div className="mt-4 max-w-prose">
              <h2 id="cta-final" className="font-display text-h2 font-bold text-ink-900">
                ¿Buscas a alguien que entienda el problema y construya la solución?
              </h2>
              <p className="mt-4 text-lead text-ink-700">
                Si tu equipo necesita a alguien que baje un requerimiento complejo a un flujo claro,
                construya la herramienta y mida si funciona en producción, conversemos.
              </p>
            </div>
            <div className="mt-7 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-end">
              <CvButton location="final" variant="secondary" className="w-full sm:w-auto" />
              <Button
                href="/contacto"
                variant="primary"
                size="lg"
                cta="final_contact"
                className="w-full sm:w-auto"
                icon={<IconArrowRight size={20} stroke={1.5} aria-hidden />}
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
