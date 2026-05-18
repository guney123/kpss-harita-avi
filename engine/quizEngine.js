/* ============================================
   KPSS Harita Avı — Quiz Engine
   Soru üretme, cevap kontrol, mod yönetimi
   ============================================ */
var Quiz = {

  /* ---- Yardımcı fonksiyonlar ---- */
  shuffle: function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  },

  unique: function (arr) {
    var seen = {}, out = [];
    for (var i = 0; i < arr.length; i++) {
      if (!seen[arr[i]]) { seen[arr[i]] = true; out.push(arr[i]); }
    }
    return out;
  },

  dist: function (a, b) {
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
  },

  parsePts: function (s) {
    return s.trim().split(/\s+/).map(function (p) {
      var xy = p.split(',').map(Number);
      return { x: xy[0], y: xy[1] };
    });
  },

  inPoly: function (pt, poly) {
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i].x, yi = poly[i].y, xj = poly[j].x, yj = poly[j].y;
      var hit = ((yi > pt.y) !== (yj > pt.y)) && (pt.x < (xj - xi) * (pt.y - yi) / (yj - yi) + xi);
      if (hit) inside = !inside;
    }
    return inside;
  },

  normClick: function (e) {
    var svg = Renderer.D.turkeySvg;
    var r = svg.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  },

  /* ---- Veri erişimi ---- */
  currentTopic: function () { return App.topics[Scoring.state.topic]; },
  currentSub: function () { return Quiz.currentTopic().subtopics[Scoring.state.subtopic]; },

  featuresOf: function (topicKey, subKey) {
    var sub = App.topics[topicKey].subtopics[subKey];
    if (sub.mixedFrom) {
      var out = [];
      for (var i = 0; i < sub.mixedFrom.length; i++) {
        var feats = App.topics[topicKey].subtopics[sub.mixedFrom[i]].features;
        if (feats) out = out.concat(feats);
      }
      return out;
    }
    return sub.features || [];
  },

  feats: function () {
    return Quiz.featuresOf(Scoring.state.topic, Scoring.state.subtopic);
  },

  allFeats: function () {
    var all = [];
    var topicKeys = Object.keys(App.topics);
    for (var t = 0; t < topicKeys.length; t++) {
      var topic = App.topics[topicKeys[t]];
      var subKeys = Object.keys(topic.subtopics);
      for (var s = 0; s < subKeys.length; s++) {
        var sub = topic.subtopics[subKeys[s]];
        if (!sub.mixedFrom && sub.features) {
          all = all.concat(sub.features);
        }
      }
    }
    return all;
  },

  getLines: function () {
    var sub = Quiz.currentSub();
    var out = sub.lines ? sub.lines.slice() : [];
    var feats = Quiz.feats();
    for (var i = 0; i < feats.length; i++) {
      if (feats[i].kind === 'line') out.push(feats[i]);
    }
    return out;
  },

  pool: function () {
    var s = Scoring.state;
    if (s.mode === 'wrongs') return Storage.read();
    if (s.mode === 'match') return Quiz.feats().filter(function (f) { return f.match; });
    return Quiz.feats();
  },

  /* ---- Ekran Yönetimi ---- */
  renderScreen: function () {
    var D = Renderer.D;
    var sub = Quiz.currentSub();
    var topic = Quiz.currentTopic();
    D.screenTitle.textContent = sub.label;
    D.screenSubtitle.textContent = sub.description || topic.description;

    /* Konu butonları */
    var topicEntries = [];
    var topicKeys = Object.keys(App.topics);
    for (var i = 0; i < topicKeys.length; i++) {
      topicEntries.push({ key: topicKeys[i], label: App.topics[topicKeys[i]].label });
    }
    var subEntries = [];
    var subKeys = Object.keys(topic.subtopics);
    for (var j = 0; j < subKeys.length; j++) {
      subEntries.push({ key: subKeys[j], label: topic.subtopics[subKeys[j]].label });
    }

    Renderer.renderButtons(topicEntries, subEntries, Quiz.setTopic, Quiz.setSubtopic);
    Renderer.renderModeButtons(App.modes, Quiz.setMode);

    /* Harita */
    var features = Quiz.feats();
    var lines = Quiz.getLines();
    Renderer.renderAreas(features, Quiz.showFeature);
    Renderer.renderLines(lines, Quiz.showFeature);
    Renderer.renderMarkers(features, Quiz.showFeature);

    /* Pill listesi */
    var wrongs = Storage.read();
    var list = Scoring.state.mode === 'wrongs' ? wrongs : features;
    Renderer.renderPills(list, wrongs, Scoring.state.mode);

    Scoring.updateProgress();
  },

  /* ---- Konu/Alt Konu/Mod Değiştirme ---- */
  setTopic: function (key) {
    var s = Scoring.state;
    s.topic = key;
    s.subtopic = Object.keys(App.topics[key].subtopics)[0];
    s.asked = 0;
    s.currentQuestion = null;
    Renderer.clearDots();
    Renderer.clearTarget();
    Quiz.renderScreen();
    Quiz.setMode('learn');
  },

  setSubtopic: function (key) {
    var s = Scoring.state;
    s.subtopic = key;
    s.asked = 0;
    s.currentQuestion = null;
    Renderer.clearDots();
    Renderer.clearTarget();
    Quiz.renderScreen();
    Quiz.setMode('learn');
  },

  setMode: function (mode) {
    var s = Scoring.state;
    var D = Renderer.D;
    s.mode = mode;
    s.asked = 0;
    Renderer.clearDots();
    Renderer.clearTarget();
    D.optionArea.innerHTML = '';
    D.mapShell.classList.remove('quiz-hide', 'identify-mode', 'quiz-hint');

    /* Hint toggle yönetimi */
    var hintRow = document.getElementById('hintRow');
    var hintToggle = document.getElementById('hintToggle');
    if (mode === 'find' || mode === 'wrongs') {
      hintRow.style.display = '';
    } else {
      hintRow.style.display = 'none';
      hintToggle.checked = false;
    }

    Renderer.renderModeButtons(App.modes, Quiz.setMode);

    if (mode === 'learn') {
      D.modeLabel.textContent = 'Öğrenme Modu';
      D.questionText.textContent = 'Bir öğeye tıkla.';
      D.feedbackBox.className = 'card feedback neutral';
      D.infoTitle.textContent = 'Öğrenme Modu';
      D.infoText.textContent = 'Haritadaki öğelere tıklayarak öğren.';
    } else if (mode === 'find') {
      D.mapShell.classList.add('quiz-hide');
      D.modeLabel.textContent = 'Yeri/Alanı Bul';
      Quiz.newQuestion();
    } else if (mode === 'identify') {
      D.mapShell.classList.add('identify-mode');
      D.modeLabel.textContent = 'Adını Bul';
      Quiz.newQuestion();
    } else if (mode === 'match') {
      D.modeLabel.textContent = 'Eşleştir';
      Quiz.newQuestion();
    } else if (mode === 'wrongs') {
      D.modeLabel.textContent = 'Yanlışlarım';
      Quiz.startWrongs();
    }

    Scoring.updateProgress();

    /* Pill listesini güncelle */
    var wrongs = Storage.read();
    var list = mode === 'wrongs' ? wrongs : Quiz.feats();
    Renderer.renderPills(list, wrongs, mode);
  },

  /* ---- Soru Üretme ---- */
  newQuestion: function () {
    var s = Scoring.state;
    var D = Renderer.D;
    Renderer.clearDots();
    Renderer.clearTarget();
    D.optionArea.innerHTML = '';

    var p = Quiz.pool();
    if (!p.length) {
      D.feedbackBox.className = 'card feedback neutral';
      D.infoTitle.textContent = 'Soru yok';
      D.infoText.textContent = s.mode === 'wrongs' ? 'Yanlış defterin boş.' : 'Bu mod için soru bulunamadı.';
      D.questionText.textContent = 'Soru yok';
      return;
    }

    s.currentQuestion = p[Math.floor(Math.random() * p.length)];
    s.asked++;
    Scoring.updateProgress();
    var q = s.currentQuestion;

    if (s.mode === 'find' || s.mode === 'wrongs') {
      D.mapShell.classList.add('quiz-hide');
      D.questionText.textContent = q.name + ' nerede?';
      D.feedbackBox.className = 'card feedback neutral';
      D.infoTitle.textContent = q.kind === 'area' ? 'Haritada alan seç' : 'Haritada yer seç';
      D.infoText.textContent = q.kind === 'line' ? 'Çizginin güzergâhına yakın tıkla.' :
        q.kind === 'area' ? 'Doğru alanın içine tıkla.' : 'Tahmini konuma tıkla.';
    } else if (s.mode === 'identify') {
      D.mapShell.classList.add('identify-mode');
      Renderer.setTarget(q.id);
      D.questionText.textContent = q.kind === 'line' ? 'Parlayan çizginin adı nedir?' :
        q.kind === 'area' ? 'Parlayan alanın adı nedir?' : 'Parlayan noktanın adı nedir?';
      D.feedbackBox.className = 'card feedback neutral';
      D.infoTitle.textContent = 'Doğru adı seç';
      D.infoText.textContent = 'Vurgulanan öğeyi seçeneklerden bul.';
      Quiz.nameOptions(q);
    } else if (s.mode === 'match') {
      D.mapShell.classList.remove('quiz-hide', 'identify-mode');
      D.feedbackBox.className = 'card feedback neutral';
      D.infoTitle.textContent = 'Eşleştirme sorusu';
      D.questionText.textContent = q.name + ' hangi bilgiyle eşleşir?';
      D.infoText.textContent = 'KPSS bağlantısını seç.';
      var allMatches = Quiz.unique(Quiz.feats().map(function (f) { return f.match; }).filter(Boolean));
      Quiz.staticOptions(q, q.match, allMatches);
    }
  },

  /* ---- Bilgi Kartı (Öğrenme Modu) ---- */
  showFeature: function (f) {
    var D = Renderer.D;
    D.feedbackBox.className = 'card feedback neutral';
    D.optionArea.innerHTML = '';
    D.infoTitle.textContent = f.name;
    var typeLabel = App.labels[f.type] || 'Öğe';
    D.infoText.textContent = f.region + '. ' + typeLabel + '. ' + f.note +
      (f.match ? ' KPSS bağlantısı: ' + f.match + '.' : '');
    D.questionText.textContent = f.name + ': ' + f.region;
    Renderer.toast('Bilgi kartı açıldı');
  },

  /* ---- Seçenek Oluşturma ---- */
  nameOptions: function (q) {
    var all = Quiz.allFeats().filter(function (f) { return f.id !== q.id && f.topic === q.topic; });
    var opts = Quiz.shuffle([q].concat(Quiz.shuffle(all).slice(0, 3)));
    Quiz.optionButtons(
      opts.map(function (o) { return { label: o.name, value: o.id }; }),
      q.id, q.name
    );
  },

  staticOptions: function (q, correct, vals) {
    var fallbacks = ['Orman', 'Maki', 'Bozkır', 'Kapalı havza', 'Kıvrımlı dağ',
      'Zonguldak', 'Akdeniz iklimi', 'Kuzey Anadolu', 'Yaz kuraklığı'];
    var source = vals.length >= 4 ? vals : Quiz.unique(vals.concat(fallbacks));
    var wrong = Quiz.shuffle(source.filter(function (v) { return v && v !== correct; })).slice(0, 3);
    var opts = Quiz.shuffle([correct].concat(wrong));
    Quiz.optionButtons(
      opts.map(function (v) { return { label: v, value: v }; }),
      correct, correct
    );
  },

  optionButtons: function (opts, correct, label) {
    var D = Renderer.D;
    var g = document.createElement('div');
    g.className = 'option-grid';
    for (var i = 0; i < opts.length; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'option-btn';
      b.textContent = opts[i].label;
      b.onclick = (function (val) {
        return function () { Quiz.checkOption(val, correct, label); };
      })(opts[i].value);
      g.appendChild(b);
    }
    D.optionArea.appendChild(g);
  },

  checkOption: function (value, correct, label) {
    var q = Scoring.state.currentQuestion;
    if (!q) return;
    var ok = value === correct;
    Renderer.clearTarget();
    Quiz.showCorrectDot(q);
    Quiz.finish(ok, q,
      ok ? 'Doğru' : 'Yanlış',
      ok ? q.name + '. ' + q.note : 'Doğru cevap: ' + label + '. ' + q.note,
      ok ? 10 : 0
    );
    Renderer.D.optionArea.innerHTML = '';
  },

  /* ---- Harita Tıklama (Yeri Bul Modu) ---- */
  mapTap: function (e) {
    var s = Scoring.state;
    if ((s.mode !== 'find' && s.mode !== 'wrongs') || !s.currentQuestion) return;

    var tap = Quiz.normClick(e);
    var q = s.currentQuestion;

    s.lastTapEl = Renderer.showDot(tap, false);
    Quiz.showCorrectDot(q);

    var ok = false, title = 'Yanlış konum', text = 'Doğru cevap: ' + q.name + '. ' + q.note, earn = 0;

    if (q.kind === 'area') {
      var pts = q.polygonPoints || q.points;
      if (pts) {
        ok = Quiz.inPoly(
          { x: tap.x * Renderer.SVG_W, y: tap.y * Renderer.SVG_H },
          Quiz.parsePts(pts)
        );
      }
      if (ok) { title = 'Doğru alan'; text = q.name + ' doğru. ' + q.note; earn = 15; }
    } else {
      var d = Quiz.dist(tap, q);
      var perfect = q.kind === 'line' ? 0.055 : 0.035;
      var close = q.kind === 'line' ? 0.095 : 0.065;
      if (d <= perfect) {
        ok = true; title = 'Mükemmel seçim'; text = q.name + ' doğru. ' + q.note; earn = 15;
      } else if (d <= close) {
        ok = true; title = 'Doğruya yakın'; text = q.name + ' için kabul edilebilir yakınlık.'; earn = 8;
      }
    }

    Quiz.finish(ok, q, title, text, earn);
  },

  showCorrectDot: function (q) {
    Scoring.state.lastCorrectEl = Renderer.showDot({ x: q.x, y: q.y }, true);
  },

  /* ---- Sonuç İşleme ---- */
  finish: function (ok, feature, title, text, earn) {
    var D = Renderer.D;
    if (ok) {
      Scoring.addCorrect(earn);
      D.feedbackBox.className = 'card feedback good';
      Storage.removeWrong(feature.id);
      Renderer.toast(Scoring.state.streak >= 3 ? 'Doğru + seri bonusu' : 'Doğru');
    } else {
      Scoring.addWrong();
      D.feedbackBox.className = 'card feedback bad';
      Storage.addWrong(feature);
      Renderer.toast('Yanlış defterine eklendi');
    }
    D.infoTitle.textContent = title;
    D.infoText.textContent = text;
    Scoring.updateDOM();

    var wrongs = Storage.read();
    var list = Scoring.state.mode === 'wrongs' ? wrongs : Quiz.feats();
    Renderer.renderPills(list, wrongs, Scoring.state.mode);
  },

  /* ---- Yanlışlarım Modu ---- */
  startWrongs: function () {
    var D = Renderer.D;
    var w = Storage.read();
    var wrongs = Storage.read();
    Renderer.renderPills(w, wrongs, 'wrongs');

    if (!w.length) {
      D.mapShell.classList.remove('quiz-hide', 'identify-mode');
      D.questionText.textContent = 'Yanlış defteri boş';
      D.feedbackBox.className = 'card feedback neutral';
      D.infoTitle.textContent = 'Temiz sayfa';
      D.infoText.textContent = 'Yanlış yaptığın sorular burada birikir.';
      return;
    }
    D.mapShell.classList.add('quiz-hide');
    Quiz.newQuestion();
  }
};
