/* KPSS Harita Avı — Tarım Ürünleri (Faz 3: Doğrulanmış) */
var agricultureData = {
  label: 'Tarım Ürünleri', description: 'Ürün-bölge-iklim ilişkisi.',
  subtopics: {
    majorCrops: { label: 'Temel Ürünler', description: 'KPSS\'de çıkan tarım ürünleri.', features: [
      { id: 'cay', name: 'Çay', topic: 'agriculture', subtopic: 'majorCrops', kind: 'point', region: 'Doğu Karadeniz', x: 0.768, y: 0.219, note: 'Rize-Trabzon kıyı şeridi. Yıl boyu yağış + ılıman kış gerektirir. Türkiye dünyada 5. üretici.', type: 'cropTea', match: 'Doğu Karadeniz kıyısı', difficulty: 'easy' },
      { id: 'findik', name: 'Fındık', topic: 'agriculture', subtopic: 'majorCrops', kind: 'point', region: 'Karadeniz', x: 0.656, y: 0.273, note: 'Ordu-Giresun-Trabzon. Türkiye dünya fındık üretiminde 1. sıradadır (%70). Nemli iklim ister.', type: 'cropHazelnut', match: 'Dünya 1. üretici', difficulty: 'easy' },
      { id: 'zeytin', name: 'Zeytin', topic: 'agriculture', subtopic: 'majorCrops', kind: 'point', region: 'Ege-Akdeniz', x: 0.132, y: 0.580, note: 'Ege (İzmir-Aydın-Muğla) ve Akdeniz (Hatay-Mersin) kıyıları. Akdeniz iklimi ve 0°C altına düşmemesi gerekir.', type: 'cropOlive', match: 'Kışları ılık kıyılar', difficulty: 'easy' },
      { id: 'pamuk', name: 'Pamuk', topic: 'agriculture', subtopic: 'majorCrops', kind: 'point', region: 'Çukurova-Ege-GAP', x: 0.512, y: 0.740, note: 'Adana (Çukurova), Aydın (Ege ovaları), Şanlıurfa (GAP). Sıcak iklim + sulama gerekir. Sanayi bitkisi.', type: 'cropCotton', match: 'Sıcak + sulanabilir ova', difficulty: 'easy' },
      { id: 'bugday', name: 'Buğday', topic: 'agriculture', subtopic: 'majorCrops', kind: 'point', region: 'İç Anadolu', x: 0.374, y: 0.470, note: 'Konya, Ankara, Eskişehir ovaları. En çok ekilen ürün. Karasal iklime uyumlu. Kuru tarım.', type: 'cropWheat', match: 'En çok ekilen ürün', difficulty: 'easy' },
      { id: 'turunccil', name: 'Turunçgiller', topic: 'agriculture', subtopic: 'majorCrops', kind: 'point', region: 'Akdeniz', x: 0.435, y: 0.830, note: 'Mersin, Adana, Antalya, Hatay. Kışların ılık geçtiği kıyı kuşağı. Portakal, limon, mandarin.', type: 'cropCitrus', match: 'Akdeniz kıyı kuşağı', difficulty: 'medium' },
      { id: 'seker-pancari', name: 'Şeker Pancarı', topic: 'agriculture', subtopic: 'majorCrops', kind: 'point', region: 'İç Anadolu', x: 0.350, y: 0.410, note: 'Eskişehir, Ankara, Konya, Kayseri, Çorum. Karasal iklim. Şeker fabrikaları yakınında ekilir.', type: 'cropSugar', match: 'Fabrikaya yakın ekim', difficulty: 'medium' },
      { id: 'tutun', name: 'Tütün', topic: 'agriculture', subtopic: 'majorCrops', kind: 'point', region: 'Ege-Karadeniz', x: 0.175, y: 0.547, note: 'Manisa-İzmir (Ege tipi) ve Samsun-Bafra (Karadeniz tipi). Farklı iklim tiplerinde farklı çeşitler.', type: 'cropTobacco', match: 'Manisa-İzmir', difficulty: 'medium' },
      { id: 'aycicegi', name: 'Ayçiçeği', topic: 'agriculture', subtopic: 'majorCrops', kind: 'point', region: 'Trakya-Marmara', x: 0.115, y: 0.175, note: 'Edirne, Kırklareli, Tekirdağ (Trakya). Yağ bitkisi. Türkiye\'nin en önemli yağ bitkisidir.', type: 'cropSunflower', match: 'Trakya = ayçiçeği', difficulty: 'medium' }
    ]}
  }
};
var agricultureColors = { cropTea:[22,163,74], cropHazelnut:[101,163,13], cropOlive:[77,124,15], cropCotton:[14,165,233], cropWheat:[202,138,4], cropCitrus:[251,146,60], cropSugar:[168,85,247], cropTobacco:[120,113,108], cropSunflower:[234,179,8] };
var agricultureLabels = { cropTea:'Tarım ürünü', cropHazelnut:'Tarım ürünü', cropOlive:'Tarım ürünü', cropCotton:'Tarım ürünü', cropWheat:'Tarım ürünü', cropCitrus:'Tarım ürünü', cropSugar:'Tarım ürünü', cropTobacco:'Tarım ürünü', cropSunflower:'Tarım ürünü' };
