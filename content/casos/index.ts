import type { Metric } from "@/content/profile";

/**
 * Casos de estudio (02-PRD.md §8.3) y selección de proyectos (07-PROYECTOS.md).
 * Los datos de la ficha y las tarjetas viven aquí; el cuerpo de cada caso, en content/casos/<slug>.mdx.
 */

/**
 * Permiso escrito de la jefatura de Desarrollo Profesional y Alumni para publicar proyectos institucionales
 * (07-PROYECTOS.md §3.1). Cambiar a `true` solo cuando llegue la respuesta por correo.
 */
export const institutionalPermission = true; // Permiso confirmado por Sebastián el 2026-10-11.

/** Fecha del build (YYYY-MM-DD): las fechas de publicación se evalúan al compilar. */
const buildDate = process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10);
/** En `next dev` se ven también los borradores, marcados como tales. */
export const previewDrafts = process.env.NODE_ENV === "development";

export type CaseType = "web" | "automatizacion" | "datos";
export type CaseStatus = "produccion" | "qa" | "entregado" | "prototipo";

export const caseTypeLabel: Record<CaseType, string> = {
  web: "Web",
  automatizacion: "Automatización",
  datos: "Datos / Medición",
};

export const caseStatusLabel: Record<CaseStatus, string> = {
  produccion: "En producción",
  qa: "En QA",
  entregado: "Entregado",
  prototipo: "Prototipo",
};

/**
 * Color de wayfinding por tipo de caso (03-DESIGN §15.3, v4.2): cada caso lleva el color
 * de su tipo en la portada animada y en su antetítulo. Clases literales (Tailwind no
 * interpola): web → azul acento, automatización → ámbar, datos → verde azulado.
 */
export type CaseTone = "accent" | "amber" | "teal";

export const caseTypeTone: Record<CaseType, CaseTone> = {
  web: "accent",
  automatizacion: "amber",
  datos: "teal",
};

/** Clase de borde por tono (antetítulos y cajas de resultado). */
export const toneBorder: Record<CaseTone, string> = {
  accent: "border-accent-600",
  amber: "border-chart-2",
  teal: "border-chart-3",
};

/** Clase de texto por tono (antetítulos). */
export const toneText: Record<CaseTone, string> = {
  accent: "text-accent-600",
  amber: "text-chart-2-text",
  teal: "text-chart-3-text",
};

/** Clases SVG/CSS por tono: trazo, relleno y relleno suave (para barras e íconos). */
export const toneSvg: Record<
  CaseTone,
  { stroke: string; fill: string; soft: string; text: string }
> = {
  accent: {
    stroke: "stroke-accent-600",
    fill: "fill-accent-600",
    soft: "fill-accent-600 opacity-30",
    text: "text-accent-600",
  },
  amber: {
    stroke: "stroke-chart-2",
    fill: "fill-chart-2",
    soft: "fill-chart-2 opacity-30",
    text: "text-chart-2-text",
  },
  teal: {
    stroke: "stroke-chart-3",
    fill: "fill-chart-3",
    soft: "fill-chart-3 opacity-30",
    text: "text-chart-3-text",
  },
};

interface Publication {
  /** Proyecto de la universidad: necesita `institutionalPermission`. */
  institutional?: boolean;
  /** No se publica antes de esta fecha (YYYY-MM-DD). */
  publishFrom?: string;
  /** Contenido aún no listo o programado para otra fase. */
  draft?: string;
}

/** Portada del caso: plano de su flujo real (03-DESIGN.md §6.8). Títulos de ≤ 12 caracteres. */
export interface CaseCover {
  label: string;
  nodes: { tag: string; title: string }[];
  /** Índice del nodo que construí o que cambió. */
  highlight: number;
}

