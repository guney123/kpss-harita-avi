/* KPSS Harita Avı — İklim Tipleri (Faz 3: Doğrulanmış) */
var climateData = {
  label: 'İklim Tipleri', description: 'Türkiye\'nin iklim alanlarını çalış.',
  subtopics: {
    climateZones: { label: 'İklim Alanları', description: 'Başlıca iklim tipleri ve etki alanları.', features: [
      { id: 'karadeniz-iklimi', name: 'Karadeniz İklimi', topic: 'climate', subtopic: 'climateZones', kind: 'area', region: 'Karadeniz kıyı şeridi', x: 0.530, y: 0.170, note: 'Her mevsim yağışlıdır. Orman örtüsü hâkim. Kuzey Anadolu Dağları nem engeli oluşturur. KPSS: İç kesimlere sokulamamasının nedeni = dağlar.', type: 'climateRainy', match: 'Her mevsim yağışlı', difficulty: 'easy', polygonPoints: '260,25 380,20 500,25 620,40 750,55 830,85 810,130 630,115 450,105 280,110' },
      { id: 'akdeniz-iklimi', name: 'Akdeniz İklimi', topic: 'climate', subtopic: 'climateZones', kind: 'area', region: 'Akdeniz + Ege kıyıları', x: 0.300, y: 0.810, note: 'Yazlar sıcak-kurak, kışlar ılık-yağışlı. Maki doğal bitki örtüsü. KPSS: Ege\'de de görülür! Ege kıyılarına dik uzanan dağlar nedeniyle iç kesimlere sokulur.', type: 'climateHot', match: 'Maki + yaz kuraklığı', difficulty: 'easy', polygonPoints: '60,240 130,230 200,260 340,290 470,310 570,340 560,395 420,380 260,360 130,330 60,290' },
      { id: 'karasal-iklim', name: 'Karasal İklim', topic: 'climate', subtopic: 'climateZones', kind: 'area', region: 'İç Anadolu + geçiş kuşakları', x: 0.400, y: 0.460, note: 'Yazlar sıcak-kurak, kışlar soğuk-kar yağışlı. Bozkır örtüsü. Yıllık ve günlük sıcaklık farkı yüksek. KPSS: Gece-gündüz farkı fazla.', type: 'climateDry', match: 'Bozkır + sıcaklık farkı', difficulty: 'easy', polygonPoints: '220,145 380,130 530,150 620,180 600,275 480,300 350,290 230,260' },
      { id: 'sert-karasal', name: 'Sert Karasal İklim', topic: 'climate', subtopic: 'climateZones', kind: 'area', region: 'Doğu Anadolu', x: 0.800, y: 0.400, note: 'Kışlar çok soğuk ve uzun. Yaz kısa ve serin. Yüksek dağ çayırları ve alpin bitki örtüsü. KPSS: En soğuk yer = Ağrı-Kars yaylası.', type: 'climateCold', match: 'En uzun kış + çayır', difficulty: 'medium', polygonPoints: '630,110 790,95 950,130 890,250 750,275 640,230' }
    ]}
  }
};
var climateColors = { climateRainy:[22,163,74], climateHot:[249,115,22], climateDry:[202,138,4], climateCold:[37,99,235] };
var climateLabels = { climateRainy:'İklim alanı', climateHot:'İklim alanı', climateDry:'İklim alanı', climateCold:'İklim alanı' };
