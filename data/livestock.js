/* KPSS Harita Avı — Hayvancılık (Faz 3: Doğrulanmış) */
var livestockData = {
  label: 'Hayvancılık', description: 'Hayvancılık türleri ve coğrafi dağılımı.',
  subtopics: {
    livestockTypes: { label: 'Hayvancılık Türleri', description: 'Doğal koşul-hayvancılık ilişkisi.', features: [
      { id: 'buyukbas', name: 'Büyükbaş Hayvancılık', topic: 'livestock', subtopic: 'livestockTypes', kind: 'area', region: 'Doğu Anadolu-Karadeniz', x: 0.800, y: 0.365, note: 'Kars-Erzurum-Ardahan yaylaları. Gür çayırlık alanlar. Süt ve et üretimi. KPSS: Yağışlı bölgelerde büyükbaş ön planda.', type: 'livestockCattle', match: 'Gür çayır = büyükbaş', difficulty: 'easy', polygonPoints: '630,110 790,95 950,130 890,250 750,275 640,230' },
      { id: 'kucukbas', name: 'Küçükbaş Hayvancılık', topic: 'livestock', subtopic: 'livestockTypes', kind: 'area', region: 'İç Anadolu-Güneydoğu', x: 0.460, y: 0.500, note: 'Bozkır alanları. Koyun ve keçi. Konya, Sivas, Şanlıurfa. KPSS: Kurak bozkır = küçükbaş hayvancılık.', type: 'livestockSheep', match: 'Bozkır = küçükbaş', difficulty: 'easy', polygonPoints: '260,180 430,160 620,190 700,280 620,340 440,330 280,285' },
      { id: 'tiftik', name: 'Tiftik Keçisi', topic: 'livestock', subtopic: 'livestockTypes', kind: 'point', region: 'İç Anadolu', x: 0.374, y: 0.387, note: 'Ankara keçisi. Ankara çevresiyle özdeş. Tiftik yünü üretimi. Son yıllarda sayısı azaldı.', type: 'livestockAngora', match: 'Ankara çevresi', difficulty: 'medium' },
      { id: 'aricilik', name: 'Arıcılık', topic: 'livestock', subtopic: 'livestockTypes', kind: 'point', region: 'Muğla-Karadeniz', x: 0.185, y: 0.778, note: 'Muğla (çam balı — dünyada 1.), Ordu, Hakkari, Bingöl. Flora zenginliği önemli. KPSS: Çam balı = Muğla.', type: 'livestockBee', match: 'Çam balı = Muğla', difficulty: 'medium' }
    ]}
  }
};
var livestockColors = { livestockCattle:[120,53,15], livestockSheep:[168,85,247], livestockAngora:[236,72,153], livestockBee:[250,204,21] };
var livestockLabels = { livestockCattle:'Hayvancılık alanı', livestockSheep:'Hayvancılık alanı', livestockAngora:'Hayvancılık türü', livestockBee:'Hayvancılık türü' };
