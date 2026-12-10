/**
 * FUENTE ÚNICA del perfil (CLAUDE.md, regla 1).
 * llms.txt, resume.txt, metadatos y JSON-LD se generan desde aquí.
 * El CV descargable (PDF y Word) se genera desde aquí con `pnpm cv`: no se edita a mano.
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

export interface Publication {
  title: string;
  journal: string;
  /** Fecha de publicación (AAAA-MM-DD). */
  date: string;
  doi: string;
  url: string;
  role: string;
  indexedIn: string;
  summary: string;
  contribution: string;
}

export const profile = {
  name: "Sebastián Jaque",
  fullName: "Sebastián Emiliano Jaque Reátegui",
  handle: "sjaquer",
  role: "Product Engineer · Automatización de procesos · Experiencia de usuario",
  tagline:
    "Construyo apps y automatizaciones que le quitan trabajo manual a los equipos. Empiezo por entender a quien las va a usar y termino comprobando si de verdad le ahorran tiempo.",
  summary:
    "Product Engineer con formación en negocios: estudiante de último ciclo de Administración y Negocios Internacionales. Construyo de punta a punta (Next.js, Python, PostgreSQL, APIs) herramientas internas, automatizaciones e integraciones que simplifican procesos y mejoran la productividad, con foco en la experiencia de quien las usa. Hoy soy el único desarrollador de la Dirección de Desarrollo Profesional y Alumni de la Universidad Norbert Wiener.",
  /** Versión de 2–3 líneas del resumen para la primera pantalla en el celular (hero). */
  summaryShort:
    "Último ciclo de Administración y Negocios Internacionales. Hoy, único desarrollador de la Dirección de Desarrollo Profesional y Alumni de la Universidad Norbert Wiener.",
  location: "Lima, Perú",
  /**
   * ¿El sitio dice que busco empleo? En `false` (desde el 9 dic 2026, hasta nuevo aviso) no se
   * muestran la disponibilidad, los roles buscados, el objetivo del CV ni «Empleo» en el
   * formulario. Para reactivarlo: `true`, `pnpm cv` y desplegar.
   */
  openToWork: false as boolean,
  availability: "Abierto a nuevos roles · Lima o remoto",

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

  publications: [
    {
      title: "Adoption of generative artificial intelligence by university marketing students",
      journal: "Frontiers in Education",
      date: "2026-10-28",
      doi: "10.3389/feduc.2026.1892057",
      url: "https://doi.org/10.3389/feduc.2026.1892057",
      role: "Coautor",
      indexedIn: "Scopus",
      summary:
        "Encuesta a 310 estudiantes de marketing de Perú y Costa Rica sobre qué los lleva a usar IA generativa: el hábito es el factor principal.",
      contribution:
        "conceptualización, datos, análisis formal, investigación, validación y redacción.",
    },
  ] satisfies Publication[],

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
      "Descubrir el dolor con quien vive el proceso",
      "Mapeo y simplificación de procesos",
      "Comparar opciones antes de construir",
      "Iterar según el uso real",
      "Adaptar el producto a cada tipo de usuario",
    ],
    web: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5"],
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
    "Product Engineer",
    "Analista de automatización de procesos",
    "Analista de transformación digital / mejora de procesos",
    "Desarrollador full-stack",
    "Analista de producto",
  ],

  /**
   * Búsquedas que debe responder el sitio (SEO, GEO y asistentes de IA).
   */
  keywords: [
    "product engineer Lima",
    "analista de automatización de procesos",
    "analista de transformación digital",
    "analista de producto Lima",
    "product analyst Peru",
    "desarrollador de soluciones de negocio",
    "desarrollador full-stack Lima",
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
      a: "Product Engineer en Lima, Perú. Estudiante de último ciclo de Administración y Negocios Internacionales (egreso dic. 2026). Construye de punta a punta apps y automatizaciones que simplifican procesos y ahorran trabajo manual: entiende el flujo y a quien lo usa, lo construye con Next.js y Python, conecta plataformas con APIs y mide el resultado.",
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
      /** Solo se publica con `openToWork`. */
      jobSearch: true,
      a: "Roles de Product Engineer, automatización de procesos, transformación digital, desarrollo full-stack y análisis de producto, en Lima o remoto.",
    },
    {
      q: "¿Con qué tecnologías trabaja?",
      a: "Next.js, React, TypeScript, Tailwind CSS, Python, PostgreSQL/Supabase, Firebase, Docker, Playwright, Power Automate, APIs REST y Shopify.",
    },
  ],

  links: {
    linkedin: "https://www.linkedin.com/in/sjaquer",
    github: "https://github.com/sjaquer",
    email: "sjaquer@outlook.es",
    /** Número publicado en el CV. */
    whatsapp: "51946978919",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=61057519000",
  },

  /**
   * Textos propios del CV descargable (scripts/cv/build.ts → PDF y Word). Formato híbrido
   * orientado a proyectos (03-DESIGN.md §13.1): perfil → proyectos con cifras → experiencia.
   * Cargos, fechas, educación y certificaciones se toman de arriba; aquí solo va la redacción
   * condensada. Cifras redondeadas hacia abajo, con periodo y nivel de evidencia.
   */
  cv: {
    summary:
      "Product Engineer y desarrollador full stack con formación en negocios. Diseño, construyo y pongo en producción apps y automatizaciones que le quitan trabajo manual a los equipos, desde entender a quien las usa hasta medir si de verdad le ahorran tiempo. Como único desarrollador de la Dirección de Desarrollo Profesional y Alumni de la Universidad Norbert Wiener, lancé su plataforma de empleabilidad: **más de 600 usuarios en sus primeras 8 semanas**. Egreso de Administración y Negocios Internacionales en dic. 2026, bachiller en trámite.",
    /** Cierre del perfil del CV cuando `openToWork` o en la copia privada (`pnpm cv:privado`). */
    objective: "Busco un rol a tiempo completo en producto, desarrollo o automatización.",
    projects: [
      {
        name: "Empleabilidad Wiener",
        context: "Universidad Norbert Wiener · en producción desde oct. 2026",
        url: "https://empleabilidad.uwiener.edu.pe",
        bullets: [
          "Diseñé y construí solo la plataforma que reemplazó tres servicios de terceros: bolsa laboral, creador de CV con IA, feria virtual, asesorías 1 a 1 y panel de administración con 5 roles, acceso con Microsoft Entra ID y pruebas E2E.",
          "En sus primeras 8 semanas sumó **más de 600 estudiantes y egresados**, **más de 140 empresas aprobadas**, **más de 200 ofertas** y **más de 250 postulaciones**; **1 de cada 4 CV** se creó importando uno existente con IA.",
        ],
        stack: "Next.js · TypeScript · PostgreSQL · Supabase Auth · Docker · Playwright",
      },
      {
        name: "Motor de difusión por correo",
        context: "Universidad Norbert Wiener · piloto interno, salida prevista 2027",
        bullets: [
          "Segmentación desde el data warehouse institucional, baja automática bajo la Ley 29733 y envío por lotes con un plan que se revisa antes de disparar.",
          "Una campaña de 8 000 destinatarios pasó **de 1–2 horas manuales a 5–10 minutos**; en el piloto ya salieron **unas 50 campañas** y **más de 20 000 correos**.",
        ],
        stack: "React · Express · PostgreSQL · Drizzle · Azure Synapse",
      },
      {
        name: "Sistema de pedidos en tiempo real",
        context: "Big Jack Burgers · 2025–2026",
        url: "https://bigjack.vercel.app",
        bullets: [
          "Carta digital, bot de WhatsApp con IA y panel de cocina y despacho conectados al mismo flujo de pedido: reducción estimada **del 35 %** en el tiempo de procesamiento por orden.",
          "La carta, pensada para compartir el menú en redes y WhatsApp sin fricción, coincidió con cerca de **25 % más ventas** en el mes posterior a su lanzamiento (estimado).",
        ],
        stack: "Next.js · React · Firebase",
      },
    ],
    /** Viñetas condensadas por organización (mismo `org` que en `experience`). */
    experience: {
      "Universidad Privada Norbert Wiener": [
        "Único desarrollador del área: levanto requerimientos con el equipo, diseño los flujos, construyo, pruebo y despliego con revisión de TI y QA.",
        "Automaticé la ingesta de convocatorias laborales con un pipeline de IA (Python, Playwright, Ollama/Gemini) que verifica cada oferta antes de publicarla: **más de 70 ofertas** en la bolsa desde oct. 2026, sin digitarlas.",
        "Construí el portal público de formularios: validación por DNI contra un padrón mínimo, asistencia con QR rotativo y tablero de encuestas con **unas 3 000 respuestas** de egresados.",
      ],
      "Big Jack Burgers": [
        "Reestructuré la política de precios a partir de costos unitarios y datos de venta: el margen mensual **subió 15 %**.",
        "Diseñé y operé el sistema de pedidos del local (ver Proyectos) y seguí indicadores de satisfacción de comensales.",
      ],
      "Freelance — Soluciones Digitales y de Producto": [
        "Integré Shopify, un CRM (Kommo) y Google Sheets con APIs REST y webhooks para un retail (Dearel): reducción estimada **del 30 %** en tareas administrativas manuales.",
        "LogINV: inventario para una iglesia con escaneo desde el celular, conteos por ubicación, préstamos y auditoría de cada cambio; **unos 400 artículos** registrados.",
        "PrestaFacilito: gestión de préstamos y cobranzas con lectura OCR de comprobantes y respaldo automático en Drive; **unos 40 préstamos** registrados.",
      ],
      "Neon Led Store": [
        "SEO técnico y arquitectura de contenidos: los leads orgánicos **subieron 40 %** (jun. – ago. 2025). Colaborador del Mes tres meses seguidos.",
      ],
      "Zeus Maritime Ship Supply": [
        "Gestioné órdenes de compra de suministros marítimos en el ERP con **95 % de precisión** en entregas.",
      ],
    } as Record<string, string[]>,
    skills: [
      {
        group: "Producto",
        items:
          "Entender el dolor del usuario antes de construir, mapear y simplificar procesos, comparar opciones y ajustar en entregas cortas según lo que el usuario ve y usa",
      },
      {
        group: "Desarrollo",
        items: "Next.js, React, TypeScript, Node.js, Tailwind CSS, APIs REST y webhooks",
      },
      {
        group: "Datos e infraestructura",
        items: "PostgreSQL, Supabase, Firebase, SQL Server, Docker, Power BI",
      },
      {
        group: "Automatización e IA",
        items:
          "Python, Playwright (RPA), Power Automate, Google Apps Script, LLMs (Gemini, Ollama), Shopify y CRM",
      },
    ],
  },

  updatedAt: "2026-12-10",
} as const;

export type Profile = typeof profile;
