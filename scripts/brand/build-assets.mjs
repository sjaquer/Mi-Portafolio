// Genera los vectores de marca que usa el sitio (03-DESIGN.md §3):
//   public/brand/icono.svg     ← ícono con placa (vistas previas generadas en el build)
//   public/favicon.svg         ← ícono de trazo grueso, con variante para pestañas oscuras
//   components/brand/paths.ts  ← símbolo y nombre en contornos para los componentes
// El símbolo se calca del ícono de Flow (trace-flow-icon.mjs → symbol-paths.json).
// Uso: pnpm brand
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import opentype from "opentype.js";

const require = createRequire(import.meta.url);
const font = (pkg, file) => {
  const b = readFileSync(require.resolve(`${pkg}/files/${file}`));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const jakarta600 = font("@fontsource/plus-jakarta-sans", "plus-jakarta-sans-latin-600-normal.woff");

// Mismos valores que app/tokens.css.
const C = {
  papel: "#FAFAFB",
  tinta: "#0B0D12",
  cobalto: "#2563EB", // salida sobre fondo claro (5,0:1)
  cobaltoClaro: "#3B82F6", // salida sobre tinta (5,3:1)
};

const SYMBOL = JSON.parse(readFileSync("scripts/brand/symbol-paths.json", "utf8"));
const r = (n) => Math.round(n * 100) / 100;

const out = (file, content) => {
  writeFileSync(file, content.trim() + "\n");
  console.log("✓", file);
};

/** Placa redondeada + símbolo. `small` = trazo grueso, para 32 px o menos. */
function iconSvg({ small = false, extraStyle = "" } = {}) {
  const v = small ? SYMBOL.small : SYMBOL.normal;
  const path = (p, color, name) =>
    `<path class="${name}" transform="${p.transform}" d="${p.d}" fill="${color}"/>`;
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Sebastián Jaque">${extraStyle}
  <rect class="bg" width="64" height="64" rx="${SYMBOL.radius}" fill="${C.tinta}"/>
  ${path(v.inputs, C.papel, "fg")}
  ${path(v.output, C.cobaltoClaro, "out")}
</svg>`;
}

out("public/brand/icono.svg", iconSvg());
// En pestañas oscuras la placa pasa a papel (versión negativa, §3.4).
out(
  "public/favicon.svg",
  iconSvg({
    small: true,
    extraStyle: `
  <style>@media (prefers-color-scheme: dark){.bg{fill:${C.papel}}.fg{fill:${C.tinta}}.out{fill:${C.cobalto}}}</style>`,
  }),
);

// ── Nombre en contornos (§3.1) ─────────────────────────────────────────────
function wordmark(text, size, trackingEm) {
  const scale = size / jakarta600.unitsPerEm;
  const draw = (x, y) => {
    // charToGlyph evita el shaping GSUB, que opentype.js no soporta por completo.
    const glyphs = [...text].map((ch) => jakarta600.charToGlyph(ch));
    const path = new opentype.Path();
    let cursor = x;
    glyphs.forEach((g, i) => {
      path.extend(g.getPath(cursor, y, size));
      cursor += g.advanceWidth * scale + trackingEm * size;
      if (glyphs[i + 1]) cursor += jakarta600.getKerningValue(g, glyphs[i + 1]) * scale;
    });
    return path;
  };
  const box = draw(0, 0).getBoundingBox();
  return {
    d: draw(-box.x1, -box.y1).toPathData(2),
    w: r(box.x2 - box.x1),
    h: r(box.y2 - box.y1),
  };
}
const name = wordmark("Sebastián Jaque", 48, -0.02);

out(
  "components/brand/paths.ts",
  `// Generado por scripts/brand/build-assets.mjs — no editar a mano.
export const wordmarkPath = {
  viewBox: "0 0 ${name.w} ${name.h}",
  d: "${name.d}",
} as const;

/** Símbolo «Convergencia» (§3.2), calcado del ícono de Flow, en la retícula de 64 u. */
export const symbolPath = {
  viewBox: "0 0 64 64",
  radius: ${SYMBOL.radius},
  normal: ${JSON.stringify({ inputs: SYMBOL.normal.inputs, output: SYMBOL.normal.output })},
  small: ${JSON.stringify({ inputs: SYMBOL.small.inputs, output: SYMBOL.small.output })},
} as const;`,
);
