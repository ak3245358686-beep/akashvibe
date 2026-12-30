/* =========================================================
   AKASHVIBE MUSIC BOT & UI ENHANCER (100% Independent File)
   ========================================================= */

const MusicBot = {
  isPlaying: false,
  ctx: null,
  timer: null,
  step: 0,
  notes: [261.63, 329.63, 392.00, 493.88, 523.25, 493.88, 392.00, 329.63, 293.66, 349.23, 440.00, 523.25],

  init() {
    // ১. index.html এ হাত না দিয়েই সুন্দর সাউন্ড বাটন ও কমেন্ট বার ডিজাইন ইনজেক্ট করা
    const style = document.createElement("style");
    style.innerHTML = `
      .music-controls { position: fixed !important; top: 58px !important; right: 12px !important; z-index: 35 !important; display: flex !important; gap: 6px !important; }
      .sound-btn { background: rgba(15, 15, 15, 0.7) !important; backdrop-filter: blur(8px) !important; border: 1px solid rgba(255,255,255,0.35) !important; color: #fff !important; width: auto !important; height: 34px !important; padding: 0 12px !important; border-radius: 20px !important; font-size: 12px !important; font-weight: bold !important; box-shadow: 0 2px 8px rgba(0,0,0,0.5) !important; }
      .bottom-comment-bar { position: absolute !important; bottom: 20px !important; left: 12px !important; right: 12px !important; height: 42px !important; z-index: 30 !important; background: rgba(20, 20, 20, 0.92) !important; border: 1px solid rgba(255,255,255,0.3) !important; border-radius: 22px !important; padding: 0 16px !important; display: flex !important; align-items: center !important; justify-content: space-between !important; color: #fff !important; font-size: 13px !important; }
      .act { bottom: 82px !important; }
      .info { bottom: 75px !important; }
      video { preload: metadata; }
    `;
    document.head.appendChild(style);

    const btn = document.getElementById("soundBtn");
    if (btn) btn.innerHTML = "🔇 OFF";

    // ২. ভিডিও আটকে যাওয়া (Buffering) বন্ধ করার অটো অপ্টিমাইজার
    setInterval(() => {
      document.querySelectorAll("video").forEach(v => {
        const rect = v.getBoundingClientRect();
        const isVisible = rect.top >= -100 && rect.bottom <= window.innerHeight + 100;
        if (!isVisible && !v.paused) {
          v.pause();
        }
      });
    }, 1000);
  },

  toggle() {
    const btn = document.getElementById("soundBtn");
    this.isPlaying = !this.isPlaying;
    document.querySelectorAll("video").forEach(v => v.muted = !this.isPlaying);

    if (this.isPlaying) {
      if (btn) btn.innerHTML = "🔊 ON";
      this.startMelody();
    } else {
      if (btn) btn.innerHTML = "🔇 OFF";
      this.stopMelody();
    }
  },

  startMelody() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === "suspended") this.ctx.resume();

    this.stopMelody();
    this.playNote();
    this.timer = setInterval(() => this.playNote(), 650);
  },

  playNote() {
    if (!this.isPlaying || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(this.notes[this.step % this.notes.length], this.ctx.currentTime);

    gain.gain.setValueAtTime(0.09, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 1.2);
    this.step++;
  },

  stopMelody() {
    if (this.timer) clearInterval(this.timer);
  },

  nextTrack() {
    this.notes = this.notes.map(n => n > 400 ? n * 0.75 : n * 1.25);
    if (this.isPlaying) this.startMelody();
    alert("🎵 ব্যাকগ্রাউন্ড মিউজিকের সুর পরিবর্তন হয়েছে!");
  }
};

window.addEventListener("DOMContentLoaded", () => MusicBot.init());
