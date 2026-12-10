import { profile } from "@/content/profile";
import { cvPdfPath } from "@/lib/cv-path";

/**
 * Correos del formulario de contacto (03-DESIGN.md §13.4): una columna de 600 px, una imagen de
 * cabecera generada en Flow (sin texto dentro), un título, un solo botón y firma. Tablas y estilos
 * en línea porque los clientes de correo no leen variables CSS.
 */

export type ContactReason = "empleo" | "proyecto" | "otro";

export interface ContactMessage {
  name: string;
  email: string;
  reason: ContactReason;
  message: string;
}

export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

const reasonLabel: Record<ContactReason, string> = {
  empleo: "Empleo",
  proyecto: "Proyecto",
  otro: "Otro",
};

// Mismos valores que app/tokens.css (tema claro).
const C = {
  bg: "#FAFAFB",
  surface: "#FFFFFF",
  border: "#E5E7EB",
  ink900: "#0B0D12",
  ink700: "#374151",
  ink500: "#6B7280",
  accent: "#2563EB",
};
const BODY = "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";
const DISPLAY = `'Plus Jakarta Sans', ${BODY}`;

const ASSET = `${profile.siteUrl}/brand/email`;
const host = new URL(profile.siteUrl).host;

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? name;

// ── Piezas ───────────────────────────────────────────────────────────────────
// Ritmo vertical en múltiplos de 8: 8 dentro de un grupo, 24 entre grupos, 32 antes de la firma.

const eyebrow = (text: string) =>
  `<p style="margin:0 0 8px;font-family:${BODY};font-size:12px;line-height:16px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:${C.ink500};">${esc(text)}</p>`;

const title = (text: string) =>
  `<h1 style="margin:0 0 16px;font-family:${DISPLAY};font-size:26px;line-height:32px;font-weight:600;letter-spacing:-0.02em;color:${C.ink900};">${esc(text)}</h1>`;

const paragraph = (html: string, margin = "0 0 24px") =>
  `<p style="margin:${margin};font-family:${BODY};font-size:16px;line-height:26px;color:${C.ink700};">${html}</p>`;

/** Mensaje citado: una línea a la izquierda, sin caja. */
const quote = (text: string) =>
  `<div style="margin:0 0 24px;padding:0 0 0 16px;border-left:2px solid ${C.border};font-family:${BODY};font-size:15px;line-height:24px;color:${C.ink900};white-space:pre-wrap;">${esc(text)}</div>`;

const link = (href: string, text: string, color: string = C.accent) =>
  `<a href="${href}" style="color:${color};text-decoration:underline;text-underline-offset:3px;">${esc(text)}</a>`;

/** Botón único por correo (§19.1). La celda con color lo mantiene visible en Outlook. */
const button = (href: string, text: string) =>
  `<table role="presentation" class="btn" cellpadding="0" cellspacing="0"><tr><td align="center" bgcolor="${C.accent}" style="border-radius:8px;">
  <a href="${href}" style="display:inline-block;padding:14px 24px;font-family:${BODY};font-size:15px;line-height:20px;font-weight:600;color:${C.surface};text-decoration:none;">${esc(text)}</a>
</td></tr></table>`;

const signature = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:32px;">
  <tr><td style="padding-top:24px;border-top:1px solid ${C.border};font-family:${BODY};">
    <p style="margin:0;font-family:${DISPLAY};font-size:15px;line-height:22px;font-weight:600;color:${C.ink900};">${esc(profile.name)}</p>
    <p style="margin:0;font-size:13px;line-height:20px;color:${C.ink500};">${esc(profile.role)}</p>
    <p style="margin:8px 0 0;font-size:13px;line-height:20px;">${link(profile.siteUrl, host)}&nbsp;&nbsp;·&nbsp;&nbsp;${link(profile.links.linkedin, "LinkedIn")}</p>
  </td></tr>
</table>`;

interface Layout {
  preheader: string;
  header: { file: "confirmacion" | "notificacion"; alt: string };
  body: string;
  footer: string;
}

function layout({ preheader, header, body, footer }: Layout) {
  return `<!doctype html>
