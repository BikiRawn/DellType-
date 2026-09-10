import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #ffffff 0%, #eef0fb 55%, #fdf3d3 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 600, color: "#5b4bd6" }}>{SITE_NAME}</div>
        <div
          style={{
            marginTop: 24,
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.05,
            color: "#12132a",
            maxWidth: 940,
          }}
        >
          {SITE_TAGLINE}
        </div>
        <div style={{ marginTop: 28, fontSize: 30, color: "#4b4d63", maxWidth: 860 }}>
          Intelligent AI agents and automation for modern business operations.
        </div>
      </div>
    ),
    size,
  );
}
