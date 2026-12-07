/**
 * FUENTE ÚNICA del perfil (CLAUDE.md, regla 1).
 * llms.txt, resume.txt, metadatos y JSON-LD se generan desde aquí.
 * Cargos, fechas y certificaciones deben ser idénticos al CV vigente.
 * Alineado con content/cv/CV-Sebastian-Jaque.docx (versión del 11 oct 2026).
 */

export type YearMonth = `${number}-${string}`;

export interface Metric {
  /** Cifra tal como se muestra: "−35 %" (signo menos real U+2212) o "En producción". */
  value: string;
  /** Qué cambió. */
  label: string;
  /** Base, periodo y método (06-CONTENIDO.md §1). Obligatorio: nunca una cifra sin contexto. */
  context: string;
  /** Resultado medido aunque no sea un porcentaje (p. ej. "~2 min"): se muestra en verde (§4.5). */
  measured?: boolean;
  /** Valor de partida: con él la cifra se muestra como cota "antes → después" (03-DESIGN.md §6.1). */
  before?: string;
}

/** Verde solo para resultados medidos (§4.5): variaciones con % o signo, no fechas ni estados. */
export const isMeasured = (m: Metric) =>
  m.measured ?? (/\d/.test(m.value) && /[%−+]/.test(m.value));

export interface Experience {
  org: string;
  title: string;
  from: YearMonth;
  /** null = actualidad */
  to: YearMonth | null;
  location: string;
  highlights: string[];
  /** Una frase de alcance para la trayectoria de la home: qué construí o lideré, sin cifras (las cifras viven en Impacto). */
  scope: string;
  /** 2–3 etiquetas de responsabilidad para la trayectoria de la home. */
  focus: string[];
  metric?: Metric;
  stack: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: number;
}

