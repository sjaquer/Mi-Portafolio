import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

// Plantilla Open Graph (v10.0 Editorial Craft): 1200 × 630, lienzo arquitectónico #FAFAFB
// con micro-retícula, acento superior cobalto #2563EB, tarjeta blanca 1px limpia, kicker
// en tipografía directa sin píldora y Plus Jakarta Sans.

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (pkg: string, file: string) =>
  readFile(join(process.cwd(), "node_modules", pkg, "files", file));

const C = {
  bg: "#FAFAFB",
  surface: "#FFFFFF",
  border: "#E5E7EB",
  ink: "#0B0D12",
  inkSecondary: "#374151",
  cobalt: "#2563EB",
};

interface OgInput {
  label: string;
  title: string;
  description?: string;
}

export async function renderOg({ label, title, description }: OgInput) {
  const [jakarta400, jakarta600, jakarta700, jakarta800, monogram] = await Promise.all([
    font("@fontsource/plus-jakarta-sans", "plus-jakarta-sans-latin-400-normal.woff"),
    font("@fontsource/plus-jakarta-sans", "plus-jakarta-sans-latin-600-normal.woff"),
    font("@fontsource/plus-jakarta-sans", "plus-jakarta-sans-latin-700-normal.woff"),
    font("@fontsource/plus-jakarta-sans", "plus-jakarta-sans-latin-800-normal.woff"),
    readFile(join(process.cwd(), "public/brand/logo/monograma.svg")),
  ]);
  const monogramSrc = `data:image/svg+xml;base64,${monogram.toString("base64")}`;
  const titleSize = title.length > 68 ? 44 : title.length > 48 ? 50 : 58;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: C.bg,
        backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        padding: 40,
        fontFamily: "Plus Jakarta Sans",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 5,
          backgroundColor: C.cobalt,
        }}
      />

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          borderRadius: 20,
          backgroundColor: C.surface,
          border: `1px solid ${C.border}`,
          boxShadow: "0 18px 40px -20px rgba(11, 13, 18, 0.14)",
          padding: "48px 56px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: C.cobalt,
            }}
          >
            {label}
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={monogramSrc} width={50} height={50} alt="" />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 980 }}>
          <div
            style={{
              fontSize: titleSize,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: C.ink,
            }}
          >
            {title}
          </div>
          {description && (
            <div
              style={{
                fontSize: 24,
                fontWeight: 400,
                lineHeight: 1.45,
                color: C.inkSecondary,
              }}
            >
              {description}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid ${C.border}`,
            paddingTop: 22,
            fontSize: 24,
          }}
        >
          <span style={{ fontWeight: 700, color: C.ink }}>{profile.name}</span>
          <span style={{ fontWeight: 600, fontSize: 22, color: C.cobalt }}>
            {new URL(profile.siteUrl).host}
          </span>
        </div>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Plus Jakarta Sans", data: jakarta400, weight: 400, style: "normal" },
        { name: "Plus Jakarta Sans", data: jakarta600, weight: 600, style: "normal" },
        { name: "Plus Jakarta Sans", data: jakarta700, weight: 700, style: "normal" },
        { name: "Plus Jakarta Sans", data: jakarta800, weight: 800, style: "normal" },
      ],
    },
  );
}
