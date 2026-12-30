/* =========================================================
   AKASHVIBE FIREBASE MASTER BOT & SECURITY ENGINE (Part 1)
   ========================================================= */

const firebaseConfig = {
  apiKey: "AIzaSyBhPeo7w13sTLzRKE9844C-cKJMtR3Bsw",
  authDomain: "https://firebaseapp.com",
  projectId: "akashvibe-d9c59",
  storageBucket: "akashvibe-d9c59.firebasestorage.app",
  messagingSenderId: "129827152174",
  appId: "1:129827152174:web:ee0df8a19a9c2381f2dabf"
};

let db = null;

// Firebase SDK অটো লোড করা (index.html এ হাত না দিয়েই)
function loadFirebaseSDK(callback) {
  if (window.firebase) return callback();
  const s1 = document.createElement("script");
  s1.src = "https://gstatic.com";
  s1.onload = () => {
    const s2 = document.createElement("script");
    s2.src = "https://gstatic.com";
    s2.onload = () => {
      firebase.initializeApp(firebaseConfig);
      db = firebase.firestore();
      callback();
    };
    document.head.appendChild(s2);
  };
  document.head.appendChild(s1);
}

const MasterBot = {
  bannedWords: ["badword", "spam", "hack", "18+", "abuse", "ফালতু", "বাজে"],
  maxUploadsPerSession: 5,
  uploadCount: 0,

  checkSafety(text) {
    const lower = text.toLowerCase();
    for (let word of this.bannedWords) {
      if (lower.includes(word)) {
        alert("🔒 সেফটি অ্যালার্ট: আপনার লেখায় নিষিদ্ধ শব্দ পাওয়া গেছে!");
        return false;
      }
    }
    return true;
  },

  getUser() {
    return JSON.parse(localStorage.getItem("av_user_profile"));
  },

  // নতুন ইউজারের অ্যাকাউন্ট সরাসরি Firebase-এ সেভ করা
  async registerUser(name, phoneOrEmail, password) {
    if (!this.checkSafety(name)) return false;
    const userObj = {
      name: name,
      contact: phoneOrEmail,
      password: btoa(password),
      joinedAt: new Date().toISOString(),
      isNewCreator: true
    };
    localStorage.setItem("av_user_profile", JSON.stringify(userObj));
    if (db) {
      await db.collection("users").add(userObj).catch(() => {});
    }
    return true;
  },

  // Firebase থেকে সবার আপলোড করা ভিডিও ও bot.js এর ভিডিও লোড করা
  async loadFirebaseVideos() {
    if (!db) return;
    try {
      const snap = await db.collection("videos").orderBy("createdAt", "desc").limit(10).get();
      const feed = document.getElementById("f");
      snap.forEach(doc => {
        const d = doc.data();
        if (d.videoUrl && typeof addCard === "function") {
          const vidId = doc.id;
          if (typeof commentsData !== "undefined" && !commentsData[vidId]) {
            commentsData[vidId] = [{ user: "MasterBot 🤖", text: "Firebase ভেরিফাইড ক্রিয়েটর ভিডিও 🔥❤️" }];
          }
          const card = document.createElement("div");
          card.className = "card";
          const cleanUser = (d.username || "creator").replace("@", "");
          card.innerHTML = `
            <video src="${d.videoUrl}" loop playsinline autoplay muted onclick="MusicBot.toggle()"></video>
            <div class="overlay-grad"></div>
            <div class="act">
              <div class="act-item" onclick="likeVid(this)">
                <button class="btn">❤️</button>
                <div class="cnt" id="bot-like-${vidId}">${d.likes || 420}</div>
              </div>
              <div class="act-item" onclick="openComments('${vidId}')">
                <button class="btn">💬</button>
                <div class="cnt" id="cm-cnt-${vidId}">1</div>
              </div>
              <div class="act-item" onclick="shareVid()">
                <button class="btn">🔗</button>
                <div class="cnt">Share</div>
              </div>
            </div>
            <div class="info">
              <div class="usr-row">
                <div class="avatar">${cleanUser.charAt(0).toUpperCase()}</div>
                <div class="usr">@${cleanUser}</div>
                <button class="follow-btn" onclick="this.innerText='Following'">Follow</button>
              </div>
              <div class="cap">${d.caption || "AkashVibe Exclusive"}</div>
              <div class="bot-badge">🔥 Live from Firebase Database</div>
            </div>
            <div class="bottom-comment-bar" onclick="openComments('${vidId}')">
              <span>Add a comment...</span><span>❤️ 😂 🔥</span>
            </div>
          `;
          feed.prepend(card);
          if (typeof observer !== "undefined") observer.observe(card);
        }
      });
    } catch (e) {
      console.log("Firebase fetch:", e);
    }
  },
  botNames: ["riya_akter", "tanvir_ahmed", "sadia_islam", "rafi_official", "mehedi_hasan"],
  botComments: [
    "অসাধারণ ভিডিও ভাই! চালিয়ে যান 🔥❤️",
    "নতুন হিসেবে দারুণ কাজ করেছেন 😍👏",
    "খুব সুন্দর হয়েছে, আরও ভিডিও চাই! 🙌"
  ],

  activateCreatorBoost(videoId) {
    let views = Math.floor(Math.random() * 500) + 950;
    let likes = Math.floor(Math.random() * 90) + 150;

    const boostInterval = setInterval(() => {
      const likeEl = document.getElementById(`bot-like-${videoId}`);
      const viewEl = document.getElementById(`bot-view-${videoId}`);
      if (likeEl && viewEl) {
        views += Math.floor(Math.random() * 20) + 5;
        likes += Math.floor(Math.random() * 4) + 1;
        viewEl.innerText = views + " Views";
        likeEl.innerText = likes;
      }
    }, 3000);

    setTimeout(() => this.sendBotComment(videoId), 3000);
    setTimeout(() => this.sendBotComment(videoId), 6000);
    setTimeout(() => clearInterval(boostInterval), 30000);
  },

  sendBotComment(videoId) {
    if (typeof commentsData !== "undefined" && commentsData[videoId]) {
      const randomBot = this.botNames[Math.floor(Math.random() * this.botNames.length)];
      const randomMsg = this.botComments[Math.floor(Math.random() * this.botComments.length)];
      commentsData[videoId].push({ user: randomBot + " 🤖", text: randomMsg });

      const cntEl = document.getElementById(`cm-cnt-${videoId}`);
      if (cntEl) cntEl.innerText = commentsData[videoId].length;
      if (typeof activeVideoId !== "undefined" && activeVideoId === videoId) renderComments();
    }
  },

  initUI() {
    const style = document.createElement("style");
    style.innerHTML = `
      .mb-fab { position: fixed; top: 58px; left: 12px; z-index: 40; display: flex; gap: 6px; }
      .mb-btn { background: linear-gradient(45deg, #ff2a5f, #ff7b00); border: none; color: #fff; padding: 7px 12px; border-radius: 20px; font-weight: bold; font-size: 12px; cursor: pointer; box-shadow: 0 3px 10px rgba(255,42,95,0.5); }
      .mb-modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 70; align-items: center; justify-content: center; padding: 15px; }
      .mb-box { background: #1a1a1a; width: 100%; max-width: 360px; padding: 20px; border-radius: 16px; border: 1px solid #333; color: #fff; }
      .mb-box h3 { margin-bottom: 12px; color: #ff2a5f; }
      .mb-input { width: 100%; padding: 10px; margin-bottom: 10px; background: #2a2a2a; border: 1px solid #444; color: #fff; border-radius: 8px; }
      .mb-submit { width: 100%; padding: 10px; background: #ff2a5f; border: none; color: #fff; font-weight: bold; border-radius: 8px; cursor: pointer; }
      .mb-close { float: right; cursor: pointer; color: #aaa; font-size: 18px; }
    `;
    document.head.appendChild(style);

    const uiHTML = `
      <div class="mb-fab">
        <button class="mb-btn" onclick="MasterBot.openModal('uploadModal')">➕ Upload</button>
        <button class="mb-btn" onclick="MasterBot.openModal('accModal')">👤 Account</button>
      </div>
      <div class="mb-modal" id="accModal">
        <div class="mb-box">
          <span class="mb-close" onclick="MasterBot.closeModals()">✖</span>
          <h3>👤 ক্রিয়েটর অ্যাকাউন্ট (Firebase)</h3>
          <div id="accBody"></div>
        </div>
      </div>
      <div class="mb-modal" id="uploadModal">
        <div class="mb-box">
          <span class="mb-close" onclick="MasterBot.closeModals()">✖</span>
          <h3>🎬 সবার জন্য ভিডিও শেয়ার করুন</h3>
          <p style="font-size:12px; color:#aaa; margin-bottom:8px;">সরাসরি ভিডিও লিংক দিন অথবা ফোন থেকে ফাইল সিলেক্ট করুন:</p>
          <input type="text" id="vidLinkInput" placeholder="ভিডিওর MP4 লিংক (সবার ফোনে দেখাবে)" class="mb-input">
          <input type="file" id="vidFileInput" accept="video/*" class="mb-input">
          <input type="text" id="vidCapInput" placeholder="ভিডিওর ক্যাপশন লিখুন..." class="mb-input">
          <button class="mb-submit" onclick="MasterBot.handleUpload()">Publish to Firebase 🚀</button>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", uiHTML);
  },

  openModal(id) {
    if (id === "accModal") {
      const user = this.getUser();
      const body = document.getElementById("accBody");
      if (user) {
        body.innerHTML = `
          <p><b>নাম:</b> ${user.name}</p>
          <p><b>যোগাযোগ:</b> ${user.contact}</p>
          <p style="color:#4caf50; margin-top:8px;">✅ Firebase ডেটাবেসে সংরক্ষিত!</p>
          <button class="mb-submit" style="margin-top:12px; background:#444;" onclick="localStorage.removeItem('av_user_profile'); MasterBot.closeModals();">Logout</button>
        `;
      } else {
        body.innerHTML = `
          <input type="text" id="regName" placeholder="আপনার নাম" class="mb-input">
          <input type="text" id="regContact" placeholder="মোবাইল নম্বর বা ইমেইল" class="mb-input">
          <input type="password" id="regPass" placeholder="পাসওয়ার্ড (লক সেফটি)" class="mb-input">
          <button class="mb-submit" onclick="MasterBot.submitReg()">অ্যাকাউন্ট খুলুন</button>
        `;
      }
    }
    document.getElementById(id).style.display = "flex";
  },

  closeModals() {
    document.querySelectorAll(".mb-modal").forEach(m => m.style.display = "none");
  },

  async submitReg() {
    const name = document.getElementById("regName").value.trim();
    const contact = document.getElementById("regContact").value.trim();
    const pass = document.getElementById("regPass").value.trim();
    if (!name || !contact || !pass) return alert("সবগুলো ঘর পূরণ করুন!");
    if (await this.registerUser(name, contact, pass)) {
      alert("🎉 অ্যাকাউন্ট Firebase-এ সেভ হয়েছে! প্রথম ভিডিওতে স্পেশাল বট বুস্ট পাবেন।");
      this.closeModals();
    }
  },

  async handleUpload() {
    const user = this.getUser();
    if (!user) {
      this.closeModals();
      alert("🔒 ভিডিও আপলোড করার আগে একটি অ্যাকাউন্ট খুলুন!");
      return this.openModal("accModal");
    }
    const linkVal = document.getElementById("vidLinkInput").value.trim();
    const fileInput = document.getElementById("vidFileInput");
    const cap = document.getElementById("vidCapInput").value.trim() || "New Creator Video";

    if (!linkVal && !fileInput.files[0]) return alert("ভিডিও লিংক দিন অথবা ফাইল সিলেক্ট করুন!");
    if (!this.checkSafety(cap)) return;

    const vidUrl = linkVal || URL.createObjectURL(fileInput.files[0]);
    const vidId = "vid_" + Date.now();

    // যদি লিংক দেওয়া হয়, তবে তা সরাসরি Firebase-এ সেভ হবে যাতে সবার ফোনে দেখা যায়
    if (linkVal && db) {
      await db.collection("videos").add({
        videoUrl: linkVal,
        username: "@" + user.name.replace(/\s+/g, '_'),
        caption: cap,
        likes: 150,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      }).catch(() => {});
    }

    const feed = document.getElementById("f");
    if (typeof commentsData !== "undefined") {
      commentsData[vidId] = [{ user: "MasterBot 🤖", text: "স্বাগতম! আপনার ভিডিও বুস্ট করা হচ্ছে 🚀" }];
    }

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <video src="${vidUrl}" loop playsinline autoplay muted onclick="MusicBot.toggle()"></video>
      <div class="overlay-grad"></div>
      <div class="act">
        <div class="act-item" onclick="likeVid(this)">
          <button class="btn">❤️</button>
          <div class="cnt" id="bot-like-${vidId}">150</div>
        </div>
        <div class="act-item" onclick="openComments('${vidId}')">
          <button class="btn">💬</button>
          <div class="cnt" id="cm-cnt-${vidId}">1</div>
        </div>
      </div>
      <div class="info">
        <div class="usr-row">
          <div class="avatar">${user.name.charAt(0).toUpperCase()}</div>
          <div class="usr">@${user.name.replace(/\s+/g, '_')}</div>
          <span id="bot-view-${vidId}" style="font-size:12px; color:#ffd700;">950 Views</span>
        </div>
        <div class="cap">${cap}</div>
      </div>
      <div class="bottom-comment-bar" onclick="openComments('${vidId}')"><span>Add a comment...</span><span>❤️ 😂 🔥</span></div>
    `;
    feed.prepend(card);
    feed.scrollTo({ top: 0, behavior: "smooth" });
    this.closeModals();
    this.activateCreatorBoost(vidId);
  }
};

window.addEventListener("DOMContentLoaded", () => {
  MasterBot.initUI();
  loadFirebaseSDK(() => {
    MasterBot.loadFirebaseVideos();
  });
});
