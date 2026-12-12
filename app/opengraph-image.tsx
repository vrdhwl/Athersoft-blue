import { ImageResponse } from "next/og";

export const alt =
  "Athersoft — Thoughtful software, made for your business.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 82px",
          color: "#ffffff",
          background:
            "radial-gradient(circle at 78% 45%, rgba(77,128,223,.36), transparent 34%), #080e1b",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              transform: "skewY(-24deg)",
            }}
          >
            <div style={{ width: 9, height: 32, background: "#77a6ff" }} />
            <div style={{ width: 9, height: 32, background: "#77a6ff" }} />
            <div style={{ width: 9, height: 32, background: "#77a6ff" }} />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 2 }}>
            ATHERSOFT
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              color: "#91a8c8",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            SOFTWARE ENGINEERING · INDIA
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              maxWidth: 990,
              fontSize: 65,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -2,
            }}
          >
            Software that fits
            <span style={{ color: "#77a6ff" }}>
              {" "}your business.
            </span>
          </div>
          <div style={{ color: "#bbc5d3", fontSize: 22 }}>
            Custom digital solutions · Built around how you work
          </div>
        </div>
        <div style={{ color: "#91a8c8", fontSize: 18 }}>
          Start with the problem. Build what actually helps.
        </div>
      </div>
    ),
    size,
  );
}
