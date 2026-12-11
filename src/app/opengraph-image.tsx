import { ImageResponse } from "next/og";

export const alt = "InteractUp — Where Nervous Talkers Become National Leaders";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#FAF8F5",
          color: "#111827",
          padding: "64px",
          border: "12px solid #F1EDE6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span
            style={{
              backgroundColor: "#C2410C",
              color: "#FFFFFF",
              padding: "8px 18px",
              borderRadius: "9999px",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            InteractUp
          </span>
          <span style={{ fontSize: "20px", color: "#0F5132", fontWeight: 600 }}>
            Registered National-Level Youth NGO · 100% Free
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h1 style={{ fontSize: "68px", lineHeight: 1.05, fontWeight: 700, margin: 0 }}>
            Where Nervous Talkers Become National Leaders.
          </h1>
          <p style={{ fontSize: "26px", color: "#374151", margin: 0 }}>
            6,000+ Youth Members · 45+ Campus Chapters · 13 Core Initiatives
          </p>
        </div>

        <div style={{ fontSize: "20px", color: "#4B5563" }}>
          Delhi NCR · Mumbai · Bengaluru · Pune · Kolkata · Tier-2/3 Hubs
        </div>
      </div>
    ),
    { ...size }
  );
}