export interface CaseStudy extends Publication {
  slug: string;
  /** Título = resultado, no nombre del proyecto (06-CONTENIDO.md §4). */
  title: string;
  subtitle: string;
  /** Una línea: qué dolía. */
  problem: string;
  result: Metric;
  type: CaseType;
  context: string;
  role: string;
  duration: string;
  year: number;
  stack: string[];
  status: CaseStatus;
  /** Última revisión del contenido (sitemap). */
  updatedAt: string;
  /** Posición en la home (1–3). Solo los que tienen `showcase` (v8.0). */
  featured?: 1 | 2 | 3;
  /**
   * Tarjeta de portada (v8.0): nombre humano que se entiende en 3 segundos, resumen de 2 líneas,
   * gancho bajo el botón "Leer artículo completo" y captura real (datos de prueba o difuminados).
   */
  showcase?: {
    name: string;
    summary: string;
    teaser: string;
    image: { src: string; alt: string };
  };
  cover: CaseCover;
  /** Enlaces oficiales del proyecto en producción (se abren en pestaña nueva). */
  links?: { label: string; href: string }[];
}

/** Motivo por el que algo no se publica todavía, o `null` si se publica. */
export function pendingReason(p: Publication): string | null {
  if (p.draft) return p.draft;
  if (p.institutional && !institutionalPermission)
    return "Falta el permiso escrito de la universidad";
  if (p.publishFrom && buildDate < p.publishFrom) return `Se publica desde el ${p.publishFrom}`;
  return null;
}

const visible = (p: Publication) => previewDrafts || pendingReason(p) === null;

