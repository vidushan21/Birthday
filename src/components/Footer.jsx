export default function Footer({ config }) {
  return (
    <div style={{
      maxWidth: "480px", margin: "0 auto",
      padding: "0 22px 70px", position: "relative",
      zIndex: 2, textAlign: "center",
    }}>

      {/* Divider */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
        <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.3), transparent)" }} />
        <div style={{ fontSize: "14px", color: "#C9A96E" }}>✦</div>
        <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.3), transparent)" }} />
      </div>

      <p style={{
        fontFamily: "'Poppins', sans-serif", fontSize: "11px",
        letterSpacing: "2.5px", textTransform: "uppercase",
        color: "#7A7060", marginBottom: "8px",
      }}>{config.footerText}</p>

      <div style={{
        fontFamily: "'Libre Baskerville', Georgia, serif",
        fontSize: "28px", fontStyle: "italic", fontWeight: 300,
        color: "#C9A96E", marginBottom: "28px",
      }}>{config.signoff}</div>

      {/* Brand watermark */}
      {config.brandName && (
        <a href={config.brandLink || "#"} target="_blank" rel="noreferrer"
          style={{
            fontFamily: "'Poppins', sans-serif", fontSize: "10px",
            letterSpacing: "1.5px", textTransform: "uppercase",
            color: "rgba(122,112,96,0.35)", textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.color = "rgba(201,169,110,0.6)"}
          onMouseLeave={e => e.currentTarget.style.color = "rgba(122,112,96,0.35)"}
        >✦ {config.brandName}</a>
      )}
    </div>
  );
}
