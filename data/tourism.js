/* KPSS Harita Avı — Turizm */
var tourismData = {
  label: 'Turizm', description: 'Turizm türleri ve merkezleri.',
  subtopics: {
    coastal: { label: 'Kıyı Turizmi', description: 'Deniz turizmi merkezleri.', features: [
      { id: 'antalya-tur', name: 'Antalya', topic: 'tourism', subtopic: 'coastal', kind: 'point', region: 'Akdeniz', x: 0.261, y: 0.810, note: "Türkiye'nin turizm başkenti. En çok turist çeken il. Kum plajları + tarihi eserler.", type: 'tourCoast', match: 'Turizm başkenti', difficulty: 'easy' },
      { id: 'mugla-tur', name: 'Muğla (Bodrum-Fethiye)', topic: 'tourism', subtopic: 'coastal', kind: 'point', region: 'Ege-Akdeniz', x: 0.185, y: 0.778, note: 'Bodrum, Marmaris, Fethiye, Ölüdeniz. Yat turizmi merkezi.', type: 'tourCoast', match: 'Yat turizmi', difficulty: 'easy' },
      { id: 'ayvalik-tur', name: 'Ayvalık-Çeşme', topic: 'tourism', subtopic: 'coastal', kind: 'point', region: 'Ege', x: 0.110, y: 0.480, note: 'Kuzey Ege kıyıları. Zeytinyağı + deniz turizmi. Cunda Adası.', type: 'tourCoast', match: 'Kuzey Ege kıyıları', difficulty: 'medium' }
    ]},
    cultural: { label: 'Kültür Turizmi', description: 'Tarihi ve kültürel merkezler.', features: [
      { id: 'kapadokya', name: 'Kapadokya', topic: 'tourism', subtopic: 'cultural', kind: 'point', region: 'İç Anadolu', x: 0.474, y: 0.537, note: 'Nevşehir-Göreme. Peri bacaları (volkanik tüf erozyonu). Balon turizmi. UNESCO Dünya Mirası.', type: 'tourCulture', match: 'Peri bacaları + balon', difficulty: 'easy' },
      { id: 'efes', name: 'Efes Antik Kenti', topic: 'tourism', subtopic: 'cultural', kind: 'point', region: 'Ege', x: 0.132, y: 0.630, note: 'İzmir-Selçuk. Antik çağın en büyük kentlerinden. Celsus Kütüphanesi. UNESCO listesi.', type: 'tourCulture', match: 'Antik kent + UNESCO', difficulty: 'easy' },
      { id: 'nemrut-adiyaman', name: 'Nemrut Dağı (Tarihî)', topic: 'tourism', subtopic: 'cultural', kind: 'point', region: 'Güneydoğu', x: 0.654, y: 0.669, note: 'Adıyaman. Kommagene Krallığı dev heykelleri. UNESCO. KPSS TUZAK: Bitlis Nemrut = volkanik; bu = tarihî.', type: 'tourCulture', match: 'Kommagene heykelleri', difficulty: 'medium' },
      { id: 'truva', name: 'Truva Antik Kenti', topic: 'tourism', subtopic: 'cultural', kind: 'point', region: 'Marmara', x: 0.100, y: 0.340, note: 'Çanakkale. Homeros İlyada destanı. Truva Atı. UNESCO listesi.', type: 'tourCulture', match: 'Truva Atı + UNESCO', difficulty: 'medium' },
      { id: 'pamukkale', name: 'Pamukkale', topic: 'tourism', subtopic: 'cultural', kind: 'point', region: 'Ege', x: 0.217, y: 0.672, note: 'Denizli. Travertenler (kalsiyum karbonat birikimi). Hierapolis antik kenti. UNESCO. Termal turizm.', type: 'tourCulture', match: 'Travertenler + termal', difficulty: 'easy' }
    ]},
    winter: { label: 'Kış Turizmi', description: 'Kayak ve kış sporları.', features: [
      { id: 'uludag-tur', name: 'Uludağ', topic: 'tourism', subtopic: 'winter', kind: 'point', region: 'Marmara', x: 0.200, y: 0.375, note: 'Bursa. En popüler kayak merkezi. İstanbul\'a yakınlık avantajı.', type: 'tourWinter', match: 'En popüler kayak', difficulty: 'easy' },
      { id: 'erciyes-tur', name: 'Erciyes Kayak', topic: 'tourism', subtopic: 'winter', kind: 'point', region: 'İç Anadolu', x: 0.528, y: 0.535, note: 'Kayseri. Modern kayak tesisleri. Havaalanına yakınlık.', type: 'tourWinter', match: 'Kayseri kayak', difficulty: 'medium' },
      { id: 'palandoken', name: 'Palandöken', topic: 'tourism', subtopic: 'winter', kind: 'point', region: 'Doğu Anadolu', x: 0.800, y: 0.365, note: 'Erzurum. Uzun kayak pistleri. 2011 Universiade.', type: 'tourWinter', match: 'Erzurum kayak', difficulty: 'medium' },
      { id: 'sarikamis', name: 'Sarıkamış', topic: 'tourism', subtopic: 'winter', kind: 'point', region: 'Doğu Anadolu', x: 0.860, y: 0.310, note: 'Kars. Kristal kar yapısı. Çam ormanları içinde kayak.', type: 'tourWinter', match: 'Kristal kar', difficulty: 'hard' }
    ]},
    mixed: { label: 'Karma Turizm', mixedFrom: ['coastal', 'cultural', 'winter'], description: 'Karışık çalış.' }
  }
};
var tourismColors = { tourCoast:[14,165,233], tourCulture:[168,85,247], tourWinter:[59,130,246] };
var tourismLabels = { tourCoast:'Kıyı turizmi', tourCulture:'Kültür turizmi', tourWinter:'Kış turizmi' };
