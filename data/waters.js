/* ============================================
   KPSS Harita Avı — Akarsular ve Göller (Faz 3)
   Koordinat ref: tr.svg label_points (1000x422)
   ============================================ */
var watersData = {
  label: 'Akarsular ve Göller', description: 'Akarsu ve göl bilgisi.',
  subtopics: {
    rivers: { label: 'Akarsular', description: 'Başlıca akarsular ve havza bağlantıları.', features: [
      { id: 'kizilirmak', name: 'Kızılırmak', topic: 'waters', subtopic: 'rivers', kind: 'line', region: 'İç Anadolu → Karadeniz', x: 0.490, y: 0.300, note: "Türkiye'nin en uzun akarsuyudur (1355 km). Sivas'tan doğar, Bafra Deltası'nı oluşturur. Karadeniz'e dökülür.", type: 'river', match: 'En uzun akarsu', difficulty: 'easy', path: 'M 600 190 C 560 220,520 250,480 270 C 460 280,440 260,460 180 C 480 140,500 110,530 75' },
      { id: 'yesilirmak', name: 'Yeşilırmak', topic: 'waters', subtopic: 'rivers', kind: 'line', region: 'Karadeniz', x: 0.560, y: 0.250, note: "Sivas-Tokat-Amasya üzerinden Çarşamba Deltası'nı oluşturur. Karadeniz'e dökülür.", type: 'river', match: 'Çarşamba Deltası', difficulty: 'easy', path: 'M 600 200 C 575 180,555 155,535 130 C 525 115,520 100,530 82' },
      { id: 'firat', name: 'Fırat', topic: 'waters', subtopic: 'rivers', kind: 'line', region: 'Doğu → Güneydoğu Anadolu', x: 0.680, y: 0.480, note: "Türkiye'nin en fazla su taşıyan akarsuyudur. Erzincan'dan doğar. Keban, Karakaya, Atatürk barajları üzerinde. Basra Körfezi'ne dökülür.", type: 'river', match: 'En çok su taşıyan', difficulty: 'easy', path: 'M 680 170 C 670 230,660 290,650 340 C 640 360,630 370,620 380' },
      { id: 'dicle', name: 'Dicle', topic: 'waters', subtopic: 'rivers', kind: 'line', region: 'Güneydoğu Anadolu', x: 0.760, y: 0.600, note: "Elazığ-Diyarbakır hattından güneye akar. Ilısu ve Dicle barajları üzerinde. Basra Körfezi'ne dökülür.", type: 'river', match: 'Ilısu Barajı', difficulty: 'easy', path: 'M 705 210 C 730 260,750 300,770 330 C 790 350,820 370,845 310' },
      { id: 'sakarya', name: 'Sakarya', topic: 'waters', subtopic: 'rivers', kind: 'line', region: 'İç Anadolu → Marmara', x: 0.290, y: 0.260, note: 'Eskişehir havzasından doğar. Adapazarı Ovası\'ndan geçer. Karadeniz\'e dökülür.', type: 'river', match: 'Adapazarı Ovası', difficulty: 'medium', path: 'M 310 190 C 300 170,285 150,275 130 C 268 115,265 100,270 85' },
      { id: 'buyukmenderes', name: 'Büyük Menderes', topic: 'waters', subtopic: 'rivers', kind: 'line', region: 'Ege', x: 0.165, y: 0.660, note: "Graben içinde akar. Menderesler (büklümler) oluşturur. Ege Denizi'ne dökülür. KPSS: Akarsu yatağı şekilleri.", type: 'river', match: 'Menderes = büklüm', difficulty: 'medium', path: 'M 230 265 C 200 275,175 290,155 300 C 130 310,110 320,85 335' },
      { id: 'seyhan', name: 'Seyhan', topic: 'waters', subtopic: 'rivers', kind: 'line', region: 'Akdeniz', x: 0.512, y: 0.700, note: 'Kayseri-Adana hattında akar. Çukurova\'yı sular. Akdeniz\'e dökülür. Seyhan Barajı üzerinde.', type: 'river', match: 'Çukurova', difficulty: 'medium', path: 'M 520 250 C 518 280,515 310,512 340' },
      { id: 'ceyhan', name: 'Ceyhan', topic: 'waters', subtopic: 'rivers', kind: 'line', region: 'Akdeniz', x: 0.540, y: 0.710, note: 'K.Maraş-Adana-Osmaniye hattında akar. İskenderun Körfezi\'ne dökülür. Aslantaş Barajı üzerinde.', type: 'river', match: 'İskenderun Körfezi', difficulty: 'medium', path: 'M 580 270 C 565 300,555 330,545 355' }
    ]},
    lakes: { label: 'Göller', description: 'Başlıca göller ve oluşum tipleri.', features: [
      { id: 'van-golu', name: 'Van Gölü', topic: 'waters', subtopic: 'lakes', kind: 'point', region: 'Doğu Anadolu', x: 0.900, y: 0.585, note: "Türkiye'nin en büyük gölü (3713 km²). Sodalı-tuzlu. Volkanik set gölü (Nemrut Dağı seti). Gideğeni yoktur → kapalı havza.", type: 'lake', match: 'Volkanik set gölü', difficulty: 'easy' },
      { id: 'tuz-golu', name: 'Tuz Gölü', topic: 'waters', subtopic: 'lakes', kind: 'point', region: 'İç Anadolu', x: 0.415, y: 0.490, note: "Türkiye'nin 2. büyük gölü. Tektonik kökenli, tuzlu. Ankara-Konya-Aksaray üçgeninde. Kapalı havza. Tuz üretimi yapılır.", type: 'lake', match: 'Tektonik + kapalı havza', difficulty: 'easy' },
      { id: 'egirdir', name: 'Eğirdir Gölü', topic: 'waters', subtopic: 'lakes', kind: 'point', region: 'Göller Yöresi', x: 0.299, y: 0.640, note: "Isparta'da. Tatlı su gölü. Tektonik kökenli. Göller Yöresi'ndedir. Sulama suyu olarak kullanılır.", type: 'lake', match: 'Göller Yöresi - tatlı su', difficulty: 'medium' },
      { id: 'beysehir', name: 'Beyşehir Gölü', topic: 'waters', subtopic: 'lakes', kind: 'point', region: 'Göller Yöresi', x: 0.335, y: 0.660, note: "Türkiye'nin en büyük tatlı su gölüdür. Konya-Isparta sınırında. Tektonik kökenli.", type: 'lake', match: 'En büyük tatlı su gölü', difficulty: 'medium' },
      { id: 'iznik', name: 'İznik Gölü', topic: 'waters', subtopic: 'lakes', kind: 'point', region: 'Marmara', x: 0.220, y: 0.280, note: 'Bursa\'nın kuzeyinde. Tektonik çöküntü gölü. Tatlı su.', type: 'lake', match: 'Tektonik çöküntü', difficulty: 'medium' },
      { id: 'burdur', name: 'Burdur Gölü', topic: 'waters', subtopic: 'lakes', kind: 'point', region: 'Göller Yöresi', x: 0.247, y: 0.723, note: 'Tektonik kökenli, tuzlu göl. Kapalı havzada. Burdur\'dadır.', type: 'lake', match: 'Tektonik + tuzlu', difficulty: 'hard' },
      { id: 'tortum', name: 'Tortum Gölü', topic: 'waters', subtopic: 'lakes', kind: 'point', region: 'Doğu Anadolu', x: 0.792, y: 0.328, note: 'Erzurum kuzeyinde. Heyelan set gölüdür. Tortum Şelalesi ile ünlü.', type: 'lake', match: 'Heyelan set gölü', difficulty: 'hard' }
    ]},
    mixed: { label: 'Karma Su Testi', mixedFrom: ['rivers', 'lakes'], description: 'Tüm suları karışık çalış.' }
  }
};
var watersColors = { river: [2, 132, 199], lake: [15, 118, 110] };
var watersLabels = { river: 'Akarsu', lake: 'Göl' };
