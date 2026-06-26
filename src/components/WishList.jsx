import { useEffect, useRef, useState } from "react";

export default function WishList({ config }) {
  const [visibleItems, setVisibleItems] = useState([]);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observers = [];
    config.wishes.forEach((_, i) => {
      const obs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            setVisibleItems(prev => [...new Set([...prev, i])]);
          }, i * 100);
          obs.disconnect();
        }
      }, { threshold: 0.2 });
      if (itemRefs.current[i]) obs.observe(itemRefs.current[i]);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <div style={{ maxWidth: "480px", margin: "0 auto", padding: "0 22px 40px", zIndex: 2, position: "relative" }}>
      <div style={{
        fontFamily: "'Poppins', sans-serif", fontSize: "11px",
        letterSpacing: "3px", textTransform: "uppercase",
        color: "#7A7060", textAlign: "center", marginBottom: "24px",
      }}>birthday wishes for you</div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {config.wishes.map((wish, i) => (
          <div key={i} ref={el => itemRefs.current[i] = el}
            style={{
              background: "#111111", borderRadius: "16px",
              padding: "16px 18px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
              border: "1px solid rgba(201,169,110,0.12)",
              display: "flex", alignItems: "flex-start", gap: "14px",
              opacity: visibleItems.includes(i) ? 1 : 0,
              transform: visibleItems.includes(i) ? "translateX(0)" : "translateX(-20px)",
              transition: `opacity 0.6s ease, transform 0.6s ease`,
            }}>

            {/* Number badge */}
            <div style={{
              minWidth: "32px", height: "32px", borderRadius: "50%",
              background: "linear-gradient(135deg, #C9A96E, #A67C52)",
              color: "#0A0A0A", display: "flex", alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Libre Baskerville', Georgia, serif",
              fontSize: "15px", fontStyle: "italic", fontWeight: 400,
            }}>{i + 1}</div>

            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: "'Libre Baskerville', Georgia, serif",
                fontSize: "17px", fontStyle: "italic",
                color: "#F5F0E8", lineHeight: 1.5, marginBottom: "3px",
              }}>{wish.wish}</div>
              {wish.note && (
                <div style={{
                  fontFamily: "'Poppins', sans-serif", fontSize: "11px",
                  color: "#7A7060", fontWeight: 300, lineHeight: 1.6,
                }}>{wish.note}</div>
              )}
            </div>

            <div style={{ fontSize: "18px", marginTop: "2px" }}>{wish.emoji}</div>
          </div>
        ))}
      </div>

      {/* Total wishes tag */}
      <div style={{
        textAlign: "center", marginTop: "20px",
        fontFamily: "'Libre Baskerville', Georgia, serif",
        fontStyle: "italic", fontSize: "15px",
        color: "#7A7060",
      }}>& a thousand more wishes, always</div>
    </div>
  );
}
