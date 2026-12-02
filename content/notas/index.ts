/**
 * Notas (blog + espacio LinkedIn, 06-CONTENIDO.md §5). La ficha vive aquí; el texto, en
 * content/notas/<slug>.mdx. La web es la versión canónica; LinkedIn, la distribución.
 */

export type Pillar = "construyendo" | "pymes" | "medicion" | "herramientas";

export const pillarLabel: Record<Pillar, string> = {
  construyendo: "Construyendo",
  pymes: "Automatización para PYMES",
  medicion: "Aprendiendo medición",
  herramientas: "Herramientas e IA",
};

export interface Note {
  slug: string;
  title: string;
  /** 140–160 caracteres: meta description y bajada. */
  description: string;
  /** Fecha de publicación (YYYY-MM-DD). */
  date: string;
  pillar: Pillar;
  /**
   * Imagen de portada (v4.2): ruta en /public, p. ej. "/img/notas/<slug>.webp".
   * Si falta, la cabecera usa el motivo gráfico del pilar. Prompts en docs/08-PROMPTS-IMAGENES.md.
   */
  cover?: string;
  /** Texto alternativo de la portada (obligatorio si hay `cover`). */
  coverAlt?: string;
  /** URL de la publicación en LinkedIn; se completa después de publicarla (06 §5.4, paso 5). */
  linkedinUrl?: string;
  draft?: boolean;
}

