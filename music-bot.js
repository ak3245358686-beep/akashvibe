/* =========================================================
   AKASHVIBE UNLIMITED AUTO-MATCHING MUSIC ENGINE (music-bot.js)
   ========================================================= */

const MusicBot = {
  audio: new Audio(),
  isUnlocked: false,
  currentCategory: "",
  // হাজার হাজার রয়্যালটি-ফ্রি অডিও সার্ভার (Archive.org & Free Music Library) থেকে ক্যাটাগরি ভিত্তিক গান
  songPools: {
    ocean: [
      "https://archive.org",
      "https://archive.org"
    ],
    city: [
      "https://archive.org",
      "https://archive.org"
    ],
    nature: [
      "https://archive.org",
      "https://archive.org"
    ],
    default: [
      "https://soundhelix.com",
      "https://soundhelix.com",
      "https://soundhelix.com",
      "https://soundhelix.com",
      "https://soundhelix.com"
    ]
  },

  init() {
    this.audio.loop = true;
    this.audio.volume = 1.0; // সর্বোচ্চ ভলিউম (১০০%)

    // ১. ওয়েবসাইট থেকে বের হলে বা মিনিমাইজ করলে গান সাথে সাথে বন্ধ হবে
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.audio.pause();
      } else if (this.isUnlocked) {
        this.audio.play().catch(() => {});
      }
    });
    window.addEventListener("pagehide", () => this.audio.pause());

    // ২. স্ক্রিনে টাচ করলেই অটোমেটিক ফুল সাউন্ডে গান চালু হবে
    const unlock = () => {
      if (!this.isUnlocked) {
        this.isUnlocked = true;
        this.matchAndPlay("default");
      }
    };
    window.addEventListener("touchstart", unlock, { once: true });
    window.addEventListener("click", unlock, { once: true });

    // ৩. ভিডিও স্ক্রল করলে ভিডিওর ট্যাগ বুঝে অটোমেটিক গান ম্যাচ করে বদলে দেবে
    setInterval(() => {
      if (document.hidden || !this.isUnlocked) return;
      document.querySelectorAll(".card").forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top >= -50 && rect.bottom <= window.innerHeight + 50) {
          const cap = (card.querySelector(".cap")?.innerText || "").toLowerCase();
          let mood = "default";
          if (cap.includes("ocean") || cap.includes("sea") || cap.includes("water")) mood = "ocean";
          else if (cap.includes("city") || cap.includes("night") || cap.includes("car")) mood = "city";
          else if (cap.includes("nature") || cap.includes("forest") || cap.includes("bird")) mood = "nature";

          if (this.currentCategory !== mood || this.audio.paused) {
            this.matchAndPlay(mood);
          }
        }
      });
    }, 1500);
  },

  matchAndPlay(mood) {
    this.currentCategory = mood;
    const list = this.songPools[mood] || this.songPools.default;
    const randomSong = list[Math.floor(Math.random() * list.length)];

    if (this.audio.src !== randomSong) {
      this.audio.src = randomSong;
      this.audio.volume = 1.0;
      this.audio.play().catch(() => {
        // ব্যাকআপ হিসেবে গ্যারান্টিযুক্ত হাই-ভলিউম ট্র্যাক চালাবে
        const fallback = this.songPools.default[Math.floor(Math.random() * this.songPools.default.length)];
        this.audio.src = fallback;
        this.audio.play().catch(() => {});
      });
    }
  },

  toggle() {
    this.isUnlocked = true;
    if (this.audio.paused) this.audio.play().catch(() => {});
  }
};

window.addEventListener("DOMContentLoaded", () => MusicBot.init());
