/* KPSS Harita Avı — Bitki Örtüsü (Faz 3: Doğrulanmış) */
var vegetationData = {
  label: 'Bitki Örtüsü', description: 'Doğal bitki örtüsü alanları.',
  subtopics: {
    vegetationZones: { label: 'Bitki Örtüsü Alanları', description: 'Orman, maki, bozkır, alpin.', features: [
      { id: 'orman', name: 'Orman (Nemli)', topic: 'vegetation', subtopic: 'vegetationZones', kind: 'area', region: 'Karadeniz', x: 0.530, y: 0.170, note: 'Karadeniz\'de her mevsim yağış → geniş yapraklı orman. Kayın, kestane, ladin. KPSS: Orman yangını riski en düşük bölge.', type: 'forest', match: 'Karadeniz iklimi', difficulty: 'easy', polygonPoints: '260,25 380,20 500,25 620,40 750,55 830,85 810,130 630,115 450,105 280,110' },
      { id: 'maki', name: 'Maki', topic: 'vegetation', subtopic: 'vegetationZones', kind: 'area', region: 'Akdeniz + Ege kıyıları', x: 0.300, y: 0.810, note: 'Akdeniz ikliminin doğal bitki örtüsü. Kışın yeşil, yazın kurak. Mersin, defne, zeytin, keçiboynuzu. KPSS: Maki tahrip olursa garig (frigana) oluşur.', type: 'maquis', match: 'Akdeniz iklimi örtüsü', difficulty: 'easy', polygonPoints: '60,240 130,230 200,260 340,290 470,310 570,340 560,395 420,380 260,360 130,330 60,290' },
      { id: 'bozkir', name: 'Bozkır (Step)', topic: 'vegetation', subtopic: 'vegetationZones', kind: 'area', region: 'İç Anadolu + Güneydoğu', x: 0.400, y: 0.460, note: 'Karasal iklim = yağış azlığı = bozkır. Kısa boylu otlar. KPSS: Güneydoğu Anadolu\'da da bozkır görülür (yaz kuraklığı).', type: 'steppe', match: 'Yağış azlığı', difficulty: 'easy', polygonPoints: '220,145 380,130 530,150 620,180 600,275 480,300 350,290 230,260' },
      { id: 'alpCayir', name: 'Alpin Çayırlar', topic: 'vegetation', subtopic: 'vegetationZones', kind: 'area', region: 'Doğu Anadolu yüksek kesimleri', x: 0.800, y: 0.400, note: 'Orman üst sınırının üzerinde. Kars-Erzurum yaylaları. Yaylacılık yapılır. KPSS: Yazın yeşeren, kışın karsız kalan otlak alanlar.', type: 'alpine', match: 'Yüksek yayla otlakları', difficulty: 'medium', polygonPoints: '630,110 790,95 950,130 890,250 750,275 640,230' }
    ]}
  }
};
var vegetationColors = { forest:[21,128,61], maquis:[132,204,22], steppe:[202,138,4], alpine:[34,139,34] };
var vegetationLabels = { forest:'Bitki örtüsü', maquis:'Bitki örtüsü', steppe:'Bitki örtüsü', alpine:'Bitki örtüsü' };
