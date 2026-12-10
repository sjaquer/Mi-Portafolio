import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/content/profile";
import { ogSize } from "@/lib/og";

// Vista previa del portafolio generada en Google Flow (docs/05-PIEZAS-FLOW.md). Lleva el cargo
// y la frase dibujados: si cambian en content/profile.ts, hay que regenerarla.
export const alt = `${profile.name} — ${profile.role}`;
export const size = ogSize;
export const contentType = "image/jpeg";

export default async function Image() {
  const file = await readFile(join(process.cwd(), "public/brand/og/inicio.jpg"));
  return new Response(file, { headers: { "content-type": contentType } });
}