const allCases: CaseStudy[] = [
  {
    slug: "bolsa-de-trabajo-wiener",
    title: "Una plataforma de empleabilidad propia para reemplazar tres de terceros",
    subtitle:
      "Bolsa laboral, creador de CV con lectura por IA, feria virtual, asesorías 1 a 1 y panel de métricas en una sola plataforma propia: cinco roles, acceso con Microsoft y revisión automática de ofertas.",
    problem:
      "La bolsa laboral, el creador de CV y los formularios de feria vivían en plataformas de terceros, cada una con su usuario y sin datos comunes.",
    result: {
      value: "3 → 1",
      label: "plataformas de terceros reemplazadas por una propia",
      context: "En producción y en uso desde oct. 2026 · base de la feria virtual del 22 oct",
    },
    type: "web",
    context: "Universidad Norbert Wiener · Dirección de Desarrollo Profesional y Alumni",
    role: "Único desarrollador: producto, arquitectura, backend y frontend",
    duration: "2026", // TODO(Sebastián): confirmar inicio y fin
    year: 2026,
    stack: ["Next.js", "Supabase/PostgreSQL", "Docker", "Playwright"],
    featured: 1,
    showcase: {
      name: "Portal de Empleabilidad Todo-en-Uno",
      summary:
        "Bolsa laboral, CV con IA y feria virtual en una plataforma propia, no en tres de terceros.",
      teaser: "5 roles, acceso con Microsoft Entra ID y tests E2E con Playwright.",
      image: {
        src: "/img/proyectos/bolsa-de-trabajo-wiener/01-bolsa-laboral.webp",
        alt: "Bolsa laboral en escritorio con 207 ofertas, pestañas Prácticas y Empleo, lista de ofertas a la izquierda y el detalle de una práctica a la derecha",
      },
    },
    status: "produccion",
    updatedAt: "2026-11-24",
    institutional: true,
    links: [
      {
        label: "Portal de Empleabilidad · UWiener",
        href: "https://empleabilidad.uwiener.edu.pe/",
      },
      {
        label: "Feria Laboral · acceso directo",
        href: "https://ferialaboralonline.uwiener.edu.pe/",
      },
    ],
    cover: {
      label: "Arquitectura",
      nodes: [
        { tag: "Cliente", title: "Usuarios" },
        { tag: "Servidor", title: "Next.js" },
        { tag: "Datos", title: "PostgreSQL" },
        { tag: "Terceros", title: "Microsoft" },
      ],
      highlight: 1,
    },
  },
  {
    slug: "difusion-correo-wiener",
    title: "Campañas de 8 000 correos de horas a tan solo minutos, con baja automática",
    subtitle:
      "Plataforma interna del área: base de alumnos cargada desde el Data Warehouse, buscador de una sola consulta, campañas por lotes con un plan de envío verificable y lista de exclusión, piezas para redes y tableros de indicadores.",
    problem:
      "Las campañas a egresados se enviaban a mano desde Outlook en tandas pequeñas, y buscar los datos de un estudiante en el sistema antiguo tomaba entre 7 y 9 pasos.",
    result: {
      value: "5–10 min",
      before: "1–2 h",
      label: "por campaña de 8 000 destinatarios",
      context: "Estimado: tiempo de envío de una misma campaña antes y después del sistema",
      measured: true,
    },
    type: "automatizacion",
    context: "Universidad Norbert Wiener · Dirección de Desarrollo Profesional y Alumni",
    role: "Diseño y desarrollo completo",
    duration: "2026", // TODO(Sebastián): fechas de inicio y puesta en uso
    year: 2026,
    stack: ["React", "Node.js", "PostgreSQL", "Microsoft 365"],
    featured: 3,
    showcase: {
      name: "Motor de Campañas Masivas con Baja Automática",
      summary:
        "Campañas a egresados por lotes, con plan de envío verificable y lista de exclusión.",
      teaser: "Cómo enviar 8 000 correos por lotes cumpliendo la Ley 29733.",
      image: {
        src: "/img/proyectos/difusion-correo-wiener/01-estudiantes.webp",
        alt: "Pantalla Estudiantes con filtros de estado Egresado y sede Virtual, 638 resultados y la lista de alumnos con carrera, situación, sede y contacto",
      },
    },
    status: "produccion",
    updatedAt: "2026-11-24",
    institutional: true,
    cover: {
      label: "Flujo de una campaña",
      nodes: [
        { tag: "Público", title: "Segmento" },
        { tag: "Control", title: "Exclusión" },
        { tag: "Mensaje", title: "Plantilla" },
        { tag: "Envío", title: "Lotes" },
      ],
      highlight: 1,
    },
  },
  {
    slug: "formularios-nps-wiener",
    title: "Encuestas con identidad validada y datos que se analizan solos",
    subtitle:
      "Portal de formularios con DNI validado contra el padrón, encuestas NPS por evento y un tablero de resultados de egresados que se recalcula solo.",
    problem:
      "Las encuestas vivían en formularios sueltos, sin verificar quién respondía, y cada reporte obligaba a unir y limpiar respuestas a mano.",
    result: {
      value: "~3 000",
      label: "respuestas de egresados analizadas en un tablero que se actualiza solo",
      context: "Encuesta de empleabilidad de egresados 2025–2026",
    },
    type: "datos",
    context: "Universidad Norbert Wiener · Dirección de Desarrollo Profesional y Alumni",
    role: "Diseño y desarrollo del portal y del tablero",
    duration: "2026", // TODO(Sebastián): fechas
    year: 2026,
    stack: ["React", "TypeScript", "PostgreSQL (Neon)", "Chart.js"],
    status: "produccion",
    updatedAt: "2026-10-11",
    institutional: true,
    links: [
      { label: "Portal de formularios · UWiener", href: "https://formularios-uwiener.vercel.app" },
    ],
    cover: {
      label: "De la respuesta al indicador",
      nodes: [
        { tag: "Captura", title: "Formulario" },
        { tag: "Datos", title: "Base central" },
        { tag: "Uso", title: "Difusión" },
        { tag: "Lectura", title: "Tablero" },
      ],
      highlight: 1,
    },
  },
  {
    slug: "feria-virtual-wiener",
    title: "Una feria virtual que limpia sus propias inscripciones",
    subtitle:
      "Sitio de la Feria Virtual de Empleabilidad 2026: una página por empresa generada desde datos, conferencias con antes y después, e inscripciones normalizadas al guardarse.",
    problem:
      "La información de cada empresa llegaba en piezas sueltas y las inscripciones traían códigos, correos y nombres mal escritos que había que limpiar a mano.",
    result: {
      value: "Automática",
      label: "limpieza de las inscripciones, que antes se hacía a mano",
      context: "Feria Virtual de Empleabilidad 2026", // TODO(Sebastián): inscritos y conferencias (07 §4)
    },
    type: "web",
    context: "Universidad Norbert Wiener · Dirección de Desarrollo Profesional y Alumni",
    role: "Diseño y desarrollo completo",
    duration: "2026", // TODO(Sebastián): fechas
    year: 2026,
    stack: ["React", "TypeScript", "Tailwind CSS", "Apps Script"],
    status: "produccion",
    updatedAt: "2026-11-01",
    institutional: true,
    links: [
      {
        label: "ferialaboralonline.uwiener.edu.pe",
        href: "https://ferialaboralonline.uwiener.edu.pe",
      },
    ],
    cover: {
      label: "Embudo de la feria",
      nodes: [
        { tag: "Descubrir", title: "Directorio" },
        { tag: "Decidir", title: "Empresa" },
        { tag: "Convertir", title: "Inscripción" },
        { tag: "Volver", title: "Post-evento" },
      ],
      highlight: 2,
    },
  },
  {
    slug: "reqlut-bot",
    title: "Un bot que publica ofertas laborales 24/7 con IA local",
    subtitle:
      "Lee el correo de ofertas, extrae cada aviso, lo estructura con un modelo local, lo revisa con una segunda pasada de IA y lo publica en la bolsa laboral.",
    problem:
      "Cada oferta que llegaba por correo se copiaba campo por campo al formulario de la bolsa laboral: decenas por semana, con errores y retrasos.",
    result: {
      value: "24/7",
      label: "publicación de ofertas sin copiar campos a mano",
      context: "Bolsa laboral de la universidad", // TODO(Sebastián): ofertas/semana y horas evitadas (07 §4)
    },
    type: "automatizacion",
    context: "Universidad Norbert Wiener · Dirección de Desarrollo Profesional y Alumni",
    role: "Diseño y desarrollo completo",
    duration: "2026", // TODO(Sebastián): fechas
    year: 2026,
    stack: ["Python", "Playwright", "Ollama", "Gemini"],
    status: "produccion",
    updatedAt: "2026-10-11",
    institutional: true,
    cover: {
      label: "Del correo a la bolsa laboral",
      nodes: [
        { tag: "Entrada", title: "Correo" },
        { tag: "Extracción", title: "Playwright" },
        { tag: "IA", title: "Estructura" },
        { tag: "Salida", title: "Publicación" },
      ],
      highlight: 2,
    },
  },
  {
    slug: "este-portafolio",
    title: "Un portafolio que carga menos de la mitad de JavaScript y se puede medir",
    subtitle:
      "Rehice mi web desde una auditoría: contenido en el HTML, una sola fuente de datos, sistema de diseño accesible y medición con consentimiento.",
    problem:
      "La web anterior pintaba todo con JavaScript, contaba otra historia que mi CV y no tenía ninguna forma de saber si servía.",
    result: {
      value: "−59 %",
      label: "JavaScript inicial: de ~344 KB a ~140 KB comprimidos",
      context:
        "Build de Vite del 11 oct (gzip) vs. Lighthouse móvil de la home nueva del 12 oct, sin contar GTM/GA4",
    },
    type: "web",
    context: "Proyecto propio · sjaquer.is-a.dev",
    role: "Auditoría, diseño, desarrollo y medición",
    duration: "oct 2026",
    year: 2026,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GTM / GA4"],
    status: "produccion",
    updatedAt: "2026-10-12",
    cover: {
      label: "Una fuente, muchas salidas",
      nodes: [
        { tag: "Fuente", title: "profile.ts" },
        { tag: "Build", title: "Next.js" },
        { tag: "Salida", title: "HTML" },
        { tag: "Medición", title: "GA4" },
      ],
      highlight: 1,
    },
  },
  {
    slug: "integracion-shopify-crm-dearel",
    title: "Pedidos y clientes sin digitar dos veces en una tienda retail",
    subtitle:
      "Integración de Shopify, el CRM y Google Sheets mediante APIs REST, con tableros de ventas e inventario y flujos logísticos conectados al CRM.",
    problem:
      "Los pedidos y los datos de clientes se copiaban a mano entre la tienda online, el CRM y las hojas de cálculo.",
    result: {
      value: "−30 %",
      label: "tareas administrativas manuales",
      context: "Estimado · Dearel, ago – nov 2025",
    },
    type: "automatizacion",
    context: "Proyecto Freelance · retail e e-commerce en Lima",
    role: "Desarrollador de Soluciones y Analista de Producto",
    duration: "2025",
    year: 2025,
    stack: ["Shopify", "APIs REST", "Google Sheets", "Power BI"],
    status: "entregado",
    updatedAt: "2026-10-12",
    draft: "Falta la base y el método del −30 % (07-PROYECTOS.md §4)",
    cover: {
      label: "Pedidos sin digitar dos veces",
      nodes: [
        { tag: "Tienda", title: "Shopify" },
        { tag: "Integración", title: "API REST" },
        { tag: "Gestión", title: "CRM" },
        { tag: "Lectura", title: "Sheets + BI" },
      ],
      highlight: 1,
    },
  },
  {
    slug: "pedidos-big-jack",
    title: "Pedidos 35 % más rápidos en una hamburguesería",
    subtitle:
      "Carta digital con checkout, ERP propio de caja e inventario y bot de WhatsApp con IA: todos los canales envían el mismo pedido por SKU y el precio lo calcula un solo sistema.",
    problem:
      "Salón, cocina y canal online trabajaban desconectados: cada pedido se transcribía a mano y el inventario se desfasaba.",
    result: {
      value: "−35 %",
      label: "tiempo de procesamiento por pedido",
      context: "Estimado · 4 semanas antes vs. después de la implementación",
    },
    type: "automatizacion",
    context: "Big Jack Burgers · hamburguesería en Lima",
    role: "Operaciones y Marketing · único programador del sistema",
    duration: "nov 2025 – sep 2026",
    year: 2025,
    stack: ["Next.js", "Firebase", "Webhooks", "Ollama / Gemini"],
    // La carta sigue en producción (bigjack.vercel.app); el envío al ERP está apagado por flag desde nov. 2026.
    featured: 2,
    showcase: {
      name: "Sistema de Pedidos con Bot IA y Panel de Cocina",
      summary:
        "La carta, el bot de WhatsApp y la cocina reciben el mismo pedido, con un solo precio.",
      teaser: "De “una doble sin cebolla” a un pedido que entra solo a cocina.",
      image: {
        src: "/img/proyectos/pedidos-big-jack/01-pedido-en-tres-toques.webp",
        alt: "Tres pantallas móviles de la carta de Big Jack: elegir la versión de la hamburguesa, la sugerencia de gaseosa y el resumen del pedido con total de S/ 30.90",
      },
    },
    status: "produccion",
    updatedAt: "2026-11-24",
    links: [{ label: "Carta digital de Big Jack", href: "https://bigjack.vercel.app" }],
    cover: {
      label: "Flujo de un pedido",
      nodes: [
        { tag: "Canales", title: "Menú y bot" },
        { tag: "Integración", title: "Webhook" },
        { tag: "Operación", title: "Cocina" },
        { tag: "Control", title: "Inventario" },
      ],
      highlight: 1,
    },
  },
  {
    slug: "prestafacilito",
    title: "Cobranzas sin digitar: cronograma, mora y OCR de comprobantes",
    subtitle:
      "Sistema privado de préstamos y cobranzas: cronograma con mora automática, lectura por OCR de vouchers de Yape/Plin y conciliación por cuota. Documentado con capturas de datos de referencia, sin enlace ni repositorio.",
    problem:
      "Las cobranzas vivían en una hoja de cálculo: montos digitados a mano desde el Yape, cuotas vencidas que se descubrían tarde y comprobantes sin conciliar.",
    result: {
      value: "Sin digitar",
      label: "los montos de los comprobantes se leen por OCR, no se escriben",
      context: "Proyecto privado de gestión de préstamos y cobranzas · 2025–2026",
    },
    type: "automatizacion",
    context: "Proyecto privado · gestión de préstamos y cobranzas",
    role: "Diseño de producto y desarrollo completo",
    duration: "2025 – 2026",
    year: 2026,
    stack: ["React", "Express", "Supabase/PostgreSQL", "Tesseract.js"],
    status: "produccion",
    updatedAt: "2026-11-01",
    cover: {
      label: "Del voucher a la cuota",
      nodes: [
        { tag: "Captura", title: "Voucher" },
        { tag: "Lectura", title: "OCR" },
        { tag: "Control", title: "Cuota y mora" },
        { tag: "Registro", title: "Auditoría" },
      ],
      highlight: 1,
    },
  },
  {
    slug: "inventario-loginv",
    title: "El inventario de una iglesia, contado desde el celular y con rastro de cada cambio",
    subtitle:
      "Sistema de inventario para la Iglesia Alianza CNC: escaneo de códigos con la cámara, conteos físicos por ubicación, préstamos, mantenimiento, tres roles y auditoría de cada cambio. Documentado con el modo demo, sin enlace.",
    problem:
      "Lo que tenía la iglesia vivía en un Excel: no se sabía dónde estaba cada cosa, los préstamos se acordaban de palabra y los cambios no tenían autor.",
    result: {
      value: "Sin papel",
      label: "conteos por ubicación que ajustan el stock y dejan rastro de quién movió qué",
      context: "En uso en la iglesia · versión 2.0 de nov. 2026", // TODO(Sebastián): artículos y cuentas activas, con fecha
    },
    type: "web",
    context: "Proyecto Freelance · Iglesia Alianza CNC, Lima",
    role: "Diseño de producto y desarrollo completo",
    duration: "2026",
    year: 2026,
    stack: ["Next.js", "Firebase", "PWA", "ExcelJS"],
    status: "produccion",
    updatedAt: "2026-11-24",
    cover: {
      label: "Del estante al registro",
      nodes: [
        { tag: "Escaneo", title: "Código" },
        { tag: "Conteo", title: "Ubicación" },
        { tag: "Stock", title: "Movimiento" },
        { tag: "Control", title: "Auditoría" },
      ],
      highlight: 1,
    },
  },
];