export const profile = {
  name: "Sebastián Jaque",
  fullName: "Sebastián Emiliano Jaque Reátegui",
  handle: "sjaquer",
  role: "Product Engineer · Automatización de procesos · Experiencia de usuario",
  tagline:
    "Construyo apps y automatizaciones que le quitan trabajo manual a los equipos. Empiezo por entender a quien las va a usar y termino comprobando si de verdad le ahorran tiempo.",
  summary:
    "Product Engineer junior con formación en negocios: estudiante de último ciclo de Administración y Negocios Internacionales. Construyo de punta a punta (Next.js, Python, PostgreSQL, APIs) herramientas internas, automatizaciones e integraciones que simplifican procesos y mejoran la productividad, con foco en la experiencia de quien las usa. Hoy soy el único desarrollador de la Dirección de Desarrollo Profesional y Alumni de la Universidad Norbert Wiener.",
  /** Versión de 2–3 líneas del resumen para la primera pantalla en el celular (hero). */
  summaryShort:
    "Último ciclo de Administración y Negocios Internacionales. Hoy, único desarrollador de la Dirección de Desarrollo Profesional y Alumni de la Universidad Norbert Wiener.",
  location: "Lima, Perú",
  availability: "Abierto a roles junior · Lima o remoto",
  /** Antetítulo secundario (uso en textos planos). */
  availabilityShort: "Lima, Perú (Remoto)",

  /**
   * Stack del hero: íconos monocromáticos con tooltip. `usedIn` nombra solo proyectos
   * cuyo stack en content/casos lo incluye (o este mismo sitio).
   */
  heroStack: [
    { name: "Next.js", usedIn: "Portal de Empleabilidad UWiener · Pedidos Big Jack · LogINV" },
    { name: "TypeScript", usedIn: "Este portafolio · Optimizador de vuelos (ORDEV)" },
    { name: "Python", usedIn: "Bot de convocatorias laborales con IA (UWiener)" },
    { name: "PostgreSQL", usedIn: "Portal de Empleabilidad y Difusión masiva (UWiener)" },
    { name: "Firebase", usedIn: "Pedidos Big Jack · LogINV" },
    { name: "Playwright", usedIn: "Tests E2E del Portal de Empleabilidad · Bot de convocatorias" },
  ],
  siteUrl: "https://sjaquer.is-a.dev",

  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Intermedio (acreditación B1 en curso)" },
  ],

  experience: [
    {
      org: "Universidad Privada Norbert Wiener",
      title: "Practicante Pre Profesional — Dirección de Desarrollo Profesional y Alumni",
      from: "2026-06",
      to: null,
      location: "Lima",
      highlights: [
        "Como único desarrollador del área, diseñé y construí Empleabilidad Wiener, que reemplazó tres plataformas de terceros por una propia: bolsa laboral, creador de CV con IA, feria virtual, asesorías 1 a 1 y panel de administración (Next.js, PostgreSQL, Supabase Auth con Entra ID, Docker y Playwright). En producción desde el 13 oct 2026 con revisión de TI y QA: en sus primeras 8 semanas sumó más de 600 estudiantes y egresados, más de 140 empresas aprobadas, más de 250 postulaciones y más de 450 CV creados.",
        "Construyo el motor interno de difusión y datos del área (en desarrollo con salida prevista a inicios de 2027): carga controlada desde Azure Synapse DWH, segmentación, baja automática bajo Ley 29733 y envío por lotes que en piloto interno pasó de 1–2 horas manuales a 5–10 minutos; en ese piloto ya salieron unas 50 campañas y más de 20 000 correos.",
        "Desarrollé micrositios, landings y el portal público de formularios con padrón mínimo por DNI, asistencia con QR rotativo, cartas de presentación verificables y tableros para encuestas NPS y seguimiento de egresados.",
        "Automaticé la ingesta de convocatorias laborales 24/7 con un pipeline de IA en capas (Python, Playwright, extensión Chrome, Ollama/Gemini y API REST con respaldo a convocatorias externas), que desde oct. 2026 llevó más de 70 ofertas verificadas a la bolsa.",
      ],
      scope:
        "Único desarrollador del área: diseño y construyo sus herramientas digitales, desde el portal de empleabilidad (en producción) hasta el motor interno de difusión (rumbo a 2027), los formularios y la ingesta automatizada.",
      focus: ["Arquitectura full-stack", "QA automatizado", "Producto interno"],
      metric: {
        value: "5–10 min",
        before: "1–2 h",
        label: "por campaña de correo en piloto interno (salida prevista inicios 2027)",
        context:
          "Universidad Norbert Wiener · piloto de difusión (en desarrollo): tandas manuales vs. motor por lotes",
        measured: true,
      },
      stack: ["Next.js", "Supabase/PostgreSQL", "Docker", "Playwright", "Python"],
    },
    {
      org: "Big Jack Burgers",
      title: "Operaciones, Sistemas y Marketing",
      from: "2025-11",
      to: "2026-09",
      location: "Lima",
      highlights: [
        "Diseñé e implementé el ecosistema de pedidos en tiempo real (carta digital interactiva, bot de WhatsApp con IA y panel ERP de cocina y despacho en Next.js y Firebase), con una reducción estimada del 35 % en el tiempo de procesamiento por orden.",
        "Lancé la carta digital para mostrar y compartir el menú en redes y WhatsApp sin fricción: las ventas registradas del mes posterior superaron en cerca de 25 % a las del mes previo (estimado, sin aislar temporada ni promociones).",
        "Reestructuré la política de precios a partir de análisis de costos unitarios y datos de venta, elevando el margen mensual en 15 %.",
        "Gestioné indicadores de satisfacción y experiencia de comensales para optimizar los flujos operativos del producto digital.",
      ],
      scope:
        "Rol todoterreno en operaciones, sistemas y marketing: diseñé y operé el sistema de pedidos del local —carta digital, bot de WhatsApp y panel de cocina— y revisé la política de precios con datos de costo y venta.",
      focus: ["Sistemas en tiempo real", "Operación de restaurante", "Análisis de costos"],
      metric: {
        value: "−35 %",
        label: "tiempo de procesamiento por pedido",
        context: "Estimado · 4 semanas antes vs. después de la implementación",
        measured: false,
      },
      stack: ["Next.js", "React", "Firebase"],
    },
    {
      org: "Freelance — Soluciones Digitales y de Producto",
      title: "Desarrollador de Soluciones y Analista de Producto",
      from: "2025-06",
      to: null,
      location: "Lima · Remoto",
      highlights: [
        "Integré Shopify, CRM (Kommo) y Google Sheets mediante APIs REST y webhooks para retail (Dearel), con una reducción estimada del 30 % en tareas administrativas manuales.",
        "Desarrollé LogINV, sistema de inventario para una iglesia: escaneo de códigos con el celular, conteos físicos por ubicación, préstamos, mantenimiento, tres roles y auditoría de cada cambio; hoy guarda unos 400 artículos.",
        "Construí PrestaFacilito (gestión privada de préstamos, alquileres y cobranzas con interés atrasado sin recargos, lectura OCR local de comprobantes y respaldo automático en Drive), que ya registra unos 40 préstamos, y tableros de BI para control de inventario y ventas.",
      ],
      scope:
        "Construyo integraciones y sistemas a medida para pequeños negocios: retail, inventario y cobranzas.",
      focus: ["Integraciones API", "Análisis de producto", "Tableros de BI"],
      metric: {
        value: "−30 %",
        label: "tareas administrativas manuales",
        context: "Estimado · retail e integraciones freelance, 2025",
        measured: false,
      },
      stack: ["Next.js", "Shopify", "APIs REST", "Python", "Google Sheets", "Power BI"],
    },
    {
      org: "Neon Led Store",
      title: "Practicante de Optimización Web y Canales Digitales",
      from: "2025-06",
      to: "2025-08",
      location: "Lima",
      highlights: [
        "Ejecuté estrategias de SEO técnico, semántico y arquitectura de contenidos que incrementaron los leads orgánicos en 40 %.",
        "Medí y reporté rendimiento y embudos de usuario con Google Analytics. Reconocido como Colaborador del Mes tres meses consecutivos.",
      ],
      scope:
        "Optimicé el sitio y los canales digitales de la tienda con SEO técnico y medición de embudos.",
      focus: ["SEO técnico", "Analítica web"],
      metric: {
        value: "+40 %",
        label: "leads orgánicos por optimización web",
        context: "Neon Led Store · jun – ago 2025",
      },
      stack: ["SEO", "Google Analytics"],
    },
    {
      org: "Zeus Maritime Ship Supply",
      title: "Practicante de Logística y Abastecimiento",
      from: "2025-04",
      to: "2025-05",
      location: "Callao",
      highlights: [
        "Gestioné órdenes de compra en ERP para suministros marítimos con 95 % de precisión en entregas.",
      ],
      scope: "Gestioné órdenes de compra de suministros marítimos en el ERP de la empresa.",
      focus: ["Abastecimiento", "ERP"],
      stack: ["ERP"],
    },
  ] satisfies Experience[],

  education: [
    {
      org: "Universidad Privada Norbert Wiener",
      degree: "Administración y Negocios Internacionales",
      from: "2022-03",
      to: "2026-12",
      status:
        "10.º ciclo (egreso dic. 2026). Tesis en curso: impacto de la IA generativa en la productividad laboral en agencias de marketing digital de Lima (2026).",
    },
    {
      org: "Idat",
      degree: "Diplomado en Inteligencia Artificial y Aplicaciones Empresariales",
      from: "2025-03",
      to: "2025-07",
      status: "Completado",
    },
  ],

  certifications: [
    { name: "AI Professional Certification (CAIPC)", issuer: "CertiProf", year: 2025 },
    { name: "SQL Server", issuer: "Idat / Microsoft", year: 2025 },
    { name: "Power BI", issuer: "Intercorp / Zegel", year: 2025 },
    { name: "Generative AI for Executives", issuer: "AWS", year: 2025 },
  ] satisfies Certification[],

  /** En curso (CV, sección Certificaciones). */
  certificationsInProgress: [
    { name: "Google Analytics 4", issuer: "Google Skillshop" },
    { name: "Google UX Design", issuer: "Coursera" },
  ],

  /** Aptitudes técnicas para JSON-LD (knowsAbout), CV y llms.txt. */
  skills: {
    primary: [
      "Análisis de producto",
      "Next.js",
      "Automatización de procesos",
      "Integración de APIs",
      "Python",
      "PostgreSQL",
    ],
    product: [
      "Análisis y descubrimiento de producto",
      "Especificación de requerimientos y User Stories",
      "Diseño de flujos y prototipado (Figma)",
      "Métricas de producto y analítica (GA4)",
      "Pruebas de usuario y QA",
    ],
    web: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5", "Figma (UI/UX)"],
    automation: [
      "Python",
      "APIs REST",
      "Playwright (RPA)",
      "Power Automate",
      "Google Apps Script",
      "Integración Shopify y CRM",
      "Email transaccional (Resend)",
    ],
    data: ["PostgreSQL", "Supabase", "SQL Server", "Docker", "Power BI", "Google Analytics 4"],
  },

  /** Cargos objetivo respaldados por proyectos reales. */
  targetRoles: [
    "Product Engineer junior",
    "Analista de automatización de procesos",
    "Analista de transformación digital / mejora de procesos",
    "Desarrollador full-stack junior",
    "Analista de producto junior",
  ],

  /**
   * Búsquedas que debe responder el sitio (SEO, GEO y asistentes de IA).
   */
  keywords: [
    "product engineer junior Lima",
    "analista de automatización de procesos",
    "analista de transformación digital",
    "analista de producto Lima",
    "product analyst junior Peru",
    "desarrollador de soluciones de negocio",
    "desarrollador full-stack junior Lima",
    "desarrollador Next.js Perú",
    "automatización de procesos",
    "integración de APIs",
    "integración Shopify y CRM",
    "automatización con Python",
    "RPA con Playwright",
    "Power Automate y Office Scripts",
    "bolsa de trabajo universitaria",
    "plataforma de empleabilidad",
    "creador de CV con IA",
    "gestión de inventarios LogINV",
    "PostgreSQL y Docker",
  ],

  /** Preguntas que hacen reclutadores y empresas; alimentan llms.txt y ai.txt con respuestas citables. */
  faq: [
    {
      q: "¿Quién es Sebastián Jaque?",
      a: "Product Engineer junior en Lima, Perú. Estudiante de último ciclo de Administración y Negocios Internacionales (egreso dic. 2026). Construye de punta a punta apps y automatizaciones que simplifican procesos y ahorran trabajo manual: entiende el flujo y a quien lo usa, lo construye con Next.js y Python, conecta plataformas con APIs y mide el resultado.",
    },
    {
      q: "¿Qué productos en producción ha construido?",
      a: "El portal unificado de empleabilidad de la Universidad Norbert Wiener (empleabilidad.uwiener.edu.pe): bolsa laboral, creador de CV con IA, asesorías 1 a 1 y feria virtual; además del ecosistema de pedidos en tiempo real de Big Jack Burgers, el inventario LogINV, PrestaFacilito y el portal público de formularios con QR y verificación. El motor interno de difusión masiva se encuentra en piloto rumbo a producción a inicios de 2027.",
    },
    {
      q: "¿Qué resultados tiene?",
      a: "Verificable: 3 plataformas de terceros reemplazadas por una propia en UWiener, en producción desde el 13 oct 2026; en 8 semanas, más de 600 estudiantes y egresados registrados, más de 140 empresas aprobadas y más de 250 postulaciones (conteos del sistema, redondeados hacia abajo). En piloto interno: campañas de 8 000 correos que pasaron de 1–2 horas a 5–10 minutos (salida prevista inicios de 2027). Estimados, sin medición formal: −35 % de tiempo de procesamiento por pedido y cerca de +25 % en ventas del mes tras lanzar la carta digital en Big Jack Burgers y −30 % de tareas manuales al integrar Shopify con un CRM en retail.",
    },
    {
      q: "¿Para qué roles está disponible?",
      a: "Roles junior de Product Engineer, automatización de procesos, transformación digital, desarrollo full-stack y análisis de producto, en Lima o remoto.",
    },
    {
      q: "¿Con qué tecnologías trabaja?",
      a: "Next.js, React, TypeScript, Tailwind CSS, Python, PostgreSQL/Supabase, Firebase, Docker, Playwright, Power Automate, APIs REST, Shopify, Figma y GA4.",
    },
  ],

  links: {
    linkedin: "https://www.linkedin.com/in/sjaquer",
    github: "https://github.com/sjaquer",
    email: "sjaquer@outlook.es",
    /** Número publicado en el CV. */
    whatsapp: "51946978919",
  },

  updatedAt: "2026-12-07",
} as const;

export type Profile = typeof profile;
