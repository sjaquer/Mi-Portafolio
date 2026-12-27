"use client";

import { IconArrowRight, IconArrowUpRight, IconCheck, IconLoader2 } from "@tabler/icons-react";
import Link from "next/link";
import { useActionState, useEffect, useId, type ReactNode } from "react";
import { sendContact, type ContactState } from "@/app/(site)/contacto/actions";
import { CopyEmailButton } from "@/components/editorial/copy-email-button";
import { Container } from "@/components/ui/container";
import { profile } from "@/content/profile";
import { track } from "@/lib/analytics";

const editorialInput =
  "w-full border-0 border-b border-border-strong bg-transparent px-0 py-3 text-body text-ink-900 placeholder:text-ink-500 transition-colors duration-150 ease-standard focus:border-accent-600 aria-invalid:border-danger-700";

/**
 * Bloque de contacto de baja fricción al final de la portada (v12.0):
 * acciones inmediatas (copiar email en 1 clic + CV + redes) junto a un formulario
 * editorial minimalista conectado al endpoint real `sendContact`.
 */
export function HomeContact({ cvButton }: { cvButton: ReactNode }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, {
    status: "idle",
  });

  useEffect(() => {
    if (state.status === "success") {
      track({ event: "generate_lead", lead_channel: "form", lead_reason: "proyecto" });
    } else if (state.status === "error") {
      Object.keys(state.fieldErrors ?? {}).forEach((field) =>
        track({ event: "form_error", field }),
      );
    }
  }, [state]);

  const id = useId();
  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};

  return (
    <section
      id="contacto"
      tabIndex={-1}
      aria-labelledby="contacto-title"
      className="cv-auto scroll-mt-8 border-t border-border py-8 lg:py-9"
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
                <span>Ver formulario completo</span>
                <IconArrowRight size={16} stroke={1.6} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            {state.status === "success" ? (
              <div role="status" className="border-t-2 border-accent-600 bg-surface p-6">
                <div className="flex items-start gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent-50 text-accent-600">
                    <IconCheck size={18} stroke={2.2} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-2">
                    <p className="font-display text-h3 font-bold text-ink-900">Mensaje enviado</p>
                    <p className="text-body text-ink-700">
                      Gracias por escribirme. Te responderé en 1 a 2 días hábiles y te envié una
                      copia de confirmación a tu correo.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form action={action} noValidate className="flex flex-col gap-6">
                <input type="hidden" name="reason" value="proyecto" />

                <div aria-live="polite" className="empty:hidden">
                  {state.status === "error" && (
                    <p className="border-l-2 border-danger-700 pl-3 text-small text-danger-700">
                      {state.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${id}-name`}
                      className="block text-micro font-semibold text-ink-700"
                    >
                      Nombre
                    </label>
                    <input
                      id={`${id}-name`}
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Tu nombre"
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? `${id}-name-error` : undefined}
                      className={`${editorialInput} min-h-control-md`}
                    />
                    {errors.name && (
                      <p id={`${id}-name-error`} className="mt-1 text-small text-danger-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${id}-email`}
                      className="block text-micro font-semibold text-ink-700"
                    >
                      Correo
                    </label>
                    <input
                      id={`${id}-email`}
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="tu@empresa.com"
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? `${id}-email-error` : undefined}
                      className={`${editorialInput} min-h-control-md`}
                    />
                    {errors.email && (
                      <p id={`${id}-email-error`} className="mt-1 text-small text-danger-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${id}-message`}
                    className="block text-micro font-semibold text-ink-700"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id={`${id}-message`}
                    name="message"
                    rows={4}
                    required
                    placeholder="Cuéntame brevemente qué proceso o producto quieres resolver."
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? `${id}-message-error` : undefined}
                    className={editorialInput}
                  />
                  {errors.message && (
                    <p id={`${id}-message-error`} className="mt-1 text-small text-danger-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Honeypot invisible para bots */}
                <div aria-hidden="true" className="sr-only">
                  <label htmlFor={`${id}-company`}>Empresa</label>
                  <input
                    id={`${id}-company`}
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-small text-ink-500">
                    Sin spam. Ver{" "}
                    <Link
                      href="/privacidad"
                      className="underline underline-offset-4 hover:text-ink-900"
                    >
                      privacidad
                    </Link>
                    .
                  </p>
                  <button
                    type="submit"
                    disabled={pending}
                    data-cta="home_contact_submit"
                    className="inline-flex min-h-control-md w-full items-center justify-center gap-2 rounded-md bg-action-600 px-5 text-small font-semibold text-on-accent transition-colors duration-150 ease-standard hover:bg-action-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                  >
                    {pending ? (
                      <>
                        <IconLoader2 size={16} stroke={1.6} aria-hidden className="animate-spin" />
                        <span>Enviando…</span>
                      </>
                    ) : (
                      <>
                        <span>Enviar mensaje</span>
                        <IconArrowRight size={16} stroke={1.6} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