/** Casos publicables en este build (en desarrollo, todos). */
export const cases = allCases.filter(visible);

/** Casos destacados de la home, en su orden (máximo 3, v8.0). */
export const featuredCases = cases
  .filter((c): c is CaseStudy & Required<Pick<CaseStudy, "featured" | "showcase">> =>
    Boolean(c.featured && c.showcase),
  )
  .sort((a, b) => a.featured - b.featured)
  .slice(0, 3);

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}

/** Galería (Nivel B, 07-PROYECTOS.md §7.2): tarjeta corta, sin caso largo. */
export interface GalleryItem extends Publication {
  name: string;
  angle: string;
  stack: string[];
  /** Ancla visual de la tarjeta (`MiniFlow`): 3 pasos de ≤ 9 caracteres; el central es lo que construí. */
  flow: readonly [string, string, string];
  href?: string;
  hrefLabel?: string;
  /** Demostración en línea (distinta del código). */
  liveHref?: string;
  liveLabel?: string;
  /** Proyecto privado de un solo usuario (v4.2): se muestra sin enlace ni repo, con una etiqueta. */
  isPrivate?: boolean;
  /**
   * Captura opcional arriba de la tarjeta (v7.1): 16:9, WebP, con datos de prueba.
   * Ruta en /public, p. ej. "/img/proyectos/<slug>/tarjeta.webp".
   */
  image?: { src: string; alt: string };
}

