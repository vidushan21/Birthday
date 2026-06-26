import { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";

export default function Message({ config }) {
  const [displayed, setDisplayed]   = useState("");
  const [typingDone, setTypingDone] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [triggerVisible, setTriggerVisible] = useState(true);
  const [triggerMounted, setTriggerMounted] = useState(true);
  const [closing, setClosing] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [touchDelta, setTouchDelta] = useState(0);
  const indexRef = useRef(0);
  const videoRef = useRef(null);
  const touchStartY = useRef(null);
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

  const openModal = () => {
    if (modalOpen) return;
    setTriggerVisible(false);
    setTimeout(() => setTriggerMounted(false), 220);
    setModalOpen(true);
    setClosing(false);
    setModalVisible(true);
    setContentVisible(false);
    setTimeout(() => setContentVisible(true), 300);
  };

  const closeModal = () => {
    if (!modalOpen || closing) return;
    setClosing(true);
    setModalVisible(false);
    setContentVisible(false);
    setTouchDelta(0);
    setTimeout(() => {
      setModalOpen(false);
      setClosing(false);
    }, 400);
    setTimeout(() => {
      setTriggerMounted(true);
      setTriggerVisible(true);
    }, 450);
  };

  const handleTouchStart = (e) => {
    if (!modalVisible) return;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    if (!modalVisible || touchStartY.current === null) return;
    const delta = e.touches[0].clientY - touchStartY.current;
    if (delta > 0) {
      e.preventDefault();
      setTouchDelta(delta > 120 ? 120 : delta);
    }
  };

  const handleTouchEnd = () => {
    if (!modalVisible) return;
    if (touchDelta > 80) {
      closeModal();
    } else {
      setTouchDelta(0);
    }
    touchStartY.current = null;
  };

  const triggerStyle = {
    opacity: triggerVisible ? 1 : 0,
    transition: "opacity 200ms ease",
    display: triggerMounted ? "flex" : "none",
    cursor: "pointer",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    margin: "0 auto 24px",
    width: "fit-content",
    background: "white",
    borderRadius: "18px",
    padding: "14px 20px",
    border: "1px solid rgba(46,134,171,0.15)",
    boxShadow: "0 12px 32px rgba(13,33,55,0.08)",
    fontFamily: "'Libre Baskerville', Georgia, serif",
    fontStyle: "italic",
    color: "var(--deep)",
  };

  const backdropStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    zIndex: 9999,
    background: "rgba(13,33,55,0.75)",
    backdropFilter: "blur(4px)",
    opacity: modalVisible ? 0.6 : 0,
    transition: "opacity 300ms ease",
    pointerEvents: modalOpen ? "auto" : "none",
  };

  const cardTransform = touchDelta > 0
    ? `translateY(${touchDelta}px)`
    : modalVisible
      ? "translateY(0)"
      : "translateY(100%)";

  const cardTransition = touchDelta > 0
    ? "none"
    : modalVisible
      ? "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)"
      : "transform 400ms ease-in";

  const contentStyle = {
    opacity: contentVisible ? 1 : 0,
    transition: contentVisible ? "opacity 400ms ease 300ms" : "opacity 400ms ease 0ms",
  };

  const modalContent = modalOpen ? ReactDOM.createPortal(
    <>
      <div style={backdropStyle} onClick={closeModal} />
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          height: "82vh",
          background: "white",
          borderRadius: "28px 28px 0 0",
          padding: "32px 28px 48px",
          overflowY: "auto",
          boxShadow: "0 -8px 48px rgba(13,33,55,0.2)",
          transform: cardTransform,
          transition: cardTransition,
          zIndex: 10000,
        }}
      >
        <div style={{
          width: "40px",
          height: "4px",
          borderRadius: "2px",
          background: "rgba(91,143,168,0.3)",
          margin: "0 auto 24px",
        }} />

        <button
          onClick={closeModal}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "rgba(46,134,171,0.1)",
            border: "none",
            color: "var(--rosedark)",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          ×
        </button>

        <div style={contentStyle}>
          <div style={{
            fontFamily: "'Libre Baskerville', Georgia, serif",
            fontSize: "14px",
            color: "var(--muted)",
            marginBottom: "20px",
          }}>
            My dearest {config.partnerName},
          </div>

          <div style={{
            width: "40px",
            height: "1px",
            background: "rgba(46,134,171,0.3)",
            margin: "0 auto 20px",
          }} />

          <div style={{
            fontFamily: "'Libre Baskerville', Georgia, serif",
            fontSize: "20px",
            fontStyle: "italic",
            fontWeight: 400,
            color: "var(--deep)",
            lineHeight: 2,
            textAlign: "left",
            whiteSpace: "pre-wrap",
          }}>
            {config.secretLetter}
          </div>

          <div style={{
            fontFamily: "'Libre Baskerville', Georgia, serif",
            fontSize: "16px",
            fontStyle: "italic",
            color: "var(--rosedark)",
            textAlign: "right",
            marginTop: "28px",
          }}>
            — {config.signoff} 🌹
          </div>

          <div style={{
            textAlign: "center",
            marginTop: "20px",
            fontSize: "22px",
          }}>
            🌹
          </div>
        </div>
      </div>
    </>,
    document.body
  ) : null;

  return (
    <div style={{
      maxWidth: "480px", margin: "0 auto",
      padding: "0 22px 36px", position: "relative", zIndex: 2,
    }}>

      {/* Typewriter card */}
      <div style={{
        background: "white", borderRadius: "20px", padding: "28px 24px",
        marginBottom: "28px",
        boxShadow: "0 8px 32px rgba(61,34,37,0.07)",
        border: "1px solid rgba(200,102,122,0.12)",
        position: "relative",
      }}>
        <div style={{
          fontFamily: "'Libre Baskerville', Georgia, serif",
          fontSize: "80px", color: "var(--rose)", opacity: 0.1,
          position: "absolute", top: "-12px", left: "14px",
          lineHeight: 1, pointerEvents: "none",
        }}>
          "
        </div>

        <div style={{
          fontFamily: "'Libre Baskerville', Georgia, serif",
          fontSize: "19px", fontWeight: 300, lineHeight: 1.9,
          color: "var(--deep)", whiteSpace: "pre-wrap",
          position: "relative", zIndex: 1,
        }}>
          {displayed}
          {!typingDone && (
            <span style={{
              display: "inline-block",
              width: "1px",
              height: "1.1em",
              background: "var(--deep)",
              marginLeft: "2px",
              animation: "blink 1s step-end infinite",
              verticalAlign: "bottom",
            }} />
          )}
        </div>
      </div>

      <div style={triggerStyle} onClick={openModal}>
        <span style={{ fontSize: "18px" }}>🪡</span>
        <span style={{
          fontFamily: "'Libre Baskerville', Georgia, serif",
          fontStyle: "italic",
          fontSize: "15px",
          color: "var(--deep)",
        }}>
          A letter from my heart
        </span>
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
          fontFamily: "'Raleway', Arial, sans-serif",
          fontSize: "12px", letterSpacing: "3px",
          color: "var(--muted)", textTransform: "uppercase",
          marginBottom: "14px",
        }}>
          our memories
        </div>

        <div style={{
          background: "white", borderRadius: "20px", overflow: "hidden",
          border: "1px solid rgba(200,102,122,0.15)",
          boxShadow: "0 8px 32px rgba(61,34,37,0.10)",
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
              background: "linear-gradient(135deg, var(--blush), #EDD5D5)",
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
                color: "var(--deep)",
                marginBottom: "8px",
              }}>
                our memories
              </div>
              <div style={{
                fontFamily: "'Raleway', Arial, sans-serif",
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "1.8px",
                color: "var(--muted)",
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
          color: "var(--muted)",
          textAlign: "center",
          marginTop: "10px",
          lineHeight: 1.6,
        }}>
          {config.memoryVideoCaption}
        </div>
      </div>

      {modalContent}
    </div>
  );
}
