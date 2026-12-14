import { ImageResponse } from "next/og";
import { isLocale } from "@/lib/i18n";

export const alt = "Samuel Puerta Patiño — Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const taglines = {
  es: "Del código a la solución: software Full Stack, datos e inteligencia artificial.",
  en: "From code to the solution: Full Stack software, data and artificial intelligence.",
} as const;

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "es";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c0e10",
          color: "#e9ecef",
          padding: 80,
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#5fd38d", fontFamily: "monospace" }}>
          samuel.puerta
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -2 }}>
            Samuel Puerta Patiño
          </div>
          <div style={{ marginTop: 28, fontSize: 36, color: "#a3acb5", lineHeight: 1.3 }}>
            {taglines[locale]}
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#8a939c", fontFamily: "monospace" }}>
          samuel-puerta.vercel.app
        </div>
      </div>
    ),
    size,
  );
}
