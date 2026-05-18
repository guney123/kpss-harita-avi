/* KPSS Harita Avı — Sanayi ve Ulaşım */
var industryTransportData = {
  label: 'Sanayi ve Ulaşım', description: 'Sanayi bölgeleri ve ulaşım.',
  subtopics: {
    industry: { label: 'Sanayi Bölgeleri', description: 'Başlıca sanayi merkezleri.', features: [
      { id: 'marmara-sanayi', name: 'Marmara Sanayi', topic: 'industryTransport', subtopic: 'industry', kind: 'area', region: 'Marmara', x: 0.200, y: 0.250, note: "En gelişmiş sanayi bölgesi. İstanbul-Kocaeli-Bursa. Otomotiv, tekstil, kimya.", type: 'induHeavy', match: 'En gelişmiş sanayi', difficulty: 'easy', polygonPoints: '150,70 260,60 300,100 280,170 220,180 150,160' },
      { id: 'karabuk-demir', name: 'Karabük Demir-Çelik', topic: 'industryTransport', subtopic: 'industry', kind: 'point', region: 'Batı Karadeniz', x: 0.378, y: 0.185, note: "İlk demir-çelik fabrikası (1939). Taş kömürüne yakın.", type: 'induSteel', match: 'İlk demir-çelik', difficulty: 'easy' },
      { id: 'iskenderun-demir', name: 'İskenderun Demir-Çelik', topic: 'industryTransport', subtopic: 'industry', kind: 'point', region: 'Akdeniz', x: 0.555, y: 0.800, note: 'Hatay. Liman avantajı. İthal cevher işleme.', type: 'induSteel', match: 'Liman + ithal cevher', difficulty: 'medium' },
      { id: 'ege-sanayi', name: 'Ege Sanayi (İzmir)', topic: 'industryTransport', subtopic: 'industry', kind: 'point', region: 'Ege', x: 0.128, y: 0.600, note: 'İzmir-Aliağa. Gıda, tekstil, petrokimya. İhracat odaklı.', type: 'induLight', match: 'Aliağa petrokimya', difficulty: 'medium' },
      { id: 'gazi-sanayi', name: 'Gaziantep Sanayi', topic: 'industryTransport', subtopic: 'industry', kind: 'point', region: 'Güneydoğu', x: 0.605, y: 0.782, note: '6. büyük sanayi kenti. Halı, gıda, plastik.', type: 'induLight', match: 'GAP sanayi merkezi', difficulty: 'medium' }
    ]},
    transport: { label: 'Ulaşım', description: 'Limanlar ve boru hatları.', features: [
      { id: 'istanbul-limani', name: 'İstanbul Limanları', topic: 'industryTransport', subtopic: 'transport', kind: 'point', region: 'Marmara', x: 0.176, y: 0.175, note: "En yoğun liman bölgesi. Ambarlı, Haydarpaşa.", type: 'transPort', match: 'En yoğun liman', difficulty: 'easy' },
      { id: 'mersin-limani', name: 'Mersin Limanı', topic: 'industryTransport', subtopic: 'transport', kind: 'point', region: 'Akdeniz', x: 0.433, y: 0.838, note: "Akdeniz'in en büyük limanı. Konteyner taşımacılığı.", type: 'transPort', match: 'Akdeniz en büyük liman', difficulty: 'medium' },
      { id: 'baku-tiflis-ceyhan', name: 'BTC Boru Hattı', topic: 'industryTransport', subtopic: 'transport', kind: 'line', region: 'Doğu→Akdeniz', x: 0.650, y: 0.500, note: 'Hazar petrolünü Akdeniz\'e taşır. Ceyhan terminali.', type: 'transPipe', match: 'Hazar → Akdeniz', difficulty: 'easy', path: 'M 920 170 C 850 200,750 250,650 300 C 580 330,550 350,545 370' }
    ]},
    mixed: { label: 'Karma Test', mixedFrom: ['industry', 'transport'], description: 'Karışık çalış.' }
  }
};
var industryTransportColors = { induHeavy:[31,41,55], induSteel:[120,53,15], induLight:[107,114,128], transPort:[2,132,199], transPipe:[15,23,42] };
var industryTransportLabels = { induHeavy:'Sanayi bölgesi', induSteel:'Demir-çelik', induLight:'Sanayi merkezi', transPort:'Liman', transPipe:'Boru hattı' };
