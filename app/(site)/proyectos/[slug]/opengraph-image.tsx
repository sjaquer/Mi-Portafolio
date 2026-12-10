import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { caseTypeLabel, cases, getCase } from "@/content/casos";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Caso de estudio de Sebastián Jaque";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCase((await params).slug)!;
  // Portada generada en Google Flow (docs/05-PIEZAS-FLOW.md), si el caso la tiene. Lleva la cifra
  // dibujada: si cambia el resultado en content/casos, hay que regenerarla.
  const cover = join(process.cwd(), "public/brand/og", `caso-${c.slug}.png`);
  if (existsSync(cover)) {
    return new Response(await readFile(cover), { headers: { "content-type": contentType } });
  }
  return renderOg({
    label: `Caso · ${caseTypeLabel[c.type]} · ${c.year}`,
    title: c.title,
    description: `${c.result.value} · ${c.result.label}`,
  });
}
