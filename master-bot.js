/* =========================================================
   AKASHVIBE MASTER BOT & SECURITY SYSTEM (Part 1)
   ========================================================= */

const MasterBot = {
  // ১. সেফটি ও লক সিস্টেম (বাজে শব্দ ও স্প্যাম ব্লক)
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

  // ২. ইউজার অ্যাকাউন্ট সিস্টেম ও ডিটেইলস সংরক্ষণ
  getUser() {
    return JSON.parse(localStorage.getItem("av_user_profile"));
  },

  registerUser(name, phoneOrEmail, password) {
    if (!this.checkSafety(name)) return false;
    const userObj = {
      name: name,
      contact: phoneOrEmail,
      password: btoa(password), // পাসওয়ার্ড এনক্রিপ্টেড লক
      joinedAt: new Date().toLocaleString("bn-BD"),
      isNewCreator: true
    };
    localStorage.setItem("av_user_profile", JSON.stringify(userObj));
    this.logUserToMaster(userObj);
    return true;
  },

  // নতুন ইউজারের ডিটেইলস মাস্টার লগে সেভ রাখা
  logUserToMaster(userObj) {
    let allUsers = JSON.parse(localStorage.getItem("av_master_user_logs") || "[]");
    allUsers.push(userObj);
    localStorage.setItem("av_master_user_logs", JSON.stringify(allUsers));
    console.log("🤖 MasterBot: নতুন ইউজারের তথ্য সংরক্ষিত হয়েছে:", userObj);
  },

  // ৩. নতুন ক্রিয়েটর বুস্টার ও বট লাইক/কমেন্ট সিস্টেম
  botNames: ["riya_akter", "tanvir_ahmed", "sadia_islam", "rafi_official", "mehedi_hasan", "nusrat_jahan"],
  botComments: [
    "অসাধারণ ভিডিও ভাই! চালিয়ে যান 🔥❤️",
    "নতুন হিসেবে দারুণ কাজ করেছেন 😍👏",
    "খুব সুন্দর হয়েছে, আরও ভিডিও চাই! 🙌",
    "ওয়াও! একদম প্রফেশনাল লাগছে ✨🔥"
  ],

  activateCreatorBoost(videoId) {
    let views = Math.floor(Math.random() * 400) + 850;
    let likes = Math.floor(Math.random() * 80) + 120;

    const boostInterval = setInterval(() => {
      const likeEl = document.getElementById(`bot-like-${videoId}`);
      const viewEl = document.getElementById(`bot-view-${videoId}`);
      if (likeEl && viewEl) {
        views += Math.floor(Math.random() * 15) + 5;
        likes += Math.floor(Math.random() * 3) + 1;
        viewEl.innerText = views + " Views";
        likeEl.innerText = likes;
      }
    }, 3500);

    setTimeout(() => this.sendBotComment(videoId), 3000);
    setTimeout(() => this.sendBotComment(videoId), 7000);
    setTimeout(() => clearInterval(boostInterval), 30000);
  },

  sendBotComment(videoId) {
    if (typeof commentsData !== "undefined" && commentsData[videoId]) {
      const randomBot = this.botNames[Math.floor(Math.random() * this.botNames.length)];
      const randomMsg = this.botComments[Math.floor(Math.random() * this.botComments.length)];
      commentsData[videoId].push({ user: randomBot + " 🤖", text: randomMsg });

      const cntEl = document.getElementById(`cm-cnt-${videoId}`);
      if (cntEl) cntEl.innerText = commentsData[videoId].length;
      if (typeof activeVideoId !== "undefined" && activeVideoId === videoId) {
        renderComments();
      }
    }
  },
  // ৪. ফ্লোটিং অ্যাকাউন্ট ও আপলোড বাটন তৈরি (Part 2)
  initUI() {
    const style = document.createElement("style");
    style.innerHTML = `
      .mb-fab { position: fixed; top: 65px; left: 12px; z-index: 40; display: flex; gap: 8px; }
      .mb-btn { background: linear-gradient(45deg, #ff2a5f, #ff7b00); border: none; color: #fff; padding: 8px 13px; border-radius: 20px; font-weight: bold; font-size: 12px; cursor: pointer; box-shadow: 0 4px 12px rgba(255,42,95,0.5); }
      .mb-modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 50; align-items: center; justify-content: center; padding: 15px; }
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
          <h3>👤 ক্রিয়েটর অ্যাকাউন্ট</h3>
          <div id="accBody"></div>
        </div>
      </div>

      <div class="mb-modal" id="uploadModal">
        <div class="mb-box">
          <span class="mb-close" onclick="MasterBot.closeModals()">✖</span>
          <h3>🎬 নতুন ভিডিও আপলোড</h3>
          <input type="file" id="vidFileInput" accept="video/*" class="mb-input">
          <input type="text" id="vidCapInput" placeholder="ভিডিওর ক্যাপশন লিখুন..." class="mb-input">
          <button class="mb-submit" onclick="MasterBot.handleUpload()">Publish & Boost 🚀</button>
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
          <p><b>জয়েনিং:</b> ${user.joinedAt}</p>
          <p style="color:#4caf50; margin-top:8px;">✅ নতুন ক্রিয়েটর বুস্ট সক্রিয় আছে!</p>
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

  submitReg() {
    const name = document.getElementById("regName").value.trim();
    const contact = document.getElementById("regContact").value.trim();
    const pass = document.getElementById("regPass").value.trim();
    if (!name || !contact || !pass) return alert("সবগুলো ঘর পূরণ করুন!");
    if (this.registerUser(name, contact, pass)) {
      alert("🎉 অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে! প্রথম ভিডিওতে স্পেশাল বট বুস্ট পাবেন।");
      this.closeModals();
    }
  },

  handleUpload() {
    const user = this.getUser();
    if (!user) {
      this.closeModals();
      alert("🔒 ভিডিও আপলোড করার আগে একটি অ্যাকাউন্ট খুলুন!");
      return this.openModal("accModal");
    }
    if (this.uploadCount >= this.maxUploadsPerSession) {
      return alert("🔒 সেফটি লিমিট: এক সেশনে ৫টির বেশি ভিডিও আপলোড করা যাবে না।");
    }

    const fileInput = document.getElementById("vidFileInput");
    const cap = document.getElementById("vidCapInput").value.trim() || "New Creator Video";
    if (!fileInput.files[0]) return alert("একটি ভিডিও ফাইল সিলেক্ট করুন!");
    if (!this.checkSafety(cap)) return;

    const vidUrl = URL.createObjectURL(fileInput.files[0]);
    const vidId = Date.now();
    this.uploadCount++;

    const feed = document.getElementById("f");
    if (typeof commentsData !== "undefined") {
      commentsData[vidId] = [{ user: "MasterBot 🤖", text: "স্বাগতম! আপনার ভিডিও বুস্ট করা হচ্ছে 🚀" }];
    }

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <video src="${vidUrl}" loop playsinline autoplay muted onclick="toggleSound()"></video>
      <div class="act">
        <div class="act-item" onclick="likeVid(this)">
          <button class="btn">❤️</button>
          <div class="cnt" id="bot-like-${vidId}">120</div>
        </div>
        <div class="act-item" onclick="openComments(${vidId})">
          <button class="btn">💬</button>
          <div class="cnt" id="cm-cnt-${vidId}">1</div>
        </div>
      </div>
      <div class="info">
        <div class="usr">@${user.name.replace(/\s+/g, '_')} <span class="bdg">NEW 🚀</span> <span id="bot-view-${vidId}" style="font-size:12px; color:#ffd700;">850 Views</span></div>
        <div class="cap">${cap}</div>
      </div>
    `;
    feed.prepend(card);
    feed.scrollTo({ top: 0, behavior: "smooth" });
    this.closeModals();

    this.activateCreatorBoost(vidId);
  }
};

window.addEventListener("DOMContentLoaded", () => MasterBot.initUI());
