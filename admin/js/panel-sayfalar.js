/*
 * KERTE YÖNETİM PANELİ — sayfa mantığı
 * Her panel sayfası <body data-panel="..."> ile tanınır.
 */
(function () {
  "use strict";
  var V = window.Veri, P = window.Panel, C = window.KerteCizim, e = V.esc;
  if (!P) return; // giriş yapılmamış, yönlendiriliyor
  var $ = P.$, $$ = P.$$;
  var sayfa = document.body.getAttribute("data-panel");
  var AYLAR = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  var BU_AY = new Date().getMonth();
  var GRUP = { yuzey: "Yüzey balıkları", kiyi: "Kıyı balıkları", dip: "Dip balıkları", yumusakca: "Yumuşakçalar" };
  var TIP_ADI = {
    biftek: "Balık dilimi (kalın)", dilim: "İnce dilimler (marin, lakerda)", butunbalik: "Bütün balık", kucukbalik: "Küçük balıklar (hamsi, barbun)",
    pane: "Pane (çıtır kaplama)", kabuk: "Tuz kabuğu", ahtapot: "Ahtapot kolu", halka: "Halkalar (soğan, kalamar, biber)", karides: "Karides",
    salata: "Salata", ot: "Yeşillik / ot", limon: "Limon", tane: "Tane, baharat, kuruyemiş", sos: "Sos ya da yağ", pure: "Püre (fava, helva)",
    kup: "Küp doğranmış (domates, kabak)", krema: "Kaymak / dondurma", cubuk: "Çubuk (deniz börülcesi)", yarim: "Yarım meyve (ayva)"
  };
  var ALERJENLER = ["Balık", "Kabuklu", "Yumuşakça", "Gluten", "Süt", "Yumurta", "Susam", "Ceviz", "Antep fıstığı", "Fındık", "Hardal", "Kereviz"];
  function koy(s, h) { var el = typeof s === "string" ? $(s) : s; if (el) el.innerHTML = h; return el; }
  function kategoriAdi(id) { var k = V.bul("kategoriler", id); return k ? k.ad : "—"; }
  function bugun() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  function rozetDurum(d) {
    var r = { "Yeni": "text-bg-warning", "Okundu": "text-bg-secondary", "Yanıtlandı": "text-bg-success", "Onay bekliyor": "text-bg-warning", "Onaylandı": "text-bg-success", "İptal": "text-bg-danger" }[d] || "text-bg-light";
    return '<span class="badge ' + r + '">' + e(d) + "</span>";
  }
  function gorselOnizleme(ad) {
    return ad ? '<img src="' + V.foto(ad, true) + '" alt="" class="kucuk-onizleme">' : '<span class="kucuk-onizleme bos"><i class="bi bi-image" aria-hidden="true"></i></span>';
  }
  function grafikOrtak() {
    if (!window.Chart) return false;
    Chart.defaults.font.family = '"Manrope", system-ui, sans-serif';
    Chart.defaults.color = "#3A5F6C";
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    return true;
  }
  var RENK = ["#1468a8", "#bf7310", "#08957c", "#9c3a8f"];

  var S = {};

  /* ================= GİRİŞ ================= */
  S.giris = function () {
    var f = $("#giris-form");
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var k = f.kullanici.value.trim(), s = f.sifre.value;
      if (k === "yonetici" && s === "kerte2026") {
        sessionStorage.setItem("kerte-oturum", JSON.stringify({ ad: "Umut Şahin", kullanici: k, zaman: Date.now() }));
        var geri = new URLSearchParams(location.search).get("geri");
        location.href = geri && /^[a-z0-9\-]+\.html/i.test(geri) ? geri : "index.html";
      } else {
        $("#giris-hata").hidden = false;
        f.sifre.value = ""; f.sifre.focus();
      }
    });
  };

  /* ================= GÖSTERGE PANELİ ================= */
  S.index = function () {
    var urun = V.tablo("urunler"), duy = V.duyurularSirali(), mes = V.tablo("mesajlar"), rez = V.tablo("rezervasyonlar");
    var yeniMes = mes.filter(function (m) { return m.durum === "Yeni"; }).length;
    var bekRez = rez.filter(function (r) { return r.durum === "Onay bekliyor"; }).length;
    koy("#kutular", [
      ["text-bg-primary", urun.length, "Menüdeki tabak", "bi-egg-fried", "urunler.html"],
      ["text-bg-success", duy.length, "Yayındaki duyuru", "bi-megaphone", "duyurular.html"],
      ["text-bg-warning", yeniMes, "Yeni şikayet / öneri", "bi-envelope", "mesajlar.html"],
      ["text-bg-danger", bekRez, "Onay bekleyen rezervasyon", "bi-calendar-check", "rezervasyonlar.html"]
    ].map(function (k) {
      return '<div class="col-lg-3 col-6"><div class="small-box ' + k[0] + '"><div class="inner"><h3>' + k[1] + "</h3><p>" + k[2] + '</p></div><i class="small-box-icon bi ' + k[3] + '" aria-hidden="true"></i>' +
        '<a href="' + k[4] + '" class="small-box-footer link-light link-underline-opacity-0 link-underline-opacity-50-hover">Yönetin <i class="bi bi-link-45deg"></i></a></div></div>';
    }).join(""));
    koy("#son-mesajlar", mes.slice(0, 5).map(function (m) {
      return "<tr><td>" + rozetDurum(m.durum) + "</td><td>" + e(m.baslik) + '<br><small class="text-secondary">' + e(m.ad) + "</small></td><td class=\"text-nowrap\">" + new Date(m.tarih).toLocaleDateString("tr-TR") + "</td></tr>";
    }).join("") || '<tr><td colspan="3" class="text-secondary">Henüz mesaj yok. Sitedeki iletişim formundan gönderilen mesajlar burada görünür.</td></tr>');
    koy("#son-rez", rez.slice(0, 5).map(function (r) {
      return "<tr><td>" + rozetDurum(r.durum) + "</td><td>" + e(r.ad) + '<br><small class="text-secondary">' + r.kisi + " kişi, " + e(r.alan) + '</small></td><td class="text-nowrap">' + V.tarih(r.tarih) + " " + e(r.saat) + "</td></tr>";
    }).join("") || '<tr><td colspan="3" class="text-secondary">Henüz rezervasyon yok.</td></tr>');
    koy("#mevsimde", V.tablo("baliklar").filter(function (b) { return b.aylar[BU_AY] > 0; }).map(function (b) {
      return '<span class="badge ' + (b.aylar[BU_AY] === 2 ? "text-bg-primary" : "text-bg-light border") + ' me-1 mb-1 fs-6 fw-normal">' + e(b.ad) + "</span>";
    }).join(""));
    var mevsimDisi = urun.filter(function (u) { var b = u.balik && V.bul("baliklar", u.balik); return b && b.aylar[BU_AY] === 0; });
    koy("#mevsim-uyari", mevsimDisi.length ? '<div class="alert alert-warning mb-0"><i class="bi bi-exclamation-triangle me-2"></i>Bu ay mevsimi olmayan balıkla yapılan tabaklar: <strong>' + mevsimDisi.map(function (u) { return e(u.ad); }).join(", ") + "</strong>. Menüden kaldırmayı ya da açıklamasını güncellemeyi düşünün.</div>" : "");
    if (grafikOrtak()) {
      var ist = V.tablo("istatistikler"), yil = Object.keys(ist.aylikMisafir);
      new Chart($("#g-panel-misafir"), { type: "line", data: { labels: ist.aylar, datasets: yil.map(function (y, i) { return { label: y, data: ist.aylikMisafir[y], borderColor: RENK[i], backgroundColor: RENK[i], borderWidth: 2, pointRadius: 0, tension: .3 }; }) },
        options: { maintainAspectRatio: false, interaction: { mode: "index", intersect: false }, scales: { y: { beginAtZero: true, grid: { color: "#e6ebe9" } }, x: { grid: { display: false } } } } });
      var kat = V.tablo("kategoriler");
      new Chart($("#g-panel-kategori"), { type: "bar", data: { labels: kat.map(function (k) { return k.ad; }), datasets: [{ label: "Tabak sayısı", data: kat.map(function (k) { return urun.filter(function (u) { return u.kategori === k.id; }).length; }), backgroundColor: RENK[0], borderRadius: 4, barPercentage: .6 }] },
        options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: "#e6ebe9" } }, x: { grid: { display: false } } } } });
    }
  };

  /* ================= ÜRÜNLER ================= */
  S.urunler = function () {
    var kat = V.tablo("kategoriler");
    koy("#f-kategori", '<option value="">Tüm kategoriler</option>' + kat.map(function (k) { return '<option value="' + k.id + '">' + e(k.ad) + "</option>"; }).join(""));
    function ciz() {
      var q = $("#f-ara").value.trim().toLocaleLowerCase("tr"), kf = $("#f-kategori").value;
      var l = V.tablo("urunler").filter(function (u) { return (!kf || u.kategori === kf) && (!q || u.ad.toLocaleLowerCase("tr").indexOf(q) >= 0); });
      koy("#liste", l.map(function (u) {
        return "<tr><td>" + gorselOnizleme(u.foto && u.foto[0]) + "</td>" +
          "<td><strong>" + e(u.ad) + '</strong><br><small class="text-secondary">' + e(u.kisa) + "</small></td><td>" + e(kategoriAdi(u.kategori)) + '</td><td class="text-nowrap">' + V.fiyat(u.fiyat) + "</td><td>" + (u.katmanlar || []).length + "</td>" +
          '<td class="text-end text-nowrap"><a class="btn btn-sm btn-outline-secondary" href="../urun-detay.html?id=' + encodeURIComponent(u.id) + '" target="_blank" rel="noopener" aria-label="' + e(u.ad) + ' sitede görüntüle"><i class="bi bi-eye"></i></a> ' +
          '<a class="btn btn-sm btn-primary" href="urun-form.html?id=' + encodeURIComponent(u.id) + '"><i class="bi bi-pencil"></i> Düzenle</a> ' +
          '<button class="btn btn-sm btn-outline-danger" data-sil="' + e(u.id) + '" aria-label="' + e(u.ad) + ' sil"><i class="bi bi-trash"></i></button></td></tr>';
      }).join("") || '<tr><td colspan="6" class="text-secondary p-4">Aramanıza uyan tabak yok.</td></tr>');
      koy("#sayi", l.length + " tabak");
    }
    $("#f-ara").addEventListener("input", ciz);
    $("#f-kategori").addEventListener("change", ciz);
    $("#liste").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-sil]"); if (!b) return;
      var u = V.bul("urunler", b.getAttribute("data-sil"));
      var slaytta = V.tablo("slider").some(function (s) { return s.urun === u.id; });
      P.onayla("\"" + u.ad + "\" menüden kalıcı olarak silinecek." + (slaytta ? " Bu tabak ana sayfa slider'ında da kullanılıyor; slayt da kaldırılacak." : "")).then(function (ok) {
        if (!ok) return;
        V.sil("urunler", u.id);
        if (slaytta) V.kaydet("slider", V.tablo("slider").filter(function (s) { return s.urun !== u.id; }));
        P.bildir(u.ad + " silindi."); ciz();
      });
    });
    ciz();
  };

  /* ================= ÜRÜN FORMU (canlı tabak önizlemesi) ================= */
  S["urun-form"] = function () {
    var id = P.param("id"), u = id ? V.bul("urunler", id) : null, yeni = !u;
    u = u || { ad: "", kategori: "izgara-firin", fiyat: "", porsiyon: "", kisa: "", aciklama: "", ozellikler: [], alerjen: [], balik: "", foto: [], katmanlar: [
      { renk: "#F2D04B", etiket: "Limon", not: "" }, { renk: "#4f7f45", etiket: "Maydanoz", not: "" }, { renk: "#efe3d6", etiket: "Balık", not: "" }] };
    $("#panel-baslik").textContent = yeni ? "Yeni tabak ekle" : u.ad + " düzenleniyor";
    var f = $("#urun-form");
    f.ad.value = u.ad; f.fiyat.value = u.fiyat; f.porsiyon.value = u.porsiyon || ""; f.kisa.value = u.kisa || ""; f.aciklama.value = u.aciklama || "";
    f.ozellikler.value = (u.ozellikler || []).join("\n");
    koy(f.kategori, V.tablo("kategoriler").map(function (k) { return '<option value="' + k.id + '"' + (k.id === u.kategori ? " selected" : "") + ">" + e(k.ad) + "</option>"; }).join(""));
    koy(f.balik, '<option value="">Balık yok / belirtme</option>' + V.tablo("baliklar").map(function (b) { return '<option value="' + b.id + '"' + (b.id === u.balik ? " selected" : "") + ">" + e(b.ad) + "</option>"; }).join(""));
    koy("#alerjenler", ALERJENLER.map(function (a, i) {
      return '<div class="form-check form-check-inline"><input class="form-check-input" type="checkbox" id="al' + i + '" value="' + e(a) + '"' + ((u.alerjen || []).indexOf(a) >= 0 ? " checked" : "") + '><label class="form-check-label" for="al' + i + '">' + e(a) + "</label></div>";
    }).join(""));

    // Fotoğraflar
    var fotolar = (u.foto || []).slice();
    function fotoCiz() {
      if (typeof onizle === "function" && $("#onizleme").innerHTML) onizle();
      koy("#foto-liste", fotolar.map(function (x, i) {
        return '<div class="foto-kutu"><img src="' + V.foto(x, true) + '" alt="Tabak görseli ' + (i + 1) + '"><button type="button" class="btn btn-sm btn-danger" data-foto-sil="' + i + '" aria-label="Görsel ' + (i + 1) + ' kaldır"><i class="bi bi-x-lg"></i></button></div>';
      }).join("") || '<p class="text-secondary small m-0">Henüz görsel yok. Görsel eklenmezse detay sayfasında kategoriye uygun mekân fotoğrafı gösterilir.</p>');
    }
    $("#foto-liste").addEventListener("click", function (ev) { var b = ev.target.closest("[data-foto-sil]"); if (b) { fotolar.splice(+b.getAttribute("data-foto-sil"), 1); fotoCiz(); } });
    $("#foto-yukle").addEventListener("change", function (ev) {
      Promise.all(Array.prototype.map.call(ev.target.files, function (d) { return P.dosyaOku(d, { maxGen: 1200 }); })).then(function (l) {
        l.forEach(function (x) { if (x.tur === "resim") fotolar.push(x.url); }); fotoCiz(); ev.target.value = "";
      }).catch(function (er) { P.bildir(er.message, "hata"); });
    });
    koy("#foto-kutuphane", '<option value="">Kütüphaneden ekleyin…</option>' + P.KUTUPHANE.map(function (k) { return "<option>" + k + "</option>"; }).join(""));
    $("#foto-kutuphane").addEventListener("change", function () { if (this.value) { fotolar.push(this.value); fotoCiz(); this.value = ""; } });
    fotoCiz();

    // Katmanlar + canlı önizleme
    var katman = P.satirlar($("#katmanlar"), [
      { ad: "renk", etiket: "Renk", tur: "color", gen: "70px" },
      { ad: "etiket", etiket: "Malzeme", gen: "30%" },
      { ad: "not", etiket: "Açıklama" }
    ], u.katmanlar, { ekleYazi: "Malzeme ekleyin", yeni: function () { return { renk: "#E3A83A", etiket: "", not: "" }; } });
    var onizleme = $("#onizleme");
    function onizle() {
      var acik = onizleme.querySelector(".foto-tabak.acik");
      koy(onizleme, C.fotoTabakHtml({ ad: f.ad.value, katmanlar: katman.oku().filter(function (x) { return x.etiket.trim(); }) }, { boyut: "buyuk", foto: fotolar[0] || "tezgah-balik" }));
      if (acik || $("#onizleme-ac").getAttribute("aria-pressed") === "true") onizleme.querySelector(".foto-tabak").classList.add("acik");
    }
    $("#katmanlar").addEventListener("input", onizle);
    f.ad.addEventListener("input", onizle);
    $("#katmanlar").addEventListener("change", onizle);
    $("#onizleme-ac").addEventListener("click", function () {
      var t = onizleme.querySelector(".foto-tabak"); var a = !t.classList.contains("acik");
      t.classList.toggle("acik", a); this.setAttribute("aria-pressed", a); this.querySelector("span").textContent = a ? "Malzemeleri gizleyin" : "Malzemeleri gösterin";
    });
    onizle();
    setTimeout(function () { $("#onizleme-ac").click(); }, 500);

    var izle = P.degisiklikIzle(f);
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!P.dogrula(f)) return;
      var k = katman.oku().filter(function (x) { return x.etiket.trim(); });
      if (!k.length) { P.bildir("En az bir malzeme ekleyin; tabağın üzerine gelindiğinde malzemeler gösterilir.", "hata"); return; }
      var veri = {
        ad: f.ad.value.trim(), kategori: f.kategori.value, fiyat: parseInt(f.fiyat.value, 10), porsiyon: f.porsiyon.value.trim(), kisa: f.kisa.value.trim(), aciklama: f.aciklama.value.trim(),
        ozellikler: f.ozellikler.value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean),
        alerjen: $$("#alerjenler input:checked").map(function (x) { return x.value; }),
        balik: f.balik.value || null, foto: fotolar, katmanlar: k
      };
      var ok;
      if (yeni) {
        veri.id = V.slug(veri.ad);
        if (V.bul("urunler", veri.id)) veri.id += "-" + Date.now().toString(36).slice(-4);
        ok = V.ekle("urunler", veri);
      } else ok = V.guncelle("urunler", u.id, veri);
      izle.temizle();
      P.kaydedildi(!!ok, function () { location.href = "urunler.html"; });
    });
  };

  /* ================= KATEGORİLER ================= */
  S.kategoriler = function () {
    function ciz() {
      var urun = V.tablo("urunler");
      koy("#liste", V.tablo("kategoriler").sort(function (a, b) { return a.sira - b.sira; }).map(function (k) {
        var n = urun.filter(function (u) { return u.kategori === k.id; }).length;
        return "<tr><td>" + k.sira + "</td><td><strong>" + e(k.ad) + '</strong><br><small class="text-secondary">' + e(k.aciklama) + "</small></td><td>" + n + '</td><td><a href="../' + e(k.sayfa) + '" target="_blank" rel="noopener">' + e(k.sayfa) + "</a></td>" +
          '<td class="text-end text-nowrap"><button class="btn btn-sm btn-primary" data-duzenle="' + k.id + '"><i class="bi bi-pencil"></i> Düzenle</button> <button class="btn btn-sm btn-outline-danger" data-sil="' + k.id + '" aria-label="' + e(k.ad) + ' sil"' + (n ? " disabled title=\"İçinde tabak olan kategori silinemez\"" : "") + '><i class="bi bi-trash"></i></button></td></tr>';
      }).join(""));
    }
    var m = new bootstrap.Modal($("#kat-modal")), f = $("#kat-form"), duzenlenen = null;
    $("#yeni").addEventListener("click", function () { duzenlenen = null; f.reset(); f.classList.remove("was-validated"); f.sira.value = V.tablo("kategoriler").length + 1; $("#kat-baslik").textContent = "Yeni kategori"; m.show(); });
    $("#liste").addEventListener("click", function (ev) {
      var d = ev.target.closest("[data-duzenle]"), s = ev.target.closest("[data-sil]");
      if (d) { var k = V.bul("kategoriler", d.getAttribute("data-duzenle")); duzenlenen = k.id; f.ad.value = k.ad; f.aciklama.value = k.aciklama; f.sira.value = k.sira; f.classList.remove("was-validated"); $("#kat-baslik").textContent = k.ad + " düzenleniyor"; m.show(); }
      if (s) { var k2 = V.bul("kategoriler", s.getAttribute("data-sil")); P.onayla("\"" + k2.ad + "\" kategorisi silinecek.").then(function (ok) { if (ok) { V.sil("kategoriler", k2.id); ciz(); P.bildir("Kategori silindi."); } }); }
    });
    f.addEventListener("submit", function (ev) {
      ev.preventDefault(); if (!P.dogrula(f)) return;
      var v = { ad: f.ad.value.trim(), aciklama: f.aciklama.value.trim(), sira: parseInt(f.sira.value, 10) };
      var ok;
      if (duzenlenen) ok = V.guncelle("kategoriler", duzenlenen, v);
      else { v.id = V.slug(v.ad); v.sayfa = "menu-" + v.id + ".html"; ok = V.ekle("kategoriler", v); P.bildir("Not: yeni kategorinin menüde görünmesi için " + v.sayfa + " sayfası da oluşturulmalı (2. dönemde otomatik olacak).", "uyari"); }
      m.hide(); ciz(); P.kaydedildi(!!ok);
    });
    ciz();
  };

  /* ================= SLIDER ================= */
  S.slider = function () {
    var urunler = V.tablo("urunler");
    function liste() { return V.tablo("slider").sort(function (a, b) { return a.sira - b.sira; }); }
    function ciz() {
      var l = liste(), aktif = l.filter(function (s) { return s.aktif !== false; }).length;
      koy("#uyari", aktif < 3 ? '<div class="alert alert-warning"><i class="bi bi-exclamation-triangle me-2"></i>Ana sayfa slider\'ında en az 3 aktif ürün olmalı (proje isteri). Şu an ' + aktif + " aktif slayt var.</div>" : "");
      koy("#liste", l.map(function (s, i) {
        return "<tr><td>" + (i + 1) + "</td><td>" + gorselOnizleme(s.foto) + "</td><td><strong>" + e(s.baslik) + '</strong><br><small class="text-secondary">' + e(s.altMetin) + "</small></td><td>" + e((V.bul("urunler", s.urun) || {}).ad || "—") + "</td>" +
          '<td><div class="form-check form-switch"><input class="form-check-input" type="checkbox" role="switch" data-aktif="' + s.id + '" id="ak' + s.id + '"' + (s.aktif !== false ? " checked" : "") + '><label class="form-check-label" for="ak' + s.id + '">' + (s.aktif !== false ? "Yayında" : "Gizli") + "</label></div></td>" +
          '<td class="text-end text-nowrap"><button class="btn btn-sm btn-outline-secondary" data-yukari="' + s.id + '" aria-label="Yukarı"' + (i === 0 ? " disabled" : "") + '><i class="bi bi-arrow-up"></i></button> <button class="btn btn-sm btn-outline-secondary" data-asagi="' + s.id + '" aria-label="Aşağı"' + (i === l.length - 1 ? " disabled" : "") + '><i class="bi bi-arrow-down"></i></button> ' +
          '<button class="btn btn-sm btn-primary" data-duzenle="' + s.id + '"><i class="bi bi-pencil"></i> Düzenle</button> <button class="btn btn-sm btn-outline-danger" data-sil="' + s.id + '" aria-label="Slaytı sil"><i class="bi bi-trash"></i></button></td></tr>';
      }).join(""));
    }
    function sirala(id, yon) {
      var l = liste(), i = l.findIndex(function (s) { return s.id == id; }), j = i + yon;
      if (j < 0 || j >= l.length) return;
      var t = l[i]; l[i] = l[j]; l[j] = t; l.forEach(function (s, k) { s.sira = k + 1; }); V.kaydet("slider", l); ciz();
    }
    var m = new bootstrap.Modal($("#sl-modal")), f = $("#sl-form"), duz = null, yuklenen = null;
    koy(f.urun, urunler.map(function (u) { return '<option value="' + u.id + '">' + e(u.ad) + "</option>"; }).join(""));
    function fotoSecenek(sec) {
      var u = V.bul("urunler", f.urun.value) || {};
      var l = (u.foto || []).concat(P.KUTUPHANE.filter(function (k) { return (u.foto || []).indexOf(k) < 0; }));
      koy(f.foto, l.map(function (k) { return '<option value="' + e(k) + '"' + (k === sec ? " selected" : "") + ">" + (k.indexOf("data:") === 0 ? "Yüklenen görsel" : e(k)) + "</option>"; }).join(""));
      $("#sl-onizleme").src = V.foto(f.foto.value, true);
    }
    f.urun.addEventListener("change", function () { var u = V.bul("urunler", f.urun.value); if (!duz) { f.baslik.value = u.ad; f.altMetin.value = u.kisa; } fotoSecenek(); });
    f.foto.addEventListener("change", function () { $("#sl-onizleme").src = V.foto(f.foto.value, true); });
    $("#sl-yukle").addEventListener("change", function (ev) {
      var d = ev.target.files[0]; if (!d) return;
      P.dosyaOku(d, { maxGen: 1600 }).then(function (x) { yuklenen = x.url; f.foto.insertAdjacentHTML("afterbegin", '<option value="' + x.url + '" selected>Yüklenen: ' + e(x.ad) + "</option>"); $("#sl-onizleme").src = x.url; });
    });
    $("#yeni").addEventListener("click", function () { duz = null; f.reset(); f.classList.remove("was-validated"); f.urun.dispatchEvent(new Event("change")); $("#sl-baslik").textContent = "Yeni slayt"; m.show(); });
    $("#liste").addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b) return;
      if (b.dataset.yukari) sirala(b.dataset.yukari, -1);
      if (b.dataset.asagi) sirala(b.dataset.asagi, 1);
      if (b.dataset.duzenle) { var s = V.bul("slider", b.dataset.duzenle); duz = s.id; f.urun.value = s.urun; f.baslik.value = s.baslik; f.altMetin.value = s.altMetin; fotoSecenek(s.foto); f.classList.remove("was-validated"); $("#sl-baslik").textContent = "Slaytı düzenleyin"; m.show(); }
      if (b.dataset.sil) P.onayla("Bu slayt ana sayfadan kaldırılacak.").then(function (ok) { if (ok) { V.sil("slider", b.dataset.sil); ciz(); P.bildir("Slayt silindi."); } });
    });
    $("#liste").addEventListener("change", function (ev) {
      var c = ev.target.closest("[data-aktif]"); if (!c) return;
      V.guncelle("slider", c.dataset.aktif, { aktif: c.checked }); ciz(); P.bildir(c.checked ? "Slayt yayında." : "Slayt gizlendi.");
    });
    f.addEventListener("submit", function (ev) {
      ev.preventDefault(); if (!P.dogrula(f)) return;
      var v = { urun: f.urun.value, baslik: f.baslik.value.trim(), altMetin: f.altMetin.value.trim(), foto: f.foto.value };
      var ok = duz ? V.guncelle("slider", duz, v) : V.ekle("slider", Object.assign(v, { sira: liste().length + 1, aktif: true }));
      m.hide(); ciz(); P.kaydedildi(!!ok);
    });
    ciz();
  };

  /* ================= DUYURULAR ================= */
  S.duyurular = function () {
    function ciz() {
      var l = V.duyurularSirali();
      koy("#liste", l.map(function (d, i) {
        return '<tr><td class="text-nowrap">' + V.tarih(d.tarih, true) + (i < 5 ? '<br><span class="badge text-bg-info">Ana sayfada</span>' : "") + "</td><td>" + gorselOnizleme(d.gorsel) + "</td><td><strong>" + e(d.baslik) + '</strong><br><small class="text-secondary">' + e(d.ozet) + "</small></td>" +
          "<td>" + e(d.tur) + "</td><td>" + (d.ekler || []).map(function (x) { return '<i class="bi ' + P.ekIkon(x.tur) + ' fs-5" title="' + e(x.ad) + '"></i>'; }).join(" ") + "</td>" +
          '<td class="text-end text-nowrap"><a class="btn btn-sm btn-outline-secondary" href="../duyurular.html?id=' + d.id + '" target="_blank" rel="noopener" aria-label="Sitede görüntüle"><i class="bi bi-eye"></i></a> <a class="btn btn-sm btn-primary" href="duyuru-form.html?id=' + d.id + '"><i class="bi bi-pencil"></i> Düzenle</a> <button class="btn btn-sm btn-outline-danger" data-sil="' + d.id + '" aria-label="Duyuruyu sil"><i class="bi bi-trash"></i></button></td></tr>';
      }).join(""));
      koy("#uyari", l.length < 5 ? '<div class="alert alert-warning">Ana sayfada en az 5 duyuru listelenmeli (proje isteri). Şu an ' + l.length + " duyuru var.</div>" : "");
    }
    $("#liste").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-sil]"); if (!b) return;
      var d = V.bul("duyurular", b.dataset.sil);
      P.onayla("\"" + d.baslik + "\" duyurusu ve ekleri silinecek.").then(function (ok) { if (ok) { V.sil("duyurular", d.id); ciz(); P.bildir("Duyuru silindi."); } });
    });
    ciz();
  };

  /* ================= DUYURU FORMU (başlık, içerik, PDF, Word, resim) ================= */
  S["duyuru-form"] = function () {
    var id = P.param("id"), d = id ? V.bul("duyurular", id) : null, yeni = !d;
    d = d || { tarih: bugun(), tur: "Duyuru", baslik: "", ozet: "", icerik: "", gorsel: "", ekler: [] };
    $("#panel-baslik").textContent = yeni ? "Yeni duyuru ekle" : "Duyuruyu düzenleyin";
    var f = $("#duyuru-form");
    f.baslik.value = d.baslik; f.tur.value = d.tur; f.tarih.value = d.tarih; f.ozet.value = d.ozet; f.icerik.value = d.icerik;
    var gorsel = d.gorsel, ekler = (d.ekler || []).slice();
    koy(f.kutuphane, '<option value="">Kütüphaneden seçin…</option>' + P.KUTUPHANE.map(function (k) { return "<option" + (k === gorsel ? " selected" : "") + ">" + k + "</option>"; }).join(""));
    function gorselCiz() { koy("#kapak", gorsel ? '<img src="' + V.foto(gorsel) + '" alt="Kapak görseli önizlemesi" class="rounded kapak-gorsel"><button type="button" class="btn btn-sm btn-outline-danger mt-2" id="kapak-sil">Kapak görselini kaldırın</button>' : '<p class="text-secondary small">Kapak görseli seçilmedi.</p>'); onizle(); }
    $("#kapak").addEventListener("click", function (ev) { if (ev.target.id === "kapak-sil") { gorsel = ""; f.kutuphane.value = ""; gorselCiz(); } });
    f.kutuphane.addEventListener("change", function () { if (this.value) { gorsel = this.value; gorselCiz(); } });
    f.gorselYukle.addEventListener("change", function () {
      var x = this.files[0]; if (!x) return;
      P.dosyaOku(x, { maxGen: 1600 }).then(function (r) { if (r.tur !== "resim") { P.bildir("Kapak için bir görsel seçin (JPG, PNG, WebP).", "hata"); return; } gorsel = r.url; gorselCiz(); });
      this.value = "";
    });
    function ekCiz() {
      koy("#ekler", ekler.map(function (x, i) {
        return '<li class="list-group-item d-flex align-items-center gap-3"><i class="bi ' + P.ekIkon(x.tur) + ' fs-3" aria-hidden="true"></i><div class="flex-grow-1"><strong>' + e(x.ad) + '</strong><br><small class="text-secondary">' +
          ({ pdf: "PDF belgesi", word: "Word belgesi", resim: "Görsel" }[x.tur] || "Dosya") + (x.boyut ? ", " + P.boyut(x.boyut) : "") + (x.not ? ". " + e(x.not) : "") + "</small></div>" +
          '<button type="button" class="btn btn-sm btn-outline-danger" data-ek-sil="' + i + '" aria-label="' + e(x.ad) + ' ekini kaldır"><i class="bi bi-x-lg"></i></button></li>';
      }).join("") || '<li class="list-group-item text-secondary small">Ek dosya yok.</li>');
      onizle();
    }
    $("#ekler").addEventListener("click", function (ev) { var b = ev.target.closest("[data-ek-sil]"); if (b) { ekler.splice(+b.dataset.ekSil, 1); ekCiz(); } });
    function ekleriAl(dosyalar) {
      var izinli = Array.prototype.filter.call(dosyalar, function (x) { return /\.(pdf|docx?|jpe?g|png|webp|gif)$/i.test(x.name); });
      if (izinli.length < dosyalar.length) P.bildir("Yalnızca PDF, Word (.doc, .docx) ve görsel dosyaları eklenebilir.", "uyari");
      Promise.all(izinli.map(function (x) { return P.dosyaOku(x, { maxGen: 1600 }); })).then(function (l) { ekler = ekler.concat(l); ekCiz(); }).catch(function (er) { P.bildir(er.message, "hata"); });
    }
    f.ekYukle.addEventListener("change", function () { ekleriAl(this.files); this.value = ""; });
    var alan = $("#surukle");
    ["dragenter", "dragover"].forEach(function (t) { alan.addEventListener(t, function (ev) { ev.preventDefault(); alan.classList.add("ustunde"); }); });
    ["dragleave", "drop"].forEach(function (t) { alan.addEventListener(t, function (ev) { ev.preventDefault(); alan.classList.remove("ustunde"); }); });
    alan.addEventListener("drop", function (ev) { ekleriAl(ev.dataTransfer.files); });

    function onizle() {
      koy("#onizleme", (gorsel ? '<img src="' + V.foto(gorsel) + '" alt="" class="img-fluid rounded mb-3" style="aspect-ratio:16/7;object-fit:cover;width:100%">' : "") +
        '<small class="text-secondary">' + (f.tarih.value ? V.tarih(f.tarih.value, true) : "") + " · " + e(f.tur.value) + '</small><h3 class="h4 mt-1">' + e(f.baslik.value || "Duyuru başlığı") + "</h3>" +
        P.paragrafOku(f.icerik.value).map(function (p) { return "<p>" + e(p) + "</p>"; }).join("") +
        (ekler.length ? '<ul class="list-unstyled small">' + ekler.map(function (x) { return '<li><i class="bi ' + P.ekIkon(x.tur) + ' me-1"></i>' + e(x.ad) + "</li>"; }).join("") + "</ul>" : ""));
    }
    f.addEventListener("input", onizle);
    gorselCiz(); ekCiz();
    var izle = P.degisiklikIzle(f);
    f.addEventListener("submit", function (ev) {
      ev.preventDefault(); if (!P.dogrula(f)) return;
      var v = { baslik: f.baslik.value.trim(), tur: f.tur.value, tarih: f.tarih.value, ozet: f.ozet.value.trim(), icerik: f.icerik.value.trim(), gorsel: gorsel, ekler: ekler };
      var ok = yeni ? V.ekle("duyurular", v) : V.guncelle("duyurular", d.id, v);
      izle.temizle();
      P.kaydedildi(!!ok, function () { location.href = "duyurular.html"; });
    });
  };

  /* ================= BALIKLAR ================= */
  S.baliklar = function () {
    function ciz() {
      koy("#liste", V.tablo("baliklar").map(function (b) {
        var m = b.aylar[BU_AY];
        return '<tr><td style="width:120px">' + gorselOnizleme(b.foto) + "</td><td><strong>" + e(b.ad) + '</strong><br><em class="text-secondary">' + e(b.latince) + "</em></td><td>" + e(GRUP[b.grup]) + "</td>" +
          "<td>" + (m === 2 ? '<span class="badge text-bg-primary">En lezzetli</span>' : m === 1 ? '<span class="badge text-bg-info">Bulunur</span>' : '<span class="badge text-bg-light border">Yok</span>') + "</td>" +
          '<td class="text-end text-nowrap"><a class="btn btn-sm btn-outline-secondary" href="../balik.html?id=' + b.id + '" target="_blank" rel="noopener" aria-label="Sitede görüntüle"><i class="bi bi-eye"></i></a> <a class="btn btn-sm btn-primary" href="balik-form.html?id=' + b.id + '"><i class="bi bi-pencil"></i> Düzenle</a> <button class="btn btn-sm btn-outline-danger" data-sil="' + b.id + '" aria-label="' + e(b.ad) + ' sil"><i class="bi bi-trash"></i></button></td></tr>';
      }).join(""));
    }
    $("#liste").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-sil]"); if (!b) return;
      var x = V.bul("baliklar", b.dataset.sil), kul = V.nerede("urunler", "balik", x.id);
      P.onayla("\"" + x.ad + "\" rehberden silinecek." + (kul.length ? " Bu türü kullanan tabaklar: " + kul.map(function (u) { return u.ad; }).join(", ") + "; bu tabaklardaki balık bağlantısı kaldırılacak." : "")).then(function (ok) {
        if (!ok) return;
        V.sil("baliklar", x.id);
        kul.forEach(function (u) { V.guncelle("urunler", u.id, { balik: null }); });
        ciz(); P.bildir(x.ad + " silindi.");
      });
    });
    ciz();
  };

  S["balik-form"] = function () {
    var id = P.param("id"), b = id ? V.bul("baliklar", id) : null, yeni = !b;
    b = b || { ad: "", latince: "", grup: "yuzey", derinlik: "", sekil: "uzun", renk: "#7d97a6", aylar: [0,0,0,0,0,0,0,0,0,0,0,0], yag: "", tat: "", doku: "", pisirme: [], bilgi: "", secim: "", sorumlu: "" };
    $("#panel-baslik").textContent = yeni ? "Yeni tür ekle" : b.ad + " düzenleniyor";
    var f = $("#balik-form");
    ["ad", "latince", "grup", "derinlik", "sekil", "renk", "yag", "tat", "doku", "bilgi", "secim", "sorumlu"].forEach(function (k) { f[k].value = b[k] || ""; });
    f.pisirme.value = (b.pisirme || []).join(", ");
    var aylar = b.aylar.slice();
    function ayCiz() {
      koy("#aylar", aylar.map(function (v, i) {
        return '<button type="button" class="btn ay-dugme v' + v + '" data-ay="' + i + '" aria-label="' + AYLAR[i] + ": " + (v === 2 ? "en lezzetli" : v === 1 ? "bulunur" : "yok") + '">' + AYLAR[i] + "</button>";
      }).join(""));
      onizle();
    }
    $("#aylar").addEventListener("click", function (ev) { var x = ev.target.closest("[data-ay]"); if (x) { var i = +x.dataset.ay; aylar[i] = (aylar[i] + 1) % 3; ayCiz(); $$("#aylar button")[i].focus(); } });
    var foto = b.foto || "";
    koy(f.kutuphane, '<option value="">Kütüphaneden seçin…</option>' + P.KUTUPHANE_BALIK.map(function (k) { return '<option value="' + k + '"' + (k === foto ? " selected" : "") + ">" + k.replace("balik/", "") + "</option>"; }).join(""));
    f.kutuphane.addEventListener("change", function () { if (this.value) { foto = this.value; onizle(); } });
    f.fotoYukle.addEventListener("change", function () {
      var x = this.files[0]; if (!x) return;
      P.dosyaOku(x, { maxGen: 1200 }).then(function (r) { if (r.tur !== "resim") { P.bildir("Bir görsel seçin (JPG, PNG, WebP).", "hata"); return; } foto = r.url; onizle(); });
      this.value = "";
    });
    $("#foto-kaldir").addEventListener("click", function () { foto = ""; f.kutuphane.value = ""; onizle(); });
    function onizle() {
      var t = { id: V.slug(f.ad.value || "yeni"), ad: f.ad.value || "Yeni tür", sekil: f.sekil.value, renk: f.renk.value, foto: foto };
      koy("#onizleme", C.balikGorsel(t, false));
      $("#foto-kaldir").hidden = !foto;
    }
    f.addEventListener("input", onizle);
    ayCiz();
    var izle = P.degisiklikIzle(f);
    f.addEventListener("submit", function (ev) {
      ev.preventDefault(); if (!P.dogrula(f)) return;
      var v = { aylar: aylar, foto: foto, pisirme: f.pisirme.value.split(",").map(function (x) { return x.trim(); }).filter(Boolean) };
      ["ad", "latince", "grup", "derinlik", "sekil", "renk", "yag", "tat", "doku", "bilgi", "secim", "sorumlu"].forEach(function (k) { v[k] = f[k].value.trim(); });
      var ok;
      if (yeni) { v.id = V.slug(v.ad); ok = V.bul("baliklar", v.id) ? null : V.ekle("baliklar", v); if (!ok) { P.bildir("Bu adda bir tür zaten var.", "hata"); return; } }
      else ok = V.guncelle("baliklar", b.id, v);
      izle.temizle();
      P.kaydedildi(!!ok, function () { location.href = "baliklar.html"; });
    });
  };

  /* ================= BİRİMLER ================= */
  S.birimler = function () {
    var bir = V.tablo("birimler"), secili = P.param("id") || bir[0].id;
    koy("#birim-sekme", bir.map(function (b) { return '<li class="nav-item"><a class="nav-link' + (b.id === secili ? " active" : "") + '" href="birimler.html?id=' + b.id + '"' + (b.id === secili ? ' aria-current="page"' : "") + ">" + e(b.ad) + "</a></li>"; }).join(""));
    var b = V.bul("birimler", secili), f = $("#birim-form");
    f.ad.value = b.ad; f.baslik.value = b.baslik; f.giris.value = b.giris; f.paragraflar.value = P.paragraflar(b.paragraflar);
    $("#sitede").href = "../" + b.sayfa;
    var ekip = P.satirlar($("#ekip"), [{ ad: "ad", etiket: "Ad soyad" }, { ad: "rol", etiket: "Görevi" }], b.ekip, { ekleYazi: "Kişi ekleyin" });
    var rakam = P.satirlar($("#rakamlar"), [{ ad: "deger", etiket: "Değer", gen: "120px" }, { ad: "etiket", etiket: "Açıklama" }], b.rakamlar, { ekleYazi: "Rakam ekleyin" });
    var foto = (b.foto || []).slice();
    function fotoCiz() { koy("#fotolar", foto.map(function (x, i) { return '<div class="foto-kutu"><img src="' + V.foto(x, true) + '" alt="Birim görseli ' + (i + 1) + '"><button type="button" class="btn btn-sm btn-danger" data-sil="' + i + '" aria-label="Görseli kaldır"><i class="bi bi-x-lg"></i></button></div>'; }).join("")); }
    $("#fotolar").addEventListener("click", function (ev) { var x = ev.target.closest("[data-sil]"); if (x) { foto.splice(+x.dataset.sil, 1); fotoCiz(); } });
    koy(f.kutuphane, '<option value="">Kütüphaneden ekleyin…</option>' + P.KUTUPHANE.map(function (k) { return "<option>" + k + "</option>"; }).join(""));
    f.kutuphane.addEventListener("change", function () { if (this.value) { foto.push(this.value); fotoCiz(); this.value = ""; } });
    f.yukle.addEventListener("change", function () { Promise.all(Array.prototype.map.call(this.files, function (x) { return P.dosyaOku(x); })).then(function (l) { l.forEach(function (x) { foto.push(x.url); }); fotoCiz(); }); this.value = ""; });
    fotoCiz();
    f.addEventListener("submit", function (ev) {
      ev.preventDefault(); if (!P.dogrula(f)) return;
      var ok = V.guncelle("birimler", b.id, { ad: f.ad.value.trim(), baslik: f.baslik.value.trim(), giris: f.giris.value.trim(), paragraflar: P.paragrafOku(f.paragraflar.value), ekip: ekip.oku().filter(function (x) { return x.ad; }), rakamlar: rakam.oku().filter(function (x) { return x.deger; }), foto: foto });
      P.kaydedildi(!!ok);
    });
  };

  /* ================= KURUMSAL SAYFALAR ================= */
  S.sayfalar = function () {
    var s = V.tablo("sayfalar"), f = $("#sayfa-form"), hk = s.hakkimizda;
    f.hkBaslik.value = hk.baslik; f.hkGiris.value = hk.giris; f.hkMetin.value = P.paragraflar(hk.paragraflar);
    f.misyon.value = s.misyon; f.vizyon.value = s.vizyon;
    var zaman = P.satirlar($("#zaman"), [{ ad: "yil", etiket: "Yıl", gen: "110px" }, { ad: "olay", etiket: "Olay" }], hk.zamanCizelgesi, { ekleYazi: "Olay ekleyin" });
    var deger = P.satirlar($("#degerler"), [{ ad: "baslik", etiket: "Değer", gen: "180px" }, { ad: "metin", etiket: "Açıklama" }], s.degerler, { ekleYazi: "Değer ekleyin" });
    f.addEventListener("submit", function (ev) {
      ev.preventDefault(); if (!P.dogrula(f)) return;
      var yeni = Object.assign({}, s, {
        hakkimizda: Object.assign({}, hk, { baslik: f.hkBaslik.value.trim(), giris: f.hkGiris.value.trim(), paragraflar: P.paragrafOku(f.hkMetin.value), zamanCizelgesi: zaman.oku().filter(function (x) { return x.yil; }) }),
        misyon: f.misyon.value.trim(), vizyon: f.vizyon.value.trim(), degerler: deger.oku().filter(function (x) { return x.baslik; })
      });
      P.kaydedildi(V.kaydet("sayfalar", yeni));
    });
  };

  /* ================= İSTATİSTİKLER ================= */
  S.istatistikler = function () {
    var ist = V.tablo("istatistikler");
    var say = P.satirlar($("#sayaclar"), [{ ad: "deger", etiket: "Değer", tur: "number", gen: "110px" }, { ad: "onEk", etiket: "Ön ek", gen: "70px" }, { ad: "sonEk", etiket: "Son ek", gen: "80px" }, { ad: "etiket", etiket: "Etiket", gen: "22%" }, { ad: "aciklama", etiket: "Açıklama" }], ist.sayaclar, { ekleYazi: "Sayaç ekleyin" });
    // Aylık misafir ızgarası
    var yillar = Object.keys(ist.aylikMisafir);
    function misafirCiz() {
      koy("#misafir", '<div class="table-responsive"><table class="table table-sm align-middle"><thead><tr><th scope="col">Yıl</th>' + AYLAR.map(function (a) { return '<th scope="col">' + a + "</th>"; }).join("") + "</tr></thead><tbody>" +
        yillar.map(function (y) { return '<tr><th scope="row">' + e(y) + "</th>" + ist.aylikMisafir[y].map(function (v, i) { return '<td><input type="number" min="0" class="form-control form-control-sm" style="min-width:76px" data-yil="' + e(y) + '" data-ay="' + i + '" value="' + v + '" aria-label="' + e(y) + " " + AYLAR[i] + ' misafir"></td>'; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>");
    }
    misafirCiz();
    $("#yil-ekle").addEventListener("click", function () {
      var y = String(Math.max.apply(null, yillar.map(Number)) + 1);
      ist.aylikMisafir[y] = new Array(12).fill(0); yillar.push(y); misafirCiz(); P.bildir(y + " yılı eklendi; değerleri girin.");
    });
    $("#misafir").addEventListener("input", function (ev) { var x = ev.target; if (x.dataset.yil) { ist.aylikMisafir[x.dataset.yil][+x.dataset.ay] = parseInt(x.value || "0", 10); grafik(); } });
    var tur = P.satirlar($("#tur"), [{ ad: "etiket", etiket: "Tür grubu" }, { ad: "deger", etiket: "Pay (%)", tur: "number", gen: "120px" }], ist.turDagilimi.etiketler.map(function (x, i) { return { etiket: x, deger: ist.turDagilimi.degerler[i] }; }), { ekleYazi: "Grup ekleyin" });
    var mem = P.satirlar($("#memnuniyet"), [{ ad: "etiket", etiket: "Başlık" }, { ad: "deger", etiket: "Puan (0–5)", tur: "number", gen: "120px" }], ist.memnuniyet.etiketler.map(function (x, i) { return { etiket: x, deger: ist.memnuniyet.degerler[i] }; }), { ekleYazi: "Başlık ekleyin" });
    var tek = P.satirlar($("#tekne"), [{ ad: "etiket", etiket: "Uzaklık" }, { ad: "deger", etiket: "Tekne", tur: "number", gen: "120px" }], ist.tekneMesafe.etiketler.map(function (x, i) { return { etiket: x, deger: ist.tekneMesafe.degerler[i] }; }), { ekleYazi: "Aralık ekleyin" });
    var MG = [["yuzey", "Yüzey"], ["kiyi", "Kıyı"], ["dip", "Dip"], ["yumusakca", "Yumuşakça"]];
    koy("#mevsim", '<div class="table-responsive"><table class="table table-sm align-middle"><thead><tr><th scope="col">Grup (ton)</th>' + ist.mevsimTedarik.etiketler.map(function (m) { return '<th scope="col">' + e(m) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      MG.map(function (g) { return '<tr><th scope="row">' + g[1] + "</th>" + ist.mevsimTedarik[g[0]].map(function (v, i) { return '<td><input type="number" step="0.1" min="0" class="form-control form-control-sm" data-grup="' + g[0] + '" data-i="' + i + '" value="' + v + '" aria-label="' + g[1] + " " + ist.mevsimTedarik.etiketler[i] + '"></td>'; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>");
    $("#mevsim").addEventListener("input", function (ev) { var x = ev.target; if (x.dataset.grup) ist.mevsimTedarik[x.dataset.grup][+x.dataset.i] = parseFloat(x.value || "0"); });
    var ch;
    function grafik() {
      if (!grafikOrtak()) return;
      if (ch) ch.destroy();
      ch = new Chart($("#onizleme"), { type: "line", data: { labels: AYLAR, datasets: yillar.map(function (y, i) { return { label: y, data: ist.aylikMisafir[y], borderColor: RENK[i % 4], backgroundColor: RENK[i % 4], borderWidth: 2, pointRadius: 0, tension: .3 }; }) },
        options: { maintainAspectRatio: false, animation: false, interaction: { mode: "index", intersect: false }, scales: { y: { beginAtZero: true } } } });
    }
    grafik();
    $("#ist-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var t = tur.oku(), m = mem.oku(), k = tek.oku();
      if (m.some(function (x) { return x.deger < 0 || x.deger > 5; })) { P.bildir("Memnuniyet puanları 0 ile 5 arasında olmalı.", "hata"); return; }
      var yeni = Object.assign({}, ist, {
        sayaclar: say.oku().filter(function (x) { return x.etiket; }).map(function (x, i) { return Object.assign({ id: "s" + i }, x); }),
        turDagilimi: { etiketler: t.map(function (x) { return x.etiket; }), degerler: t.map(function (x) { return x.deger; }) },
        memnuniyet: { etiketler: m.map(function (x) { return x.etiket; }), degerler: m.map(function (x) { return x.deger; }) },
        tekneMesafe: { etiketler: k.map(function (x) { return x.etiket; }), degerler: k.map(function (x) { return x.deger; }) }
      });
      P.kaydedildi(V.kaydet("istatistikler", yeni));
    });
  };

  /* ================= MESAJLAR (şikayet / öneri) ================= */
  S.mesajlar = function () {
    var filtre = "";
    var A = V.tablo("ayarlar");
    koy("#alici", e(A.musteriIliskileri.ad) + " &lt;" + e(A.musteriIliskileri.eposta) + "&gt;");
    function ciz() {
      var l = V.tablo("mesajlar").filter(function (m) { return !filtre || m.durum === filtre; });
      koy("#liste", l.map(function (m) {
        return '<tr class="' + (m.durum === "Yeni" ? "fw-semibold" : "") + '"><td>' + rozetDurum(m.durum) + '</td><td class="text-nowrap">' + new Date(m.tarih).toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" }) + "</td><td>" + e(m.tur) + "</td>" +
          "<td>" + e(m.baslik) + '<br><small class="text-secondary fw-normal">' + e(m.id) + "</small></td><td>" + e(m.ad) + '<br><small class="text-secondary fw-normal">' + e(m.eposta) + "</small></td>" +
          '<td class="text-end"><button class="btn btn-sm btn-primary" data-ac="' + e(m.id) + '">Açın</button></td></tr>';
      }).join("") || '<tr><td colspan="6" class="text-secondary p-4">Mesaj yok. Sitedeki İletişim sayfasındaki şikayet ve öneri formundan gönderilen mesajlar burada listelenir.</td></tr>');
    }
    $("#filtre").addEventListener("change", function () { filtre = this.value; ciz(); });
    var modal = new bootstrap.Modal($("#mesaj-modal")), acik = null;
    function guncelle(id, alan) { var l = V.tablo("mesajlar"); l.forEach(function (m) { if (m.id === id) Object.assign(m, alan); }); V.kaydet("mesajlar", l); }
    $("#liste").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-ac]"); if (!b) return;
      var m = V.tablo("mesajlar").find(function (x) { return x.id === b.dataset.ac; }); acik = m;
      if (m.durum === "Yeni") { guncelle(m.id, { durum: "Okundu" }); m.durum = "Okundu"; }
      $("#m-baslik").textContent = "[" + m.tur + "] " + m.baslik;
      koy("#m-govde", '<dl class="row small mb-3"><dt class="col-sm-3">Takip no</dt><dd class="col-sm-9">' + e(m.id) + '</dd><dt class="col-sm-3">Gönderen</dt><dd class="col-sm-9">' + e(m.ad) + " &lt;" + e(m.eposta) + "&gt;" + (m.telefon ? ", " + e(m.telefon) : "") +
        '</dd><dt class="col-sm-3">Alıcı</dt><dd class="col-sm-9">' + e(m.alici) + '</dd><dt class="col-sm-3">Tarih</dt><dd class="col-sm-9">' + new Date(m.tarih).toLocaleString("tr-TR") + '</dd><dt class="col-sm-3">Durum</dt><dd class="col-sm-9">' + rozetDurum(m.durum) + "</dd></dl>" +
        '<div class="p-3 bg-body-tertiary rounded" style="white-space:pre-wrap">' + e(m.icerik) + "</div>");
      $("#m-yanit").href = "mailto:" + m.eposta + "?subject=" + encodeURIComponent("Re: " + m.baslik + " (" + m.id + ")") + "&body=" + encodeURIComponent("Merhaba " + m.ad + ",\n\n\n\nKerte Deniz Mutfağı\n" + A.musteriIliskileri.ad + ", " + A.musteriIliskileri.unvan);
      modal.show(); ciz();
    });
    $("#m-yanitlandi").addEventListener("click", function () { if (acik) { guncelle(acik.id, { durum: "Yanıtlandı" }); modal.hide(); ciz(); P.bildir("Yanıtlandı olarak işaretlendi."); } });
    $("#m-sil").addEventListener("click", function () {
      if (!acik) return; modal.hide();
      P.onayla("Bu mesaj kalıcı olarak silinecek.").then(function (ok) { if (ok) { V.kaydet("mesajlar", V.tablo("mesajlar").filter(function (m) { return m.id !== acik.id; })); ciz(); P.bildir("Mesaj silindi."); } });
    });
    ciz();
  };

  /* ================= REZERVASYONLAR ================= */
  S.rezervasyonlar = function () {
    function ciz() {
      var l = V.tablo("rezervasyonlar").slice().sort(function (a, b) { return (a.tarih + a.saat) < (b.tarih + b.saat) ? -1 : 1; });
      koy("#liste", l.map(function (r) {
        return '<tr><td class="text-nowrap"><strong>' + V.tarih(r.tarih, true) + "</strong><br>" + e(r.saat) + "</td><td>" + e(r.ad) + '<br><small class="text-secondary">' + e(r.id) + "</small></td><td>" + r.kisi + "</td><td>" + e(r.alan) + '</td><td><a href="tel:' + e(r.telefon) + '">' + e(r.telefon) + "</a></td><td><small>" + e(r.not || "") + "</small></td>" +
          '<td><label class="visually-hidden" for="d' + r.id + '">Durum</label><select class="form-select form-select-sm" id="d' + r.id + '" data-durum="' + r.id + '">' + ["Onay bekliyor", "Onaylandı", "İptal"].map(function (d) { return "<option" + (d === r.durum ? " selected" : "") + ">" + d + "</option>"; }).join("") + "</select></td>" +
          '<td class="text-end"><button class="btn btn-sm btn-outline-danger" data-sil="' + r.id + '" aria-label="Rezervasyonu sil"><i class="bi bi-trash"></i></button></td></tr>';
      }).join("") || '<tr><td colspan="8" class="text-secondary p-4">Rezervasyon yok. Sitedeki Rezervasyon sayfasından gelen talepler burada listelenir.</td></tr>');
    }
    $("#liste").addEventListener("change", function (ev) {
      var s = ev.target.closest("[data-durum]"); if (!s) return;
      var l = V.tablo("rezervasyonlar"); l.forEach(function (r) { if (r.id === s.dataset.durum) r.durum = s.value; }); V.kaydet("rezervasyonlar", l); P.bildir("Durum güncellendi: " + s.value);
    });
    $("#liste").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-sil]"); if (!b) return;
      P.onayla("Bu rezervasyon kaydı silinecek.").then(function (ok) { if (ok) { V.kaydet("rezervasyonlar", V.tablo("rezervasyonlar").filter(function (r) { return r.id !== b.dataset.sil; })); ciz(); P.bildir("Rezervasyon silindi."); } });
    });
    ciz();
  };

  /* ================= SİTE AYARLARI ================= */
  S.ayarlar = function () {
    var A = V.tablo("ayarlar"), f = $("#ayar-form");
    ["ad", "altAd", "slogan", "kisaTanitim", "adres", "telefon", "whatsapp", "eposta"].forEach(function (k) { f[k].value = A[k] || ""; });
    f.mAd.value = A.musteriIliskileri.ad; f.mUnvan.value = A.musteriIliskileri.unvan; f.mEposta.value = A.musteriIliskileri.eposta;
    ["instagram", "facebook", "x", "youtube"].forEach(function (k) { f["s_" + k].value = (A.sosyal || {})[k] || ""; });
    f.enlem.value = A.harita.enlem; f.boylam.value = A.harita.boylam; f.yakinlik.value = A.harita.yakinlik;
    f.tAd.value = A.tasarimci.ad; f.tNo.value = A.tasarimci.no; f.tBolum.value = A.tasarimci.bolum; f.tDers.value = A.tasarimci.ders;
    var saat = P.satirlar($("#saatler"), [{ ad: "gun", etiket: "Günler" }, { ad: "saat", etiket: "Saat" }], A.calisma, { ekleYazi: "Satır ekleyin" });
    function harita() { $("#harita").src = "https://maps.google.com/maps?q=" + f.enlem.value + "," + f.boylam.value + "&z=" + f.yakinlik.value + "&hl=tr&output=embed"; }
    harita();
    ["enlem", "boylam", "yakinlik"].forEach(function (k) { f[k].addEventListener("change", harita); });
    f.addEventListener("submit", function (ev) {
      ev.preventDefault(); if (!P.dogrula(f)) return;
      var v = Object.assign({}, A);
      ["ad", "altAd", "slogan", "kisaTanitim", "adres", "telefon", "whatsapp", "eposta"].forEach(function (k) { v[k] = f[k].value.trim(); });
      v.musteriIliskileri = { ad: f.mAd.value.trim(), unvan: f.mUnvan.value.trim(), eposta: f.mEposta.value.trim() };
      v.sosyal = { instagram: f.s_instagram.value.trim(), facebook: f.s_facebook.value.trim(), x: f.s_x.value.trim(), youtube: f.s_youtube.value.trim() };
      v.harita = { enlem: parseFloat(f.enlem.value), boylam: parseFloat(f.boylam.value), yakinlik: parseInt(f.yakinlik.value, 10) };
      v.tasarimci = { ad: f.tAd.value.trim(), no: f.tNo.value.trim(), bolum: f.tBolum.value.trim(), ders: f.tDers.value.trim() };
      v.calisma = saat.oku().filter(function (x) { return x.gun; });
      P.kaydedildi(V.kaydet("ayarlar", v));
    });
    // Veri yönetimi
    $("#disa-aktar").addEventListener("click", function () {
      var tablolar = ["ayarlar", "kategoriler", "urunler", "slider", "baliklar", "duyurular", "birimler", "sayfalar", "istatistikler", "mesajlar", "rezervasyonlar"];
      var o = { disaAktarim: new Date().toISOString() }; tablolar.forEach(function (t) { o[t] = V.tablo(t); });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(o, null, 2)], { type: "application/json" }));
      a.download = "kerte-veri-" + bugun() + ".json"; a.click();
      P.bildir("Veriler JSON olarak indirildi.");
    });
    $("#ice-aktar").addEventListener("change", function () {
      var d = this.files[0]; if (!d) return;
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var o = JSON.parse(fr.result), n = 0;
          Object.keys(o).forEach(function (k) { if (k !== "disaAktarim") { V.kaydet(k, o[k]); n++; } });
          P.bildir(n + " tablo içe aktarıldı."); setTimeout(function () { location.reload(); }, 900);
        } catch (er) { P.bildir("Dosya okunamadı: geçerli bir Kerte JSON dosyası seçin.", "hata"); }
      };
      fr.readAsText(d); this.value = "";
    });
    $("#sifirla").addEventListener("click", function () {
      P.onayla("Paneldeki tüm değişiklikler silinecek ve site ilk hâline dönecek. Gelen mesaj ve rezervasyonlar korunur.", "Varsayılana dönün").then(function (ok) {
        if (!ok) return;
        ["ayarlar", "kategoriler", "urunler", "slider", "baliklar", "duyurular", "birimler", "sayfalar", "istatistikler"].forEach(function (t) { V.sifirla(t); });
        P.bildir("Varsayılan veriler geri yüklendi."); setTimeout(function () { location.reload(); }, 900);
      });
    });
  };

  if (S[sayfa]) {
    try { S[sayfa](); } catch (er) { console.error(er); P.bildir("Sayfa yüklenirken bir hata oluştu: " + er.message, "hata"); }
  }
})();
