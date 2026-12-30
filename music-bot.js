/* =========================================================
   MUSIC BOT CONTROLLER (Delegated to Learning AI Engine)
   ========================================================= */
const MusicBot = {
  isPlaying: false,
  toggle() { if (typeof LearningAI !== "undefined") LearningAI.unlockAudio(); },
  toggleSearch() { if (typeof LearningAI !== "undefined") LearningAI.toggleSearch(); },
  doSearch() { if (typeof LearningAI !== "undefined") LearningAI.doSearch(); }
};
