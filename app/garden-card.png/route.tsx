import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#171b18", color: "#f2e6d1", padding: 30 }}>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-around", border: "1px solid #92784e" }}>
        <svg width="320" height="400" viewBox="0 0 320 400" fill="none">
          <circle cx="160" cy="158" r="124" stroke="#b08d57" opacity=".34" />
          <path d="M152 366C135 296 181 231 157 148M146 304C99 300 83 277 61 245C106 239 142 263 146 304ZM151 276C155 231 200 221 232 220C215 258 186 274 151 276Z" fill="#52604a" stroke="#a0a17a" strokeWidth="2" />
          {Array.from({ length: 31 }, (_, i) => {
            const radius = (1 - i / 31) * 55 + 8;
            return <path key={i} d={`M160 147C${160 - radius * .7} 125 ${160 - radius * .82} ${147 - radius} 160 ${142 - radius}C${160 + radius * .92} ${145 - radius} ${160 + radius * .65} 132 160 147Z`} transform={`rotate(${i * 137.508} 160 147)`} fill={["#852c41", "#a94455", "#652337", "#bd5f68"][i % 4]} stroke="#d88b85" strokeWidth=".65" />;
          })}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, width: 620 }}>
          <div style={{ color: "#cca973", fontSize: 17, letterSpacing: 4 }}>BOTANICAL CORRESPONDENCE</div>
          <div style={{ fontSize: 68, letterSpacing: -3, lineHeight: 1 }}>A Garden For You</div>
          <div style={{ color: "#d7c9b3", fontSize: 25 }}>A quiet note and a pressed flower, prepared for you.</div>
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
