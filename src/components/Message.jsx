import { useEffect, useRef, useState } from "react";

export default function Message({ config }) {
  const [displayed, setDisplayed]   = useState("");
  const [typingDone, setTypingDone] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const indexRef = useRef(0);
  const videoRef = useRef(null);
  const msg = config.message;

  useEffect(() => {
    const t = setTimeout(() => {
      const iv = setInterval(() => {
        if (indexRef.current < msg.length) {
          setDisplayed(msg.substring(0, indexRef.current + 1));
          indexRef.current++;
        } else {
          clearInterval(iv);
          setTypingDone(true);
        }
      }, 36);
      return () => clearInterval(iv);
    }, 700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!videoRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVideoVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  const hasVideo = Boolean(config.memoryVideoUrl);

  return (
    <div style={{
      maxWidth: "480px", margin: "0 auto",
      padding: "0 22px 36px", position: "relative", zIndex: 2,
    }}>

      {/* Typewriter card */}
      <div style={{
        background: "#111111", borderRadius: "20px", padding: "28px 24px",
        marginBottom: "28px",
        boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
        border: "1px solid rgba(201,169,110,0.15)",
        position: "relative",
      }}>
        <div style={{
          fontFamily: "'Libre Baskerville', Georgia, serif",
          fontSize: "80px", color: "#C9A96E", opacity: 0.1,
          position: "absolute", top: "-12px", left: "14px",
          lineHeight: 1, pointerEvents: "none",
        }}>
          "
        </div>

        <div style={{
          fontFamily: "'Libre Baskerville', Georgia, serif",
          fontSize: "19px", fontWeight: 300, lineHeight: 1.9,
          color: "#F5F0E8", whiteSpace: "pre-wrap",
          position: "relative", zIndex: 1,
        }}>
          {displayed}
          {!typingDone && (
            <span style={{
              display: "inline-block",
              width: "1px",
              height: "1.1em",
              background: "#F5F0E8",
              marginLeft: "2px",
              animation: "blink 1s step-end infinite",
              verticalAlign: "bottom",
            }} />
          )}
        </div>
      </div>

      {/* Memory Video section */}
      <div
        ref={videoRef}
        style={{
          opacity: videoVisible ? 1 : 0,
          transform: videoVisible ? "translateY(0)" : "translateY(18px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontSize: "12px", letterSpacing: "3px",
          color: "#7A7060", textTransform: "uppercase",
          marginBottom: "14px",
        }}>
          our memories
        </div>

        <div style={{
          background: "#111111", borderRadius: "20px", overflow: "hidden",
          border: "1px solid rgba(201,169,110,0.15)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
        }}>
          {hasVideo ? (
            <video
              src={config.memoryVideoUrl}
              controls
              loop
              playsInline
              style={{ width: "100%", display: "block" }}
            />
          ) : (
            <div style={{
              position: "relative",
              aspectRatio: "16 / 9",
              background: "linear-gradient(135deg, #1A1A1A, #222222)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: "24px",
            }}>
              <div style={{ fontSize: "36px", marginBottom: "12px" }}>🎬</div>
              <div style={{
                fontFamily: "'Libre Baskerville', Georgia, serif",
                fontStyle: "italic",
                fontSize: "24px",
                color: "#F5F0E8",
                marginBottom: "8px",
              }}>
                our memories
              </div>
              <div style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "1.8px",
                color: "#7A7060",
              }}>
                video coming soon
              </div>
            </div>
          )}
        </div>

        <div style={{
          fontFamily: "'Libre Baskerville', Georgia, serif",
          fontStyle: "italic",
          fontSize: "14px",
          color: "#7A7060",
          textAlign: "center",
          marginTop: "10px",
          lineHeight: 1.6,
        }}>
          {config.memoryVideoCaption}
        </div>
      </div>
    </div>
  );
}
