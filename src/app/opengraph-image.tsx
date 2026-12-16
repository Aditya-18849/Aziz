import { ImageResponse } from "next/og";

/**
 * Social sharing image (1200×630), generated at build time.
 * Once a hero photograph is available, you can replace this file with a static
 * src/app/opengraph-image.jpg (1200×630) instead.
 */
export const alt = "Aziz Mezdag — The Black Horse";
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
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "radial-gradient(90% 120% at 70% 20%, #2a2a2f 0%, #0c0c0d 55%, #050505 100%)",
          color: "#ecebe6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 22, letterSpacing: 8, color: "#b9b9be" }}>
          <div style={{ width: 60, height: 1, background: "#b9b9be" }} />
          AZIZ MEZDAG
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: -2, lineHeight: 0.9 }}>THE BLACK</div>
          <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: -2, lineHeight: 0.9, color: "#b9b9be" }}>HORSE.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 6, color: "#8d8d93" }}>
          <span>PERSONAL TRAINER · ONLINE COACH</span>
          <span>@COACH_AZIZ_FIT</span>
        </div>
      </div>
    ),
    size
  );
}
