import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { CopyEmailButton } from "@/components/editorial/copy-email-button";
import { ContactForm } from "@/components/sections/contact-form";
import { Container } from "@/components/ui/container";
import { profile } from "@/content/profile";

/**
 * Bloque de contacto de baja fricción al final de la portada (v12.0):
 * acciones inmediatas (copiar correo en 1 clic + CV + redes) junto al mismo formulario
 * de /contacto, sin el campo Motivo. Va sobre tinta y se une con el pie.
 */
export function HomeContact({ cvButton }: { cvButton: ReactNode }) {
  return (
    <section
      id="contacto"
      tabIndex={-1}
      aria-labelledby="contacto-title"
      className="on-ink cv-auto scroll-mt-8 bg-bg py-8 text-ink-700 lg:py-9"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-7">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="text-micro text-accent-600">
              Contacto directo · Respuesta en 1–2 días hábiles
            </p>
            <h2 id="contacto-title" className="text-chapter text-ink-900">
              ¿Buscas a alguien que entienda el problema y construya la solución?
            </h2>
            <p className="max-w-prose text-lead text-ink-700">
              Si tu equipo necesita a alguien que baje un requerimiento complejo a un flujo claro,
              construya la herramienta y mida si funciona en producción, conversemos.
            </p>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CopyEmailButton email={profile.links.email} />
              {cvButton}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-4 text-small font-semibold">
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="home_contact_linkedin"
                className="inline-flex min-h-control-md items-center gap-1 text-ink-700 transition-colors hover:text-accent-600"
              >
                <span>LinkedIn</span>
                <IconArrowUpRight size={16} stroke={1.6} aria-hidden="true" />
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="home_contact_github"
                className="inline-flex min-h-control-md items-center gap-1 text-ink-700 transition-colors hover:text-accent-600"
              >
                <span>GitHub</span>
                <IconArrowUpRight size={16} stroke={1.6} aria-hidden="true" />
              </a>
              <Link
                href="/contacto"
                data-cta="final_contact"
                className="inline-flex min-h-control-md items-center gap-1 text-accent-600 underline-offset-4 hover:underline"
              >
                <span>Más formas de contacto</span>
                <IconArrowRight size={16} stroke={1.6} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ContactForm reason="proyecto" cta="home_contact_submit" />
          </div>
        </div>
      </Container>
    </section>
  );
}
