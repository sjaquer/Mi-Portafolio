import type { Metadata } from "next";
import { profile } from "@/content/profile";

// Títulos ≤ 60 caracteres y descripciones ≤ 155 para que Google no los corte (auditoría SEO, 9 dic 2026).
// El nombre va primero: la consulta que más impresiones trae es "sebastian jaque".
export const homeTitle = `${profile.name} — Product Engineer en Lima · Automatización`;
export const homeDescription =
  "Product Engineer en Lima: apps internas, automatización de procesos con Python e integraciones con APIs, en producción y pensadas para quien las usa.";

const TITLE_SUFFIX = ` — ${profile.name}`;
/** Por encima de esto Google corta el título en el buscador (≈ 600 px). */
const TITLE_MAX = 62;

/** Metadata por defecto del layout raíz (04-TECH-SEO-MEDICION.md §2.1). */
export const defaultMetadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: homeTitle, template: `%s${TITLE_SUFFIX}` },
  description: homeDescription,
  applicationName: profile.name,
  keywords: [...profile.keywords],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/rss.xml", title: `Notas · ${profile.name}` }] },
  },
  openGraph: {
    type: "profile",
    firstName: "Sebastián",
    lastName: "Jaque",
    username: profile.handle,
    locale: "es_PE",
    siteName: profile.name,
    title: homeTitle,
    description: homeDescription,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  verification: {
    google: "n-nxcJgV-8Tv7w3WN4ScGFuxE18Iq_QgsqHQncg6b6U",
  },
  // app/favicon.ico ya genera su <link>: aquí solo el SVG, para no duplicarlo.
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
};

interface PageMetaInput {
  title: string;
  description: string;
  path: `/${string}`;
  noindex?: boolean;
}

/** Metadata de una página interna: título, descripción y canonical únicos. */
export function pageMetadata({ title, description, path, noindex }: PageMetaInput): Metadata {
  // Si el sufijo con el nombre empujaría el título más allá del corte, se omite: Google ya
  // muestra el nombre del sitio aparte (datos estructurados WebSite).
  const fits = title.length + TITLE_SUFFIX.length <= TITLE_MAX;
  return {
    title: fits ? title : { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
    twitter: { title, description },
    ...(noindex && { robots: { index: false, follow: false } }),
  };
}
