/* =========================================================
   AKASHVIBE PRO FEATURES & AUTO-AUDIO ENGINE (Part 1)
   ========================================================= */

const MusicBot = {
  isPlaying: false,
  ctx: null,
  timer: null,
  step: 0,
  lastTap: 0,
  notes: [261.63, 329.63, 392.00, 493.88, 523.25, 493.88, 392.00, 329.63, 293.66, 349.23, 440.00, 523.25],

  init() {
    const style = document.createElement("style");
    style.innerHTML = `
      .music-controls, #soundBtn { display: none !important; }
      .comment-modal { height: 78% !important; padding-bottom: 65px !important; z-index: 999 !important; }
      .cm-input-box { position: sticky !important; bottom: 0 !important; background: #111 !important; padding: 12px !important; border-top: 1px solid #333 !important; z-index: 1000 !important; }
      .bottom-comment-bar { bottom: 18px !important; z-index: 30 !important; }
      
      .av-search-btn { position: fixed; top: 58px; right: 12px; z-index: 40; background: rgba(255,255,255,0.2); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.3); color: #fff; width: 34px; height: 34px; border-radius: 50%; font-size: 15px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
      .av-search-box { display: none; position: fixed; top: 55px; left: 12px; right: 12px; z-index: 60; background: #181818; padding: 6px 12px; border-radius: 25px; border: 1px solid #ff2a5f; gap: 8px; }
      .av-search-input { flex: 1; background: none; border: none; color: #fff; outline: none; font-size: 14px; }
      
      .big-heart { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) scale(0); font-size: 85px; pointer-events: none; z-index: 50; animation: popHeart 0.7s ease-out forwards; }
      @keyframes popHeart { 0% { transform: translate(-50%, -50%) scale(0.2); opacity: 1; } 50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; } 100% { transform: translate(-50%, -50%) scale(1); opacity: 0; } }

      .vid-progress { position: absolute; bottom: 54px; left: 0; height: 3px; background: #ff2a5f; width: 0%; z-index: 25; transition: width 0.1s linear; }
    `;
    document.head.appendChild(style);

    const searchUI = `
      <button class="av-search-btn" onclick="MusicBot.toggleSearch()">🔍</button>
      <div class="av-search-box" id="avSearchBox">
        <input type="text" id="avSearchInput" class="av-search-input" placeholder="যেকোনো ভিডিও খুঁজুন (যেমন: rain, car, cat)...">
        <button onclick="MusicBot.doSearch()" style="background:#ff2a5f; border:none; color:#fff; padding:4px 12px; border-radius:15px; font-weight:bold;">Go</button>
        <button onclick="MusicBot.toggleSearch()" style="background:none; border:none; color:#aaa; font-size:16px;">✖</button>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", searchUI);
    setInterval(() => {
      document.querySelectorAll(".bot-badge").forEach(el => {
        if (el.innerText.includes("MasterBot")) el.innerText = "✨ Verified by AkashVibe AI";
      });

      document.querySelectorAll(".card").forEach(card => {
        if (card.dataset.enhanced) return;
        card.dataset.enhanced = "1";

        const vid = card.querySelector("video");
        if (!vid) return;

        const bar = document.createElement("div");
        bar.className = "vid-progress";
        card.appendChild(bar);
        vid.addEventListener("timeupdate", () => {
          if (vid.duration) bar.style.width = ((vid.currentTime / vid.duration) * 100) + "%";
        });

        vid.onclick = () => {
          this.startAudioOnTouch();
          const now = Date.now();
          if (now - this.lastTap < 300) {
            const heart = document.createElement("div");
            heart.className = "big-heart";
            heart.innerText = "❤️";
            card.appendChild(heart);
            setTimeout(() => heart.remove(), 700);

            const likeBtn = card.querySelector(".act-item");
            if (likeBtn && !likeBtn.querySelector(".btn").classList.contains("liked")) {
              likeBtn.click();
            }
          } else {
            if (vid.paused) vid.play(); else vid.pause();
          }
          this.lastTap = now;
        };
      });
    }, 800);

    window.addEventListener("touchstart", () => this.startAudioOnTouch(), { once: true });
  },

  toggleSearch() {
    const box = document.getElementById("avSearchBox");
    box.style.display = box.style.display === "flex" ? "none" : "flex";
    if (box.style.display === "flex") document.getElementById("avSearchInput").focus();
  },

  doSearch() {
    const q = document.getElementById("avSearchInput").value.trim();
    if (!q) return;
    if (typeof currentQuery !== "undefined" && typeof fetchVideos === "function") {
      currentQuery = q;
      fetchVideos(true);
      this.toggleSearch();
    }
  },

  startAudioOnTouch() {
    if (!this.isPlaying) {
      this.isPlaying = true;
      document.querySelectorAll("video").forEach(v => v.muted = false);
      this.startMelody();
    }
  },

  toggle() { this.startAudioOnTouch(); },

  startMelody() {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (this.ctx.state === "suspended") this.ctx.resume();
    this.stopMelody();
    this.playNote();
    this.timer = setInterval(() => this.playNote(), 600);
  },

  playNote() {
    if (!this.isPlaying || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(this.notes[this.step % this.notes.length], this.ctx.currentTime);
    gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.1);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 1.1);
    this.step++;
  },

  stopMelody() {
    if (this.timer) clearInterval(this.timer);
  }
};

window.addEventListener("DOMContentLoaded", () => MusicBot.init());
