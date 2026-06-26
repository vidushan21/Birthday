import { useEffect, useRef, useState } from "react";

const ROTATIONS = [-3, 2, -2, 3, -1, 2];

export default function PolaroidGallery({ config }) {
  const [visibleItems, setVisibleItems] = useState([]);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observers = [];
    config.photos.forEach((_, i) => {
      const obs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          setVisibleItems(prev => [...new Set([...prev, i])]);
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
      }}>our little moments</div>

      <div className="grid-cols-2-responsive" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px" }}>
        {config.photos.map((photo, i) => (
          <div key={i} ref={el => itemRefs.current[i] = el}
            style={{
              opacity: visibleItems.includes(i) ? 1 : 0,
              transform: visibleItems.includes(i)
                ? `rotate(${ROTATIONS[i % ROTATIONS.length]}deg)`
                : `rotate(${ROTATIONS[i % ROTATIONS.length]}deg) translateY(40px)`,
              transition: `opacity 0.7s ease ${i * 0.15}s, transform 0.7s ease ${i * 0.15}s`,
            }}>
            <div style={{
              background: "#1A1A1A",
              padding: "10px 10px 28px 10px",
              boxShadow: "0 6px 32px rgba(0,0,0,0.5)",
              borderRadius: "2px",
            }}>
              <div style={{
                width: "100%", aspectRatio: "1/1",
                background: "linear-gradient(135deg, #1A1A1A, #222222)",
                overflow: "hidden", display: "flex",
                alignItems: "center", justifyContent: "center",
              }}>
                {photo ? (
                  <img src={photo} alt={`Memory ${i+1}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <div style={{ textAlign: "center", color: "#7A7060", fontSize: "12px" }}>
                    <div style={{ fontSize: "26px", marginBottom: "4px" }}>📷</div>
                    Photo {i + 1}
                  </div>
                )}
              </div>
              <div style={{
                fontFamily: "'Libre Baskerville', Georgia, serif",
                fontStyle: "italic", fontSize: "12px",
                color: "#7A7060", textAlign: "center",
                marginTop: "8px", letterSpacing: "0.3px",
              }}>{config.photoCaptions?.[i] || ""}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
