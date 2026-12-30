/* =========================================================
   AKASHVIBE LEARNING AI & REALISTIC AMBIENT ENGINE (Part 1)
   ========================================================= */

const LearningAI = {
  ctx: null,
  activeNodes: [],
  audioUnlocked: false,
  currentMood: "nature",
  lastTap: 0,

  init() {
    this.injectCleanCSS();
    this.setupVisibilityLock();
    this.setupUserInteractions();
    this.startSmartObserver();
    this.upgradeProfileAndUpload();
  },

  // ১. ওয়েবসাইট থেকে বের হলেই সাউন্ড সাথে সাথে বন্ধ করার লক
  setupVisibilityLock() {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.stopAllSounds();
        document.querySelectorAll("video").forEach(v => v.pause());
      }
    });
    window.addEventListener("pagehide", () => this.stopAllSounds());
    window.addEventListener("blur", () => this.stopAllSounds());
  },

  stopAllSounds() {
    this.activeNodes.forEach(node => {
      try { node.stop(); node.disconnect(); } catch (e) {}
    });
    this.activeNodes = [];
  },

  unlockAudio() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    this.audioUnlocked = true;
  },

  // ২. ভিডিওর বিষয় অনুযায়ী আসল বাতাস, ঝর্ণা বা পাখির সাউন্ড তৈরি
  playContextualSound(tags) {
    if (!this.audioUnlocked || document.hidden) return;
    this.stopAllSounds();
    if (!this.ctx) return;

    const t = (tags || "").toLowerCase();
    if (t.includes("waterfall") || t.includes("ocean") || t.includes("water") || t.includes("rain") || t.includes("river")) {
      this.createWaterOrWindSound(400, 0.08); // ঝর্ণা ও পানির কলকল শব্দ
    } else if (t.includes("bird") || t.includes("forest") || t.includes("tree") || t.includes("nature")) {
      this.createWaterOrWindSound(250, 0.04); // হালকা বাতাসের শব্দ
      this.createBirdChirp(); // পাখির কিচিরমিচির
    } else {
      this.createWaterOrWindSound(180, 0.03); // মৃদু প্রাকৃতিক বাতাসের আবহ
    }
  },

  createWaterOrWindSound(filterFreq, vol) {
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = filterFreq;

    const gain = this.ctx.createGain();
    gain.gain.value = vol;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
    this.activeNodes.push(noise);
  },

  createBirdChirp() {
    const chirpInterval = setInterval(() => {
      if (!this.audioUnlocked || document.hidden || this.activeNodes.length === 0) {
        clearInterval(chirpInterval);
        return;
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;
      osc.type = "sine";
      osc.frequency.setValueAtTime(2200 + Math.random() * 800, now);
      osc.frequency.exponentialRampToValueAtTime(3200, now + 0.12);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    }, 2800);
  },
  // ৩. AI লার্নিং ও ভিডিও অপ্টিমাইজার
  startSmartObserver() {
    setInterval(() => {
      document.querySelectorAll(".bot-badge").forEach(el => {
        if (el.innerText.includes("MasterBot") || el.innerText.includes("AkashVibe")) {
          el.innerText = "🧠 AI Smart-Matched Audio & HD";
        }
      });

      document.querySelectorAll(".card").forEach(card => {
        if (card.dataset.aiReady) return;
        card.dataset.aiReady = "1";

        const vid = card.querySelector("video");
        const capText = card.querySelector(".cap")?.innerText || "";
        if (!vid) return;

        // ভিডিও স্ক্রিনে আসলে সেটির বিষয় বুঝে সাউন্ড চালানো ও লার্ন করা
        const obs = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              this.learnUserInterest(capText);
              this.playContextualSound(capText);
            }
          });
        }, { threshold: 0.7 });
        obs.observe(card);

        // ডাবল-ট্যাপ লাইক ও সিঙ্গেল-ট্যাপ প্লে/পজ
        vid.onclick = () => {
          this.unlockAudio();
          this.playContextualSound(capText);
          const now = Date.now();
          if (now - this.lastTap < 300) {
            const heart = document.createElement("div");
            heart.className = "big-heart";
            heart.innerText = "❤️";
            card.appendChild(heart);
            setTimeout(() => heart.remove(), 700);
            const likeBtn = card.querySelector(".act-item");
            if (likeBtn && !likeBtn.querySelector(".btn").classList.contains("liked")) likeBtn.click();
          } else {
            if (vid.paused) vid.play(); else { vid.pause(); this.stopAllSounds(); }
          }
          this.lastTap = now;
        };
      });
    }, 800);
  },

  // ইউজার কী পছন্দ করছে তা AI মেমোরিতে সেভ রাখা
  learnUserInterest(tags) {
    let prefs = JSON.parse(localStorage.getItem("av_ai_learning") || "{}");
    const firstWord = tags.split(",")[0]?.trim();
    if (firstWord) {
      prefs[firstWord] = (prefs[firstWord] || 0) + 1;
      localStorage.setItem("av_ai_learning", JSON.stringify(prefs));
    }
  },

  // ৪. প্রোফাইল ছবি (DP) ও ভিডিও পোস্ট করার আপগ্রেড
  upgradeProfileAndUpload() {
    const user = JSON.parse(localStorage.getItem("av_user_profile") || "null");
    if (user && user.avatarUrl) {
      const fab = document.querySelector(".mb-fab");
      if (fab) {
        fab.innerHTML = `
          <button class="mb-btn" onclick="MasterBot.openModal('uploadModal')">➕ Post Video</button>
          <button class="mb-btn" style="padding:3px 10px 3px 4px; display:flex; align-items:center; gap:6px;" onclick="MasterBot.openModal('accModal')">
            <img src="${user.avatarUrl}" style="width:24px; height:24px; border-radius:50%; object-fit:cover;"> ${user.name.split(" ")[0]}
          </button>
        `;
      }
    }

    // অ্যাকাউন্ট মোডালে প্রোফাইল পিকচার আপলোডের অপশন যোগ করা
    const origOpen = MasterBot.openModal.bind(MasterBot);
    MasterBot.openModal = function(id) {
      origOpen(id);
      if (id === "accModal" && !MasterBot.getUser()) {
        const body = document.getElementById("accBody");
        if (body && !document.getElementById("regAvatar")) {
          body.insertAdjacentHTML("afterbegin", `
            <label style="font-size:12px; color:#ccc; display:block; margin-bottom:4px;">প্রোফাইল পিকচার (DP) সিলেক্ট করুন:</label>
            <input type="file" id="regAvatar" accept="image/*" class="mb-input">
          `);
          const submitBtn = body.querySelector(".mb-submit");
          if (submitBtn) {
            submitBtn.onclick = () => {
              const file = document.getElementById("regAvatar").files[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = async (e) => {
                  await MasterBot.submitReg();
                  const u = MasterBot.getUser();
                  if (u) {
                    u.avatarUrl = e.target.result;
                    localStorage.setItem("av_user_profile", JSON.stringify(u));
                    location.reload();
                  }
                };
                reader.readAsDataURL(file);
              } else {
                MasterBot.submitReg();
              }
            };
          }
        }
      }
    };
  },

  injectCleanCSS() {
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
    `;
    document.head.appendChild(style);
  },

  setupUserInteractions() {
    const searchUI = `
      <button class="av-search-btn" onclick="LearningAI.toggleSearch()">🔍</button>
      <div class="av-search-box" id="avSearchBox">
        <input type="text" id="avSearchInput" class="av-search-input" placeholder="ভিডিও খুঁজুন (যেমন: waterfall, birds, rain)...">
        <button onclick="LearningAI.doSearch()" style="background:#ff2a5f; border:none; color:#fff; padding:4px 12px; border-radius:15px; font-weight:bold;">Go</button>
        <button onclick="LearningAI.toggleSearch()" style="background:none; border:none; color:#aaa; font-size:16px;">✖</button>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", searchUI);
    window.addEventListener("touchstart", () => this.unlockAudio(), { once: true });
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
  }
};

window.addEventListener("DOMContentLoaded", () => LearningAI.init());
