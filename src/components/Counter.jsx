import { useEffect, useState } from "react";

function getDays(startDate) {
  const start = new Date(startDate);
  const today = new Date();
  const diff  = Math.floor((today - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export default function Counter({ config }) {
  const [count, setCount]   = useState(0);
  const [visible, setVisible] = useState(false);
  const target = getDays(config.relationshipStartDate);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    const el = document.getElementById("counter-section");
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let current = 0;
    const step  = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(current);
    }, 24);
    return () => clearInterval(timer);
  }, [visible, target]);

  return (
    <div id="counter-section" style={{
      maxWidth: "480px", margin: "0 auto", padding: "0 22px 40px",
      position: "relative", zIndex: 2,
    }}>
      <div style={{
        background: "#111111", borderRadius: "20px",
        padding: "32px 24px", textAlign: "center",
        boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
        border: "1px solid rgba(201,169,110,0.15)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
      }}>
        <div style={{ width: "40px", height: "1px", background: "rgba(201,169,110,0.4)", margin: "0 auto 16px" }} />

        <div style={{
          fontFamily: "'Libre Baskerville', Georgia, serif",
          fontSize: "clamp(52px, 15vw, 72px)", fontWeight: 300,
          color: "#C9A96E", lineHeight: 1,
          animation: visible ? "countUp 0.6s ease" : "none",
          textShadow: "0 0 30px rgba(201,169,110,0.2)",
        }}>{count.toLocaleString()}</div>

        <div style={{
          fontFamily: "'Poppins', sans-serif", fontSize: "11px",
          letterSpacing: "4px", textTransform: "uppercase",
          color: "#7A7060", marginTop: "10px",
        }}>{config.counterLabel}</div>
      </div>
    </div>
  );
}