<html lang="es-PE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(profile.name)}</title>
<style>
@font-face{font-family:'DM Sans';src:url('${ASSET}/dm-sans.woff2') format('woff2');font-weight:100 900}
@font-face{font-family:'Plus Jakarta Sans';src:url('${ASSET}/plus-jakarta.woff2') format('woff2');font-weight:200 800}
@media only screen and (max-width:480px){
  .wrap{padding:16px 8px!important}
  .content{padding:24px 20px!important}
  .btn,.btn a{width:100%!important;box-sizing:border-box}
}
</style>
</head>
<body style="margin:0;padding:0;background:${C.bg};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};">
  <tr><td align="center" class="wrap" style="padding:32px 16px;">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">
      <tr><td style="background:${C.surface};border:1px solid ${C.border};border-radius:12px;overflow:hidden;">
        <img src="${ASSET}/${header.file}.jpg" width="600" height="150" alt="${esc(header.alt)}" style="display:block;width:100%;height:auto;border:0;border-radius:11px 11px 0 0;background:${C.ink900};color:${C.surface};font-family:${BODY};font-size:14px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td class="content" style="padding:32px 40px 40px;">
          ${body}
        </td></tr></table>
      </td></tr>
      <tr><td style="padding:16px 8px 0;font-family:${BODY};font-size:12px;line-height:18px;color:${C.ink500};">
        ${footer}
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

// ── Correos ──────────────────────────────────────────────────────────────────

/** Aviso para mí: quién escribió, el mensaje y un botón para responder. */
export function notificationEmail(m: ContactMessage, receivedAt = new Date()): EmailContent {
  const reason = reasonLabel[m.reason];
  const when = receivedAt.toLocaleString("es-PE", {
    timeZone: "America/Lima",
    dateStyle: "long",
    timeStyle: "short",
  });
  const replyHref = `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent(`Re: tu mensaje en ${host}`)}`;

  const body = `
    ${eyebrow(`Nuevo mensaje · ${reason}`)}
    ${title(`${m.name} te escribió`)}
    ${paragraph(`${link(`mailto:${esc(m.email)}`, m.email)}<br><span style="color:${C.ink500};font-size:14px;">${esc(when)}</span>`)}
    ${quote(m.message)}
    ${button(replyHref, `Responder a ${firstName(m.name)}`)}`;

  return {
    subject: `[Web] ${reason} — ${m.name}`,
    html: layout({
      preheader: m.message.slice(0, 90),
      header: { file: "notificacion", alt: "Nuevo mensaje del formulario" },
      body,
      footer: `Formulario de ${link(`${profile.siteUrl}/contacto`, `${host}/contacto`, C.ink500)}. Si respondes a este correo, le escribes a ${esc(m.email)}.`,
    }),
    text: `Nuevo mensaje · ${reason}\n\n${m.name} <${m.email}>\n${when}\n\n${m.message}\n\n— Formulario de ${profile.siteUrl}/contacto`,
  };
}

/** Confirmación automática para quien escribe, con la copia exacta de su mensaje. */
export function confirmationEmail(m: ContactMessage): EmailContent {
  const name = firstName(m.name);
  const projects = `${profile.siteUrl}/proyectos?utm_source=email&utm_medium=confirmacion&utm_campaign=contacto`;
  const cv = `${profile.siteUrl}${cvPdfPath}`;
  // Con motivo «Empleo» el CV es la acción principal; en el resto, los proyectos.
  const [primary, secondary] =
    m.reason === "empleo"
      ? [
          { href: cv, text: "Descargar CV" },
          { href: projects, text: "Ver proyectos" },
        ]
      : [
          { href: projects, text: "Ver proyectos" },
          { href: cv, text: "Descargar CV" },
        ];

  const body = `
    ${eyebrow("Mensaje recibido")}
    ${title(`Gracias, ${name}`)}
    ${paragraph("Ya tengo tu mensaje. Te respondo en 1 a 2 días hábiles.")}
    ${quote(m.message)}
    ${paragraph("Mientras tanto, en mis proyectos cuento cada problema, lo que decidí y qué cambió.")}
    ${button(primary.href, primary.text)}
    ${paragraph(`${link(secondary.href, secondary.text)}`, "16px 0 0")}
    ${signature}`;

  return {
    subject: `Recibí tu mensaje — ${profile.name}`,
    html: layout({
      preheader: "Te respondo en 1 a 2 días hábiles. Aquí va una copia de lo que escribiste.",
      header: { file: "confirmacion", alt: profile.name },
      body,
      footer: `Recibes este correo porque escribiste en el formulario de ${link(`${profile.siteUrl}/contacto`, host, C.ink500)}. No es una lista de envíos. Si no ves mi respuesta, revisa la carpeta de spam. ${link(`${profile.siteUrl}/privacidad`, "Aviso de privacidad", C.ink500)}.`,
    }),
    text: `Gracias, ${name}.\n\nYa tengo tu mensaje. Te respondo en 1 a 2 días hábiles.\n\nLo que escribiste:\n${m.message}\n\n${primary.text}: ${primary.href}\n${secondary.text}: ${secondary.href}\n\nSi no ves mi respuesta, revisa la carpeta de spam.\n\n${profile.name}\n${profile.role}\n${profile.siteUrl}`,
  };
}
