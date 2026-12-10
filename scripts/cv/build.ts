/**
 * Genera el CV descargable desde la fuente única (content/profile.ts, 03-DESIGN.md §13.1):
 *  - public/cv/CV-Sebastian-Jaque.pdf  → diseño de marca, una columna, texto real (apto para ATS).
 *  - content/cv/CV-Sebastian-Jaque.docx → misma estructura en Word, para portales que lo piden.
 *
 * Uso: pnpm cv   (requiere Google Chrome y LibreOffice; Node ≥ 23 ejecuta TypeScript directo).
 *      pnpm cv:privado → copia para postular, con el objetivo, en privado/cv/ (fuera de git).
 * Las cifras van marcadas con **…** en profile.cv: en el PDF y el Word salen en negrita.
 * Fuentes estáticas a propósito: Chrome incrusta las variables como Type 3, que algunos ATS no leen.
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { profile } from "../../content/profile.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const privado = process.env.CV_PRIVADO === "1";
const out = {
  pdf: join(root, privado ? "privado/cv" : "public/cv", "CV-Sebastian-Jaque.pdf"),
  docx: join(root, privado ? "privado/cv" : "content/cv", "CV-Sebastian-Jaque.docx"),
};
mkdirSync(dirname(out.pdf), { recursive: true });
mkdirSync(dirname(out.docx), { recursive: true });
/** Perfil del CV: el objetivo («busco un rol…») solo si hay búsqueda abierta o es la copia privada. */
const summary =
  profile.openToWork || privado
    ? `${profile.cv.summary} ${profile.cv.objective}`
    : profile.cv.summary;

// ── Formato ────────────────────────────────────────────────────────────────
const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "set", "oct", "nov", "dic"];
const ym = (v: string) => {
  const [y, m] = v.split("-");
  const name = MONTHS[Number(m) - 1];
  return `${name[0].toUpperCase()}${name.slice(1)} ${y}`;
};
const range = (from: string, to: string | null) => `${ym(from)} – ${to ? ym(to) : "Actualidad"}`;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Escapa y convierte **cifra** en <strong>. */
const rich = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
/** UTM solo en el sitio propio (03-DESIGN.md §13.1). */
const withUtm = (url: string) =>
  url.startsWith(profile.siteUrl) ? `${url}/?utm_source=cv&utm_medium=pdf` : url;

const phone = `+${profile.links.whatsapp.slice(0, 2)} ${profile.links.whatsapp
  .slice(2)
  .replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3")}`;

const contact = [
  { text: profile.location },
  { text: phone, href: `tel:+${profile.links.whatsapp}` },
  { text: profile.links.email, href: `mailto:${profile.links.email}` },
  { text: bare(profile.siteUrl), href: withUtm(profile.siteUrl) },
  { text: bare(profile.links.linkedin), href: profile.links.linkedin },
];

const languages = profile.languages
  .map((l) => `${l.name} ${l.level[0].toLowerCase()}${l.level.slice(1)}`)
  .join(" · ");
const certs = profile.certifications.map((c) => `${c.name} — ${c.issuer} (${c.year})`);
const certsDoing = profile.certificationsInProgress.map((c) => `${c.name} — ${c.issuer}`);

// ── PDF: HTML con tipografías de marca ───────────────────────────────────────
const font = (pkg: string, file: string) =>
  pathToFileURL(join(root, "node_modules", pkg, "files", file)).href;

const C = { ink: "#0b0d12", body: "#374151", muted: "#6b7280", rule: "#e5e7eb", accent: "#1d4ed8" };

