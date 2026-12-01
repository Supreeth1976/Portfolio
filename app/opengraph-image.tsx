import { ImageResponse } from "next/og";

export const alt = "Supreeth Shivakumar, AI Engineer heading into Tech & AI consulting";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link preview for LinkedIn, Slack, etc. Uses the default font so it needs no network at build time.
export default function Image() {
  const lines = [0, 300, 600, 900, 1200];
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
          backgroundColor: "#070605",
          backgroundImage: "radial-gradient(circle at 85% 0%, #3a1d0c 0%, #070605 60%)",
          color: "#f5eee5",
          position: "relative",
        }}
      >
        {lines.map((x) => (
          <div key={x} style={{ position: "absolute", top: 0, bottom: 0, left: x, width: 1, background: "rgba(245,238,229,0.08)" }} />
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: 6, textTransform: "uppercase", color: "#a79f95" }}>
          <span>AI Engineer</span>
          <span>Tech & AI Consulting, 2027</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, lineHeight: 0.92, letterSpacing: -4, color: "#d7905a" }}>Supreeth</div>
          <div style={{ fontSize: 132, lineHeight: 0.92, letterSpacing: -4 }}>Shivakumar</div>
          <div style={{ marginTop: 36, fontSize: 30, color: "#a79f95", maxWidth: 900 }}>
            LLM pipelines, RAG systems and AI agents in production at Orange and AI Partners.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
