/* =========================================================
   AKASHVIBE SYNCED MUSIC & CLEAN PAUSE ENGINE (Part 1)
   ========================================================= */

const MusicBot = {
  audio: new Audio(),
  nextAudio: new Audio(), // পরের গান আগে থেকেই রেডি রাখার জন্য (যাতে দেরি না হয়)
  isUnlocked: false,
  isUserPaused: false,
  playedIndexes: [],
  songs: [
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0xLm1wMw=="), name: "🎵 Chill Vibes Beat 01" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0yLm1wMw=="), name: "🎵 Romantic Melody 02" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0zLm1wMw=="), name: "🎵 Deep Bass Groove 03" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy00Lm1wMw=="), name: "🎵 Acoustic Soul 04" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy01Lm1wMw=="), name: "🎵 Golden Hour 05" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy02Lm1wMw=="), name: "🎵 Urban Rhythm 06" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy03Lm1wMw=="), name: "🎵 Sunset Dream 07" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy04Lm1wMw=="), name: "🎵 Night Drive Synth 08" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy05Lm1wMw=="), name: "🎵 Ocean Breeze 09" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0xMC5tcDM="), name: "🎵 Summer Breeze 10" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0xMi5tcDM="), name: "🎵 Velvet Sky 11" },
    { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0xNS5tcDM="), name: "🎵 Midnight Lo-Fi 12" }
  ],

  init() {
    this.audio.loop = true;
    this.audio.volume = 1.0;
    this.audio.preload = "auto";
    this.preloadNextTrack();

    // হালকা কালো (Sleek Transparent Black) পজ আইকন ও ক্লিন লেআউট
    const style = document.createElement("style");
    style.innerHTML = `
      .music-controls, #soundBtn { display: none !important; }
      .comment-modal { height: 78% !important; padding-bottom: 65px !important; z-index: 999 !important; }
      .cm-input-box { position: sticky !important; bottom: 0 !important; background: #111 !important; padding: 12px !important; border-top: 1px solid #333 !important; z-index: 1000 !important; }
      .bottom-comment-bar { bottom: 18px !important; z-index: 30 !important; }
      .pause-indicator { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 54px; height: 54px; border-radius: 50%; background: rgba(0, 0, 0, 0.38); backdrop-filter: blur(4px); border: 1px solid rgba(255, 255, 255, 0.25); display: flex; align-items: center; justify-content: center; pointer-events: none; z-index: 40; }
      .pause-triangle { width: 0; height: 0; border-top: 10px solid transparent; border-bottom: 10px solid transparent; border-left: 16px solid rgba(255, 255, 255, 0.85); margin-left: 4px; }
    `;
    document.head.appendChild(style);

    // বের হয়ে আবার ঢুকলে গান কনস্ট্যান্ট রাখা (ঠিক যেখান থেকে থেমেছিল সেখান থেকেই চলবে)
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.audio.pause();
      } else if (this.isUnlocked && !this.isUserPaused && this.audio.src) {
        this.audio.play().catch(() => {});
      }
    });
    // ভিডিওতে টাচ করলে হালকা কালো পজ আইকনসহ অফ/অন হওয়া (Part 2)
    document.addEventListener("click", (e) => {
      if (e.target && e.target.tagName === "VIDEO") {
        const vid = e.target;
        const card = vid.closest(".card");
        this.isUnlocked = true;

        if (!vid.paused) {
          vid.pause();
          this.audio.pause();
          this.isUserPaused = true;
          this.showPauseIcon(card, true);
        } else {
          this.isUserPaused = false;
          this.showPauseIcon(card, false);
          vid.play().catch(() => {});
          if (!this.audio.src) this.playNewSong(card);
          else this.audio.play().catch(() => {});
        }
      } else if (!this.isUnlocked) {
        this.isUnlocked = true;
        this.isUserPaused = false;
        this.playNewSong();
      }
    }, true);

    // ভিডিও চালু হওয়ার সাথে সাথেই (দেরি না করে) আগে থেকে লোড হওয়া গান বাজানো
    document.addEventListener("playing", (e) => {
      if (e.target && e.target.tagName === "VIDEO") {
        const card = e.target.closest(".card");
        this.showPauseIcon(card, false);
        if (this.isUnlocked && !this.isUserPaused) {
          this.playNewSong(card);
        }
      }
    }, true);
  },

  showPauseIcon(card, show) {
    if (!card) return;
    let icon = card.querySelector(".pause-indicator");
    if (show) {
      if (!icon) {
        icon = document.createElement("div");
        icon.className = "pause-indicator";
        icon.innerHTML = `<div class="pause-triangle"></div>`;
        card.appendChild(icon);
      }
    } else if (icon) {
      icon.remove();
    }
  },

  // রিপিট গান বন্ধ করার স্মার্ট অ্যালগরিদম (সব গান শেষ না হওয়া পর্যন্ত রিপিট হবে না)
  getUniqueSongIndex() {
    if (this.playedIndexes.length >= this.songs.length) {
      this.playedIndexes = [];
    }
    let idx;
    do {
      idx = Math.floor(Math.random() * this.songs.length);
    } while (this.playedIndexes.includes(idx));
    this.playedIndexes.push(idx);
    return idx;
  },

  preloadNextTrack() {
    const nextIdx = this.getUniqueSongIndex();
    this.nextAudio.src = this.songs[nextIdx].url;
    this.nextAudio.dataset.songName = this.songs[nextIdx].name;
    this.nextAudio.preload = "auto";
  },

  playNewSong(activeCard = null) {
    const readyUrl = this.nextAudio.src;
    const readyName = this.nextAudio.dataset.songName || "🎵 AkashVibe Track";

    this.audio.pause();
    this.audio.src = readyUrl;
    this.audio.currentTime = 0;
    this.audio.volume = 1.0;

    this.audio.play().then(() => {
      if (activeCard) {
        const badge = activeCard.querySelector(".bot-badge");
        if (badge) {
          badge.style.color = "#ffd700";
          badge.innerText = readyName;
        }
      }
    }).catch(() => {});

    // সাথে সাথে পরের ভিডিওর জন্য নতুন গান ব্যাকগ্রাউন্ডে লোড করে রাখা
    this.preloadNextTrack();
  },

  toggle() {}
};

window.addEventListener("DOMContentLoaded", () => MusicBot.init());
