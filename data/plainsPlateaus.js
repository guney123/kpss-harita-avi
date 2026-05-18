/* KPSS Harita Avı — Ovalar ve Platolar */
var plainsPlateausData = {
  label: 'Ovalar ve Platolar', description: 'Türkiye\'nin başlıca ovaları ve platoları.',
  subtopics: {
    plains: { label: 'Ovalar', description: 'Delta, tektonik ve alüvyal ovalar.', features: [
      { id: 'cukurova', name: 'Çukurova', topic: 'plainsPlateaus', subtopic: 'plains', kind: 'area', region: 'Akdeniz', x: 0.512, y: 0.740, note: "Türkiye'nin en verimli ovası. Seyhan-Ceyhan deltaları. Pamuk, turunçgil. Birikinti ovası.", type: 'plainDelta', match: 'En verimli ova', difficulty: 'easy', polygonPoints: '485,320 540,310 565,340 550,370 500,365 480,345' },
      { id: 'bafra', name: 'Bafra Ovası', topic: 'plainsPlateaus', subtopic: 'plains', kind: 'point', region: 'Karadeniz', x: 0.535, y: 0.140, note: 'Kızılırmak deltası. Samsun batısı. Delta ovası. Çeltik tarımı.', type: 'plainDelta', match: 'Kızılırmak deltası', difficulty: 'easy' },
      { id: 'carsamba', name: 'Çarşamba Ovası', topic: 'plainsPlateaus', subtopic: 'plains', kind: 'point', region: 'Karadeniz', x: 0.560, y: 0.148, note: 'Yeşilırmak deltası. Samsun doğusu. Delta ovası. Fındık ve çeltik.', type: 'plainDelta', match: 'Yeşilırmak deltası', difficulty: 'easy' },
      { id: 'gediz', name: 'Gediz Ovası', topic: 'plainsPlateaus', subtopic: 'plains', kind: 'point', region: 'Ege', x: 0.160, y: 0.540, note: 'Gediz grabeni içinde. Manisa çevresi. Tektonik ova. Üzüm, tütün.', type: 'plainTectonic', match: 'Graben ovası', difficulty: 'medium' },
      { id: 'bmenderes-ovasi', name: 'Büyük Menderes Ovası', topic: 'plainsPlateaus', subtopic: 'plains', kind: 'point', region: 'Ege', x: 0.165, y: 0.660, note: 'Büyük Menderes grabeni. Aydın çevresi. Tektonik ova. Pamuk, incir, zeytin.', type: 'plainTectonic', match: 'Graben ovası', difficulty: 'medium' },
      { id: 'konya-ovasi', name: 'Konya Ovası', topic: 'plainsPlateaus', subtopic: 'plains', kind: 'point', region: 'İç Anadolu', x: 0.368, y: 0.634, note: "Türkiye'nin en geniş ovası. Kapalı havza. Buğday, şeker pancarı. Karstik ova.", type: 'plainKarst', match: 'En geniş ova', difficulty: 'easy' },
      { id: 'harran', name: 'Harran Ovası', topic: 'plainsPlateaus', subtopic: 'plains', kind: 'point', region: 'Güneydoğu Anadolu', x: 0.689, y: 0.780, note: 'Şanlıurfa güneyi. GAP sulaması ile tarım patlaması. Pamuk. Lav platosu üzerinde.', type: 'plainAlluvial', match: 'GAP sulaması', difficulty: 'medium' },
      { id: 'igdir-ovasi', name: 'Iğdır Ovası', topic: 'plainsPlateaus', subtopic: 'plains', kind: 'point', region: 'Doğu Anadolu', x: 0.916, y: 0.384, note: "Doğu Anadolu'nun en alçak ovası (800 m). Mikro iklim: pamuk ve kayısı yetişir. KPSS: Doğu'da pamuk = Iğdır.", type: 'plainAlluvial', match: 'Doğu Anadolu\'da pamuk', difficulty: 'hard' },
      { id: 'muş-ovasi', name: 'Muş Ovası', topic: 'plainsPlateaus', subtopic: 'plains', kind: 'point', region: 'Doğu Anadolu', x: 0.809, y: 0.520, note: "Doğu Anadolu'nun en geniş ovası. Tektonik kökenli. Muş\'ta şeker pancarı ekilir.", type: 'plainTectonic', match: 'Doğu\'nun en geniş ovası', difficulty: 'hard' }
    ]},
    plateaus: { label: 'Platolar', description: 'Yüksek düzlük alanlar.', features: [
      { id: 'haymana', name: 'Haymana Platosu', topic: 'plainsPlateaus', subtopic: 'plateaus', kind: 'point', region: 'İç Anadolu', x: 0.370, y: 0.420, note: 'Ankara güneyi. İç Anadolu\'nun tipik platosu. Buğday tarımı.', type: 'plateau', match: 'İç Anadolu platosu', difficulty: 'medium' },
      { id: 'cihanbeyli', name: 'Cihanbeyli Platosu', topic: 'plainsPlateaus', subtopic: 'plateaus', kind: 'point', region: 'İç Anadolu', x: 0.400, y: 0.530, note: 'Konya kuzeyi. Tuz Gölü çevresi. Kapalı havza.', type: 'plateau', match: 'Tuz Gölü çevresi', difficulty: 'medium' },
      { id: 'obruk', name: 'Obruk Platosu', topic: 'plainsPlateaus', subtopic: 'plateaus', kind: 'point', region: 'İç Anadolu', x: 0.410, y: 0.580, note: 'Konya doğusu. Karstik obruklar. KPSS: Obruk = karstik çöküntü çukuru.', type: 'plateau', match: 'Karstik obruklar', difficulty: 'hard' },
      { id: 'uzunyayla', name: 'Uzunyayla Platosu', topic: 'plainsPlateaus', subtopic: 'plateaus', kind: 'point', region: 'İç Anadolu-Doğu geçiş', x: 0.560, y: 0.380, note: 'Sivas-Kayseri arası. Hayvancılık. Yüksek plato.', type: 'plateau', match: 'Sivas-Kayseri arası', difficulty: 'hard' },
      { id: 'erzurum-kars', name: 'Erzurum-Kars Platosu', topic: 'plainsPlateaus', subtopic: 'plateaus', kind: 'point', region: 'Doğu Anadolu', x: 0.840, y: 0.310, note: "Türkiye'nin en yüksek platosu. Büyükbaş hayvancılık. Kars kaşar peyniri. Soğuk iklim.", type: 'plateau', match: 'En yüksek plato', difficulty: 'easy' },
      { id: 'gaziantep-platosu', name: 'Gaziantep Platosu', topic: 'plainsPlateaus', subtopic: 'plateaus', kind: 'point', region: 'Güneydoğu Anadolu', x: 0.605, y: 0.750, note: 'Güneydoğu\'nun lav platosu. Antep fıstığı. Bazalt kayaçları.', type: 'plateau', match: 'Lav platosu + fıstık', difficulty: 'medium' }
    ]},
    mixed: { label: 'Karma Test', mixedFrom: ['plains', 'plateaus'], description: 'Ovalar ve platoları karışık çalış.' }
  }
};
var plainsPlateausColors = { plainDelta:[14,165,233], plainTectonic:[168,85,247], plainKarst:[202,138,4], plainAlluvial:[101,163,13], plateau:[146,64,14] };
var plainsPlateausLabels = { plainDelta:'Delta ovası', plainTectonic:'Tektonik ova', plainKarst:'Karstik ova', plainAlluvial:'Birikinti ovası', plateau:'Plato' };
