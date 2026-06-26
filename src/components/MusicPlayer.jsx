import { useEffect, useRef, useState } from "react";

export default function MusicPlayer({ config }) {
  const [playing, setPlaying] = useState(true);
  const [shown, setShown] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!config.songUrl) return;

    const timer = window.setTimeout(() => {
      setShown(true);
    }, 300);

    const audio = audioRef.current;
    if (audio) {
      audio.play().catch(() => {});
      setPlaying(true);
    }

    return () => window.clearTimeout(timer);
  }, [config.songUrl]);

  if (!config.songUrl) return null;

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={config.songUrl} loop />
      <div style={{
        position: "fixed", top: "22px", right: "22px", zIndex: 999,
        opacity: shown ? 1 : 0,
        transform: shown ? "scale(1)" : "scale(0.7)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
      }}>
        <button
          onClick={toggle}
          title={playing ? "Turn music off" : "Turn music on"}
          aria-label={playing ? "Turn music off" : "Turn music on"}
          style={{
            width: "48px", height: "48px", borderRadius: "50%",
            background: playing ? "#C9A96E" : "#1A1A1A",
            color: playing ? "#0A0A0A" : "#C9A96E",
            border: "1px solid rgba(201,169,110,0.25)", cursor: "pointer",
            fontSize: "20px", display: "flex", alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 24px rgba(201,169,110,0.2)",
            transition: "background 0.3s, transform 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.06)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >{playing ? "🔊" : "🔈"}</button>
      </div>
    </>
  );
}
