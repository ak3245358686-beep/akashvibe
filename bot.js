const admin = require("firebase-admin");
const key = JSON.parse(process.env.FIREBASE_KEY);
admin.initializeApp({ credential: admin.credential.cert(key) });
const db = admin.firestore();

const videos = [
  { u: atob("aHR0cHM6Ly9maWxlcy5jYXRib3gubW9lL3dqaDZvei5tcDQ="), c: "নতুন রোমাঞ্চকর যাত্রা 🚀🔥" },
  { u: atob("aHR0cHM6Ly9hc3NldHMubWl4a2l0LmNvL3ZpZGVvcy9wcmV2aWV3L21peGtpdC10cmVlLXdpdGgteWVsbG93LWZsb3dlcnMtMTE3My1sYXJnZS5tcDQ="), c: "প্রকৃতির অপরূপ সৌন্দর্য 🌼🌿" },
  { u: atob("aHR0cHM6Ly9hc3NldHMubWl4a2l0LmNvL3ZpZGVvcy9wcmV2aWV3L21peGtpdC13YXZlcy1pbi10aGUtc2VhLTExNjQtbGFyZ2UubXA0"), c: "সমুদ্রের ঢেউয়ের শান্তি 🌊✨" }
];

(async () => {
  const pick = videos[Math.floor(Math.random() * videos.length)];
  await db.collection("videos").add({
    videoUrl: pick.u,
    username: "@adventure_bot",
    caption: pick.c,
    likes: Math.floor(Math.random() * 50) + 10,
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  });
  console.log("Video posted!");
})();
 
