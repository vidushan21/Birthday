import { useEffect, useRef } from "react";

function generateStars(seed, count) {
  const stars = [];
  let s = seed;
  for (let i = 0; i < count; i++) {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const x    = ((s >>> 0) % 1000) / 10;
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const y    = ((s >>> 0) % 1000) / 10;
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const size = 0.4 + ((s >>> 0) % 10) / 8;
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const brightness = 0.4 + ((s >>> 0) % 60) / 100;
    stars.push({ x, y, size, brightness });
  }
  return stars;
}

function dateSeed(dateStr) {
  let hash = 0;
  for (let c of dateStr) hash = ((hash << 5) - hash) + c.charCodeAt(0);
  return Math.abs(hash);
}

export default function StarMap({ config }) {
  const canvasRef = useRef(null);
  const date      = config.relationshipStartDate;
  const seed      = dateSeed(date);
  const stars     = generateStars(seed, 180);

  // Constellation lines (decorative fixed pattern)
  const constellationStars = [
    {x:30,y:25},{x:45,y:18},{x:60,y:28},{x:72,y:20},{x:85,y:30},
    {x:55,y:45},{x:40,y:55},{x:65,y:58},{x:50,y:70},
  ];
  const lines = [
    [0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[5,7],[7,8],[6,8],
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(rect.width, 300);
      const height = Math.round(width * 0.64);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const W = width;
      const H = height;

      // Sky gradient
      const grad = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W*0.7);
      grad.addColorStop(0, "#0A0A0A");
      grad.addColorStop(0.5, "#080808");
      grad.addColorStop(1, "#050505");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Draw stars
      stars.forEach(star => {
        const x = (star.x / 100) * W;
        const y = (star.y / 100) * H;
        ctx.beginPath();
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,240,${star.brightness})`;
        ctx.fill();
      });

      // Constellation lines
      ctx.strokeStyle = "rgba(201,169,110,0.4)";
      ctx.lineWidth   = 0.8;
      lines.forEach(([a, b]) => {
        const sa = constellationStars[a], sb = constellationStars[b];
        ctx.beginPath();
        ctx.moveTo((sa.x/100)*W, (sa.y/100)*H);
        ctx.lineTo((sb.x/100)*W, (sb.y/100)*H);
        ctx.stroke();
      });

      // Constellation dots (bright)
      constellationStars.forEach((s, i) => {
        const x = (s.x/100)*W, y = (s.y/100)*H;
        ctx.beginPath();
        ctx.arc(x, y, i === 0 ? 2.5 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(201,169,110,0.95)";
        ctx.fill();
      });

      // Center glow star
      ctx.font      = "14px serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#C9A96E";
      ctx.fillText("✦", W/2, H * 0.82);
    };

    render();
    const resizeObserver = new ResizeObserver(render);
    resizeObserver.observe(canvas);
    window.addEventListener("resize", render);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", render);
    };
  }, [date]);

  // Parse date for display
  const dateObj   = new Date(date);
  const formatted = dateObj.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  return (
    <div style={{ maxWidth: "480px", margin: "0 auto", padding: "0 22px 40px", zIndex: 2, position: "relative" }}>
      <div style={{
        fontFamily: "'Poppins', sans-serif", fontSize: "11px",
        letterSpacing: "3px", textTransform: "uppercase",
        color: "#7A7060", textAlign: "center", marginBottom: "20px",
      }}>the night sky when we met</div>

      <div style={{
        borderRadius: "20px", overflow: "hidden",
        boxShadow: "0 8px 32px rgba(0,0,0,0.8)",
        border: "1px solid rgba(201,169,110,0.2)",
        position: "relative",
      }}>
        <canvas ref={canvasRef} width={440} height={280}
          style={{ width: "100%", display: "block" }} />

        {/* Date overlay */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          background: "linear-gradient(transparent, rgba(5,5,5,0.92))",
          padding: "24px 16px 16px", textAlign: "center",
        }}>
          <div style={{
            fontFamily: "'Libre Baskerville', Georgia, serif",
            fontStyle: "italic", fontSize: "16px",
            color: "rgba(201,169,110,0.9)", letterSpacing: "0.5px",
          }}>{formatted}</div>
          <div style={{
            fontFamily: "'Poppins', sans-serif", fontSize: "10px",
            letterSpacing: "2px", textTransform: "uppercase",
            color: "rgba(122,112,96,0.8)", marginTop: "4px",
          }}>the stars on our first night</div>
        </div>
      </div>
    </div>
  );
}