const allNotes: Note[] = [
  {
    slug: "loginv-conteo-fisico",
    title: "Contar el inventario de una iglesia sin papel (y sin perder el conteo a medias)",
    description:
      "Cuatro decisiones del conteo físico de LogINV: contar por ubicación, un toque por unidad, avance que no se pierde y ningún ajuste de stock sin su movimiento.",
    date: "2026-11-24",
    pillar: "construyendo",
    cover: "/img/proyectos/inventario-loginv/01-panel.webp",
    coverAlt:
      "Panel principal de LogINV con el resumen de inventario, alertas de stock y accesos de conteo físico.",
  },
  {
    slug: "optimizar-vuelos-cp-sat",
    title: "Planifiqué vuelos con un solver, no con reglas if/else",
    description:
      "ORDEV pasó de un algoritmo codicioso que había que parchear caso por caso a un modelo CP-SAT que declara peso, combustible y prioridad y no puede romperlos.",
    date: "2026-10-31",
    pillar: "construyendo",
    cover: "/img/notas/optimizar-vuelos-cp-sat.webp",
    coverAlt:
      "Grafo abstracto de nodos ortogonales sobre cuadrícula con la ruta óptima calculada por el solver.",
  },
  {
    slug: "leer-vouchers-yape-con-ocr",
    title: "Leer el monto de un voucher de Yape sin digitarlo (ni subirlo a un tercero)",
    description:
      "Por qué descarté la API de OCR en la nube y resolví la lectura de comprobantes con Tesseract.js en el navegador, imagen preparada y confirmación humana.",
    date: "2026-10-30",
    pillar: "herramientas",
    cover: "/img/proyectos/prestafacilito/03-vouchers-ocr.jpg",
    coverAlt:
      "Bandeja de comprobantes de pago de PrestaFacilito con lectura OCR y datos sensibles difuminados.",
  },
  {
    slug: "bot-whatsapp-a-pedido-estructurado",
    title: "De “una doble sin cebolla” a un pedido que entra solo a cocina",
    description:
      "Las palabras clave no aguantaron el lenguaje real. Así pasé el bot de Big Jack a un modelo con salida estructurada, validada contra la carta y confirmada.",
    date: "2026-10-29",
    pillar: "herramientas",
    cover: "/img/proyectos/pedidos-big-jack/01-pedido-en-tres-toques.webp",
    coverAlt:
      "Pantallas de la carta digital de Big Jack Burgers mostrando selección de hamburguesa, adicionales y resumen del pedido.",
  },
  {
    slug: "validacion-juicio-expertos-v-de-aiken",
    title: "Validación de instrumentos por juicio de expertos: V de Aiken sin transcribir nada",
    description:
      "Una web estática que genera el certificado firmado en PDF y un script en Python que lee esos PDF y calcula la V de Aiken. Con demo y código abiertos.",
    date: "2026-10-26",
    pillar: "construyendo",
    cover: "/img/notas/validacion-juicio-expertos-v-de-aiken.webp",
    coverAlt:
      "Fichas de evaluación con verificación convergiendo en un certificado con línea de firma.",
  },
  {
    slug: "excel-que-no-se-rompe",
    title: "Un Excel que no se rompe cuando alguien mueve una columna",
    description:
      "Cómo automaticé un reporte de convenios con Office Scripts y Power Automate leyendo columnas por su nombre, sin pedirle a nadie que deje de usar Excel.",
    date: "2026-10-13",
    pillar: "pymes",
    cover: "/img/notas/excel-que-no-se-rompe.webp",
    coverAlt:
      "Cuadrícula de hoja de cálculo con columnas leídas por nombre mediante etiquetas y reconexión limpia.",
  },
  {
    slug: "empleo-pertinente-reglas-ocde",
    title: "Medir si un egresado trabaja en lo que estudió: reglas OCDE en Python",
    description:
      "Convertí un criterio que dependía de quién leía cada encuesta en reglas explícitas: pertinencia horizontal y vertical, cargos ambiguos y rubro de empresa.",
    date: "2026-10-13",
    pillar: "construyendo",
    cover: "/img/proyectos/difusion-correo-wiener/04-dashboards.webp",
    coverAlt:
      "Tablero de indicadores de empleabilidad y análisis de encuestas de egresados.",
  },
  {
    slug: "robot-sunat-playwright",
    title: "Un robot para SUNAT con Playwright: lo que automaticé y lo que no",
    description:
      "Playwright sobre un portal con iframes y widgets difíciles: selectores que resisten cambios, validación de totales y dos pasos que dejé a una persona.",
    date: "2026-10-13",
    pillar: "pymes",
    cover: "/img/notas/robot-sunat-playwright.webp",
    coverAlt:
      "Flujo escalonado de automatización con un punto de control y verificación humana.",
  },
  {
    slug: "postgresql-vs-firestore",
    title: "PostgreSQL o Firestore: qué aprendí construyendo pedidos e inventario",
    description:
      "Por qué usé Firestore para comandas e inventario y PostgreSQL para permisos, exclusiones y análisis, y qué me costó cada elección en la práctica.",
    date: "2026-10-13",
    pillar: "construyendo",
    cover: "/img/notas/postgresql-vs-firestore.webp",
    coverAlt:
      "Diagrama comparativo con tablas relacionales enlazadas a la izquierda y documentos distribuidos a la derecha.",
  },
  {
    slug: "eventos-ga4-portafolio",
    title: "Mis primeros 9 eventos en GA4 y por qué los nombré así",
    description:
      "Cómo diseñé la medición de mi portafolio: eventos tipados, consentimiento por defecto denegado y el error de parámetros que encontré al probar en producción.",
    date: "2026-10-12",
    pillar: "medicion",
    cover: "/img/notas/eventos-ga4-portafolio.webp",
    coverAlt:
      "Esquema de eventos con chips conectados a un gráfico de barras y control de consentimiento.",
  },
  {
    slug: "validar-correos-antes-de-una-campana",
    title: "Validé 1 200 correos antes de una campaña: así se evita quemar una cuenta de envío",
    description:
      "Por qué verificar una base de correos antes de enviar protege la reputación de las cuentas, y cómo lo resolví con Python, registros MX y reintentos.",
    date: "2026-10-12",
    pillar: "construyendo",
    cover: "/img/proyectos/difusion-correo-wiener/02-monitor-de-campana.webp",
    coverAlt:
      "Monitor de envío por lotes del sistema de difusión institucional mostrando estado y avance de una campaña.",
  },
  {
    slug: "tres-tareas-para-automatizar",
    title: "3 tareas que una tienda pequeña puede automatizar este mes",
    description:
      "Pedidos que se copian a mano, inventario que se cuadra al cierre y datos que viven en tres lugares: tres automatizaciones simples que vi funcionar.",
    date: "2026-10-12",
    pillar: "pymes",
    cover: "/img/notas/tres-tareas-para-automatizar.webp",
    coverAlt:
      "Tres ciclos de tareas repetitivas simplificándose en flujos directos de una sola flecha.",
  },
  {
    slug: "por-que-redisene-mi-portafolio",
    title: "Por qué rediseñé mi portafolio empezando por una auditoría",
    description:
      "La versión anterior se veía bien, pero no la encontraban los buscadores y contaba otra historia que mi CV. Qué cambié, en qué orden y qué aprendí.",
    date: "2026-10-12",
    pillar: "construyendo",
    cover: "/img/notas/por-que-redisene-mi-portafolio.webp",
    coverAlt:
      "Comparativa antes y después con cuadrícula ordenada y cota de medición técnica.",
  },
];

const previewDrafts = process.env.NODE_ENV === "development";

/** Notas publicables, de la más reciente a la más antigua. */
export const notes = allNotes
  .filter((n) => previewDrafts || !n.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export function getNote(slug: string) {
  return notes.find((n) => n.slug === slug);
}
