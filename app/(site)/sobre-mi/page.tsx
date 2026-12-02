import type { Metadata } from "next";
import { IconArrowRight } from "@tabler/icons-react";
import { CvButton } from "@/components/sections/cv-button";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { jsonLdGraph, profilePageJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Sobre mí",
  description:
    "Estudiante de Administración y Negocios Internacionales que construye herramientas web y automatizaciones para negocio, y mide si funcionan.",
  path: "/sobre-mi",
});

const principles = [
  {
    title: "Problema de negocio antes que código",
    body: "Entiendo qué proceso se repite, cuánto tiempo cuesta y quién lo sufre antes de diseñar una tabla o un componente.",
  },
  {
    title: "Ninguna métrica sin contexto",
    body: "Si digo que algo mejoró, digo cuánto, frente a qué y en qué periodo. Si no lo medí, lo digo.",
  },
  {
    title: "Documentar como si hubiera un equipo",
    body: "Aunque sea el único desarrollador, dejo decisiones, arquitectura y despliegue por escrito para que otros puedan operar lo que construyo.",
  },
  {
    title: "Rápido y accesible por defecto",
    body: "Una herramienta que tarda o que no se puede usar con teclado es una herramienta que no se usa.",
  },
];

const learning = [
  "Google Analytics 4: preparo la certificación y aplico cada concepto en la medición de este sitio.",
  "Diseño de experiencia de usuario con el programa Google UX Design.",
  "Inglés: acreditación B1 en curso.",
];

export default function SobreMiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdGraph(profilePageJsonLd())).replace(/</g, "\\u003c"),
        }}
      />
      <Section tight className="hero-ambient">
        <div className="max-w-prose">
          <p className="mb-3 text-label-mono text-accent-600">Sobre mí</p>
          <h1 className="text-h1">De Administración al código</h1>
          <div className="mt-6 flex flex-col gap-4">
            <p className="text-lead text-ink-900">
              Estudio Administración y Negocios Internacionales en la Universidad Norbert Wiener y
              egreso en diciembre de 2026. En el camino descubrí que lo que más me gusta es
              convertir un proceso manual en una herramienta que funcione sola.
            </p>
            <p>
              Como freelance, desarrollé integraciones para retail conectando Shopify, el CRM y
              Google Sheets para eliminar la digitación manual de pedidos, además de plataformas de
              gestión de inventarios (LogINV) y cobranzas (PrestaFacilito). En Big Jack Burgers
              construí, como único programador, el sistema de pedidos y cocina en tiempo real. Hoy,
              en la Dirección de Desarrollo Profesional y Alumni de la universidad, lideré la
              plataforma de empleabilidad y los flujos de comunicación con estudiantes.
            </p>
            <p>
              Mi formación en negocios es la razón por la que empiezo preguntando qué tiene que
              cambiar y cómo lo vamos a medir. El código viene después.
            </p>
          </div>
        </div>
      </Section>

      <Section aria-labelledby="como-trabajo" className="border-t border-border">
        <SectionHeader id="como-trabajo" label="Cómo trabajo" title="Cuatro principios" tone="accent" />
        <ol className="grid gap-6 md:grid-cols-2">
          {principles.map((p) => (
            <li
              key={p.title}
              className="reveal glass-panel flex flex-col gap-2 rounded-lg p-5 sm:p-6"
            >
              <h3 className="text-h3">{p.title}</h3>
              <p className="text-ink-700">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section aria-labelledby="aprendiendo" className="border-t border-border">
        <SectionHeader
          id="aprendiendo"
          label="Formación continua"
          title="Qué estoy profundizando"
          tone="accent"
        />
        <ul className="flex max-w-prose list-disc flex-col gap-2 pl-5">
          {learning.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </Section>

      <section className="border-t border-border py-8 lg:py-9">
        <Container>
          <div className="reveal glass-panel flex flex-col gap-5 rounded-lg p-6 md:flex-row md:items-center md:justify-between lg:p-8">
            <p className="max-w-prose text-lead text-ink-900">
              Si tu equipo necesita convertir un proceso complejo en producto funcional, conversemos.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
              <CvButton location="about" variant="secondary" />
              <Button
                href="/contacto"
                variant="primary"
                size="lg"
                cta="about_contact"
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