function pdfHtml() {
  const section = (title: string, body: string) =>
    `<section><h2>${esc(title)}</h2>${body}</section>`;
  const ul = (items: readonly string[]) =>
    `<ul>${items.map((i) => `<li>${rich(i)}</li>`).join("")}</ul>`;

  const projects = profile.cv.projects
    .map(
      (p) => `<article>
  <div class="row"><h3>${esc(p.name)} <span class="ctx">· ${esc(p.context)}</span></h3>${
    "url" in p && p.url ? `<a class="aside" href="${p.url}">${esc(bare(p.url))}</a>` : ""
  }</div>
  ${ul(p.bullets)}
  <p class="stack">${esc(p.stack)}</p>
</article>`,
    )
    .join("");

  const experience = profile.experience
    .map(
      (e) => `<article>
  <div class="row"><h3>${esc(e.org)} <span class="ctx">· ${esc(e.location)}</span></h3><span class="aside">${range(e.from, e.to)}</span></div>
  <p class="title">${esc(e.title)}</p>
  ${ul(profile.cv.experience[e.org] ?? [])}
</article>`,
    )
    .join("");

  const education = profile.education
    .map(
      (e) => `<article>
  <div class="row"><h3>${esc(e.org)}</h3><span class="aside">${range(e.from, e.to)}</span></div>
  <p class="title">${esc(e.degree)}</p>
  ${e.status !== "Completado" ? `<p>${esc(e.status)}</p>` : ""}
</article>`,
    )
    .join("");

  const publications = profile.publications
    .map(
      (p) => `<article>
  <div class="row"><h3>${esc(p.title)}</h3><span class="aside">${ym(p.date.slice(0, 7))}</span></div>
  <p>${esc(p.role)} · ${esc(p.journal)} · indexado en ${esc(p.indexedIn)} · <a href="${p.url}">doi.org/${esc(p.doi)}</a></p>
</article>`,
    )
    .join("");

  const skills = profile.cv.skills
    .map((s) => `<p><strong>${esc(s.group)}:</strong> ${esc(s.items)}</p>`)
    .concat(`<p><strong>Idiomas:</strong> ${esc(languages)}</p>`)
    .join("");

  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<title>CV — ${esc(profile.fullName)}</title>
<meta name="author" content="${esc(profile.fullName)}">
<meta name="description" content="${esc(profile.role)}">
<style>
@font-face{font-family:"Jakarta";font-weight:400;src:url(${font("@fontsource/plus-jakarta-sans", "plus-jakarta-sans-latin-400-normal.woff2")}) format("woff2")}
@font-face{font-family:"Jakarta";font-weight:600;src:url(${font("@fontsource/plus-jakarta-sans", "plus-jakarta-sans-latin-600-normal.woff2")}) format("woff2")}
@font-face{font-family:"Jakarta";font-weight:700;src:url(${font("@fontsource/plus-jakarta-sans", "plus-jakarta-sans-latin-700-normal.woff2")}) format("woff2")}
@font-face{font-family:"Plex";font-weight:500;src:url(${font("@fontsource/ibm-plex-mono", "ibm-plex-mono-latin-500-normal.woff2")}) format("woff2")}
@page{size:A4;margin:13mm 15mm 12mm}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:"Jakarta",sans-serif;font-size:8.6pt;line-height:1.4;color:${C.body};font-variant-ligatures:none;font-kerning:normal}
a{color:inherit;text-decoration:none}
strong{font-weight:600;color:${C.ink}}
header{padding-bottom:9pt;border-bottom:1.5pt solid ${C.accent};position:relative}
header::after{content:"";position:absolute;left:0;bottom:-4.5pt;width:1.5pt;height:7.5pt;background:${C.accent}}
h1{font-family:"Jakarta",sans-serif;font-weight:700;font-size:20pt;letter-spacing:-0.02em;line-height:1.1;color:${C.ink}}
.role{margin-top:3pt;font-weight:600;font-size:10.5pt;color:${C.accent}}
.contact{margin-top:5pt;font-size:8.4pt;color:${C.muted}}
.contact a{color:${C.body}}
.contact .sep{margin:0 4pt;color:#cbd5e1}
section{margin-top:10pt}
h2{display:flex;align-items:center;gap:6pt;font-family:"Plex",monospace;font-weight:500;font-size:7.6pt;letter-spacing:.14em;text-transform:uppercase;color:${C.accent};margin-bottom:5pt}
h2::after{content:"";flex:1;border-top:.6pt solid ${C.rule}}
article{margin-top:6pt;break-inside:avoid}
article:first-of-type{margin-top:0}
.row{display:flex;justify-content:space-between;align-items:baseline;gap:10pt}
h3{font-family:"Jakarta",sans-serif;font-weight:600;font-size:9.6pt;color:${C.ink}}
h3 .ctx{font-weight:400;font-size:8.6pt;color:${C.muted}}
.aside{flex:none;font-family:"Plex",monospace;font-size:7.6pt;color:${C.muted}}
a.aside{color:${C.accent}}
.title{font-weight:600;color:${C.body};margin-top:1pt}
ul{margin-top:2pt;padding-left:10pt}
li{margin-top:1.5pt}
li::marker{color:${C.accent}}
.stack{margin-top:2pt;font-family:"Plex",monospace;font-size:7.4pt;color:${C.muted}}
.summary{color:${C.body}}
.skills p+p,.certs p+p{margin-top:2pt}
</style></head>
<body>
<header>
  <h1>${esc(profile.fullName)}</h1>
  <p class="role">${esc(profile.role)}</p>
  <p class="contact">${contact
    .map((c) => (c.href ? `<a href="${c.href}">${esc(c.text)}</a>` : esc(c.text)))
    .join('<span class="sep">·</span>')}</p>
</header>
${section("Perfil", `<p class="summary">${rich(summary)}</p>`)}
${section("Proyectos destacados", projects)}
${section("Experiencia", experience)}
${section("Habilidades", `<div class="skills">${skills}</div>`)}
${section("Educación", education)}
${section("Publicaciones", publications)}
${section(
  "Certificaciones",
  `<div class="certs"><p>${esc(certs.join(" · "))}</p><p><strong>En curso:</strong> ${esc(certsDoing.join(" · "))}</p></div>`,
)}
</body></html>`;
}

// ── Word: misma estructura, sin dependencias de diseño ───────────────────────
function docxHtml() {
  const P = `font-family:Calibri;font-size:10pt;color:#374151;margin:0 0 2pt 0`;
  const H2 = `font-family:Calibri;font-size:10.5pt;font-weight:bold;color:${C.accent};text-transform:uppercase;letter-spacing:1pt;margin:10pt 0 3pt 0;padding:0;text-indent:0;border-bottom:1px solid ${C.rule}`;
  const H3 = `font-family:Calibri;font-size:10.5pt;font-weight:bold;color:${C.ink};margin:6pt 0 1pt 0;padding:0;text-indent:0`;
  const h2 = (t: string) => `<h2 style="${H2}">${esc(t)}</h2>`;
  const p = (html: string, extra = "") => `<p style="${P};${extra}">${html}</p>`;
  const ul = (items: readonly string[]) =>
    `<ul style="margin:0 0 2pt 14pt;padding:0">${items.map((i) => `<li style="${P}">${rich(i)}</li>`).join("")}</ul>`;

  const parts = [
    `<h1 style="font-family:Calibri;font-size:20pt;font-weight:bold;color:${C.ink};margin:0">${esc(profile.fullName)}</h1>`,
    p(`<b>${esc(profile.role)}</b>`, `color:${C.accent};font-size:11pt`),
    p(contact.map((c) => esc(c.text)).join(" · "), `color:${C.muted}`),
    h2("Perfil"),
    p(rich(summary)),
    h2("Proyectos destacados"),
    ...profile.cv.projects.flatMap((pr) => [
      `<h3 style="${H3}">${esc(pr.name)} <span style="font-weight:normal;color:${C.muted}">· ${esc(pr.context)}${"url" in pr && pr.url ? ` · ${esc(bare(pr.url))}` : ""}</span></h3>`,
      ul(pr.bullets),
      p(`Stack: ${esc(pr.stack)}`, `color:${C.muted};font-size:9pt`),
    ]),
    h2("Experiencia"),
    ...profile.experience.flatMap((e) => [
      `<h3 style="${H3}">${esc(e.org)} <span style="font-weight:normal;color:${C.muted}">· ${esc(e.location)} · ${range(e.from, e.to)}</span></h3>`,
      p(`<b>${esc(e.title)}</b>`),
      ul(profile.cv.experience[e.org] ?? []),
    ]),
    h2("Habilidades"),
    ...profile.cv.skills.map((s) => p(`<b>${esc(s.group)}:</b> ${esc(s.items)}`)),
    p(`<b>Idiomas:</b> ${esc(languages)}`),
    h2("Educación"),
    ...profile.education.flatMap((e) => [
      `<h3 style="${H3}">${esc(e.org)} <span style="font-weight:normal;color:${C.muted}">· ${range(e.from, e.to)}</span></h3>`,
      p(`<b>${esc(e.degree)}</b>`),
      e.status !== "Completado" ? p(esc(e.status)) : "",
    ]),
    h2("Publicaciones"),
    ...profile.publications.flatMap((pub) => [
      `<h3 style="${H3}">${esc(pub.title)}</h3>`,
      p(
        `${esc(pub.role)} · ${esc(pub.journal)} · indexado en ${esc(pub.indexedIn)} · ${ym(pub.date.slice(0, 7))} · doi.org/${esc(pub.doi)}`,
      ),
    ]),
    h2("Certificaciones"),
    p(esc(certs.join(" · "))),
    p(`<b>En curso:</b> ${esc(certsDoing.join(" · "))}`),
  ];
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>CV — ${esc(profile.fullName)}</title></head><body>${parts.join("\n")}</body></html>`;
}

// ── Salidas ──────────────────────────────────────────────────────────────────
const tmp = mkdtempSync(join(tmpdir(), "cv-"));
try {
  const pdfSrc = join(tmp, "cv.html");
  writeFileSync(pdfSrc, pdfHtml());
  const chrome = process.env.CHROME ?? "google-chrome-stable";
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=4000",
      `--print-to-pdf=${out.pdf}`,
      pathToFileURL(pdfSrc).href,
    ],
    { stdio: "ignore" },
  );
  console.log("✓", out.pdf.slice(root.length + 1));

  const docSrc = join(tmp, "CV-Sebastian-Jaque.html");
  writeFileSync(docSrc, docxHtml());
  execFileSync(
    "soffice",
    [
      `-env:UserInstallation=${pathToFileURL(join(tmp, "lo"))}`,
      "--headless",
      "--infilter=HTML (StarWriter)",
      "--convert-to",
      "docx:MS Word 2007 XML",
      "--outdir",
      tmp,
      docSrc,
    ],
    { stdio: "ignore" },
  );
  copyFileSync(join(tmp, "CV-Sebastian-Jaque.docx"), out.docx);
  console.log("✓", out.docx.slice(root.length + 1));
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
