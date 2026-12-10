import type { Metadata } from "next";
import { IconArrowRight } from "@tabler/icons-react";
import { CvButton } from "@/components/sections/cv-button";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { PublicationList } from "@/components/ui/publication-list";
import { Section, SectionHeader } from "@/components/ui/section";
import { jsonLdGraph, profilePageJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Sobre mí",
  description:
    "Product Engineer con formación en negocios: construyo apps y automatizaciones que simplifican procesos, pensadas para quien las usa, y mido si funcionan.",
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
        <div className="grid gap-7 lg:grid-cols-12 lg:items-start">
          <div className="max-w-prose lg:col-span-7">
            <p className="mb-3 text-label-mono text-accent-600">Sobre mí</p>
            <h1 className="text-h1">De Administración al código</h1>
            <div className="mt-6 flex flex-col gap-4">
              <p className="text-lead text-ink-900">
                Estudio Administración y Negocios Internacionales en la Universidad Norbert Wiener y
                egreso en diciembre de 2026. En el camino descubrí que lo que más me gusta es
                convertir un proceso manual en una herramienta que funcione sola y que cualquiera
                pueda usar sin manual.
              </p>
              <p>
                Hoy soy el único desarrollador de la Dirección de Desarrollo Profesional y Alumni:
                construí la plataforma de empleabilidad, que reemplazó tres herramientas de
                terceros, y ahora construyo el motor de comunicación con estudiantes. Antes, en Big
                Jack Burgers, hice de todo un poco entre operaciones, sistemas y marketing, y
                construí el sistema de pedidos y cocina en tiempo real. Como freelance, conecté
                Shopify, un CRM y Google Sheets para una tienda retail, y desarrollé sistemas de
                inventario (LogINV) y cobranzas (PrestaFacilito).
              </p>
              <p>
                Me defino como Product Engineer: construyo de punta a punta, pero me importa tanto
                el código como la experiencia de quien usa la herramienta. Por eso también me atrae
                el análisis de producto: entender dónde se traba alguien, decidir qué construir
                primero y medir si el cambio funcionó. Mi formación en negocios hace que empiece
                preguntando qué tiene que cambiar y cómo lo vamos a medir. El código viene después.
              </p>
            </div>
          </div>
          <div className="max-w-xs lg:col-span-4 lg:col-start-9 lg:max-w-none">
            <MediaFrame
              src="/img/retrato.webp"
              alt="Retrato de Sebastián Jaque en blanco y negro sobre fondo azul"
              ratio="portrait"
              sizes="(min-width: 1024px) 360px, 320px"
              priority
            />
          </div>
        </div>
      </Section>

      <Section aria-labelledby="como-trabajo" className="border-t border-border">
        <SectionHeader
          id="como-trabajo"
          label="Cómo trabajo"
          title="Cuatro principios"
          tone="accent"
        />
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

      <Section aria-labelledby="publicacion" className="border-t border-border">
        <SectionHeader id="publicacion" label="Investigación" title="Publicación" tone="accent" />
        <PublicationList cta="about_publication" />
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
              Si tu equipo necesita convertir un proceso complejo en producto funcional,
              conversemos.
            </p>
            <div className="flex flex-col gap-3 sm:shrink-0 sm:flex-row">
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
