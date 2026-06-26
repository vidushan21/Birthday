import { useEffect, useRef, useState } from "react";

export default function ScratchCard({ config }) {
  const canvasRef = useRef(null);
  const [scratching, setScratching] = useState(false);
  const [revealed, setRevealed]     = useState(false);
  const [percent, setPercent]       = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const initializeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(rect.width, 280);
      const height = Math.max(rect.height, 180);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#C9A96E";
      ctx.fillRect(0, 0, width, height);

      // Scratch hint text
      ctx.fillStyle = "rgba(10,10,10,0.8)";
      ctx.font = "bold 14px Poppins, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("✦ scratch here ✦", width / 2, height / 2 - 8);
      ctx.font = "12px Poppins, sans-serif";
      ctx.fillText("a secret awaits you", width / 2, height / 2 + 14);
    };

    initializeCanvas();
    const resizeObserver = new ResizeObserver(initializeCanvas);
    resizeObserver.observe(canvas);
    window.addEventListener("resize", initializeCanvas);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", initializeCanvas);
    };
  }, []);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width  / rect.width;
    const scaleY = canvas.height / rect.height;
    if (e.touches) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top)  * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top)  * scaleY,
    };
  };

  const scratch = (e) => {
    if (!scratching) return;
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext("2d");
    const pos    = getPos(e, canvas);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
    ctx.fill();
    checkReveal(ctx, canvas);
  };

  const checkReveal = (ctx, canvas) => {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] < 128) transparent++;
    }
    const p = Math.round((transparent / (pixels.length / 4)) * 100);
    setPercent(p);
    if (p > 55 && !revealed) {
      setRevealed(true);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <div style={{ maxWidth: "480px", margin: "0 auto", padding: "0 22px 40px", zIndex: 2, position: "relative" }}>
      <div style={{
        fontFamily: "'Poppins', sans-serif", fontSize: "11px",
        letterSpacing: "3px", textTransform: "uppercase",
        color: "#7A7060", textAlign: "center", marginBottom: "20px",
      }}>a little secret</div>

      <div style={{
        background: "#111111", borderRadius: "20px",
        padding: "24px", boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
        border: "1px solid rgba(201,169,110,0.15)",
      }}>
        {/* Hidden message underneath */}
        <div style={{
          textAlign: "center", padding: "28px 16px",
          position: "relative",
        }}>
          <div style={{ fontSize: "32px", marginBottom: "12px" }}>💌</div>
          <p style={{
            fontFamily: "'Libre Baskerville', Georgia, serif",
            fontSize: "18px", fontStyle: "italic", fontWeight: 300,
            color: "#F5F0E8", lineHeight: 1.8,
          }}>{config.scratchMessage}</p>

          {/* Scratch overlay canvas */}
          <canvas
            ref={canvasRef}
            width={320} height={180}
            onMouseDown={() => setScratching(true)}
            onMouseUp={() => setScratching(false)}
            onMouseMove={scratch}
            onTouchStart={() => setScratching(true)}
            onTouchEnd={() => setScratching(false)}
            onTouchMove={scratch}
            style={{
              position: "absolute", top: 0, left: 0,
              width: "100%", height: "100%",
              borderRadius: "12px", cursor: "crosshair",
              opacity: revealed ? 0 : 1,
              transition: "opacity 0.8s ease",
              touchAction: "none",
            }}
          />
        </div>

        {!revealed && (
          <div style={{
            fontFamily: "'Poppins', sans-serif", fontSize: "11px",
            color: "#7A7060", textAlign: "center",
            letterSpacing: "1px", marginTop: "8px",
          }}>{percent < 10 ? "scratch gently to reveal..." : percent < 40 ? "keep going... 🌸" : "almost there... 💕"}</div>
        )}
      </div>
    </div>
  );
}