const allGallery: GalleryItem[] = [
  {
    name: "Landings de graduación 2026 · pregrado y posgrado",
    angle:
      "Una base reutilizada para dos públicos: cuenta regresiva, preguntas frecuentes para bajar consultas repetidas, registro de asistencia y SEO técnico.",
    stack: ["HTML", "CSS", "JavaScript", "SEO"],
    flow: ["Egresado", "Landing", "Registro"],
    href: "https://ceremoniaegresadosuwiener.vercel.app",
    hrefLabel: "Ver la landing de pregrado",
    liveHref: "https://ceremonia-egresados-posgrado-segund.vercel.app",
    liveLabel: "Ver la landing de posgrado",
    institutional: true,
  },
  {
    name: "Wiener Career Center & Alumni · Posgrado",
    angle:
      "Sección de desarrollo profesional y alumni integrada sobre el WordPress de Posgrado, conservando los píxeles de Google Ads, Meta, LinkedIn y TikTok.",
    stack: ["WordPress", "JavaScript", "Píxeles de medición"],
    flow: ["WordPress", "Sección", "Píxeles"],
    institutional: true,
  },
  {
    name: "Página de Desarrollo Profesional y Alumni",
    angle:
      "Landing informativa del área de Empleabilidad en el Portal del Estudiante: qué hace el área, arquitectura de información por público, formulario de leads y contacto por WhatsApp.",
    stack: ["HTML", "CSS", "JavaScript"],
    flow: ["Visitante", "Página", "Contacto"],
    href: "https://portaldelestudiante.uwiener.edu.pe/servicio/empleabilidad/",
    hrefLabel: "Ver en el Portal del Estudiante",
    institutional: true,
  },
  {
    name: "Portal de Bolsa Laboral",
    angle:
      "Prototipo de la bolsa laboral para dos públicos —candidatos y empresas— con la agenda de eventos y talleres. Sus flujos pasaron a la plataforma de empleabilidad.",
    stack: ["React", "Tailwind CSS", "Firebase"],
    flow: ["Candidato", "Portal", "Empresa"],
    institutional: true,
  },
  {
    name: "LogiFlow",
    angle:
      "Cola de llamadas, pedidos e inventario para un equipo de ventas por teléfono: los leads entran solos desde Shopify y el CRM por webhook, y el pedido confirmado vuelve al CRM.",
    stack: ["Next.js", "Firebase", "Kommo API", "Shopify"],
    flow: ["Shopify", "LogiFlow", "CRM"],
    isPrivate: true, // Privado: se documenta con capturas (datos de referencia), sin enlace ni repo.
  },
  {
    name: "DataWeave BI",
    angle:
      "Tablero de operación de una tienda online: pedidos por webhook, envíos, devoluciones, inventario y ventas por provincia, con nombres de productos y provincias normalizados por IA.",
    stack: ["Next.js", "Firebase", "Shopify API", "Genkit"],
    flow: ["Shopify", "DataWeave", "Tablero"],
    isPrivate: true, // Privado: se documenta con capturas (datos de referencia), sin enlace ni repo.
  },
  {
    name: "Sistema Obra",
    angle:
      "Inventario de materiales, donaciones y turnos para una obra comunitaria, con movimientos en tiempo real y exportación a Excel.",
    stack: ["React", "Firestore"],
    flow: ["Donación", "Stock", "Excel"],
    isPrivate: true, // Privado: se documenta con capturas, sin enlace ni repo.
  },
  {
    name: "Optimizador de vuelos (ORDEV)",
    angle:
      "Planificador de vuelos de helicóptero para pasajeros y carga: el solver CP-SAT respeta peso, capacidad, reabastecimiento y prioridad, y devuelve el itinerario con su manifiesto por tramo.",
    stack: ["Next.js", "TypeScript", "OR-Tools"],
    flow: ["Escenario", "CP-SAT", "Ruta"],
    href: "https://github.com/sjaquer/Optimizador-Vuelos-CP-SAT",
    hrefLabel: "Código del optimizador en GitHub",
  },
  {
    name: "Validación de instrumentos por juicio de expertos",
    angle:
      "Asistente web sin servidor para que los jueces califiquen un instrumento y firmen su certificado en PDF, más un script en Python que calcula la V de Aiken desde esos PDF.",
    stack: ["JavaScript", "jsPDF", "Python", "GitHub Pages"],
    flow: ["Juez", "Certificado", "V de Aiken"],
    href: "https://github.com/sjaquer/validacion_instrumento_sebastian_jaque",
    hrefLabel: "Código del validador en GitHub",
    liveHref: "https://sjaquer.github.io/validacion_instrumento_sebastian_jaque/",
    liveLabel: "Ver la demostración en vivo",
  },
  {
    name: "Coralia Delights y Digital Bakery",
    angle:
      "Dos tiendas online para repostería: catálogo, checkout con zona de reparto y horario, y un panel con inventario, combos y promociones. Digital Bakery fue la primera versión.",
    stack: ["Next.js", "Firebase", "Tailwind CSS"],
    flow: ["Catálogo", "Checkout", "Panel"],
    isPrivate: true, // Privado: tienda de un solo usuario; se documenta con capturas, sin enlace ni repo.
  },
  {
    name: "TaskMe",
    angle:
      "App personal de productividad: tablero Kanban con subtareas y tareas recurrentes, horario semanal que avisa choques, tickets desde un formulario público, notas con dictado por voz y un planificador con IA que propone tareas antes de crearlas.",
    stack: ["Next.js", "Firebase", "Gemini", "dnd-kit"],
    flow: ["Idea", "TaskMe", "Tablero"],
    href: "https://github.com/sjaquer/taskME",
    hrefLabel: "Código de TaskMe en GitHub",
    image: {
      src: "/img/proyectos/taskme/tarjeta.webp",
      alt: "Tres pantallas móviles de TaskMe en modo oscuro: inicio con lo pendiente de hoy, el tablero de tareas y el horario semanal",
    },
  },
];

