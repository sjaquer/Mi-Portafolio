/**
 * Navegación principal (11-AUDITORIA §4): páginas reales, no anclas de la home, para que
 * funcione igual desde cualquier ruta. Las secciones de la home las recorre el riel de capítulos.
 * `cta` alimenta data-cta.
 */
export const mainNav = [
  { href: "/proyectos", label: "Proyectos", cta: "proyectos" },
  { href: "/notas", label: "Notas", cta: "notas" },
  { href: "/sobre-mi", label: "Sobre mí", cta: "sobre-mi" },
  { href: "/cv", label: "CV", cta: "cv" },
] as const;

/** Pie de página: el mapa completo del sitio. */
export const footerNav = [
  ...mainNav,
  { href: "/contacto", label: "Contacto", cta: "contacto" },
] as const;
