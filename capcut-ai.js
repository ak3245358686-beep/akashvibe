/* =========================================================
   AKASHVIBE ULTRA-CLEAN UI, CAPCUT ENHANCER & AI BRAIN (Part 1)
   ========================================================= */

const CapCutAI = {
  millionSongsPool: [],
  learnedTopics: JSON.parse(localStorage.getItem("av_deep_brain") || '["people lifestyle","creative art","street music","funny moments","travel","dance","aesthetic"]'),

  init() {
    this.cleanAllClutterUI();
    this.loadMillionSongStore();
    this.startAutoMixFeed();
    this.runCapCutAndLearningEngine();
  },

  // ১. উপরের সব অপশন, লম্বা ট্যাগ ও বিরক্তিকর বট লেখা সম্পূর্ণ গায়েব করা
  cleanAllClutterUI() {
    const style = document.createElement("style");
    style.innerHTML = `
      /* উপরের সব ক্যাটাগরি বাটন ও অপ্রয়োজনীয় অপশন বন্ধ */
      .top-bar, .music-controls, #soundBtn, .bot-badge { display: none !important; }
      
      /* Upload ও Account বাটন একদম উপরে স্লিম ও প্রিমিয়াম করা */
      .mb-fab { top: 14px !important; left: 14px !important; opacity: 0.9; }
      .mb-btn { background: rgba(0, 0, 0, 0.55) !important; backdrop-filter: blur(8px) !important; border: 1px solid rgba(255,255,255,0.25) !important; font-size: 11px !important; padding: 6px 12px !important; box-shadow: none !important; }

      /* CapCut Pro ফুটেজ কালার ও ক্ল্যারিটি এনহ্যান্সার */
      video {
        height: calc(100vh - 52px) !important;
        object-fit: cover !important;
        filter: contrast(1.12) saturate(1.22) brightness(1.04) !important;
      }

      /* ক্যাপশন ছোট ও পরিষ্কার রাখা (হিজিবিজি ট্যাগ থাকবে না) */
      .cap {
        max-width: 240px !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        font-size: 13px !important;
        color: #f0f0f0 !important;
      }
      .info { bottom: 68px !important; }
      .act { bottom: 75px !important; }
    `;
    document.head.appendChild(style);
  },

  // ২. কোনো অপশন ছাড়াই সব ধরনের মানুষের ভিডিও অটো-মিক্স করে আনা
  startAutoMixFeed() {
    const randomTopic = this.learnedTopics[Math.floor(Math.random() * this.learnedTopics.length)];
    if (typeof currentQuery !== "undefined" && typeof fetchVideos === "function") {
      currentQuery = randomTopic;
      fetchVideos(true);
    }
  },
  // ৩. মিলিয়ন গানের ভান্ডার থেকে অন-ডিমান্ড গান লোড করে MusicBot-এ পাঠানো (Part 2)
  loadMillionSongStore() {
    const queries = ["trending hits", "romantic acoustic", "chill lofi beats", "pop instrumental", "indie vibes", "viral reels music"];
    queries.forEach(q => {
      const cb = "avMillionCb_" + Math.floor(Math.random() * 999999);
      window[cb] = (data) => {
        if (data && data.results && typeof MusicBot !== "undefined") {
          data.results.forEach(item => {
            if (item.previewUrl) {
              MusicBot.songs.push({
                url: item.previewUrl,
                name: `🎵 ${item.trackName}`
              });
            }
          });
        }
        delete window[cb];
      };
      const s = document.createElement("script");
      s.src = atob("aHR0cHM6Ly9pdHVuZXMuYXBwbGUuY29tL3NlYXJjaD90ZXJtPQ==") + encodeURIComponent(q) + "&media=music&limit=30&callback=" + cb;
      document.body.appendChild(s);
    });
  },

  // ৪. নীরবে ইউজারের পছন্দ শেখা (Learning Bot) এবং ভিডিও উন্নত করা
  runCapCutAndLearningEngine() {
    let watchStart = Date.now();
    let currentCard = null;

    setInterval(() => {
      document.querySelectorAll(".card").forEach(card => {
        // ক্যাপশন থেকে হিজিবিজি কমা ও বাড়তি শব্দ ছেঁটে সুন্দর করা
        const capEl = card.querySelector(".cap");
        if (capEl && !capEl.dataset.cleaned) {
          capEl.dataset.cleaned = "1";
          const cleanWords = capEl.innerText.split(",").slice(0, 3).join(" • ");
          capEl.innerText = cleanWords || "Creative Moment ✨";
        }

        // ইউজার কোন ভিডিও কতক্ষণ দেখছে তা গোপনে শেখা
        const rect = card.getBoundingClientRect();
        if (rect.top >= -50 && rect.bottom <= window.innerHeight + 50) {
          if (currentCard !== card) {
            // আগের ভিডিওটি ৫ সেকেন্ডের বেশি দেখলে AI সেটি শিখে নেবে
            if (currentCard && (Date.now() - watchStart) > 5000) {
              const likedTag = currentCard.querySelector(".cap")?.innerText.split("•")[0]?.trim();
              if (likedTag && !this.learnedTopics.includes(likedTag)) {
                this.learnedTopics.push(likedTag);
                if (this.learnedTopics.length > 15) this.learnedTopics.shift();
                localStorage.setItem("av_deep_brain", JSON.stringify(this.learnedTopics));
              }
            }
            currentCard = card;
            watchStart = Date.now();
          }
        }
      });
    }, 1000);

    // শেখা ডেটা নিয়মিত আপনার Firebase-এ পাঠিয়ে দেওয়া (কোনো লেখা না দেখিয়ে)
    setInterval(() => {
      if (typeof db !== "undefined" && db) {
        const today = new Date().toISOString().split("T")[0];
        db.collection("ai_learning_logs").doc(today).set({
          lastActive: new Date().toISOString(),
          aiPreferredTopics: this.learnedTopics
        }, { merge: true }).catch(() => {});
      }
    }, 25000);
  }
};

window.addEventListener("DOMContentLoaded", () => CapCutAI.init());
