import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { HomeContact } from "@/components/editorial/home-contact";
import { ImpactStrip, type EditorialImpactItem } from "@/components/editorial/impact-strip";
import {
  NotesEditorialList,
  type EditorialNoteRow,
} from "@/components/editorial/notes-editorial-list";
import { ProjectChapter } from "@/components/editorial/project-chapter";
import { ProjectIndex, type ProjectIndexEntry } from "@/components/editorial/project-index";
import { RevealMask } from "@/components/editorial/reveal-mask";
import { StickyTrajectory } from "@/components/editorial/sticky-trajectory";
import { CvButton } from "@/components/sections/cv-button";
import { HeroStack } from "@/components/sections/hero-stack";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { featuredCases, getCase } from "@/content/casos";
import { impactOrder, portada } from "@/content/casos/portada";
import { notes } from "@/content/notas";
import { profile } from "@/content/profile";
import { jsonLdGraph, profilePageJsonLd } from "@/lib/jsonld";
import { readingTime } from "@/lib/reading-time";

// Portada editorial (v12.0): narrativa en capítulos, sin tarjetas repetitivas ni scroll-jacking.

const impactItems: EditorialImpactItem[] = impactOrder.flatMap((slug) => {
  const c = getCase(slug);
  const meta = portada[slug];
  return c && meta ? [{ c, org: meta.org, comparison: meta.comparison }] : [];
});

const projectIndexItems: ProjectIndexEntry[] = featuredCases.map((c, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  const org = c.context.split(" · ")[0].replace("Universidad ", "U. ");
  return {
    index: num,
    anchorId: `proyecto-${num}`,
    title: c.showcase.name,
    orgAndYear: `${org} · ${c.status === "desarrollo" ? "2026–2027" : c.year}`,
    change: portada[c.slug]?.change ?? c.result.value,
  };
});

const editorialNotes: EditorialNoteRow[] = notes.slice(0, 4).map((note) => ({
  note,
  minutes: readingTime(note.slug, "notas"),
}));

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdGraph(profilePageJsonLd())).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. Portada editorial asimétrica */}
      <section
        id="inicio"
        aria-labelledby="hero-title"
        className="hero-ambient relative flex min-h-[85svh] flex-col pt-6 pb-5 lg:min-h-[calc(100svh-var(--spacing-header))] lg:pt-7"
      >
        <Container className="flex flex-1 flex-col justify-between gap-7">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border pb-4 text-micro text-ink-500">
            <p className="font-semibold text-accent-600">{profile.role}</p>
            <p>{profile.openToWork ? profile.availability : `${profile.location} · Remoto`}</p>
          </div>

          <h1 id="hero-title">
            <span className="block text-[clamp(1.25rem,2.2vw,2rem)] leading-[1.3] font-medium text-ink-500">
              Entiendo el problema.
            </span>
            <RevealMask immediate className="mt-3">
              <span className="block max-w-[16ch] text-hero-display text-accent-600">
                Construyo el producto.
              </span>
            </RevealMask>
          </h1>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-6">
            <div className="hero-in flex flex-col gap-5 lg:col-span-7">
              <p className="max-w-prose text-lead text-ink-700">{profile.tagline}</p>
              <p className="hidden max-w-prose text-small text-ink-500 sm:block">
                {profile.summaryShort}
              </p>
              <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap">
                <Button
                  href="#proyectos"
                  size="lg"
                  cta="hero_projects"
                  className="w-full sm:w-auto"
                  icon={<IconArrowRight size={18} stroke={1.6} aria-hidden />}
                >
                  Ver proyectos
                </Button>
                <CvButton location="hero" variant="secondary" className="w-full sm:w-auto" />
              </div>
            </div>

            <Link
              href="/sobre-mi"
              data-cta="hero_about"
              className="group flex items-center gap-4 lg:order-first lg:col-span-5 lg:items-end lg:gap-5"
            >
              <MediaFrame
                src="/img/retrato.webp"
                alt=""
                ratio="portrait"
                eager
                sizes="(min-width: 1024px) 192px, 80px"
                className="w-[80px] shrink-0 lg:w-[192px]"
              />
              <span className="flex flex-col gap-1">
                <span className="font-display text-h3 font-bold text-ink-900">{profile.name}</span>
                <span className="inline-flex items-center gap-2 text-small font-semibold text-accent-600 underline-offset-4 group-hover:underline">
                  De Administración al código
                  <IconArrowRight size={16} stroke={1.6} aria-hidden />
                </span>
              </span>
            </Link>
          </div>

          <div className="border-t border-border pt-4">
            <HeroStack />
          </div>
        </Container>
      </section>

      {/* 2. Tira de impacto medido */}
      <ImpactStrip items={impactItems} />

      {/* 3. Índice compacto + 3 capítulos amplios de proyectos */}
      <section
        id="proyectos"
        tabIndex={-1}
        aria-label="Proyectos con resultado"
        className="scroll-mt-8"
      >
        <ProjectIndex items={projectIndexItems} />

        {featuredCases.map((c, idx) => {
          const meta = portada[c.slug];
          return meta ? (
            <ProjectChapter
              key={c.slug}
              c={c}
              meta={meta}
              chapterIndex={idx + 1}
              totalChapters={featuredCases.length}
              anchorId={`proyecto-${String(idx + 1).padStart(2, "0")}`}
            />
          ) : null;
        })}

        <div className="border-t border-border py-7">
          <Container className="flex justify-end">
            <Button
              href="/proyectos"
              variant="secondary"
              size="md"
              cta="home_all_projects"
              className="min-h-control-md w-full justify-between sm:w-auto"
              icon={<IconArrowRight size={18} stroke={1.6} aria-hidden />}
            >
              Ver más proyectos y notas técnicas
            </Button>
          </Container>
        </div>
      </section>

      {/* 4. Trayectoria con año sticky sincronizado */}
      <StickyTrajectory items={profile.experience.slice(0, 3)} />

      {/* 5. Notas técnicas: índice editorial de filas */}
      <NotesEditorialList items={editorialNotes} />

      {/* 6. Contacto directo de baja fricción */}
      <HomeContact
        cvButton={
          <CvButton
            location="final"
            variant="secondary"
            className="min-h-control-md w-full sm:w-auto"
          />
        }
      />
    </>
  );
}
