/* =========================================================
   AKASHVIBE HIGH-VOLUME REAL SONGS & SILENCE FIX (music-bot.js)
   ========================================================= */

const MusicBot = {
  audio: new Audio(),
  isUnlocked: false,
  songList: [],
  audioCtx: null,
  gainNode: null,

  init() {
    this.audio.crossOrigin = "anonymous";
    this.audio.loop = true;
    this.audio.volume = 1.0;

    // ১. 'টুট টুট' (পাখির শব্দ) ও সমুদ্রের আওয়াজ চিরতরে বন্ধ করা
    const killOldNoises = () => {
      if (typeof LearningAI !== "undefined") {
        LearningAI.stopAllSounds();
        LearningAI.playContextualSound = () => {};
        LearningAI.createBirdChirp = () => {};
        LearningAI.createWaterOrWindSound = () => {};
        if (LearningAI.ctx && LearningAI.ctx.state !== "closed") {
          LearningAI.ctx.close().catch(() => {});
          LearningAI.ctx = null;
        }
      }
    };
    killOldNoises();
    setInterval(killOldNoises, 300);

    // ২. বাংলা, হিন্দি, ইংরেজি ও জনপ্রিয় গানের ৩০-সেকেন্ডের কাট-ক্লিপ লোড করা
    this.fetchRealSongs("arijit singh romantic hindi");
    this.fetchRealSongs("bangla hit songs");
    this.fetchRealSongs("atif aslam romantic");
    this.fetchRealSongs("english trending pop");

    // ৩. ওয়েবসাইট থেকে বের হলে বা মিনিমাইজ করলে গান সাথে সাথে বন্ধ হবে
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) this.audio.pause();
      else if (this.isUnlocked && this.audio.src) this.audio.play().catch(() => {});
    });
    window.addEventListener("pagehide", () => this.audio.pause());

    // ৪. স্ক্রিনে টাচ করলেই সাউন্ড বুস্টার (২ গুণ ভলিউম) সহ গান চালু হবে
    const unlock = () => {
      if (!this.isUnlocked) {
        this.isUnlocked = true;
        this.setupVolumeBooster();
        this.playNextCutSong();
      }
    };
    window.addEventListener("touchstart", unlock, { once: true });
    window.addEventListener("click", unlock, { once: true });

    // ৫. প্রতিবার নতুন ভিডিওতে স্ক্রল করলে নতুন গানের কাট-ক্লিপ বাজবে
    let lastCard = null;
    setInterval(() => {
      if (document.hidden || !this.isUnlocked) return;
      document.querySelectorAll(".card").forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top >= -50 && rect.bottom <= window.innerHeight + 50) {
          if (lastCard !== card) {
            lastCard = card;
            this.playNextCutSong(card);
          }
        }
      });
    }, 900);
  },

  // সাউন্ড ভলিউম ২ গুণ বাড়ানোর বুস্টার ইঞ্জিন
  setupVolumeBooster() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
      const source = this.audioCtx.createMediaElementSource(this.audio);
      this.gainNode = this.audioCtx.createGain();
      this.gainNode.gain.value = 2.0; // সাধারণ ভলিউমের চেয়ে ২ গুণ বেশি সাউন্ড
      source.connect(this.gainNode);
      this.gainNode.connect(this.audioCtx.destination);
    } catch (e) {
      this.audio.volume = 1.0;
    }
  },

  fetchRealSongs(query) {
    const cbName = "avSongCb_" + Math.floor(Math.random() * 100000);
    window[cbName] = (data) => {
      if (data && data.results) {
        data.results.forEach(track => {
          if (track.previewUrl) {
            this.songList.push({
              url: track.previewUrl,
              title: `${track.trackName} - ${track.artistName}`
            });
          }
        });
      }
      delete window[cbName];
    };
    const s = document.createElement("script");
    s.src = "https://apple.com" + `/search?term=${encodeURIComponent(query)}&media=music&limit=25&callback=${cbName}`;
    document.body.appendChild(s);
  },

  playNextCutSong(activeCard = null) {
    if (this.songList.length === 0) return;
    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
    const pick = this.songList[Math.floor(Math.random() * this.songList.length)];
    this.audio.src = pick.url;
    this.audio.volume = 1.0;
    this.audio.play().catch(() => {});

    const targetCard = activeCard || document.querySelector(".card");
    if (targetCard) {
      const badge = targetCard.querySelector(".bot-badge");
      if (badge) {
        badge.style.color = "#ffd700";
        badge.innerText = "🎵 " + pick.title;
      }
    }
  },

  toggle() {
    this.isUnlocked = true;
    if (!this.audioCtx) this.setupVolumeBooster();
    if (this.audio.paused) {
      if (!this.audio.src) this.playNextCutSong();
      else this.audio.play().catch(() => {});
    }
  }
};

window.addEventListener("DOMContentLoaded", () => MusicBot.init());
