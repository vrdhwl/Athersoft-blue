import { ImageResponse } from "next/og";

export const alt =
  "Athersoft — Building Digital Experiences. Engineering Possibilities.";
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
            "radial-gradient(circle at 78% 45%, rgba(38,112,238,.35), transparent 30%), #0b1729",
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
            <div style={{ width: 9, height: 32, background: "#58d9ea" }} />
            <div style={{ width: 9, height: 32, background: "#58d9ea" }} />
            <div style={{ width: 9, height: 32, background: "#58d9ea" }} />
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
            Your Vision, Engineered.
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
            Building Digital Experiences.
            <span style={{ color: "#58d9ea" }}>
              {" "}Engineering Possibilities.
            </span>
          </div>
          <div style={{ color: "#bbc5d3", fontSize: 22 }}>
            Websites · Web Applications · Digital Solutions
          </div>
        </div>
        <div style={{ color: "#91a8c8", fontSize: 18 }}>
          Digital solutions for businesses in India
        </div>
      </div>
    ),
    size,
  );
}
