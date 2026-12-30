/* =========================================================
   AKASHVIBE MUSIC BOT (Auto Soothing & Melodic Sound Engine)
   ========================================================= */

const MusicBot = {
  isPlaying: false,
  audioEl: null,
  trackIndex: 0,
  // কার্যকরী ও শ্রুতিমধুর ইন্সট্রুমেন্টাল ট্র্যাক লিস্ট
  tracks: [
    "https://pixabay.com" + "/audio/2022/05/27/audio_1808fbf07a.mp3",
    "https://pixabay.com" + "/audio/2022/10/25/audio_946bc6760a.mp3",
    "https://pixabay.com" + "/audio/2022/03/10/audio_c8c8a73467.mp3"
  ],

  init() {
    this.audioEl = new Audio();
    this.audioEl.loop = true;
    this.audioEl.volume = 0.5;
    this.audioEl.src = this.tracks[0];
  },

  toggle() {
    const btn = document.getElementById("soundBtn");
    this.isPlaying = !this.isPlaying;
    document.querySelectorAll("video").forEach(v => v.muted = !this.isPlaying);

    if (this.isPlaying) {
      if (btn) btn.innerText = "🔊";
      this.audioEl.play().catch(() => {
        // ব্রাউজার ব্লক করলে পরবর্তী ট্র্যাক লোড করবে
        this.nextTrack();
      });
    } else {
      if (btn) btn.innerText = "🔇";
      this.audioEl.pause();
    }
  },

  nextTrack() {
    this.trackIndex = (this.trackIndex + 1) % this.tracks.length;
    this.audioEl.src = this.tracks[this.trackIndex];
    if (this.isPlaying) {
      this.audioEl.play().catch(() => {});
    }
  }
};

window.addEventListener("DOMContentLoaded", () => MusicBot.init());
