/* ============================================
   KPSS Harita Avı — Map Renderer
   SVG üzerine nokta, çizgi, alan çizimi
   ============================================ */
var Renderer = {
  NS: 'http://www.w3.org/2000/svg',
  D: {},
  SVG_W: 1000,
  SVG_H: 422,

  /* Normalize koordinatları SVG pikseline çevir */
  toSVG: function (f) {
    return { x: f.x * Renderer.SVG_W, y: f.y * Renderer.SVG_H };
  },

  /* Renk dizisinden rgba string */
  rgba: function (type, alpha) {
    var v = App.colors[type] || [29, 78, 216];
    return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + (alpha === undefined ? 1 : alpha) + ')';
  },

  /* DOM elemanlarını önbelleğe al */
  cacheDom: function () {
    var ids = [
      'topicButtons', 'subtopicButtons', 'modeButtons',
      'areaLayer', 'cityLayer', 'lineLayer', 'markerLayer',
      'mapShell', 'turkeySvg',
      'screenTitle', 'screenSubtitle', 'modeLabel', 'questionText',
      'progressFill', 'feedbackBox', 'infoTitle', 'infoText',
      'optionArea', 'featurePills', 'listTitle', 'toast',
      'score', 'streak', 'correctCount', 'wrongCount',
      'nextQuestionBtn', 'resetBtn', 'clearWrongsBtn'
    ];
    for (var i = 0; i < ids.length; i++) {
      Renderer.D[ids[i]] = document.getElementById(ids[i]);
    }
  },

  /* Buton oluştur */
  createBtn: function (text, isActive, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn' + (isActive ? ' active' : '');
    b.textContent = text;
    b.onclick = onClick;
    return b;
  },

  /* İl sınırlarını yükle (tr.svg dosyasından) */
  loadProvinces: function () {
    var layer = document.getElementById('provinceLayer');
    if (!layer) return;
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'tr.svg', true);
    xhr.onload = function () {
      if (xhr.status === 200) {
        var parser = new DOMParser();
        var doc = parser.parseFromString(xhr.responseText, 'image/svg+xml');
        var features = doc.getElementById('features');
        if (features) {
          var paths = features.querySelectorAll('path');
          for (var i = 0; i < paths.length; i++) {
            var p = document.createElementNS(Renderer.NS, 'path');
            p.setAttribute('d', paths[i].getAttribute('d'));
            p.setAttribute('id', 'prov-' + (paths[i].getAttribute('id') || i));
            p.classList.add('turkey-province');
            layer.appendChild(p);
          }
        }
      }
    };
    try { xhr.send(); } catch (e) {
      /* file:// protocol fallback — skip province loading */
      console.warn('İl sınırları yüklenemedi (file:// protokolü). Harita çalışmaya devam edecek.');
    }
  },

  /* Şehir noktalarını çiz */
  renderCities: function () {
    var layer = Renderer.D.cityLayer;
    layer.innerHTML = '';
    var cities = App.cities;
    for (var i = 0; i < cities.length; i++) {
      var c = cities[i];
      var dot = document.createElementNS(Renderer.NS, 'circle');
      var tx = document.createElementNS(Renderer.NS, 'text');
      dot.setAttribute('cx', c[1] * Renderer.SVG_W);
      dot.setAttribute('cy', c[2] * Renderer.SVG_H);
      dot.setAttribute('r', 2.7);
      dot.classList.add('city-dot');
      tx.textContent = c[0];
      tx.setAttribute('x', c[1] * Renderer.SVG_W + 6);
      tx.setAttribute('y', c[2] * Renderer.SVG_H - 5);
      tx.classList.add('city-label');
      layer.appendChild(dot);
      layer.appendChild(tx);
    }
  },

  /* Alan (polygon) katmanını çiz */
  renderAreas: function (features, onClickLearn) {
    var layer = Renderer.D.areaLayer;
    layer.innerHTML = '';
    var areaFeats = features.filter(function (f) { return f.kind === 'area'; });

    for (var i = 0; i < areaFeats.length; i++) {
      var f = areaFeats[i];
      var pts = f.polygonPoints || f.points;
      if (!pts) continue;

      var p = document.createElementNS(Renderer.NS, 'polygon');
      var lbl = document.createElementNS(Renderer.NS, 'text');

      p.setAttribute('points', pts);
      p.classList.add('feature-area');
      p.dataset.id = f.id;
      p.setAttribute('fill', Renderer.rgba(f.type, 0.48));
      p.setAttribute('stroke', Renderer.rgba(f.type));
      p.setAttribute('stroke-width', '2');
      p.onclick = (function (feat) {
        return function (e) {
          e.stopPropagation();
          if (Scoring.state.mode === 'learn') onClickLearn(feat);
        };
      })(f);

      lbl.textContent = f.name;
      lbl.setAttribute('x', f.x * Renderer.SVG_W);
      lbl.setAttribute('y', f.y * Renderer.SVG_H);
      lbl.setAttribute('text-anchor', 'middle');
      lbl.classList.add('area-label');
      lbl.setAttribute('fill', Renderer.rgba(f.type));

      layer.appendChild(p);
      layer.appendChild(lbl);
    }
  },

  /* Çizgi katmanını çiz */
  renderLines: function (lineData, onClickLearn) {
    var layer = Renderer.D.lineLayer;
    layer.innerHTML = '';

    for (var i = 0; i < lineData.length; i++) {
      var f = lineData[i];
      var pathStr = f.path || f.d;
      if (!pathStr) continue;

      var bg = document.createElementNS(Renderer.NS, 'path');
      var line = document.createElementNS(Renderer.NS, 'path');

      bg.setAttribute('d', pathStr);
      bg.classList.add('line-bg');
      line.setAttribute('d', pathStr);
      line.classList.add('feature-line');
      line.dataset.id = f.id;
      line.setAttribute('stroke', Renderer.rgba(f.type));

      if (!f.visualOnly) {
        line.onclick = (function (feat) {
          return function (e) {
            e.stopPropagation();
            if (Scoring.state.mode === 'learn') onClickLearn(feat);
          };
        })(f);
      }

      layer.appendChild(bg);
      layer.appendChild(line);
    }
  },

  /* Nokta işaretçilerini çiz */
  renderMarkers: function (features, onClickLearn) {
    var layer = Renderer.D.markerLayer;
    layer.innerHTML = '';
    var pointFeats = features.filter(function (f) { return f.kind === 'point'; });

    for (var i = 0; i < pointFeats.length; i++) {
      var f = pointFeats[i];
      var pos = Renderer.toSVG(f);
      var g = document.createElementNS(Renderer.NS, 'g');
      g.classList.add('feature-marker');
      g.dataset.id = f.id;
      g.setAttribute('transform', 'translate(' + pos.x + ',' + pos.y + ')');

      if (f.type === 'lake' || f.type === 'tektonik') {
        var ell = document.createElementNS(Renderer.NS, 'ellipse');
        ell.setAttribute('rx', 16);
        ell.setAttribute('ry', 10);
        ell.setAttribute('fill', Renderer.rgba(f.type, 0.72));
        ell.setAttribute('stroke', 'white');
        ell.setAttribute('stroke-width', 3);
        g.appendChild(ell);
      } else {
        var tri = document.createElementNS(Renderer.NS, 'path');
        tri.setAttribute('d', 'M -13 12 L 0 -20 L 13 12 Z');
        tri.setAttribute('fill', Renderer.rgba(f.type, 0.28));
        tri.setAttribute('stroke', Renderer.rgba(f.type));
        tri.setAttribute('stroke-width', 2);
        g.appendChild(tri);
      }

      var ring = document.createElementNS(Renderer.NS, 'circle');
      ring.setAttribute('r', 12);
      ring.classList.add('marker-ring');
      ring.setAttribute('stroke', Renderer.rgba(f.type, 0.35));

      var dot = document.createElementNS(Renderer.NS, 'circle');
      dot.setAttribute('r', 6.5);
      dot.classList.add('marker-dot');
      dot.setAttribute('fill', Renderer.rgba(f.type));

      var label = document.createElementNS(Renderer.NS, 'text');
      label.textContent = f.name;
      label.setAttribute('x', 16);
      label.setAttribute('y', 5);
      label.classList.add('marker-label');
      label.setAttribute('fill', Renderer.rgba(f.type));

      g.appendChild(ring);
      g.appendChild(dot);
      g.appendChild(label);

      g.onclick = (function (feat) {
        return function (e) {
          e.stopPropagation();
          if (Scoring.state.mode === 'learn') onClickLearn(feat);
        };
      })(f);

      layer.appendChild(g);
    }
  },

  /* Pill etiketlerini çiz */
  renderPills: function (list, wrongs, mode) {
    var container = Renderer.D.featurePills;
    var wrongIds = {};
    for (var i = 0; i < wrongs.length; i++) { wrongIds[wrongs[i].id] = true; }

    container.innerHTML = '';
    Renderer.D.listTitle.textContent = mode === 'wrongs' ? 'Yanlış kaydı' : 'Bu setteki öğeler';

    if (!list.length) {
      var s = document.createElement('span');
      s.className = 'pill';
      s.textContent = mode === 'wrongs' ? 'Henüz yanlış yok' : 'Bu sette öğe yok';
      container.appendChild(s);
      return;
    }

    for (var j = 0; j < list.length; j++) {
      var f = list[j];
      var pill = document.createElement('span');
      pill.className = 'pill' + (wrongIds[f.id] ? ' missed' : '');
      pill.textContent = f.misses ? f.name + ' x' + f.misses : f.name;
      container.appendChild(pill);
    }
  },

  /* Konu/mod butonlarını render et */
  renderButtons: function (topicEntries, subtopicEntries, onTopicClick, onSubtopicClick) {
    var s = Scoring.state;
    var D = Renderer.D;

    D.topicButtons.innerHTML = '';
    for (var i = 0; i < topicEntries.length; i++) {
      var te = topicEntries[i];
      D.topicButtons.appendChild(
        Renderer.createBtn(te.label, s.topic === te.key, (function (k) {
          return function () { onTopicClick(k); };
        })(te.key))
      );
    }

    D.subtopicButtons.innerHTML = '';
    for (var j = 0; j < subtopicEntries.length; j++) {
      var se = subtopicEntries[j];
      D.subtopicButtons.appendChild(
        Renderer.createBtn(se.label, s.subtopic === se.key, (function (k) {
          return function () { onSubtopicClick(k); };
        })(se.key))
      );
    }
  },

  /* Mod butonlarını render et */
  renderModeButtons: function (modes, onModeClick) {
    var D = Renderer.D;
    D.modeButtons.innerHTML = '';
    for (var i = 0; i < modes.length; i++) {
      var m = modes[i];
      D.modeButtons.appendChild(
        Renderer.createBtn(m[1], Scoring.state.mode === m[0], (function (k) {
          return function () { onModeClick(k); };
        })(m[0]))
      );
    }
  },

  /* Tıklama/doğru noktası göster */
  showDot: function (normPos, isCorrect) {
    var d = document.createElement('div');
    d.className = isCorrect ? 'correct-point' : 'answer-point';
    d.style.left = (normPos.x * 100) + '%';
    d.style.top = (normPos.y * 100) + '%';
    Renderer.D.mapShell.appendChild(d);
    return d;
  },

  /* Noktaları temizle */
  clearDots: function () {
    var s = Scoring.state;
    if (s.lastTapEl) s.lastTapEl.remove();
    if (s.lastCorrectEl) s.lastCorrectEl.remove();
    s.lastTapEl = null;
    s.lastCorrectEl = null;
  },

  /* Hedef öğeyi vurgula */
  setTarget: function (id) {
    var elems = document.querySelectorAll('.feature-marker,.feature-line,.feature-area');
    for (var i = 0; i < elems.length; i++) {
      elems[i].classList.toggle('target', elems[i].dataset.id === id);
    }
  },

  /* Hedef vurgusunu kaldır */
  clearTarget: function () {
    var elems = document.querySelectorAll('.feature-marker,.feature-line,.feature-area');
    for (var i = 0; i < elems.length; i++) {
      elems[i].classList.remove('target');
    }
  },

  /* Toast bildirimi */
  toast: function (msg) {
    var t = Renderer.D.toast;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(Renderer._toastTimer);
    Renderer._toastTimer = setTimeout(function () {
      t.classList.remove('show');
    }, 1200);
  },
  _toastTimer: null
};
