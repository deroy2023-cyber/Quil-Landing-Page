import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Quil: Close the deal. Skip the formatting.";

export default function OpenGraphImage() {
  const dots = Array.from({ length: 22 * 12 }, (_, k) => {
    const i = k % 22, j = Math.floor(k / 22);
    const v = 0.5 + 0.5 * Math.sin(i * 0.55 + Math.sin(j * 0.6) * 1.6) * Math.cos(j * 0.35 - i * 0.12);
    return { i, j, s: Math.max(1, Math.round(16 * v)) };
  });
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#121110", color: "#ede7dc", fontFamily: "Arial, sans-serif", position: "relative" }}>
      <div style={{ position: "absolute", right: 0, top: 0, width: 520, height: 630, display: "flex", flexWrap: "wrap", opacity: 0.85 }}>
        {dots.map((d) => <div key={`${d.i}-${d.j}`} style={{ width: 23.6, height: 52.5, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: d.s, height: d.s, background: d.s > 11 ? "#d2ae78" : "#5a4630" }} /></div>)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 70, width: 760 }}>
        <div style={{ display: "flex", fontSize: 30, letterSpacing: -1 }}>Quil</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div style={{ fontSize: 72, lineHeight: 1.02, letterSpacing: -3 }}>Close the deal. Skip the formatting.</div>
          <div style={{ fontSize: 26, color: "#b3ada3" }}>Plug in your design once. Every document, in your style.</div>
        </div>
      </div>
    </div>,
    size,
  );
}
