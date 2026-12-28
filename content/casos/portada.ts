/** Textos de la portada editorial para los tres casos destacados (cifras: content/casos/index.ts). */
export interface FlowStep {
  role: string;
  title: string;
  detail: string;
  highlight?: boolean;
}

export interface ChapterContent {
  /** Composición del capítulo en la portada (03-DESIGN.md §14.1). */
  layout: "wide" | "phones" | "split";
  /** Etiqueta corta en la tira de impacto. */
  org: string;
  /** Contraste en una línea, para la tira de impacto. */
  comparison: string;
  /** Qué cambió, en pocas palabras, para el índice. */
  change: string;
  before: string;
  after: string;
  caption: string;
  /** Tamaño real de la captura, para mostrarla sin recortes. */
  figure: {
    width: number;
    height: number;
    /** Zona 4:5 que se ve en celular, en píxeles de la captura. Sin ella, se ve completa. */
    crop?: { x: number; y: number; width: number };
  };
  flowLabel: string;
  steps: readonly FlowStep[];
}

export const portada: Record<string, ChapterContent> = {
  "bolsa-de-trabajo-wiener": {
    layout: "wide",
    org: "U. Norbert Wiener · Empleabilidad",
    comparison: "3 plataformas externas → 1 propia",
    change: "De 3 plataformas a 1",
    before: "3 herramientas desconectadas",
    after: "1 plataforma institucional propia",
    caption:
      "Bolsa laboral con ofertas activas, pestañas de prácticas y empleo, y filtros por carrera.",
    figure: { width: 1600, height: 1000, crop: { x: 128, y: 80, width: 500 } },
    flowLabel: "Arquitectura y flujo en producción",
    steps: [
      {
        role: "Cliente",
        title: "Usuarios (5 roles)",
        detail: "Alumnos, egresados, empresas y administradores en un solo acceso.",
      },
      {
        role: "Servidor",
        title: "Next.js",
        detail: "Autorización en cada acción, validación con Zod e interruptores por módulo.",
        highlight: true,
      },
      {
        role: "Terceros",
        title: "Microsoft Entra ID",
        detail: "Ingreso institucional con un solo inicio de sesión.",
      },
      {
        role: "Datos",
        title: "PostgreSQL y Auth",
        detail: "Identidad propia, copias del CV y auditoría.",
      },
    ],
  },
  "pedidos-big-jack": {
    layout: "phones",
    org: "Big Jack Burgers · Pedidos",
    comparison: "Pedido copiado del chat → orden directa",
    change: "Del chat a cocina, sin digitar",
    before: "Leer y digitar cada pedido desde WhatsApp",
    after: "La orden entra directo, por código de producto",
    caption: "Carta móvil pensada para el pulgar: versión, bebida sugerida y resumen en 3 toques.",
    figure: { width: 1800, height: 1017 },
    flowLabel: "Arquitectura y flujo en producción",
    steps: [
      {
        role: "Canales",
        title: "Carta y bot de WhatsApp",
        detail: "La web y el chat producen el mismo formato de pedido.",
      },
      {
        role: "Integración",
        title: "Un solo webhook",
        detail: "Contrato por producto, sin pedidos duplicados.",
        highlight: true,
      },
      {
        role: "Operación",
        title: "Panel de cocina",
        detail: "Cola en tiempo real para salón, web y WhatsApp.",
      },
      {
        role: "Control",
        title: "Inventario y precios",
        detail: "El total se calcula en el servidor y descuenta por receta.",
      },
    ],
  },
  "difusion-correo-wiener": {
    layout: "split",
    org: "U. Norbert Wiener · Difusión",
    comparison: "Tandas manuales en Outlook → envío por lotes",
    change: "De tandas a mano a lotes (piloto)",
    before: "1–2 h de tandas manuales en Outlook",
    after: "Lotes automáticos con bajas aplicadas (piloto)",
    caption:
      "Directorio de estudiantes: los filtros visibles definen la audiencia de cada campaña. Datos simulados.",
    figure: { width: 1084, height: 718, crop: { x: 268, y: 96, width: 410 } },
    flowLabel: "Arquitectura y flujo en piloto (salida 2027)",
    steps: [
      {
        role: "Público",
        title: "Segmento del data warehouse",
        detail: "Base sincronizada que respeta las correcciones hechas a mano.",
      },
      {
        role: "Control",
        title: "Filtro de bajas",
        detail: "La exclusión (Ley 29733) se recalcula justo antes de enviar.",
        highlight: true,
      },
      {
        role: "Mensaje",
        title: "Plantillas",
        detail: "Variables personales e imágenes dentro del correo.",
      },
      {
        role: "Envío",
        title: "Lotes paralelos",
        detail: "Varias cuentas, cupo diario y reporte por destinatario.",
      },
    ],
  },
};

/** Orden de la tira de impacto: conteo verificable → estimado → piloto. */
export const impactOrder = [
  "bolsa-de-trabajo-wiener",
  "pedidos-big-jack",
  "difusion-correo-wiener",
] as const;
