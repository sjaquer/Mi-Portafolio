import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

// Plantilla Open Graph (v9.0): 1200 × 630, modo claro luminoso con aurora viva
// cobalto/violeta/cian, tarjeta translúcida estilo vidrio con borde blanco especular,
// cápsula sans limpia y Plus Jakarta Sans.

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (pkg: string, file: string) =>
  readFile(join(process.cwd(), "node_modules", pkg, "files", file));

const C = {
  bg: "#F4F7FF",
  ink: "#0B1120",
  inkSecondary: "#334155",
  cobalt: "#2563EB",
  cobaltDark: "#1D4ED8",
  violet: "#7C3AED",
  cyan: "#06B6D4",
  divider: "rgba(37, 99, 235, 0.16)",
  pillBg: "rgba(37, 99, 235, 0.10)",
  pillBorder: "rgba(37, 99, 235, 0.24)",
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
        backgroundImage:
          "radial-gradient(circle at 12% 14%, rgba(59, 130, 246, 0.30), transparent 52%), radial-gradient(circle at 88% 18%, rgba(124, 58, 237, 0.25), transparent 52%), radial-gradient(circle at 52% 94%, rgba(6, 182, 212, 0.26), transparent 56%), radial-gradient(circle at 86% 78%, rgba(236, 72, 153, 0.12), transparent 46%)",
        padding: 36,
        fontFamily: "Plus Jakarta Sans",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          borderRadius: 28,
          backgroundImage:
            "linear-gradient(155deg, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.72))",
          border: "2px solid rgba(255, 255, 255, 0.96)",
          boxShadow: "0 24px 60px -16px rgba(37, 99, 235, 0.22)",
          padding: "48px 56px",
          overflow: "hidden",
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
            backgroundImage: `linear-gradient(90deg, ${C.cobalt} 0%, ${C.violet} 55%, ${C.cyan} 100%)`,
          }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: C.pillBg,
              border: `1px solid ${C.pillBorder}`,
              borderRadius: 999,
              padding: "8px 20px",
              fontSize: 21,
              fontWeight: 600,
              color: C.cobaltDark,
            }}
          >
            {label}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={monogramSrc} width={52} height={52} alt="" />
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
            borderTop: `1px solid ${C.divider}`,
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
