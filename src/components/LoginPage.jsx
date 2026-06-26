import { useState } from "react";

const PETALS = ["✦","✧","✦","✧","✦"];
const POSITIONS = [8, 25, 50, 70, 88];
const DURATIONS = [12, 16, 14, 18, 13];
const DELAYS    = [0, 3, 1, 5, 2];

export default function LoginPage({ config, onUnlock }) {
  const [pin, setPin]       = useState("");
  const [error, setError]   = useState(false);
  const [shaking, setShaking] = useState(false);

  const handleChange = (e) => {
    setPin(e.target.value);
    setError(false);
  };

  const attempt = () => {
    if (pin.trim() === config.unlockDate) {
      onUnlock();
    } else {
      setError(true);
      setShaking(true);
      setTimeout(() => setShaking(false), 600);
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0A",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "32px 24px",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Falling petals */}
      {PETALS.map((p, i) => (
        <div key={i} style={{
          position: "fixed", top: "-60px",
          left: `${POSITIONS[i]}%`,
          fontSize: "16px", color: "rgba(201,169,110,0.4)", opacity: 0, pointerEvents: "none",
          animation: `petalFall ${DURATIONS[i]}s linear ${DELAYS[i]}s infinite`,
        }}>{p}</div>
      ))}

      {/* Star icon */}
      <div style={{ fontSize: "36px", marginBottom: "16px", animation: "gentlePulse 3s ease-in-out infinite", zIndex: 1, color: "#C9A96E", letterSpacing: "4px" }}>✦</div>

      {/* Title */}
      <div style={{
        fontFamily: "'Libre Baskerville', Georgia, serif",
        fontSize: "clamp(26px, 8vw, 38px)", fontWeight: 300, fontStyle: "italic",
        color: "#C9A96E", textAlign: "center", marginBottom: "6px",
        letterSpacing: "1px", zIndex: 1,
      }}>Something awaits you</div>

      <div style={{
        fontFamily: "'Poppins', sans-serif", fontSize: "12px", fontWeight: 300,
        color: "#7A7060", textAlign: "center", letterSpacing: "4px",
        textTransform: "uppercase", marginBottom: "36px", zIndex: 1,
      }}>a secret, made with love</div>

      {/* Card */}
      <div style={{
        background: "#111111", borderRadius: "24px", padding: "32px 28px",
        width: "100%", maxWidth: "360px",
        boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
        border: "1px solid rgba(201,169,110,0.2)",
        textAlign: "center", zIndex: 1,
        animation: shaking ? "shake 0.6s ease" : "none",
      }}>

        <div style={{
          fontFamily: "'Libre Baskerville', Georgia, serif",
          fontSize: "17px", fontStyle: "italic", color: "#F5F0E8",
          lineHeight: 1.7, marginBottom: "20px",
        }}>{config.loginHint}</div>

        <div style={{
          fontFamily: "'Poppins', sans-serif", fontSize: "11px",
          color: "#7A7060", letterSpacing: "1.5px",
          textTransform: "uppercase", marginBottom: "18px",
        }}>enter that date to unlock</div>

        <input
          type="text"
          value={pin}
          onChange={handleChange}
          onKeyDown={e => e.key === "Enter" && attempt()}
          placeholder="DD.MM.YYYY"
          maxLength={10}
          autoComplete="off"
          style={{
            width: "100%", padding: "14px 18px",
            fontFamily: "'Poppins', sans-serif",
            fontSize: "18px", letterSpacing: "6px", textAlign: "center",
            border: `1.5px solid ${error ? "#C9A96E" : "rgba(201,169,110,0.3)"}`,
            borderRadius: "12px", background: "#0A0A0A",
            color: "#F5F0E8", outline: "none",
            marginBottom: "18px", transition: "border-color 0.2s",
            boxSizing: "border-box",
          }}
          onFocus={e => e.target.style.borderColor = "#C9A96E"}
          onBlur={e => e.target.style.borderColor = error ? "#C9A96E" : "rgba(201,169,110,0.3)"}
        />

        <button
          onClick={attempt}
          style={{
            width: "100%", padding: "14px",
            background: "#C9A96E", color: "#0A0A0A", border: "none",
            borderRadius: "12px", fontFamily: "'Poppins', sans-serif",
            fontSize: "14px", letterSpacing: "4px", textTransform: "uppercase",
            cursor: "pointer", transition: "background 0.2s", fontWeight: 600,
          }}
          onMouseEnter={e => e.currentTarget.style.background = "#A67C52"}
          onMouseLeave={e => e.currentTarget.style.background = "#C9A96E"}
        >Open ✦</button>

        <div style={{
          marginTop: "14px", minHeight: "22px",
          fontFamily: "'Libre Baskerville', Georgia, serif",
          fontStyle: "italic", fontSize: "14px", color: "#C9A96E",
          opacity: error ? 1 : 0, transition: "opacity 0.3s",
        }}>That's not quite right, my love — try again</div>

      </div>
    </div>
  );
}
