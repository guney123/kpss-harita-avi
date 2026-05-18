/* ============================================
   KPSS Harita Avı — Storage Manager
   localStorage ile yanlış ve ilerleme yönetimi
   ============================================ */
var Storage = {
  KEY: 'kpssHaritaAviWrongsV3',
  _memory: [],

  read: function () {
    try {
      var data = localStorage.getItem(Storage.KEY);
      return data ? JSON.parse(data) : Storage._memory;
    } catch (e) {
      return Storage._memory;
    }
  },

  write: function (wrongs) {
    Storage._memory = wrongs;
    try {
      localStorage.setItem(Storage.KEY, JSON.stringify(wrongs));
    } catch (e) {
      /* localStorage kullanılamıyorsa bellek kullan */
    }
  },

  addWrong: function (feature) {
    var wrongs = Storage.read();
    var existing = wrongs.find(function (w) { return w.id === feature.id; });
    if (existing) {
      existing.misses = (existing.misses || 1) + 1;
      existing.lastMissDate = new Date().toISOString();
    } else {
      var entry = {};
      for (var k in feature) { entry[k] = feature[k]; }
      entry.misses = 1;
      entry.lastMissDate = new Date().toISOString();
      wrongs.push(entry);
    }
    Storage.write(wrongs);
  },

  removeWrong: function (id) {
    Storage.write(Storage.read().filter(function (w) { return w.id !== id; }));
  },

  clear: function () {
    Storage.write([]);
  },

  /* Belirli bir konunun yanlışlarını getir */
  getByTopic: function (topicKey) {
    return Storage.read().filter(function (w) { return w.topic === topicKey; });
  },

  /* Kritik yanlışları getir (3+ tekrar) */
  getCritical: function () {
    return Storage.read().filter(function (w) { return (w.misses || 0) >= 3; });
  },

  /* Yanlış sayısına göre sırala */
  getSorted: function () {
    return Storage.read().slice().sort(function (a, b) { return (b.misses || 0) - (a.misses || 0); });
  }
};
