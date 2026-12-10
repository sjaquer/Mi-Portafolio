// Genera los activos vectoriales de marca (03-DESIGN.md §3, §10.6, §13.7)
// con el texto convertido a contornos, para que no dependan de fuentes instaladas.
// Uso: pnpm brand  (después ejecuta render-png.sh para PNG/ICO)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import opentype from "opentype.js";

const require = createRequire(import.meta.url);
const font = (pkg, file) => {
  const b = readFileSync(require.resolve(`${pkg}/files/${file}`));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};

const jakarta600 = font("@fontsource/plus-jakarta-sans", "plus-jakarta-sans-latin-600-normal.woff");
const mono500 = font("@fontsource/ibm-plex-mono", "ibm-plex-mono-latin-500-normal.woff");

// Paleta v10.0 (app/tokens.css). El logo usa solo tinta, papel y cobalto (03-DESIGN.md §3.4).
const C = {
  papel: "#FAFAFB", // --color-bg (claro)
  tinta: "#0B0D12", // --color-ink-900 (claro)
  cobalto: "#2563EB", // --color-brand (claro): salida sobre fondo claro (4,95:1)
  cobaltoClaro: "#3B82F6", // --color-brand (oscuro): salida sobre tinta (5,28:1)
  // Avatar provisional (§10.6): tonos neutros del sitio.
  gris50: "#F3F4F6",
  gris300: "#CBD5E1",
};

const r = (n) => Math.round(n * 100) / 100;

/** Texto → path con tracking en em. Devuelve d y caja contenedora. */
function textPath(f, text, size, x, y, trackingEm = 0) {
  const scale = size / f.unitsPerEm;
  // charToGlyph evita el shaping GSUB (opentype.js no soporta todos los lookups de Inter).
  const glyphs = [...text].map((ch) => f.charToGlyph(ch));
  const parts = [];
  let cursor = x;
  glyphs.forEach((g, i) => {
    parts.push(g.getPath(cursor, y, size));
    cursor += g.advanceWidth * scale + trackingEm * size;
    if (glyphs[i + 1]) cursor += f.getKerningValue(g, glyphs[i + 1]) * scale;
  });
  const path = new opentype.Path();
  parts.forEach((p) => path.extend(p));
  const bb = path.getBoundingBox();
  return { d: path.toPathData(2), bb };
}

const out = (file, svg) => {
  mkdirSync(file.substring(0, file.lastIndexOf("/")), { recursive: true });
  writeFileSync(file, svg.trim() + "\n");
  console.log("✓", file);
};

// ── Símbolo «Convergencia» (§3.2, v9.0) ─────────────────────────────────────
// Generado en Google Flow y calcado a vector (trace-flow-icon.mjs → symbol-paths.json).
// `normal` para 33 px o más; `small` (trazo grueso) para favicon y 32 px o menos.
const SYMBOL = JSON.parse(readFileSync("scripts/brand/symbol-paths.json", "utf8"));

/** Grupo del símbolo (sin placa). `out` = color de la salida; mono = todo en `fg`. */
function symbolGroup(fg, out, { small = false, cls = true } = {}) {
  const v = small ? SYMBOL.small : SYMBOL.normal;
  const path = (p, color, name) =>
    `<path${cls ? ` class="${name}"` : ""} transform="${p.transform}" d="${p.d}" fill="${color}"/>`;
  return `<g>
    ${path(v.inputs, fg, "fg")}
    ${path(v.output, out, "out")}
  </g>`;
}

