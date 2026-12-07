import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const homeTitle = `${profile.name} — Product Engineer junior: automatización y experiencia de usuario | Lima`;
export const homeDescription =
  "Product Engineer junior en Lima: apps internas, automatización de procesos con Python e integraciones con APIs, pensadas para quien las usa. Proyectos en producción con base de negocio. Abierto a roles junior en Lima o remoto.";

/** Metadata por defecto del layout raíz (04-TECH-SEO-MEDICION.md §2.1). */
export const defaultMetadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: homeTitle, template: `%s — ${profile.name}` },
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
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
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
    twitter: { title, description },
    ...(noindex && { robots: { index: false, follow: false } }),
  };
}
