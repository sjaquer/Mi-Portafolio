import type { Metadata } from "next";
import { IconBrandGithub, IconBrandLinkedin, IconDownload, IconMail } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PublicationList } from "@/components/ui/publication-list";
import { Timeline } from "@/components/ui/timeline";
import { profile } from "@/content/profile";
import { cvPdfPath, hasCvPdf } from "@/lib/cv";
import { formatDate, formatRange } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "CV",
  description: `CV de ${profile.name}: ${profile.role}. Experiencia, educación, certificaciones e idiomas.`,
  path: "/cv",
});

// CV en HTML generado desde la fuente única (02-PRD.md §8.5).
function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-4 border-t border-border py-7 first:border-t-0 md:grid-cols-12 md:gap-5"
    >
      <h2
        id={id}
        className="text-label-mono text-accent-600 md:sticky md:top-9 md:col-span-3 md:self-start"
      >
        {title}
      </h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

export default function CvPage() {
  return (
    <>
      <div className="hero-ambient border-b border-border">
        <Container className="py-7 lg:py-8">
          <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-h1">{profile.fullName}</h1>
              <p className="mt-3 text-lead text-ink-900">{profile.role}</p>
              <p className="mt-2 text-small text-ink-500">{profile.location} · remoto</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.links.email}`}
                  data-cta="cv_email"
                  className="inline-flex min-h-control-md items-center gap-2 rounded-md border border-border bg-surface px-3 text-small font-medium text-ink-700 transition-colors duration-150 ease-standard hover:border-border-strong hover:text-accent-600"
                >
                  <IconMail size={16} stroke={1.6} aria-hidden />
                  <span>{profile.links.email}</span>
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="cv_linkedin"
                  className="inline-flex min-h-control-md items-center gap-2 rounded-md border border-border bg-surface px-3 text-small font-medium text-ink-700 transition-colors duration-150 ease-standard hover:border-border-strong hover:text-accent-600"
                >
                  <IconBrandLinkedin size={16} stroke={1.6} aria-hidden />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="cv_github"
                  className="inline-flex min-h-control-md items-center gap-2 rounded-md border border-border bg-surface px-3 text-small font-medium text-ink-700 transition-colors duration-150 ease-standard hover:border-border-strong hover:text-accent-600"
                >
                  <IconBrandGithub size={16} stroke={1.6} aria-hidden />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
            {hasCvPdf && (
              <Button
                href={cvPdfPath}
                download
                size="lg"
                cta="cv_page_download"
                icon={<IconDownload size={20} stroke={1.5} aria-hidden />}
              >
                Descargar PDF
              </Button>
            )}
          </header>
        </Container>
      </div>

      <Container className="pt-6 pb-8 lg:pb-9">
        <Block id="perfil" title="Perfil">
          <p className="max-w-prose text-lead text-ink-900">{profile.tagline}</p>
          <p className="mt-3 max-w-prose">{profile.summary}</p>
        </Block>

        <Block id="experiencia" title="Experiencia">
          <Timeline items={profile.experience} animatedRail />
        </Block>

        <Block id="educacion" title="Educación">
          <ul className="flex flex-col gap-3">
            {profile.education.map((e) => (
              <li key={e.org}>
                <p className="font-semibold text-ink-900">{e.degree}</p>
                <p>
                  {e.org} ·{" "}
                  <span className="text-small text-ink-500">{formatRange(e.from, e.to)}</span>
                </p>
                <p className="text-small text-ink-500">{e.status}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="publicaciones" title="Publicaciones">
          <PublicationList cta="cv_publication" />
        </Block>

        <Block id="certificaciones" title="Certificaciones">
          <ul className="flex flex-col gap-2">
            {profile.certifications.map((c) => (
              <li key={c.name}>
                <span className="text-ink-900">{c.name}</span>{" "}
                <span className="text-ink-500">
                  · {c.issuer}, {c.year}
                </span>
              </li>
            ))}
            {profile.certificationsInProgress.map((c) => (
              <li key={c.name}>
                <span className="text-ink-900">{c.name}</span>{" "}
                <span className="text-ink-500">· {c.issuer} · en curso</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="habilidades" title="Habilidades">
          <dl className="flex flex-col gap-3">
            {(
              [
                ["Aptitudes principales", profile.skills.primary],
                ["Producto", profile.skills.product],
                ["Desarrollo web", profile.skills.web],
                ["Automatización e integraciones", profile.skills.automation],
                ["Bases de datos y herramientas", profile.skills.data],
              ] as const
            ).map(([term, items]) => (
              <div key={term}>
                <dt className="font-semibold text-ink-900">{term}</dt>
                <dd>{items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block id="idiomas" title="Idiomas">
          <ul className="flex flex-col gap-1">
            {profile.languages.map((l) => (
              <li key={l.name}>
                <span className="text-ink-900">{l.name}:</span> {l.level}
              </li>
            ))}
          </ul>
        </Block>

        <p className="border-t border-border pt-5 text-small text-ink-500">
          Actualizado: <time dateTime={profile.updatedAt}>{formatDate(profile.updatedAt)}</time>
        </p>
      </Container>
    </>
  );
}
