// Vectoriza los íconos generados en Flow calcando sus formas con potrace: no se dibuja nada a
// mano. Salida: scripts/brand/symbol-paths.json, que usa build-assets.mjs.
//   normal ← scripts/brand/fuentes/icono.png           (placa redondeada, fondo transparente)
//   small  ← scripts/brand/fuentes/icono-cuadrado.png  (trazo grueso, a sangre: ≤ 32 px)
// Requiere ImageMagick y potrace.  Uso: node scripts/brand/trace-flow-icon.mjs
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "trace-"));
const run = (cmd, args) => execFileSync(cmd, args, { encoding: "utf8" });
const f = (n) => Math.round(n * 1000000) / 1000000;

// Se calca al doble de resolución para que las puntas redondas salgan suaves.
const SCALE = 2;
const BLUE = "a > 0.5 && (b - r) > 0.3 && b > 0.5";
const WHITE = "a > 0.5 && r > 0.5 && g > 0.5";

function traceIcon(src, tag) {
  // Placa: caja de los píxeles opacos (en el ícono a sangre es todo el lienzo).
  const width = Number(run("magick", [src, "-format", "%w", "info:"]));
  const alpha = run("magick", [src, "-format", "%[channels]", "info:"]).includes("a");
  const [, side, px, py] = alpha
    ? run("magick", [src, "-alpha", "extract", "-threshold", "50%", "-format", "%@", "info:"])
        .match(/^(\d+)x\d+\+(\d+)\+(\d+)/)
        .map(Number)
    : [0, width, 0, 0];
  const unit = 64 / side; // la placa ocupa la retícula de 64 u

  const big = join(dir, `${tag}.png`);
  run("magick", [src, "-filter", "Lanczos", "-resize", `${SCALE * 100}%`, big]);

  /** Traza los píxeles que cumplen `fx` y devuelve d + transform hacia la retícula de 64 u. */
  const trace = (name, fx) => {
    const pbm = join(dir, `${tag}-${name}.pbm`);
    const svg = join(dir, `${tag}-${name}.svg`);
    run("magick", [big, "-fx", `(${fx}) ? 0 : 1`, "-threshold", "50%", pbm]);
    run("potrace", [pbm, "-s", "--flat", "-t", "200", "-a", "1.33", "-O", "1", "-o", svg]);
    const out = readFileSync(svg, "utf8");
    const d = [...out.matchAll(/ d="([^"]+)"/g)].map((m) => m[1].replace(/\s+/g, " ")).join(" ");
    const [, tx, ty, sx, sy] = out
      .match(/translate\(([\d.-]+),([\d.-]+)\) scale\(([\d.-]+),([\d.-]+)\)/)
      .map(Number);
    const u = unit / SCALE; // potrace entrega la «y» invertida; se compone con la placa
    return {
      d,
      transform: `matrix(${f(sx * u)} 0 0 ${f(sy * u)} ${f(tx * u - px * unit)} ${f(ty * u - py * unit)})`,
    };
  };

  const output = trace("output", BLUE);
  // Columna donde empieza el cobalto, para solapar solo la unión (sin rendija ni halo).
  const joinX = Number(
    run("magick", [join(dir, `${tag}-output.pbm`), "-negate", "-format", "%@", "info:"]).split(
      "+",
    )[1],
  );
  const inputs = trace("inputs", `(${WHITE}) || ((${BLUE}) && i < ${joinX + 16 * SCALE})`);
  return { source: src, inputs, output };
}

const normal = traceIcon("scripts/brand/fuentes/icono.png", "normal");
const small = traceIcon("scripts/brand/fuentes/icono-cuadrado.png", "small");
rmSync(dir, { recursive: true, force: true });

writeFileSync(
  "scripts/brand/symbol-paths.json",
  JSON.stringify({ radius: 13.5, normal, small }, null, 2) + "\n",
);
console.log("✓ scripts/brand/symbol-paths.json");
