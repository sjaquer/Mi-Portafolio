import { existsSync } from "node:fs";
import { join } from "node:path";
import { cvPdfPath } from "@/lib/cv-path";

export { cvPdfPath };

/** PDF generado desde content/profile.ts con `pnpm cv` (scripts/cv/build.ts). Se comprueba en el build. */
export const hasCvPdf = existsSync(join(process.cwd(), "public", cvPdfPath));
