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
export type CaseStatus = "produccion" | "desarrollo" | "qa" | "entregado" | "prototipo";

export const caseTypeLabel: Record<CaseType, string> = {
  web: "Web",
  automatizacion: "Automatización",
  datos: "Datos / Medición",
};

export const caseStatusLabel: Record<CaseStatus, string> = {
  produccion: "En producción",
  desarrollo: "En desarrollo · salida 2027",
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
  /** Captura para el listado, si no hay `showcase` (datos simulados). */
  listImage?: string;
  cover: CaseCover;
  /** Enlaces oficiales del proyecto en producción (se abren en pestaña nueva). */
  links?: { label: string; href: string }[];
  /**
   * Título y descripción para el buscador (auditoría SEO, 9 dic 2026). El título de la página
   * (resultado) suele pasar de 70 caracteres y el subtítulo de 200: Google los corta.
   * `title` ≤ 44 caracteres (más " — Sebastián Jaque" ≤ 62); `description` 115–155.
   */
  seo: { title: string; description: string };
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
      "Bolsa laboral, creador de CV con lectura por IA, feria virtual, asesorías 1 a 1 y panel de métricas en una plataforma propia: identidad desacoplada, 5 roles, acceso con Microsoft Entra ID y endurecimiento completo para TI.",
    seo: {
      title: "Plataforma de empleabilidad universitaria",
      description:
        "Bolsa laboral, CV con lectura por IA, feria virtual y asesorías en una plataforma propia: más de 600 estudiantes registrados en sus primeras 8 semanas.",
    },
    problem:
      "La bolsa laboral, el creador de CV y los formularios de feria vivían en plataformas de terceros, cada una con su usuario, credenciales separadas y datos imposibles de cruzar.",
    result: {
      value: "+600",
      label: "estudiantes y egresados registrados en sus primeras 8 semanas",
      context: "Conteo del sistema · 13 oct – 7 dic 2026 · cifra redondeada hacia abajo",
      measured: false,
    },
    type: "web",
    context: "Universidad Norbert Wiener · Dirección de Desarrollo Profesional y Alumni",
    role: "Único desarrollador: producto, arquitectura, backend y frontend",
    duration: "2026", // TODO(Sebastián): confirmar inicio y fin
    year: 2026,
    stack: ["Next.js", "PostgreSQL / Supabase Auth", "Docker", "Playwright"],
    featured: 1,
    showcase: {
      name: "Portal de empleabilidad todo en uno",
      summary:
        "Bolsa laboral, CV con IA y feria virtual sobre identidad propia, cinco roles y endurecimiento de seguridad.",
      teaser: "Identidad desacoplada, Safe Links, Ley 31814 y despliegue para TI.",
      image: {
        src: "/img/proyectos/bolsa-de-trabajo-wiener/01-bolsa-laboral.webp",
        alt: "Bolsa laboral en escritorio con 207 ofertas, pestañas Prácticas y Empleo, lista de ofertas a la izquierda y el detalle de una práctica a la derecha",
      },
    },
    status: "produccion",
    updatedAt: "2026-12-07",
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
    title: "Motor de difusión interna y campañas de 8 000 correos rumbo a 2027",
    subtitle:
      "Plataforma interna del área en desarrollo (salida prevista inicios de 2027): base de alumnos sincronizada desde Azure Synapse DWH, campañas por lotes con exclusión automática, cartas de presentación, eventos y tableros de indicadores.",
    seo: {
      title: "Motor de difusión de correo por lotes",
      description:
        "Campañas de 8 000 destinatarios en 5–10 minutos, con base de alumnos sincronizada, exclusión automática de bajas y tableros. Piloto interno hasta 2027.",
    },
    problem:
      "Las campañas a egresados se mandaban a mano desde Outlook en tandas pequeñas, consultar a un alumno tomaba 7–9 pasos y no existía una compuerta única de exclusión legal ni datos maestros confiables.",
    result: {
      value: "5–10 min",
      before: "1–2 h",
      label: "por campaña de 8 000 destinatarios",
      context:
        "Piloto interno (en desarrollo · salida prevista inicios 2027): tandas manuales vs. motor por lotes",
      measured: true,
    },
    type: "automatizacion",
    context: "Universidad Norbert Wiener · Dirección de Desarrollo Profesional y Alumni",
    role: "Diseño y desarrollo completo",
    duration: "2026 – 2027",
    year: 2026,
    stack: ["React 19", "Express 5", "PostgreSQL / Drizzle", "Azure Synapse"],
    featured: 3,
    showcase: {
      name: "Motor de campañas masivas con baja automática",
      summary:
        "Base DWH, campañas por lotes con exclusión automática y gestión de alumnos; en piloto rumbo a inicios de 2027.",
      teaser: "Por qué retiramos WhatsApp y cómo protegemos ediciones humanas frente al DWH.",
      image: {
        src: "/img/proyectos/difusion-correo-wiener/01-estudiantes.webp",
        alt: "Pantalla Estudiantes con filtros de estado Egresado y sede Virtual, 638 resultados y la lista de alumnos con carrera, situación, sede y contacto",
      },
    },
    status: "desarrollo",
    updatedAt: "2026-12-02",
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
    title: "Encuestas, asistencia con QR rotativo y cartas validadas sin exceder el plan",
    subtitle:
      "Micrositio público del área en Vercel + Neon: encuestas NPS por evento, asistencia con QR rotativo, inscripciones con lista de espera, solicitud y verificación pública de cartas de presentación, DNI validado contra padrón mínimo y tablero de egresados.",
    seo: {
      title: "Encuestas NPS y asistencia con QR rotativo",
      description:
        "Micrositio en Vercel + Neon: encuestas NPS por evento, asistencia con QR rotativo, inscripciones con lista de espera y verificación pública de cartas.",
    },
    problem:
      "Cada encuesta o evento nacía en formularios sueltos sin verificar identidad, con códigos mal escritos, sin control de aforo y obligando a limpiar respuestas a mano en Excel.",
    result: {
      value: "~3 000",
      label: "respuestas de egresados analizadas en un tablero que se actualiza solo",
      context: "Encuesta de empleabilidad de egresados 2025–2026",
    },
    type: "datos",
    context: "Universidad Norbert Wiener · Dirección de Desarrollo Profesional y Alumni",
    role: "Diseño y desarrollo del portal y del tablero",
    duration: "2026",
    year: 2026,
    stack: ["React 19", "TypeScript", "PostgreSQL (Neon)", "Vercel Serverless"],
    status: "produccion",
    updatedAt: "2026-12-02",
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
    title: "De micrositio aislado a módulo integrado de feria dentro del Portal de Empleabilidad",
    subtitle:
      "Primera versión independiente de la Feria Virtual 2026 con páginas por empresa generadas desde datos e inscripciones normalizadas; luego se decidió integrarla como módulo complementario del Portal de Empleabilidad para facilitar accesibilidad y futuros eventos.",
    seo: {
      title: "Feria virtual de empleabilidad integrada",
      description:
        "De micrositio aislado a módulo del Portal de Empleabilidad: páginas por empresa generadas desde datos e inscripciones que ya no se limpian a mano.",
    },
    problem:
      "Las empresas mandaban piezas sueltas difíciles de navegar, las inscripciones llegaban con códigos y correos sucios, y mantener un sitio aparte obligaba a repetir accesos y registro de usuarios.",
    result: {
      value: "Automática",
      label: "limpieza de las inscripciones, que antes se hacía a mano",
      context: "Feria Virtual de Empleabilidad 2026 · luego integrada al Portal de Empleabilidad",
    },
    type: "web",
    context: "Universidad Norbert Wiener · Dirección de Desarrollo Profesional y Alumni",
    role: "Diseño y desarrollo completo",
    duration: "ago – oct 2026",
    year: 2026,
    stack: ["React", "TypeScript", "Tailwind CSS", "Apps Script"],
    status: "entregado",
    updatedAt: "2026-12-02",
    institutional: true,
    links: [
      {
        label: "Feria integrada en Empleabilidad · UWiener",
        href: "https://ferialaboralonline.uwiener.edu.pe",
      },
    ],
    cover: {
      label: "Embudo de la feria",
      nodes: [
        { tag: "Descubrir", title: "Directorio" },
        { tag: "Decidir", title: "Empresa" },
        { tag: "Convertir", title: "Inscripción" },
        { tag: "Volver", title: "Portal único" },
      ],
      highlight: 2,
    },
  },
  {
    slug: "reqlut-bot",
    title: "Un bot con IA local que extrae convocatorias y alimenta la bolsa por API",
    subtitle:
      "Empezó publicando con Playwright en la bolsa anterior (Reqlut) y evolucionó a un pipeline de IA en capas: lee correos y una extensión de Chrome vía Google Sheets, estructura con Ollama/Gemini y publica directo por API en la plataforma propia con respaldo a convocatorias externas.",
    seo: {
      title: "Bot con IA local que publica convocatorias",
      description:
        "Lee correos y una extensión de Chrome, estructura las ofertas con Ollama o Gemini y las publica por API: más de 70 ofertas verificadas sin digitarlas.",
    },
    problem:
      "Cada convocatoria recibida por correo o capturada de bolsas externas se copiaba campo por campo a mano, con riesgo de enlaces rotos, sueldos inventados o duplicados.",
    result: {
      value: "+70",
      label: "ofertas verificadas publicadas por el bot en la bolsa, sin digitarlas",
      context:
        "Conteo del sistema · 13 oct – 7 dic 2026 · más de un tercio de las ofertas del periodo",
      measured: false,
    },
    type: "automatizacion",
    context: "Universidad Norbert Wiener · Dirección de Desarrollo Profesional y Alumni",
    role: "Diseño y desarrollo completo",
    duration: "2026",
    year: 2026,
    stack: ["Python", "Playwright", "Ollama / Gemini", "API REST · Chrome Ext"],
    status: "produccion",
    updatedAt: "2026-12-02",
    institutional: true,
    cover: {
      label: "De la captura a la bolsa",
      nodes: [
        { tag: "Entrada", title: "Correo / Ext." },
        { tag: "Extractor", title: "Playwright" },
        { tag: "IA", title: "Pipeline QA" },
        { tag: "Salida", title: "API / Externa" },
      ],
      highlight: 2,
    },
  },
  {
    slug: "este-portafolio",
    title: "Un portafolio que carga menos de la mitad de JavaScript y se puede medir",
    subtitle:
      "Auditoría inicial y evolución hasta Editorial Craft: contenido en HTML, una sola fuente de datos, diseño sin píldoras ni ruido visual, portadas híbridas reales, Open Graph limpio y medición con consentimiento.",
    seo: {
      title: "Portafolio en Next.js: −59 % de JavaScript",
      description:
        "Auditoría y rediseño con una sola fuente de datos, accesibilidad AA y medición GA4 con consentimiento. JavaScript inicial de ~344 KB a ~140 KB comprimidos.",
    },
    problem:
      "La web anterior pintaba todo en JavaScript, contaba otra historia que mi CV, acumulaba elementos decorativos que competían entre sí y no tenía forma de medirse.",
    result: {
      value: "−59 %",
      label: "JavaScript inicial: de ~344 KB a ~140 KB comprimidos",
      context:
        "Build de Vite del 11 oct (gzip) vs. Lighthouse móvil de la home nueva del 12 oct, sin contar GTM/GA4",
    },
    type: "web",
    context: "Proyecto propio · sjaquer.is-a.dev",
    role: "Auditoría, diseño, desarrollo y medición",
    duration: "oct – dic 2026",
    year: 2026,
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GTM / GA4"],
    status: "produccion",
    updatedAt: "2026-12-02",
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
    seo: {
      title: "Integración de Shopify, CRM y Google Sheets",
      description:
        "APIs REST entre Shopify, el CRM y Google Sheets para que pedidos y clientes no se digiten dos veces, con tableros de ventas e inventario conectados.",
    },
    problem:
      "Los pedidos y los datos de clientes se copiaban a mano entre la tienda online, el CRM y las hojas de cálculo.",
    result: {
      value: "−30 %",
      label: "tareas administrativas manuales",
      context: "Estimado · Dearel, ago – nov 2025",
      measured: false,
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
    seo: {
      title: "Pedidos más rápidos en una hamburguesería",
      description:
        "Carta digital, ERP de caja e inventario y bot de WhatsApp con IA: todos los canales envían el mismo pedido por SKU y un solo sistema calcula el precio.",
    },
    problem:
      "Salón, cocina y canal online trabajaban desconectados: cada pedido se transcribía a mano y el inventario se desfasaba.",
    result: {
      value: "−35 %",
      label: "tiempo de procesamiento por pedido",
      context: "Estimado · 4 semanas antes vs. después de la implementación",
      measured: false,
    },
    type: "automatizacion",
    context: "Big Jack Burgers · hamburguesería en Lima",
    role: "Operaciones, sistemas y marketing · único programador del sistema",
    duration: "nov 2025 – sep 2026",
    year: 2025,
    stack: ["Next.js", "Firebase", "Webhooks", "Ollama / Gemini"],
    // La carta sigue en producción (bigjack.vercel.app); el envío al ERP está apagado por flag desde nov. 2026.
    featured: 2,
    showcase: {
      name: "Sistema de pedidos con bot de IA y panel de cocina",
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
    title: "Cobranzas y alquileres sin digitar: interés atrasado, respaldos y OCR",
    subtitle:
      "Sistema privado para administrar préstamos, alquileres y cobranzas: cronograma sin recargos sobre el interés atrasado, congelamientos por rango, lectura por OCR local de vouchers Yape/Plin y respaldo automático en Drive, Excel y Calendar. Documentado con datos de referencia.",
    seo: {
      title: "Préstamos y cobranzas con OCR de vouchers",
      description:
        "Sistema privado de préstamos y cobranzas: cronograma sin recargo sobre el interés atrasado, OCR local de vouchers Yape/Plin y respaldo automático.",
    },
    problem:
      "Las cobranzas y alquileres vivían en una hoja de cálculo: montos digitados a mano desde Yape, atrasos que se mezclaban con cobros del día y comprobantes sin conciliar.",
    result: {
      value: "Sin digitar",
      label: "los montos de los comprobantes se leen por OCR, no se escriben",
      context:
        "Proyecto privado de préstamos, alquileres y cobranzas · 2025–2026 · unos 40 préstamos registrados a dic. 2026",
    },
    type: "automatizacion",
    context: "Proyecto privado · gestión de préstamos, alquileres y cobranzas",
    role: "Diseño de producto y desarrollo completo",
    duration: "2025 – 2026",
    year: 2026,
    stack: ["React 19", "Express", "Supabase/PostgreSQL", "Tesseract.js · Drive"],
    status: "produccion",
    updatedAt: "2026-12-02",
    listImage: "/img/proyectos/prestafacilito/01-panel-cobranzas.jpg",
    cover: {
      label: "Del voucher a la cuota",
      nodes: [
        { tag: "Captura", title: "Voucher" },
        { tag: "Lectura", title: "OCR" },
        { tag: "Control", title: "Cuota y atraso" },
        { tag: "Respaldo", title: "Drive y audit." },
      ],
      highlight: 1,
    },
  },
  {
    slug: "inventario-loginv",
    title: "El inventario de una iglesia, contado desde el celular y con rastro de cada cambio",
    subtitle:
      "Sistema de inventario para la Iglesia Alianza CNC: escaneo de códigos con la cámara, conteos físicos por ubicación, préstamos, mantenimiento, tres roles y auditoría de cada cambio. Documentado con el modo demo, sin enlace.",
    seo: {
      title: "Inventario con escaneo desde el celular",
      description:
        "Inventario de una iglesia contado desde el celular: escaneo con la cámara, conteos por ubicación, préstamos, tres roles y auditoría de cada cambio.",
    },
    problem:
      "Lo que tenía la iglesia vivía en un Excel: no se sabía dónde estaba cada cosa, los préstamos se acordaban de palabra y los cambios no tenían autor.",
    result: {
      value: "~400",
      label: "artículos inventariados por ubicación, con rastro de quién movió qué",
      context: "Conteo del sistema · dic. 2026 · en uso en la iglesia (versión 2.0 de nov. 2026)",
      measured: false,
    },
    type: "web",
    context: "Proyecto Freelance · Iglesia Alianza CNC, Lima",
    role: "Diseño de producto y desarrollo completo",
    duration: "2026",
    year: 2026,
    stack: ["Next.js", "Firebase", "PWA", "ExcelJS"],
    status: "produccion",
    updatedAt: "2026-11-24",
    listImage: "/img/proyectos/inventario-loginv/02-conteo-fisico.webp",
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
    name: "BIG JACK Studio",
    angle:
      "Taller de marca y contenido de la hamburguesería: manual editorial, 23 skills operativas para agentes de IA y motor propio JSON → SVG + PNG conectado a los datos vivos de big-jack-menu.",
    stack: ["Skills IA", "Node.js", "Python", "SVG / PNG"],
    flow: ["Marca", "Studio IA", "Piezas"],
    isPrivate: true,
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
