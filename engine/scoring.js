/* ============================================
   KPSS Harita Avı — Scoring Manager
   Puan, seri, istatistik yönetimi
   ============================================ */
var Scoring = {
  state: {
    topic: 'mountains',
    subtopic: 'volcanic',
    mode: 'learn',
    currentQuestion: null,
    score: 0,
    streak: 0,
    correct: 0,
    wrong: 0,
    asked: 0,
    targetCount: 10,
    lastTapEl: null,
    lastCorrectEl: null
  },

  addCorrect: function (basePoints) {
    var s = Scoring.state;
    s.correct++;
    s.streak++;
    var bonus = s.streak >= 3 ? 3 : 0;
    s.score += basePoints + bonus;
  },

  addWrong: function () {
    var s = Scoring.state;
    s.wrong++;
    s.streak = 0;
  },

  reset: function () {
    var s = Scoring.state;
    s.score = 0;
    s.streak = 0;
    s.correct = 0;
    s.wrong = 0;
    s.asked = 0;
  },

  updateDOM: function () {
    var s = Scoring.state;
    var el = function (id) { return document.getElementById(id); };
    el('score').textContent = s.score;
    el('streak').textContent = s.streak;
    el('correctCount').textContent = s.correct;
    el('wrongCount').textContent = s.wrong;
  },

  updateProgress: function () {
    var s = Scoring.state;
    var fill = document.getElementById('progressFill');
    if (fill) {
      fill.style.width = Math.min(100, s.asked / s.targetCount * 100) + '%';
    }
  }
};
