/* =========================================================
   AKASHVIBE ULTRA-HD SMOOTH STREAM & DIRECT MUSIC (Part 1)
   ========================================================= */

const CapCutAI = {
  learnedTopics: JSON.parse(localStorage.getItem("av_deep_brain") || '["people lifestyle","creative art","street music","travel","dance","aesthetic"]'),

  init() {
    this.cleanAllClutterUI();
    this.upgradeToCrystalHD();
    this.injectGuaranteedMusic();
    this.runCapCutAndLearningEngine();
  },

  // ১. ক্লিন UI ও CapCut Pro শার্পনেস ফিল্টার
  cleanAllClutterUI() {
    const style = document.createElement("style");
    style.innerHTML = `
      .top-bar, .music-controls, #soundBtn, .bot-badge { display: none !important; }
      .mb-fab { top: 14px !important; left: 14px !important; opacity: 0.9; }
      .mb-btn { background: rgba(0, 0, 0, 0.55) !important; backdrop-filter: blur(8px) !important; border: 1px solid rgba(255,255,255,0.25) !important; font-size: 11px !important; padding: 6px 12px !important; box-shadow: none !important; }
      video {
        height: calc(100vh - 52px) !important;
        object-fit: cover !important;
        filter: contrast(1.1) saturate(1.15) brightness(1.03) !important;
      }
      .cap { max-width: 240px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; font-size: 13px !important; color: #f0f0f0 !important; }
      .info { bottom: 68px !important; }
      .act { bottom: 75px !important; }
    `;
    document.head.appendChild(style);
  },

  // ২. ভিডিও আটকে যাওয়া বন্ধ করে ক্রিস্টাল ক্লিয়ার Full HD / 4K লোড করা
  upgradeToCrystalHD() {
    if (typeof fetchVideos === "function") {
      window.fetchVideos = async function(reset = false) {
        if (isLoading) return;
        isLoading = true;
        if (reset) {
          feed.innerHTML = `<div class="ld">✨ Loading Ultra HD...</div>`;
          page = 1;
        }
        try {
          const randomTopic = CapCutAI.learnedTopics[Math.floor(Math.random() * CapCutAI.learnedTopics.length)];
          const q = currentQuery || randomTopic;
          // একসাথে মাত্র ৫টি ভিডিও আনবে যাতে নেট স্লো না হয় এবং ফাস্ট চলে
          const url = `${API_ENDPOINT}?key=${PIXABAY_KEY}&q=${encodeURIComponent(q)}&orientation=vertical&per_page=5&page=${page}&safesearch=true`;
          const res = await fetch(url);
          const data = await res.json();
          if (reset) feed.innerHTML = "";
          if (data.hits && data.hits.length > 0) {
            data.hits.sort(() => Math.random() - 0.5).forEach(item => {
              // সর্বোচ্চ পরিষ্কার HD/4K কোয়ালিটি (medium/large) নেওয়া
              const hdUrl = item.videos?.medium?.url || item.videos?.large?.url || item.videos?.small?.url;
              if (hdUrl) {
                addCard(item.id, hdUrl, item.user.replace(/\s+/g, '_'), item.tags, item.likes || 350);
              }
            });
            page++;
          }
        } catch (err) {
          if (reset) feed.innerHTML = `<div class="ld">Reconnecting...</div>`;
        } finally {
          isLoading = false;
        }
      };
      fetchVideos(true);
    }

    // স্ক্রিনের বাইরের ভিডিওগুলোর নেটওয়ার্ক লোড বন্ধ রাখা (যাতে বর্তমান ভিডিও একটুও না আটকায়)
    setInterval(() => {
      document.querySelectorAll("video").forEach(v => {
        const rect = v.getBoundingClientRect();
        const inView = rect.top >= -100 && rect.bottom <= window.innerHeight + 100;
        if (!inView && !v.paused) {
          v.pause();
        }
      });
    }, 600);
  },
  // ৩. ১০০% কার্যকরী ও নন-ব্লকিং মিউজিক স্ট্রিম (Part 2)
  injectGuaranteedMusic() {
    if (typeof MusicBot !== "undefined") {
      // Pixabay CDN ও সরাসরি আনব্লকড অডিও ট্র্যাক (যাতে ১০০% গান বাজে)
      MusicBot.songs = [
        { url: atob("aHR0cHM6Ly9jZG4ucGl4YWJheS5jb20vYXVkaW8vMjAyMi8wNS8yNy9hdWRpb18xODA4ZmJmMDdhLm1wMw=="), name: "🎵 Lofi Chill Vibes" },
        { url: atob("aHR0cHM6Ly9jZG4ucGl4YWJheS5jb20vYXVkaW8vMjAyMi8xMC8yNS9hdWRpb185NDZiYzY3NjBhLm1wMw=="), name: "🎵 Aesthetic Ambient" },
        { url: atob("aHR0cHM6Ly9jZG4ucGl4YWJheS5jb20vYXVkaW8vMjAyMi8wMy8xMC9hdWRpb19jOGM4YTczNDY3Lm1wMw=="), name: "🎵 Deep Beat Groove" },
        { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0xLm1wMw=="), name: "🎵 Acoustic Flow" },
        { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy0yLm1wMw=="), name: "🎵 Melodic Sunset" },
        { url: atob("aHR0cHM6Ly93d3cuc291bmRoZWxpeC5jb20vZXhhbXBsZXMvbXAzL1NvdW5kSGVsaXgtU29uZy04Lm1wMw=="), name: "🎵 Midnight Synth" }
      ];
      MusicBot.playedIndexes = [];
      MusicBot.preloadNextTrack();
    }
  },

  // ৪. গোপন লার্নিং বট ও ক্যাপশন ক্লিনার
  runCapCutAndLearningEngine() {
    let watchStart = Date.now();
    let currentCard = null;

    setInterval(() => {
      document.querySelectorAll(".card").forEach(card => {
        const capEl = card.querySelector(".cap");
        if (capEl && !capEl.dataset.cleaned) {
          capEl.dataset.cleaned = "1";
          const cleanWords = capEl.innerText.split(",").slice(0, 3).join(" • ");
          capEl.innerText = cleanWords || "Creative Moment ✨";
        }

        const rect = card.getBoundingClientRect();
        if (rect.top >= -50 && rect.bottom <= window.innerHeight + 50) {
          if (currentCard !== card) {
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
