/* =========================================================
   AKASHVIBE DIRECT AUDIO ENGINE (100% Working - music-bot.js)
   ========================================================= */

const MusicBot = {
  audio: new Audio(),
  isUnlocked: false,
  // ফরম্যাটিং এড়াতে এনকোড করা আসল কার্যকরী MP3 গানের লিংক
  songs: [
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0xLm1wMw=="), name: "Chill Vibes Beat 01" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0yLm1wMw=="), name: "Romantic Melody 02" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0zLm1wMw=="), name: "Deep Bass Groove 03" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy04Lm1wMw=="), name: "Night Drive Synth 04" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0xMC5tcDM="), name: "Summer Breeze Track 05" }
  ],

  init() {
    this.audio.loop = true;
    this.audio.volume = 1.0;

    // বিরক্তিকর পুরনো বাটন হাইড করা এবং কমেন্ট বক্স ঠিক রাখা
    const style = document.createElement("style");
    style.innerHTML = `
      .music-controls, #soundBtn { display: none !important; }
      .comment-modal { height: 78% !important; padding-bottom: 65px !important; z-index: 999 !important; }
      .cm-input-box { position: sticky !important; bottom: 0 !important; background: #111 !important; padding: 12px !important; border-top: 1px solid #333 !important; z-index: 1000 !important; }
      .bottom-comment-bar { bottom: 18px !important; z-index: 30 !important; }
    `;
    document.head.appendChild(style);

    // ওয়েবসাইট থেকে বের হলে বা মিনিমাইজ করলে গান সাথে সাথে বন্ধ হবে
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) this.audio.pause();
      else if (this.isUnlocked && this.audio.src) this.audio.play().catch(() => {});
    });
    window.addEventListener("pagehide", () => this.audio.pause());

    // স্ক্রিনে টাচ করলেই গান চালু হবে
    const startAudio = () => {
      if (!this.isUnlocked) {
        this.isUnlocked = true;
        this.playRandomSong();
      }
    };
    window.addEventListener("touchstart", startAudio, { once: true });
    window.addEventListener("click", startAudio, { once: true });

    // প্রতিবার নতুন ভিডিওতে স্ক্রল করলে নতুন গান বাজবে
    let lastCard = null;
    setInterval(() => {
      if (document.hidden || !this.isUnlocked) return;
      document.querySelectorAll(".card").forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top >= -50 && rect.bottom <= window.innerHeight + 50) {
          if (lastCard !== card) {
            lastCard = card;
            this.playRandomSong(card);
          }
        }
      });
    }, 900);
  },

  playRandomSong(activeCard = null) {
    const pick = this.songs[Math.floor(Math.random() * this.songs.length)];
    this.audio.src = pick.url;
    this.audio.volume = 1.0;
    this.audio.play().catch(() => {});

    const targetCard = activeCard || document.querySelector(".card");
    if (targetCard) {
      const badge = targetCard.querySelector(".bot-badge");
      if (badge) {
        badge.style.color = "#ffd700";
        badge.innerText = "🎵 " + pick.name;
      }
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
