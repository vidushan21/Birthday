import { useEffect, useState } from "react";

const HEARTS = [];
const LEFT   = [];
const DUR    = [];
const DEL    = [];

export default function Hero({ config }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 200); }, []);

  return (
    <div style={{ position: "relative", overflow: "hidden", paddingTop: "56px" }}>

      {/* Floating hearts */}
      {HEARTS.map((h, i) => (
        <div key={i} style={{
          position: "fixed", bottom: "-10%", left: `${LEFT[i]}%`,
          fontSize: "20px", opacity: 0, pointerEvents: "none", zIndex: 1,
          animation: `floatUp ${DUR[i]}s linear ${DEL[i]}s infinite`,
        }}>{h}</div>
      ))}

      <div style={{
        maxWidth: "480px", margin: "0 auto", padding: "0 22px 10px",
        position: "relative", zIndex: 2,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 1s ease, transform 1s ease",
      }}>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "22px" }}>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.4), transparent)" }} />
          <div style={{ fontSize: "14px", color: "#C9A96E" }}>✦</div>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.4), transparent)" }} />
        </div>

        {/* Name */}
        <div style={{
          fontFamily: "'Libre Baskerville', Georgia, serif",
          fontSize: "clamp(46px, 13vw, 62px)", fontWeight: 300, fontStyle: "italic",
          color: "#C9A96E", textAlign: "center",
          letterSpacing: "1px", marginBottom: "6px", lineHeight: 1.1,
          textShadow: "0 0 40px rgba(201,169,110,0.15)",
        }}>{config.partnerName}</div>

        {/* Subtitle */}
        <div style={{
          fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 300,
          letterSpacing: "5px", textTransform: "uppercase",
          color: "#7A7060", textAlign: "center", marginBottom: "44px",
        }}>{config.heroSubtitle}</div>

      </div>
    </div>
  );
}
