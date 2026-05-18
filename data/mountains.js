/* ============================================
   KPSS Harita Avı — Dağlar (Faz 3: Doğrulanmış)
   Koordinat ref: tr.svg label_points (1000x422)
   ============================================ */
var mountainsData = {
  label: 'Dağlar', description: 'Volkanik, kırık ve kıvrımlı dağları çalış.',
  subtopics: {
    volcanic: { label: 'Volkanik Dağlar', description: 'Volkanik faaliyetlerle oluşmuş dağlar.', features: [
      { id: 'agri', name: 'Ağrı Dağı', topic: 'mountains', subtopic: 'volcanic', kind: 'point', region: 'Doğu Anadolu', x: 0.883, y: 0.385, note: "Türkiye'nin en yüksek dağı (5137 m). Iğdır-Doğubayazıt arasında. Daima karlı zirvesi vardır.", type: 'volcanic', match: 'En yüksek dağ', difficulty: 'easy' },
      { id: 'erciyes', name: 'Erciyes Dağı', topic: 'mountains', subtopic: 'volcanic', kind: 'point', region: 'İç Anadolu', x: 0.528, y: 0.535, note: 'Kayseri güneybatısında. İç Anadolu\'nun en yüksek noktası (3917 m). Kış turizmi merkezi.', type: 'volcanic', match: 'İç Anadolu en yüksek', difficulty: 'easy' },
      { id: 'hasan', name: 'Hasan Dağı', topic: 'mountains', subtopic: 'volcanic', kind: 'point', region: 'İç Anadolu', x: 0.448, y: 0.575, note: 'Aksaray-Niğde sınırında. Kapadokya bölgesindedir. Türkiye\'nin ikinci büyük volkanı.', type: 'volcanic', match: 'Kapadokya volkanizması', difficulty: 'medium' },
      { id: 'suphan', name: 'Süphan Dağı', topic: 'mountains', subtopic: 'volcanic', kind: 'point', region: 'Doğu Anadolu', x: 0.848, y: 0.515, note: "Van Gölü'nün kuzeyinde, Bitlis ilindedir. 4058 m yükseklik.", type: 'volcanic', match: 'Van Gölü kuzey', difficulty: 'medium' },
      { id: 'karacadag', name: 'Karacadağ', topic: 'mountains', subtopic: 'volcanic', kind: 'point', region: 'Güneydoğu Anadolu', x: 0.713, y: 0.700, note: 'Diyarbakır-Şanlıurfa arasında. Güneydoğu Anadolu\'nun tek volkanik dağıdır. Bazalt örtüsü yaygın.', type: 'volcanic', match: 'GAP bölgesi tek volkan', difficulty: 'medium' },
      { id: 'nemrut-volkan', name: 'Nemrut Dağı (Volkanik)', topic: 'mountains', subtopic: 'volcanic', kind: 'point', region: 'Doğu Anadolu', x: 0.828, y: 0.540, note: "Van Gölü batısında, Bitlis'te. Krater gölü vardır. KPSS TUZAK: Adıyaman'daki Nemrut farklıdır (tarihî).", type: 'volcanic', match: 'Krater gölü', difficulty: 'hard' },
      { id: 'tendurek', name: 'Tendürek Dağı', topic: 'mountains', subtopic: 'volcanic', kind: 'point', region: 'Doğu Anadolu', x: 0.895, y: 0.365, note: 'Ağrı-Doğubayazıt güneyinde. Sönmüş volkanik dağ.', type: 'volcanic', match: 'Ağrı çevresi', difficulty: 'hard' }
    ]},
    faultBlock: { label: 'Kırık (Horst) Dağlar', description: 'Fay hareketleriyle yükselmiş horst dağlar. Ege\'de yaygın.', features: [
      { id: 'kaz', name: 'Kaz Dağı (İda)', topic: 'mountains', subtopic: 'faultBlock', kind: 'point', region: 'Marmara', x: 0.108, y: 0.360, note: 'Edremit Körfezi güneyi, Biga Yarımadası. Endemik türlere ev sahipliği yapar.', type: 'faultBlock', match: 'Biga Yarımadası', difficulty: 'easy' },
      { id: 'uludag', name: 'Uludağ', topic: 'mountains', subtopic: 'faultBlock', kind: 'point', region: 'Marmara', x: 0.200, y: 0.375, note: 'Bursa güneyi. Marmara\'nın en yüksek dağı. Kış sporları merkezi. Kayak turizmi.', type: 'faultBlock', match: 'Kış turizmi', difficulty: 'easy' },
      { id: 'bozdag', name: 'Bozdağlar', topic: 'mountains', subtopic: 'faultBlock', kind: 'point', region: 'Ege', x: 0.152, y: 0.540, note: 'Gediz ve Küçük Menderes grabenleri arasında. Horst yapısı.', type: 'faultBlock', match: 'Graben arası horst', difficulty: 'medium' },
      { id: 'aydin', name: 'Aydın Dağları', topic: 'mountains', subtopic: 'faultBlock', kind: 'point', region: 'Ege', x: 0.157, y: 0.655, note: 'Büyük Menderes graben kuzeyinde. Kuzey-güney doğrultulu.', type: 'faultBlock', match: 'Büyük Menderes kuzey', difficulty: 'medium' },
      { id: 'madra', name: 'Madra Dağı', topic: 'mountains', subtopic: 'faultBlock', kind: 'point', region: 'Ege', x: 0.122, y: 0.425, note: 'Bakırçay grabeni güneyi, Balıkesir-İzmir arası.', type: 'faultBlock', match: 'Bakırçay grabeni', difficulty: 'hard' },
      { id: 'yunt', name: 'Yunt Dağı', topic: 'mountains', subtopic: 'faultBlock', kind: 'point', region: 'Ege', x: 0.140, y: 0.490, note: 'Gediz grabeni kuzeyinde. Manisa çevresi.', type: 'faultBlock', match: 'Gediz grabeni kuzey', difficulty: 'hard' }
    ]},
    folded: { label: 'Kıvrımlı Dağlar', description: 'Alp-Himalaya orojenezi ile oluşmuş kıvrım dağları.',
      lines: [
        { id: 'northFoldLine', type: 'folded', d: 'M 200 95 C 350 70,500 65,620 90 C 720 110,780 100,840 115', kind: 'visualLine', visualOnly: true },
        { id: 'southFoldLine', type: 'folded', d: 'M 220 310 C 340 290,450 320,550 350 C 600 355,650 350,700 340', kind: 'visualLine', visualOnly: true }
      ],
      features: [
        { id: 'kuzey-anadolu', name: 'Kuzey Anadolu Dağları', topic: 'mountains', subtopic: 'folded', kind: 'point', region: 'Karadeniz', x: 0.500, y: 0.180, note: 'Karadeniz kıyısına paralel uzanır. Küre, Canik, Giresun, Rize dağları. İç kesimlere nem geçişini engeller.', type: 'folded', match: 'Nem engeli', difficulty: 'easy' },
        { id: 'kackar', name: 'Kaçkar Dağları', topic: 'mountains', subtopic: 'folded', kind: 'point', region: 'Doğu Karadeniz', x: 0.785, y: 0.190, note: 'Rize-Artvin arası. 3937 m. Buzul gölleri bulunur. Doğu Karadeniz\'in en yüksek kütlesi.', type: 'folded', match: 'Buzul gölleri', difficulty: 'medium' },
        { id: 'toros', name: 'Toros Dağları', topic: 'mountains', subtopic: 'folded', kind: 'point', region: 'Akdeniz', x: 0.400, y: 0.720, note: 'Akdeniz kıyısına paralel. Batı Toroslar, Orta Toroslar, Doğu Toroslar. Akdeniz etkisini iç kesimlere engeller.', type: 'folded', match: 'Akdeniz etkisi engeli', difficulty: 'easy' },
        { id: 'amanos', name: 'Amanos Dağları', topic: 'mountains', subtopic: 'folded', kind: 'point', region: 'Akdeniz', x: 0.555, y: 0.780, note: 'Hatay-Osmaniye arası. Nur Dağları olarak da bilinir. Belen Geçidi üzerindedir.', type: 'folded', match: 'Belen Geçidi', difficulty: 'medium' },
        { id: 'munzur', name: 'Munzur Dağları', topic: 'mountains', subtopic: 'folded', kind: 'point', region: 'Doğu Anadolu', x: 0.705, y: 0.460, note: 'Tunceli çevresi. Munzur Vadisi Millî Parkı. İç Torosların devamı niteliğindedir.', type: 'folded', match: 'Millî park', difficulty: 'hard' }
    ]},
    mixed: { label: 'Karma Dağ Testi', mixedFrom: ['volcanic', 'faultBlock', 'folded'], description: 'Tüm dağları karışık çalış.' }
  }
};
var mountainsColors = { volcanic: [234, 88, 12], faultBlock: [126, 34, 206], folded: [146, 64, 14] };
var mountainsLabels = { volcanic: 'Volkanik dağ', faultBlock: 'Kırık dağ', folded: 'Kıvrımlı dağ' };
