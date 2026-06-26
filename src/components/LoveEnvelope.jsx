import { useState } from "react";

export default function LoveEnvelope({ config }) {
  const [opened, setOpened]   = useState(false);
  const [visible, setVisible] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    setTimeout(() => setVisible(true), 600);
  };

  return (
    <div style={{ maxWidth: "480px", margin: "0 auto", padding: "0 22px 40px", zIndex: 2, position: "relative" }}>
      <div style={{
        fontFamily: "'Poppins', sans-serif", fontSize: "11px",
        letterSpacing: "3px", textTransform: "uppercase",
        color: "#7A7060", textAlign: "center", marginBottom: "20px",
      }}>a letter from my heart</div>

      <div style={{ textAlign: "center" }}>
        {/* Envelope */}
        <div style={{
          display: "inline-block", position: "relative",
          cursor: opened ? "default" : "pointer",
        }} onClick={!opened ? handleOpen : undefined}>

          {/* Envelope body */}
          <div style={{
            width: "220px", height: "150px",
            background: "linear-gradient(145deg, #1A1A1A, #141414)",
            borderRadius: "4px 4px 12px 12px",
            border: "1.5px solid rgba(201,169,110,0.25)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
            position: "relative", overflow: "hidden",
            margin: "0 auto",
          }}>
            {/* Envelope flap */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0,
              height: "75px",
              background: "linear-gradient(145deg, #222222, #1A1A1A)",
              clipPath: "polygon(0 0, 50% 60%, 100% 0)",
              transformOrigin: "top center",
              transform: opened ? "rotateX(180deg)" : "rotateX(0deg)",
              transition: "transform 0.6s ease",
              zIndex: 2,
              borderBottom: "1.5px solid rgba(201,169,110,0.2)",
            }} />

            {/* Envelope V lines */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              height: "75px",
              background: "linear-gradient(145deg, #222222, #1A1A1A)",
              clipPath: "polygon(0 100%, 50% 40%, 100% 100%)",
              zIndex: 1,
            }} />
            <div style={{
              position: "absolute", top: 0, bottom: 0, left: 0,
              width: "50%",
              background: "linear-gradient(to right, rgba(201,169,110,0.06), transparent)",
              clipPath: "polygon(0 0, 100% 50%, 0 100%)",
              zIndex: 1,
            }} />
            <div style={{
              position: "absolute", top: 0, bottom: 0, right: 0,
              width: "50%",
              background: "linear-gradient(to left, rgba(201,169,110,0.06), transparent)",
              clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
              zIndex: 1,
            }} />

            {/* Wax seal */}
            {!opened && (
              <div style={{
                position: "absolute", top: "50%", left: "50%",
                transform: "translate(-50%, -50%)",
                width: "40px", height: "40px", borderRadius: "50%",
                background: "#C9A96E",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "20px", zIndex: 3, color: "#0A0A0A",
                boxShadow: "0 2px 8px rgba(201,169,110,0.4)",
              }}>✦</div>
            )}
          </div>

            <div style={{
              fontFamily: "'Libre Baskerville', Georgia, serif",
              fontStyle: "italic", fontSize: "14px",
              color: "#7A7060", marginTop: "14px",
              letterSpacing: "0.5px",
            }}>tap to open</div>
        </div>

        {/* Letter content revealed */}
        {opened && (
          <div style={{
            marginTop: "24px",
            background: "#111111", borderRadius: "18px",
            padding: "28px 22px",
            border: "1px solid rgba(201,169,110,0.15)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
            textAlign: "left",
          }}>
            <div style={{
              fontFamily: "'Libre Baskerville', Georgia, serif",
              fontSize: "13px", color: "#7A7060",
              marginBottom: "16px", letterSpacing: "0.5px",
            }}>My dearest {config.partnerName},</div>

            <p style={{
              fontFamily: "'Libre Baskerville', Georgia, serif",
              fontSize: "18px", fontStyle: "italic", fontWeight: 300,
              color: "#F5F0E8", lineHeight: 1.9,
              whiteSpace: "pre-wrap",
            }}>{config.secretLetter}</p>

            <div style={{
              fontFamily: "'Libre Baskerville', Georgia, serif",
              fontSize: "15px", fontStyle: "italic",
              color: "#C9A96E", marginTop: "20px",
              textAlign: "right",
            }}>— {config.signoff} ✦</div>
          </div>
        )}
      </div>
    </div>
  );
}
