/*
 * KERTE — veri katmanı
 * ---------------------------------------------------------------
 * Sitedeki bütün sayfalar ve admin paneli veriyi YALNIZCA bu dosya
 * üzerinden okur ve yazar. Bu dönem veri tarayıcının localStorage'ında
 * tutulur (sunucu kodu yok). 2. dönemde bu fonksiyonların içi
 * fetch('/api/...') çağrılarıyla değiştirilecek; sayfalar aynı kalacak.
 */
(function () {
  "use strict";
  var ONEK = "kerte:";
  var SEED = window.KERTE_SEED || {};

  function oku(anahtar) {
    try { var v = localStorage.getItem(ONEK + anahtar); return v ? JSON.parse(v) : null; }
    catch (e) { return null; }
  }
  function yaz(anahtar, deger) {
    try { localStorage.setItem(ONEK + anahtar, JSON.stringify(deger)); return true; }
    catch (e) {
      console.warn("Kayıt yapılamadı (depolama dolu olabilir):", e);
      return false;
    }
  }
  function kopya(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }

  // Seed sürümü değişince eski yerel kayıtları temizle
  (function surumKontrol() {
    var s = oku("_surum");
    if (s !== SEED.surum) {
      try {
        Object.keys(localStorage).forEach(function (k) {
          if (k.indexOf(ONEK) === 0 && k !== ONEK + "mesajlar" && k !== ONEK + "rezervasyonlar") localStorage.removeItem(k);
        });
      } catch (e) {}
      yaz("_surum", SEED.surum);
    }
  })();

  var Veri = {
    /** Bir tablonun tüm satırları (dizi) ya da bir nesne (ayarlar, sayfalar, istatistikler) */
    tablo: function (ad) {
      var yerel = oku(ad);
      if (yerel !== null) return yerel;
      return kopya(SEED[ad] !== undefined ? SEED[ad] : []);
    },
    kaydet: function (ad, deger) { return yaz(ad, deger); },
    sifirla: function (ad) { try { localStorage.removeItem(ONEK + ad); } catch (e) {} },
    bul: function (ad, id) {
      return Veri.tablo(ad).find(function (r) { return String(r.id) === String(id); }) || null;
    },
    nerede: function (ad, alan, deger) {
      return Veri.tablo(ad).filter(function (r) { return r[alan] === deger; });
    },
    ekle: function (ad, satir) {
      var t = Veri.tablo(ad);
      if (satir.id == null || satir.id === "") {
        var sayisal = t.every(function (r) { return typeof r.id === "number"; });
        satir.id = sayisal ? t.reduce(function (m, r) { return Math.max(m, r.id); }, 0) + 1 : Veri.slug(satir.ad || satir.baslik || String(Date.now()));
      }
      t.push(satir);
      return Veri.kaydet(ad, t) ? satir : null;
    },
    guncelle: function (ad, id, yeni) {
      var t = Veri.tablo(ad);
      var i = t.findIndex(function (r) { return String(r.id) === String(id); });
      if (i < 0) return null;
      t[i] = Object.assign({}, t[i], yeni);
      return Veri.kaydet(ad, t) ? t[i] : null;
    },
    sil: function (ad, id) {
      var t = Veri.tablo(ad).filter(function (r) { return String(r.id) !== String(id); });
      return Veri.kaydet(ad, t);
    },

    /* ---- yardımcılar ---- */
    slug: function (s) {
      var harf = { "ç": "c", "ğ": "g", "ı": "i", "İ": "i", "ö": "o", "ş": "s", "ü": "u", "Ç": "c", "Ğ": "g", "Ö": "o", "Ş": "s", "Ü": "u" };
      return String(s).replace(/[çğıİöşüÇĞÖŞÜ]/g, function (c) { return harf[c]; })
        .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    },
    fiyat: function (n) {
      return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(n);
    },
    sayi: function (n) { return new Intl.NumberFormat("tr-TR").format(n); },
    tarih: function (iso, uzun) {
      var d = new Date(iso + (iso.length === 10 ? "T12:00:00" : ""));
      return new Intl.DateTimeFormat("tr-TR", uzun ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "short" }).format(d);
    },
    /** Görsel yolu: seed'deki kısa ad ("lufer-izgara") ya da yüklenmiş dataURL */
    foto: function (ad, kucuk) {
      if (!ad) return "";
      if (/^(data:|https?:|\/|img\/|\.\.)/.test(ad)) return ad;
      return (window.KERTE_KOK || "") + "img/foto/" + (kucuk ? "k/" : "") + ad + ".jpg";
    },
    /** Duyuruları en yeniden en eskiye */
    duyurularSirali: function () {
      return Veri.tablo("duyurular").slice().sort(function (a, b) {
        return a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : b.id - a.id;
      });
    },
    esc: function (s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }
  };

  window.Veri = Veri;
})();
