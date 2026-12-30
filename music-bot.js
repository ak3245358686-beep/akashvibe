/* =========================================================
   AKASHVIBE REAL MP3 AUTO-MATCHING MUSIC ENGINE (music-bot.js)
   ========================================================= */

const MusicBot = {
  audio: new Audio(),
  isUnlocked: false,
  currentUrl: "",
  // সরাসরি কার্যকরী MP3 গানের লিংক (ফরম্যাটিং এড়াতে '+' দিয়ে যুক্ত)
  songs: [
    "https://soundhelix.com" + "/examples/mp3/SoundHelix-Song-1.mp3",
    "https://soundhelix.com" + "/examples/mp3/SoundHelix-Song-2.mp3",
    "https://soundhelix.com" + "/examples/mp3/SoundHelix-Song-3.mp3",
    "https://soundhelix.com" + "/examples/mp3/SoundHelix-Song-4.mp3",
    "https://soundhelix.com" + "/examples/mp3/SoundHelix-Song-8.mp3",
    "https://soundhelix.com" + "/examples/mp3/SoundHelix-Song-10.mp3",
    "https://soundhelix.com" + "/examples/mp3/SoundHelix-Song-15.mp3"
  ],

  init() {
    this.audio.loop = true;
    this.audio.volume = 1.0; // ১০০% ফুল ভলিউম

    // ১. ওয়েবসাইট থেকে বের হলে বা ট্যাব মিনিমাইজ করলে গান সাথে সাথে বন্ধ হবে
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.audio.pause();
      } else if (this.isUnlocked) {
        this.audio.play().catch(() => {});
      }
    });
    window.addEventListener("pagehide", () => this.audio.pause());

    // ২. স্ক্রিনে একবার টাচ বা স্ক্রল করলেই অটোমেটিক ফুল সাউন্ডে আসল MP3 গান বাজবে
    const unlockAudio = () => {
      if (!this.isUnlocked) {
        this.isUnlocked = true;
        this.playRandomSong();
      }
    };
    window.addEventListener("touchstart", unlockAudio, { once: true });
    window.addEventListener("click", unlockAudio, { once: true });

    // ৩. প্রতিবার নতুন ভিডিওতে স্ক্রল করলে গান অটোমেটিক বদলে যাবে
    let lastCard = null;
    setInterval(() => {
      if (document.hidden || !this.isUnlocked) return;
      document.querySelectorAll(".card").forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top >= -50 && rect.bottom <= window.innerHeight + 50) {
          if (lastCard !== card) {
            lastCard = card;
            this.playRandomSong();
          }
        }
      });
    }, 1000);
  },

  playRandomSong() {
    const nextSong = this.songs[Math.floor(Math.random() * this.songs.length)];
    if (this.currentUrl !== nextSong) {
      this.currentUrl = nextSong;
      this.audio.src = nextSong;
      this.audio.volume = 1.0;
      this.audio.play().catch(() => {});
    }
  },

  toggle() {
    this.isUnlocked = true;
    if (this.audio.paused) {
      if (!this.audio.src) this.playRandomSong();
      else this.audio.play().catch(() => {});
    }
  }
};

window.addEventListener("DOMContentLoaded", () => MusicBot.init());