export const gallery = allGallery.filter(visible);

/** Proyectos de práctica: visualmente secundarios (02-PRD.md §8.2). Sin métricas. */
export interface LabProject {
  name: string;
  description: string;
  stack: string[];
  year: number;
  href: string;
}

// Lo personal y de práctica al fondo (07-PROYECTOS.md §7.4).
export const lab: LabProject[] = [
  {
    name: "Ecos Literarios",
    description:
      "Biblioteca de autores en español con un análisis por IA de cada obra: temas, contexto y estilo.",
    stack: ["Next.js", "Genkit", "Gemini", "Firestore"],
    year: 2026,
    href: "https://github.com/sjaquer/ecos",
  },
  {
    name: "HoneyNotes",
    description:
      "Cartas digitales para parejas con un asistente de escritura que sugiere cómo decir algo con más claridad, y retos semanales programados con Cloud Functions.",
    stack: ["Next.js", "Firebase", "Genkit", "Gemini"],
    year: 2026,
    href: "https://github.com/sjaquer/honeynotes",
  },
  {
    name: "Juego para la Gamedev.js Jam 2026",
    description:
      "Juego de navegador en dos capas: un escritorio retro con terminal y asistente, y un nivel de plataformas con un robot de piezas que se rompen y se reparan.",
    stack: ["TypeScript", "Phaser", "Vite", "Gemini API"],
    year: 2026,
    href: "https://github.com/sjaquer/gamejamdevjs-2026",
  },
  {
    name: "TaskZenith",
    description:
      "Espacio de trabajo modular con widgets arrastrables, persistencia en Firestore y temporizador Pomodoro.",
    stack: ["React", "TypeScript", "Firestore", "dnd-kit"],
    year: 2025,
    href: "https://github.com/sjaquer/TaskZenith",
  },
  {
    name: "Secret Love",
    description:
      "Micrositio de regalo: cuenta regresiva, códigos que desbloquean páginas y una historia generada con IA sobre un fondo de acuario animado.",
    stack: ["Next.js", "Tailwind CSS", "Genkit"],
    year: 2025,
    href: "https://github.com/sjaquer/secretlove",
  },
];
