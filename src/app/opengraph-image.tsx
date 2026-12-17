import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social sharing card, generated at build time. No network fonts needed.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ece6d9",
          color: "#121417",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30 }}>
          <div style={{ width: 22, height: 22, background: "#e3313c", border: "2px solid #121417" }} />
          <span style={{ fontWeight: 700 }}>{site.name}</span>
          <span style={{ color: "#5f6c7e" }}>{site.role}</span>
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 800, lineHeight: 0.95, letterSpacing: -3, maxWidth: 1000 }}>
          {site.headline}
        </div>
        <div style={{ display: "flex", height: 14, width: 260, background: "#e3313c" }} />
      </div>
    ),
    size,
  );
}
