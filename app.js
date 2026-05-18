/* ============================================
   KPSS Harita Avı — Ana Uygulama
   Veriyi birleştirir ve uygulamayı başlatır.
   ============================================ */
var App = {
  topics: {},
  colors: {},
  labels: {},
  cities: [
    ['İstanbul',  0.176, 0.175],
    ['Ankara',    0.374, 0.387],
    ['İzmir',     0.128, 0.614],
    ['Bursa',     0.206, 0.358],
    ['Antalya',   0.261, 0.810],
    ['Konya',     0.368, 0.634],
    ['Adana',     0.512, 0.747],
    ['Kayseri',   0.520, 0.564],
    ['Samsun',    0.529, 0.175],
    ['Trabzon',   0.716, 0.239],
    ['Erzurum',   0.800, 0.365],
    ['Van',       0.900, 0.585],
    ['Diyarbakır',0.737, 0.639],
    ['Gaziantep', 0.605, 0.782],
    ['Sivas',     0.600, 0.421],
    ['Edirne',    0.088, 0.193],
    ['Mersin',    0.433, 0.838],
    ['Hatay',     0.546, 0.879],
    ['Malatya',   0.630, 0.557]
  ],
  modes: [
    ['learn',    'Öğrenme Modu'],
    ['find',     'Yeri/Alanı Bul'],
    ['identify', 'Adını Bul'],
    ['match',    'Eşleştir'],
    ['wrongs',   'Yanlışlarım']
  ]
};

/* ---- Veri Birleştirme ---- */
function assembleTopic(key, data, colorObj, labelObj) {
  App.topics[key] = data;
  if (colorObj) {
    var ck = Object.keys(colorObj);
    for (var i = 0; i < ck.length; i++) App.colors[ck[i]] = colorObj[ck[i]];
  }
  if (labelObj) {
    var lk = Object.keys(labelObj);
    for (var i = 0; i < lk.length; i++) App.labels[lk[i]] = labelObj[lk[i]];
  }
}

/* ---- Boot ---- */
function boot() {
  /* Veri paketlerini birleştir */
  assembleTopic('mountains',   mountainsData,   mountainsColors,   mountainsLabels);
  assembleTopic('waters',      watersData,      watersColors,      watersLabels);
  assembleTopic('climate',     climateData,     climateColors,     climateLabels);
  assembleTopic('vegetation',  vegetationData,  vegetationColors,  vegetationLabels);
  assembleTopic('agriculture', agricultureData, agricultureColors, agricultureLabels);
  assembleTopic('livestock',   livestockData,   livestockColors,   livestockLabels);
  assembleTopic('minerals',    mineralsData,    mineralsColors,    mineralsLabels);
  assembleTopic('disasters',   disastersData,   disastersColors,   disastersLabels);
  assembleTopic('plainsPlateaus', plainsPlateausData, plainsPlateausColors, plainsPlateausLabels);
  assembleTopic('populationMigration', populationMigrationData, populationMigrationColors, populationMigrationLabels);
  assembleTopic('industryTransport', industryTransportData, industryTransportColors, industryTransportLabels);
  assembleTopic('tourism', tourismData, tourismColors, tourismLabels);

  /* DOM önbelleği */
  Renderer.cacheDom();

  /* İl sınırlarını yükle */
  Renderer.loadProvinces();

  /* Şehirleri çiz */
  Renderer.renderCities();

  /* Harita tıklama */
  Renderer.D.turkeySvg.addEventListener('click', Quiz.mapTap);

  /* Buton bağlantıları */
  Renderer.D.nextQuestionBtn.onclick = function () {
    if (Scoring.state.mode === 'learn') {
      Quiz.setMode('find');
    } else {
      Quiz.newQuestion();
    }
  };
  Renderer.D.resetBtn.onclick = function () {
    Scoring.reset();
    Scoring.updateDOM();
    Scoring.updateProgress();
    Renderer.clearDots();
    Renderer.toast('Puan sıfırlandı');
  };
  Renderer.D.clearWrongsBtn.onclick = function () {
    Storage.clear();
    var wrongs = Storage.read();
    var list = Scoring.state.mode === 'wrongs' ? wrongs : Quiz.feats();
    Renderer.renderPills(list, wrongs, Scoring.state.mode);
    if (Scoring.state.mode === 'wrongs') Quiz.startWrongs();
    Renderer.toast('Yanlış defteri temizlendi');
  };

  /* İlk render */
  Quiz.renderScreen();
  Quiz.setMode('learn');
  Scoring.updateDOM();
  Scoring.updateProgress();

  /* Sidebar toggle */
  var hamburger = document.getElementById('hamburgerBtn');
  var sidebar = document.getElementById('sidebar');
  var overlay = document.getElementById('sidebarOverlay');

  function toggleSidebar() {
    var isOpen = sidebar.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    overlay.classList.toggle('active', isOpen);
  }

  hamburger.addEventListener('click', toggleSidebar);
  overlay.addEventListener('click', toggleSidebar);

  /* Hint toggle */
  document.getElementById('hintToggle').addEventListener('change', function () {
    var shell = document.getElementById('mapShell');
    if (this.checked) {
      shell.classList.remove('quiz-hide');
      shell.classList.add('quiz-hint');
    } else {
      shell.classList.remove('quiz-hint');
      shell.classList.add('quiz-hide');
    }
  });

  /* Collapsible sidebar sections */
  var collapsibles = document.querySelectorAll('.section-title.collapsible');
  for (var i = 0; i < collapsibles.length; i++) {
    collapsibles[i].addEventListener('click', function () {
      this.parentElement.classList.toggle('collapsed');
    });
  }

  /* Dark tema toggle */
  var themeBtn = document.getElementById('themeToggle');
  if (localStorage.getItem('kpss-dark') === 'true') {
    document.body.classList.add('dark');
    themeBtn.textContent = '☀️';
  }
  themeBtn.addEventListener('click', function () {
    var isDark = document.body.classList.toggle('dark');
    themeBtn.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('kpss-dark', isDark);
  });

  console.log('KPSS Harita Avı hazır — Modüler v2');
}

/* Sayfa yüklenince başlat */
boot();
