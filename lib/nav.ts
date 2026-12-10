/** Navegación principal (editorial v12.0): anclas de impacto y rutas principales. `cta` alimenta data-cta. */
export const mainNav = [
  { href: "/#impacto", label: "Impacto", cta: "impacto", sectionId: "impacto" },
  { href: "/proyectos", label: "Proyectos", cta: "proyectos", sectionId: "proyectos" },
  { href: "/cv", label: "Trayectoria", cta: "trayectoria", sectionId: "trayectoria" },
  { href: "/notas", label: "Notas", cta: "notas", sectionId: "notas" },
] as const;

/** Pie de página: el mapa completo del sitio. */
export const footerNav = [
  ...mainNav,
  { href: "/sobre-mi", label: "Sobre mí", cta: "sobre-mi" },
  { href: "/contacto", label: "Contacto", cta: "contacto" },
] as const;
