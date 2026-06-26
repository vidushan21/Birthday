import { useState } from "react";
import { config }      from "./config/clientConfig";
import LoginPage       from "./components/LoginPage";
import Hero            from "./components/Hero";
import Message         from "./components/Message";
import LoveEnvelope    from "./components/LoveEnvelope";
import PolaroidGallery from "./components/PolaroidGallery";
import Timeline        from "./components/Timeline";
import StarMap         from "./components/StarMap";
import Counter         from "./components/Counter";
import ScratchCard     from "./components/ScratchCard";
import WishList        from "./components/WishList";
import Footer          from "./components/Footer";
import MusicPlayer     from "./components/MusicPlayer";

export default function App() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div>
      {!unlocked ? (
        <LoginPage config={config} onUnlock={() => setUnlocked(true)} />
      ) : (
        <div style={{
          minHeight: "100vh",
          background: "#0A0A0A",
          overflowX: "hidden",
        }}>
          {/* 1. Her name + subtitle */}
          <Hero config={config} />

          {/* 2. Typewriter love message */}
          <Message config={config} />

          {/* 3. Animated envelope with secret letter */}
          <LoveEnvelope config={config} />

          {/* 4. Polaroid photo gallery */}
          <PolaroidGallery config={config} />

          {/* 5. Relationship milestone timeline */}
          <Timeline config={config} />

          {/* 6. Star map of the night they met */}
          <StarMap config={config} />

          {/* 7. Days together counter */}
          <Counter config={config} />

          {/* 8. Scratch card secret message */}
          <ScratchCard config={config} />

          {/* 9. Birthday wish list */}
          <WishList config={config} />

          {/* 10. Footer + branding */}
          <Footer config={config} />

          {/* 11. Floating music player */}
          <MusicPlayer config={config} />
        </div>
      )}
    </div>
  );
}
