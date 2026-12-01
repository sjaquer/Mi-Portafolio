/** Navegación principal (02-PRD.md §7, v8.0): mínima, centrada en la home. `cta` alimenta data-cta. */
export const mainNav = [
  { href: "/#resultados", label: "Impacto", cta: "impacto" },
  { href: "/proyectos", label: "Proyectos", cta: "proyectos" },
  { href: "/#experiencia", label: "Trayectoria", cta: "trayectoria" },
  { href: "/notas", label: "Notas", cta: "notas" },
] as const;

/** Pie de página: el mapa completo del sitio (incluye lo que salió del header). */
export const footerNav = [
  ...mainNav,
  { href: "/sobre-mi", label: "Sobre mí", cta: "sobre-mi" },
  { href: "/contacto", label: "Contacto", cta: "contacto" },
] as const;
