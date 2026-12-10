import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

// Vista previa de enlaces (03-DESIGN.md §13.2): fondo generado en Flow (retícula y las tres líneas
// que convergen) y, encima, solo texto en vivo. La home y los casos con portada usan imágenes
// completas de Flow (public/brand/og/).

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (file: string) =>
  readFile(join(process.cwd(), "node_modules/@fontsource/plus-jakarta-sans/files", file));
const asset = (file: string) => readFile(join(process.cwd(), "public/brand", file));
const dataUrl = (type: string, data: Buffer) => `data:${type};base64,${data.toString("base64")}`;

// Valores de app/tokens.css sobre fondo tinta.
const C = { paper: "#FAFAFB", muted: "#94A3B8" };

interface OgInput {
  label: string;
  title: string;
  description?: string;
}

const clip = (text: string, max: number) =>
  text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max))}…`;

export async function renderOg({ label, title, description }: OgInput) {
  const [regular, semibold, bold, background, icon] = await Promise.all([
    font("plus-jakarta-sans-latin-400-normal.woff"),
    font("plus-jakarta-sans-latin-600-normal.woff"),
    font("plus-jakarta-sans-latin-700-normal.woff"),
    asset("og/fondo.jpg"),
    asset("icono.svg"),
  ]);
  const titleSize = title.length > 68 ? 46 : title.length > 48 ? 52 : 62;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        fontFamily: "Plus Jakarta Sans",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={dataUrl("image/jpeg", background)}
        width={ogSize.width}
        height={ogSize.height}
        style={{ position: "absolute", top: 0, left: 0 }}
        alt=""
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          padding: "64px 80px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dataUrl("image/svg+xml", icon)} width={72} height={72} alt="" />
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: C.muted,
          }}
        >
          {label}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 16,
            maxWidth: 1000,
            fontSize: titleSize,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            color: C.paper,
          }}
        >
          {title}
        </div>
        {description && (
          <div
            style={{
              display: "flex",
              marginTop: 20,
              maxWidth: 940,
              fontSize: 24,
              lineHeight: 1.45,
              color: C.muted,
            }}
          >
            {clip(description, 130)}
          </div>
        )}
      </div>
      <div
        style={{
          position: "absolute",
          right: 80,
          bottom: 24,
          display: "flex",
          fontSize: 20,
          color: C.muted,
        }}
      >
        {profile.name} · {new URL(profile.siteUrl).host}
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Plus Jakarta Sans", data: regular, weight: 400, style: "normal" },
        { name: "Plus Jakarta Sans", data: semibold, weight: 600, style: "normal" },
        { name: "Plus Jakarta Sans", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
