import { useEffect, useRef, useState } from "react";

export default function Gallery({ config }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{
      maxWidth: "480px", margin: "0 auto", padding: "0 22px 36px",
      position: "relative", zIndex: 2,
    }}>

      <div style={{
        fontFamily: "'Raleway', sans-serif", fontSize: "11px",
        letterSpacing: "3px", textTransform: "uppercase",
        color: "var(--muted)", textAlign: "center", marginBottom: "16px",
      }}>our little moments</div>

      <div className="grid-cols-2-responsive" style={{
        display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px",
      }}>
        {[0,1,2,3].map((i) => (
          <div key={i} style={{
            display: "flex", flexDirection: "column",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`,
          }}>
            <div style={{
              aspectRatio: "1/1", borderRadius: "14px", overflow: "hidden",
              background: "linear-gradient(135deg, var(--blush), #EDD5D5)",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "3px solid white",
              boxShadow: "0 4px 14px rgba(61,34,37,0.09)",
            }}>
              {config.photos && config.photos[i] ? (
                <img
                  src={config.photos[i]} alt={`Memory ${i+1}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <div style={{
                  textAlign: "center", color: "var(--muted)",
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: "12px", padding: "8px",
                }}>
                  <div style={{ fontSize: "28px", marginBottom: "6px" }}>📷</div>
                  Photo {i + 1}
                </div>
              )}
            </div>
            {config.photoCaptions && config.photoCaptions[i] && (
              <div style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontStyle: "italic", fontSize: "12px",
                color: "var(--muted)", textAlign: "center",
                marginTop: "6px", letterSpacing: "0.3px",
              }}>{config.photoCaptions[i]}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
