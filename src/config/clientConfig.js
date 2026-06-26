// =======================================================
// ✏️  CLIENT CONFIG — only edit this file per new order
// =======================================================

export const config = {

  // ── 🔐 LOGIN PAGE ──────────────────────────────────────
  unlockDate: "10.09.2024",
  loginHint: "Do you remember the evening you held your very first bouquet of roses — the night a certain someone finally found the courage?",

  // ── 🌹 HERO ────────────────────────────────────────────
  partnerName: "Pamoda",
  heroSubtitle: "happy birthday, my love",

  // ── 💬 TYPEWRITER MESSAGE ──────────────────────────────
  message: "The universe spent years arranging stars, rivers, and seasons — then spent a little extra time on you. \n\n I have loved sunsets, I have loved silence, I have loved rain — but nothing, nothing compares to loving you.\n\nHappy Birthday to the one thing this world got completely right. 🌹",

  // ── 💌 SECRET LETTER (used in envelope + reveal) ───────
  secretLetter: "Every single day with you feels like a love story I never want to finish reading. You are my favourite chapter, my most treasured verse.\n\nHere's to you — to your laughter that lights every room, to the way you make ordinary moments feel extraordinary. I am so endlessly grateful you are mine. 🌹\n\nHappy Birthday, my love.",

  // ── 📅 DAYS TOGETHER COUNTER ───────────────────────────
  relationshipStartDate: "2024-09-10",   // YYYY-MM-DD
  counterLabel: "Days of loving you",

  // ── 📷 POLAROID GALLERY ────────────────────────────────
  // Set to null for placeholder, or use image path/URL
  photos: [
    new URL("../assets/photos/2024_10_08_17_33_IMG_2909.JPG", import.meta.url).href,
    new URL("../assets/photos/WhatsApp Image 2026-06-26 at 23.19.06.jpeg", import.meta.url).href,
    new URL("../assets/photos/2024_09_08_11_42_IMG_3463.JPG", import.meta.url).href,
    new URL("../assets/photos/2024_10_10_14_28_IMG_3037.JPG", import.meta.url).href,
  ],
  photoCaptions: [
    "Our first day 🌸",
    "Always smiling 💕",
    "My favourite memory 🌹",
    "Forever & always ✨",
  ],

  // ── 🎵 MUSIC PLAYER ────────────────────────────────────
  songUrl: new URL("../assets/music/Stay With Me.mp3", import.meta.url).href,
  songLabel: "Stay With Me",

  // ── 🎥 MEMORY VIDEO ─────────────────────────────────────
  memoryVideoUrl: new URL("../assets/photos/WhatsApp Video 2026-06-26 at 23.13.08.mp4", import.meta.url).href,
  memoryVideoCaption: "our memories",

  // ── 📖 RELATIONSHIP TIMELINE ───────────────────────────
  timeline: [
  {
    emoji: "🌹",
    title: "The day it all began",
    description: "The moment I first saw you, I knew my world would never be the same again.",
    image: new URL("../assets/photos/2024_10_08_16_28_IMG_2784.JPG", import.meta.url).href,
  },
  {
    emoji: "✈️",
    title: "Our first adventure together",
    description: "Side by side, discovering the world — every road is beautiful when you are with me.",
    image: new URL("../assets/photos/2024_09_08_11_42_IMG_3463.JPG", import.meta.url).href,
  },
  {
    emoji: "💕",
    title: "The moment I fell for you",
    description: "It was quiet and ordinary — and then I looked at you and everything changed forever.",
    image: new URL("../assets/photos/2024_10_08_17_33_IMG_2909.JPG", import.meta.url).href,
  },
  {
    emoji: "👀",
    title: "Through my eyes",
    description: "This is how I see you — always. Radiant, effortless, and completely breathtaking.",
    image: new URL("../assets/photos/2024_10_23_16_12_IMG_3354.JPG", import.meta.url).href,
  },
  {
    emoji: "🫦",
    title: "Closer than words",
    description: "In that one moment, no words were needed. Just us, and everything we didn't have to say.",
    image: new URL("../assets/photos/2024_10_11_13_46_IMG_3092.JPG", import.meta.url).href,
  },
  {
    emoji: "🎂",
    title: "Your special day",
    description: "Today the world celebrates the most beautiful soul I have ever known. Happy Birthday, my love.",
    image: new URL("../assets/photos/2024_10_25_10_58_IMG_3476.JPG", import.meta.url).href,
  },
  {
    emoji: "😊",
    title: "That smile of yours",
    description: "The smile that makes everything right. I would do anything to see it every single day.",
    image: new URL("../assets/photos/2024_10_29_17_36_IMG_3674.JPG", import.meta.url).href,
  },
  {
    emoji: "🤝",
    title: "Hand in hand",
    description: "Wherever life takes us — I will always reach for your hand. Always.",
    image: new URL("../assets/photos/2024_10_10_14_28_IMG_3037.JPG", import.meta.url).href,
  },
  {
    emoji: "✨",
    title: "That smile says everything",
    description: "Pure joy. Pure love. This is my favourite version of you — happy, glowing, and mine.",
    image: new URL("../assets/photos/WhatsApp Image 2026-06-26 at 16.28.43.jpeg", import.meta.url).href,
  },
],

  // ── 🎴 SCRATCH CARD ────────────────────────────────────
  scratchMessage: "Spring comes every year without fail — but a girl like you, the universe only makes once.",

  // ── 🌟 WISH LIST ───────────────────────────────────────
  wishes: [
    { emoji: "🌸", wish: "May this year bring you more joy than you can hold",       note: "You deserve every happiness in this world." },
    { emoji: "💕", wish: "May every morning feel as warm as your smile",              note: "The world is brighter because of you." },
    { emoji: "✨", wish: "May your dreams quietly find their way to you",             note: "I'll be right here cheering you on." },
    { emoji: "🌹", wish: "May you always know how deeply you are loved",              note: "Not just today, but every single day." },
    { emoji: "🎶", wish: "May life always have a beautiful song playing for you",     note: "Our song plays in my heart always." },
    { emoji: "💫", wish: "May this birthday be the start of your most beautiful year", note: "Better things are coming, I just know it." },
  ],

  // ── 🏷️ FOOTER / BRANDING ───────────────────────────────
  footerText: "crafted with all my love, only for you",
  signoff:    "forever yours",
  brandName:  "LovePages.lk",
  brandLink:  "https://wa.me/94XXXXXXXXX",
};