/** Ícono: placa redondeada + símbolo. */
function iconSvg(bg, fg, out, { small = false, label = true, extraStyle = "" } = {}) {
  const a11y = label ? ` role="img" aria-label="Sebastián Jaque"` : "";
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"${a11y}>${extraStyle}
  <rect class="bg" width="64" height="64" rx="${SYMBOL.radius}" fill="${bg}"/>
  ${symbolGroup(fg, out, { small })}
</svg>`;
}

// Archivos con el nombre histórico «monograma» para no romper rutas (OG, correos, Figma).
out("public/brand/logo/monograma.svg", iconSvg(C.tinta, C.papel, C.cobaltoClaro));
out("public/brand/logo/monograma-negativo.svg", iconSvg(C.papel, C.tinta, C.cobalto));
out("public/brand/logo/monograma-mono.svg", iconSvg(C.tinta, "#FFFFFF", "#FFFFFF"));
out(
  "public/brand/logo/monograma-simple.svg",
  iconSvg(C.tinta, C.papel, C.cobaltoClaro, { small: true }),
);
// Símbolo sin placa (sobre fondos planos con contraste suficiente).
out(
  "public/brand/logo/simbolo.svg",
  `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Sebastián Jaque">
  ${symbolGroup(C.tinta, C.cobalto)}
</svg>`,
);

// Favicon: placa tinta; en pestañas oscuras pasa a placa papel (versión negativa).
const darkStyle = `
  <style>@media (prefers-color-scheme: dark){.bg{fill:${C.papel}}.fg{fill:${C.tinta}}.out{fill:${C.cobalto}}}</style>`;
out(
  "public/favicon.svg",
  iconSvg(C.tinta, C.papel, C.cobaltoClaro, { small: true, extraStyle: darkStyle }),
);

// ── Wordmarks (§3.1) ────────────────────────────────────────────────────────
function wordmark(f, text, size, tracking) {
  const probe = textPath(f, text, size, 0, 0, tracking);
  const t = textPath(f, text, size, -probe.bb.x1, -probe.bb.y1, tracking);
  return {
    d: t.d,
    w: r(probe.bb.x2 - probe.bb.x1),
    h: r(probe.bb.y2 - probe.bb.y1),
  };
}

const main = wordmark(jakarta600, "Sebastián Jaque", 48, -0.02);
const compact = wordmark(mono500, "sjaquer", 48, 0);

const wordmarkSvg = (wm, fill, label) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wm.w} ${wm.h}" role="img" aria-label="${label}">
  <path d="${wm.d}" fill="${fill}"/>
</svg>`;

out("public/brand/logo/wordmark.svg", wordmarkSvg(main, C.tinta, "Sebastián Jaque"));
out("public/brand/logo/wordmark-dark.svg", wordmarkSvg(main, C.papel, "Sebastián Jaque"));
out("public/brand/logo/wordmark-compacto.svg", wordmarkSvg(compact, C.tinta, "sjaquer"));

// ── Logo horizontal: ícono + wordmark (§3.1) ───────────────────────────────
// Wordmark a 24 u (0,375 × la placa), altura de mayúsculas centrada en la placa, separación 16 u.
function lockupSvg(bg, fg, out, wmFill, label = "Sebastián Jaque") {
  const size = 24;
  const scale = size / jakarta600.unitsPerEm;
  const cap = jakarta600.tables.os2.sCapHeight * scale;
  const t = textPath(jakarta600, "Sebastián Jaque", size, 0, 0, -0.02);
  const x = 64 + 16 - t.bb.x1;
  const y = 32 + cap / 2;
  const w = textPath(jakarta600, "Sebastián Jaque", size, x, y, -0.02);
  const width = r(w.bb.x2 + 2);
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 64" role="img" aria-label="${label}">
  <rect width="64" height="64" rx="${SYMBOL.radius}" fill="${bg}"/>
  ${symbolGroup(fg, out, { cls: false })}
  <path d="${w.d}" fill="${wmFill}"/>
</svg>`;
}
out("public/brand/logo/logo-horizontal.svg", lockupSvg(C.tinta, C.papel, C.cobaltoClaro, C.tinta));
out(
  "public/brand/logo/logo-horizontal-dark.svg",
  lockupSvg(C.papel, C.tinta, C.cobalto, C.papel),
);

// Para los componentes React (inline, currentColor, tema claro/oscuro).
out(
  "components/brand/paths.ts",
  `// Generado por scripts/brand/build-assets.mjs — no editar a mano.
export const wordmarkPath = {
  viewBox: "0 0 ${main.w} ${main.h}",
  d: "${main.d}",
} as const;

/** Símbolo «Convergencia» (§3.2), calcado del ícono de Flow, en la retícula de 64 u. */
export const symbolPath = {
  viewBox: "0 0 64 64",
  radius: ${SYMBOL.radius},
  normal: ${JSON.stringify({ inputs: SYMBOL.normal.inputs, output: SYMBOL.normal.output })},
  small: ${JSON.stringify({ inputs: SYMBOL.small.inputs, output: SYMBOL.small.output })},
} as const;
`,
);

// ── Avatar provisional (§10.6) ──────────────────────────────────────────────
// Busto lineal sobrio + cota de medición. Trazo 1,5 px constante al escalar.
out(
  "public/brand/avatar-silhouette.svg",
  `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" role="img" aria-label="Ilustración provisional de Sebastián Jaque">
  <rect width="800" height="1000" fill="${C.gris50}"/>
  <g fill="none" stroke="${C.tinta}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke">
    <path vector-effect="non-scaling-stroke" d="M400 250c-74 0-128 58-128 140 0 60 22 112 56 146 20 20 44 32 72 32s52-12 72-32c34-34 56-86 56-146 0-82-54-140-128-140Z"/>
    <path vector-effect="non-scaling-stroke" d="M344 552v52c0 18-10 32-28 38l-112 38c-66 22-110 82-110 152v168"/>
    <path vector-effect="non-scaling-stroke" d="M456 552v52c0 18 10 32 28 38l112 38c66 22 110 82 110 152v168"/>
    <path vector-effect="non-scaling-stroke" d="M330 652c18 38 42 58 70 58s52-20 70-58"/>
  </g>
  <g fill="none" stroke="${C.gris300}" stroke-width="1.5" stroke-linecap="round" vector-effect="non-scaling-stroke">
    <path vector-effect="non-scaling-stroke" d="M140 250V568M128 250h24M128 568h24"/>
    <path vector-effect="non-scaling-stroke" d="M140 290h8M140 330h8M140 370h14M140 410h8M140 450h8M140 490h14M140 530h8"/>
  </g>
</svg>`,
);
