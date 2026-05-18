/* KPSS Harita Avı — Nüfus ve Göç */
var populationMigrationData = {
  label: 'Nüfus ve Göç', description: 'Nüfus dağılışı ve göç hareketleri.',
  subtopics: {
    popDense: { label: 'Yoğun Nüfus Alanları', description: 'Nüfusun yoğun olduğu bölgeler ve nedenleri.', features: [
      { id: 'istanbul-nufus', name: 'İstanbul', topic: 'populationMigration', subtopic: 'popDense', kind: 'point', region: 'Marmara', x: 0.176, y: 0.175, note: "Türkiye'nin en kalabalık şehri (~16 milyon). Sanayi + ticaret + hizmet. Göç alan merkez. KPSS: Nüfus yoğunluğu en fazla.", type: 'popHigh', match: 'En kalabalık şehir', difficulty: 'easy' },
      { id: 'ankara-nufus', name: 'Ankara', topic: 'populationMigration', subtopic: 'popDense', kind: 'point', region: 'İç Anadolu', x: 0.374, y: 0.387, note: 'Başkent. Kamu sektörü + üniversiteler. İç Anadolu\'nun en kalabalık kenti.', type: 'popHigh', match: 'Başkent + kamu', difficulty: 'easy' },
      { id: 'izmir-nufus', name: 'İzmir', topic: 'populationMigration', subtopic: 'popDense', kind: 'point', region: 'Ege', x: 0.128, y: 0.614, note: '3. büyük şehir. Liman + sanayi + tarım. Ege\'nin merkezi.', type: 'popHigh', match: 'Liman + sanayi', difficulty: 'easy' },
      { id: 'cukurova-nufus', name: 'Çukurova Bölgesi', topic: 'populationMigration', subtopic: 'popDense', kind: 'point', region: 'Akdeniz', x: 0.512, y: 0.740, note: 'Adana-Mersin. Verimli tarım + sanayi. Yoğun nüfus.', type: 'popHigh', match: 'Tarım + sanayi', difficulty: 'medium' },
      { id: 'zonguldak-nufus', name: 'Zonguldak Havzası', topic: 'populationMigration', subtopic: 'popDense', kind: 'point', region: 'Karadeniz', x: 0.343, y: 0.169, note: 'Taş kömürü madenciliği. KPSS: Karadeniz\'de yoğun nüfus = Zonguldak (madencilik).', type: 'popHigh', match: 'Madencilik = yoğun nüfus', difficulty: 'medium' }
    ]},
    popSparse: { label: 'Seyrek Nüfus Alanları', description: 'Nüfusun seyrek olduğu bölgeler.', features: [
      { id: 'tunceli-nufus', name: 'Tunceli', topic: 'populationMigration', subtopic: 'popSparse', kind: 'point', region: 'Doğu Anadolu', x: 0.705, y: 0.483, note: "Türkiye'nin en az nüfuslu ili. Dağlık arazi + ulaşım güçlüğü.", type: 'popLow', match: 'En az nüfuslu il', difficulty: 'easy' },
      { id: 'hakkari-nufus', name: 'Hakkari', topic: 'populationMigration', subtopic: 'popSparse', kind: 'point', region: 'Güneydoğu Anadolu', x: 0.926, y: 0.707, note: 'Yüksek dağlık arazi. Ulaşım ve iklim güçlüğü. Seyrek nüfus.', type: 'popLow', match: 'Dağlık + ulaşım güç', difficulty: 'medium' },
      { id: 'tuzgolu-cevresi', name: 'Tuz Gölü Çevresi', topic: 'populationMigration', subtopic: 'popSparse', kind: 'point', region: 'İç Anadolu', x: 0.415, y: 0.490, note: 'Kapalı havza, tuzlu toprak, su kıtlığı. KPSS: Tuz Gölü çevresi = İç Anadolu\'nun en seyrek alanı.', type: 'popLow', match: 'Tuzlu toprak + su kıtlığı', difficulty: 'medium' }
    ]},
    migration: { label: 'Göç Hareketleri', description: 'İç göç yönleri.', features: [
      { id: 'goc-bati', name: 'Doğu→Batı Göçü', topic: 'populationMigration', subtopic: 'migration', kind: 'line', region: 'Tüm Türkiye', x: 0.450, y: 0.400, note: '1950 sonrası kırdan kente göç. Doğu ve güneydoğudan İstanbul, Ankara, İzmir\'e. KPSS: En büyük göç yönü.', type: 'migrationMain', match: 'Kırdan kente göç', difficulty: 'easy', path: 'M 820 250 C 700 240,550 230,400 200 C 300 180,220 170,175 175' },
      { id: 'goc-karadeniz', name: 'Karadeniz→Büyükşehir', topic: 'populationMigration', subtopic: 'migration', kind: 'line', region: 'Karadeniz → Marmara', x: 0.350, y: 0.150, note: 'Karadeniz kıyı şeridinden İstanbul ve Ankara\'ya göç. Tarım alanı darlığı.', type: 'migrationSec', match: 'Tarım alanı darlığı', difficulty: 'medium', path: 'M 650 100 C 550 100,400 120,300 140 C 250 150,200 160,176 175' }
    ]},
    mixed: { label: 'Karma Nüfus Testi', mixedFrom: ['popDense', 'popSparse', 'migration'], description: 'Karışık çalış.' }
  }
};
var populationMigrationColors = { popHigh:[220,38,38], popLow:[59,130,246], migrationMain:[168,85,247], migrationSec:[236,72,153] };
var populationMigrationLabels = { popHigh:'Yoğun nüfus', popLow:'Seyrek nüfus', migrationMain:'Göç yönü', migrationSec:'Göç yönü' };
