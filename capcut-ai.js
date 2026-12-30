/* =========================================================
   AKASHVIBE CAPCUT VISUAL ENHANCER & DAILY LEARNING AI BOT
   ========================================================= */

const CapCutAI = {
  init() {
    this.injectCapCutLook();
    this.upgradeCategoriesWithRealCreators();
    this.startDailyLearningEngine();
  },

  // ১. CapCut স্টাইল ভিডিও কালার গ্রেডিং, স্পষ্টতা ও প্রফেশনাল এডিট লেআউট
  injectCapCutLook() {
    const style = document.createElement("style");
    style.innerHTML = `
      /* ফুটেজ ঝকঝকে ও সিনেম্যাটিক করা (CapCut HDR Filter) */
      video {
        filter: contrast(1.08) saturate(1.18) brightness(1.03) !important;
        transition: filter 0.3s ease;
      }
      /* সুন্দর ও গোছানো ইউজার ইনফো এবং বাটন পজিশন */
      .info { left: 14px !important; bottom: 72px !important; right: 72px !important; }
      .act { right: 10px !important; bottom: 78px !important; gap: 14px !important; }
      .btn { width: 44px !important; height: 44px !important; font-size: 20px !important; background: rgba(0,0,0,0.45) !important; }
    `;
    document.head.appendChild(style);
  },

  // ২. মানুষের বানানো ক্রিয়েটিভ ও Out-of-the-Box ভিডিও ক্যাটাগরি যোগ করা
  upgradeCategoriesWithRealCreators() {
    const topBar = document.querySelector(".top-bar");
    if (topBar) {
      topBar.innerHTML = `
        <button class="cat-btn active" onclick="changeCat('people lifestyle', this)">🔥 Real Vibes</button>
        <button class="cat-btn" onclick="changeCat('street dance music', this)">💃 Talent</button>
        <button class="cat-btn" onclick="changeCat('travel adventure', this)">✈️ Travel</button>
        <button class="cat-btn" onclick="changeCat('cinematic portrait', this)">🎬 Creators</button>
        <button class="cat-btn" onclick="changeCat('neon aesthetic', this)">✨ Out of Box</button>
      `;
      // শুরুতেই মানুষের ক্রিয়েটিভ ভিডিও লোড করা
      if (typeof currentQuery !== "undefined" && typeof fetchVideos === "function") {
        currentQuery = "people lifestyle";
        fetchVideos(true);
      }
    }
  },

  // ৩. ডেইলি লার্নিং বট (মানুষ কী বানাচ্ছে, কী দেখছে তা শিখে Firebase-এ পাঠানো)
  startDailyLearningEngine() {
    const today = new Date().toISOString().split("T")[0];
    let dailyStats = JSON.parse(localStorage.getItem("av_daily_ai_brain") || `{"date":"${today}","watchedTags":{},"likedSongs":[]}`);

    // ইউজার কোন ভিডিওতে বেশিক্ষণ থাকছে বা লাইক দিচ্ছে তা শেখা
    setInterval(() => {
      document.querySelectorAll(".card").forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top >= -50 && rect.bottom <= window.innerHeight + 50) {
          const cap = card.querySelector(".cap")?.innerText || "creative";
          const song = card.querySelector(".bot-badge")?.innerText || "";
          const key = cap.split(",")[0].trim();

          dailyStats.watchedTags[key] = (dailyStats.watchedTags[key] || 0) + 1;
          if (song.includes("🎵") && !dailyStats.likedSongs.includes(song)) {
            dailyStats.likedSongs.push(song);
          }
          localStorage.setItem("av_daily_ai_brain", JSON.stringify(dailyStats));
        }
      });
    }, 5000);

    // প্রতি ৩০ সেকেন্ড পরপর শেখা ডেটাগুলো আপনার Firebase-এ পাঠিয়ে দেওয়া
    setInterval(() => {
      if (typeof db !== "undefined" && db) {
        db.collection("ai_learning_logs").doc(today).set({
          updatedAt: new Date().toISOString(),
          learnedPatterns: dailyStats
        }, { merge: true }).catch(() => {});
      }
    }, 30000);
  }
};

window.addEventListener("DOMContentLoaded", () => CapCutAI.init());
