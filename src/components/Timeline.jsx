import { useEffect, useRef, useState } from "react";

export default function Timeline({ config }) {
  const itemRefs = useRef([]);
  const [visibleItems, setVisibleItems] = useState([]);

  useEffect(() => {
    const observers = [];
    config.timeline.forEach((_, i) => {
      const obs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          setVisibleItems(prev => [...new Set([...prev, i])]);
          obs.disconnect();
        }
      }, { threshold: 0.3 });
      if (itemRefs.current[i]) obs.observe(itemRefs.current[i]);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, [config.timeline]);

  return (
    <div style={{
      maxWidth: "480px", margin: "0 auto",
      padding: "0 22px 40px", position: "relative", zIndex: 2,
    }}>

      {/* Section label */}
      <div style={{
        fontFamily: "'Poppins', sans-serif", fontSize: "11px",
        letterSpacing: "3px", textTransform: "uppercase",
        color: "#7A7060", textAlign: "center", marginBottom: "32px",
      }}>our story</div>

      {/* Vertical line */}
      <div style={{
        position: "relative",
        paddingLeft: "20px",
      }}>
        <div style={{
          position: "absolute", left: "20px", top: 0, bottom: 0,
          width: "1.5px",
          background: "linear-gradient(180deg, transparent, rgba(201,169,110,0.3) 10%, rgba(201,169,110,0.3) 90%, transparent)",
        }} />

        {config.timeline.map((item, i) => {
          const isLeft  = i % 2 === 0;
          const visible = visibleItems.includes(i);
          const hasImage = item.image;

          return (
            <div
              key={i}
              ref={el => itemRefs.current[i] = el}
              className={`timeline-item ${isLeft ? "timeline-left" : "timeline-right"}`}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: isLeft ? "flex-start" : "flex-end",
                marginBottom: "36px",
                paddingLeft: "36px",
                opacity: visible ? 1 : 0,
                transform: visible
                  ? "translateX(0)"
                  : `translateX(${isLeft ? "-20px" : "20px"})`,
                transition: `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`,
              }}
            >
              {/* Dot on the line */}
              <div className="timeline-dot" />

              {/* Card */}
              <div className="timeline-card" style={{
                background: "#111111",
                borderRadius: "16px",
                padding: hasImage ? "0 20px 18px 20px" : "18px 20px",
                boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
                border: "1px solid rgba(201,169,110,0.15)",
                maxWidth: "88%",
                position: "relative",
                overflow: "hidden",
              }}>
                {/* Image if present */}
                {hasImage && (
                  <div style={{
                    position: "relative",
                    marginBottom: "14px",
                    borderRadius: "10px 10px 0 0",
                    overflow: "hidden",
                    marginLeft: "-20px",
                    marginRight: "-20px",
                    marginTop: "-0px",
                  }}>
                    <div style={{
                      position: "relative",
                      aspectRatio: "16 / 9",
                      width: "100%",
                      overflow: "hidden",
                    }}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                        onError={e => e.currentTarget.style.display = "none"}
                      />
                      {/* Gold fade overlay */}
                      <div style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: "40px",
                        background: "linear-gradient(transparent, rgba(10,10,10,0.6))",
                        pointerEvents: "none",
                      }} />
                    </div>
                  </div>
                )}

                {/* Text content wrapper (for padding when image exists) */}
                <div style={{ paddingTop: hasImage ? "14px" : "0" }}>
                  {/* Emoji */}
                  <div style={{ fontSize: "26px", marginBottom: "8px" }}>{item.emoji}</div>

                  {/* Date */}
                  <div style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: "10px", letterSpacing: "2px",
                    textTransform: "uppercase", color: "#C9A96E",
                    marginBottom: "6px",
                  }}>{item.date}</div>

                  {/* Title */}
                  <div style={{
                    fontFamily: "'Libre Baskerville', Georgia, serif",
                    fontSize: "18px", fontWeight: 400, fontStyle: "italic",
                    color: "#F5F0E8", marginBottom: "6px", lineHeight: 1.3,
                  }}>{item.title}</div>

                  {/* Description */}
                  {item.description && (
                    <div style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: "12px", fontWeight: 300,
                      color: "#7A7060", lineHeight: 1.7,
                    }}>{item.description}</div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
