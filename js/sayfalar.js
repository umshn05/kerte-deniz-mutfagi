/*
 * KERTE — sayfa betikleri
 * Her sayfa <body data-sayfa="..."> ile kendini tanıtır; bu dosya
 * ilgili içeriği veri katmanından (js/veri.js) okuyup sayfaya basar.
 */
(function () {
  "use strict";
  var V = window.Veri, C = window.KerteCizim, T = window.KerteTabak;
  var body = document.body, sayfa = body.getAttribute("data-sayfa");
  var e = V.esc;
  var AYLAR = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  var AYLAR_UZUN = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var BU_AY = new Date().getMonth();
  var GRUPLAR = {
    yuzey: { ad: "Yüzey balıkları", derinlik: "0 – 50 m", metin: "Sürüler halinde göç eden, yağlı ve lezzetli pelajik türler. Karadeniz'in sonbaharı onlarla başlar." },
    kiyi: { ad: "Kıyı balıkları", derinlik: "0 – 30 m", metin: "Kayalık, otluk ve haliç ağızlarında yaşayan, eti narin türler." },
    dip: { ad: "Dip balıkları", derinlik: "10 – 100 m", metin: "Kumlu ve çamurlu diplerde yaşayan, kimisi yan yatarak saklanan türler." },
    yumusakca: { ad: "Yumuşakçalar", derinlik: "0 – 200 m", metin: "Kemiksiz, kabuksuz deniz canlıları: kayalık kovukların ve gece ışığının avcıları." }
  };
  var GRUP_SIRA = ["yuzey", "kiyi", "dip", "yumusakca"];

  function $(s, k) { return (k || document).querySelector(s); }
  function $$(s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); }
  function param(ad) { return new URLSearchParams(location.search).get(ad); }
  function koy(sec, html) { var el = typeof sec === "string" ? $(sec) : sec; if (el) el.innerHTML = html; return el; }

  /* ================= ORTAK PARÇALAR ================= */

  function kategoriAdi(id) { var k = V.bul("kategoriler", id); return k ? k.ad : ""; }
  function urunFoto(u) {
    if (u.foto && u.foto.length) return u.foto;
    return { "soguk-mezeler": ["meze-sofrasi"], "ara-sicaklar": ["aksam-sofrasi"], "izgara-firin": ["tezgah-balik"], "tatlilar": ["davet-masa"] }[u.kategori] || ["tezgah-balik"];
  }
  function mevsimdeMi(balikId) {
    var b = balikId && V.bul("baliklar", balikId);
    return b ? b.aylar[BU_AY] : -1;
  }

  /** Menü kartı: tabak animasyonlu */
  function tabakKart(u) {
    var m = mevsimdeMi(u.balik);
    var rozet = m === 2 ? '<span class="rozet">Tam mevsiminde</span>' : m === 0 ? '<span class="rozet" style="color:#f3cd82;border-color:rgba(243, 205, 130,.5);background:rgba(227, 168, 58,.12)">Mevsim dışı, sorunuz</span>' : "";
    return '<a class="tabak-kart" href="urun-detay.html?id=' + encodeURIComponent(u.id) + '" data-tabak-kart>' + rozet +
      '<div class="kart-sahne"><span class="kart-ipucu" aria-hidden="true"><i class="bi bi-layers"></i> <span class="ipucu-fare">Malzemeler için üzerine gelin</span><span class="ipucu-dokun">Ekranda ortalanınca malzemeler dizilir</span></span>' + C.fotoTabakHtml(u, { boyut: "kucuk", foto: urunFoto(u)[0] }) + "</div>" +
      '<div class="kart-govde"><h3>' + e(u.ad) + '</h3><p class="kisa">' + e(u.kisa) + "</p>" +
      '<div class="alt"><span class="fiyat">' + V.fiyat(u.fiyat) + '</span><span class="ipucu">Ayrıntılar</span></div></div></a>';
  }
  function kartlariBagla(kapsam) {
    $$("[data-tabak-kart]", kapsam).forEach(function (k) { T.bagla(k); });
  }

  /** Liste satırı (şablonun menü listesi düzeni) */
  function menuSatir(u) {
    var foto = '<img src="' + V.foto(urunFoto(u)[0], true) + '" alt="" loading="lazy" width="84" height="84">';
    return '<a class="menu-satir" href="urun-detay.html?id=' + encodeURIComponent(u.id) + '"><span class="kucuk-gorsel">' + foto + "</span>" +
      "<span><h4>" + e(u.ad) + "</h4><p>" + e(u.kisa) + '</p></span><span class="fiyat">' + V.fiyat(u.fiyat) + "</span></a>";
  }

  /* ---- Duyuru modalı (ana sayfa + duyurular sayfası) ---- */
  function ekIkon(tur) {
    return tur === "pdf" ? '<i class="bi bi-file-earmark-pdf pdf" aria-hidden="true"></i>' :
      tur === "word" ? '<i class="bi bi-file-earmark-word word" aria-hidden="true"></i>' :
        '<i class="bi bi-file-earmark-image resim" aria-hidden="true"></i>';
  }
  function ekTurAdi(tur) { return tur === "pdf" ? "PDF belgesi" : tur === "word" ? "Word belgesi" : "Görsel"; }
  function duyuruSatir(d) {
    var ek = (d.ekler || []).length ? '<span class="ek-ikon" title="' + d.ekler.length + ' ek dosya"><i class="bi bi-paperclip" aria-hidden="true"></i><span class="visually-hidden">' + d.ekler.length + " ek dosya</span></span>" : "";
    var t = new Date(d.tarih + "T12:00:00");
    return '<button type="button" class="duyuru-satir" data-duyuru="' + d.id + '" aria-haspopup="dialog">' +
      '<span class="tarih">' + t.getDate() + "<small>" + AYLAR_UZUN[t.getMonth()] + " " + t.getFullYear() + "</small></span>" +
      "<span><h3>" + e(d.baslik) + "</h3><p>" + e(d.ozet) + ek + "</p></span>" +
      '<span class="tur">' + e(d.tur) + "</span></button>";
  }
  function duyuruModalKur() {
    if ($("#duyuruModal")) return;
    var m = document.createElement("div");
    m.innerHTML = '<div class="modal fade duyuru-modal" id="duyuruModal" tabindex="-1" aria-labelledby="duyuruModalBaslik" aria-hidden="true">' +
      '<div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"><div class="modal-content">' +
      '<div class="modal-header"><div><div class="soluk small" id="duyuruModalTarih"></div><h2 class="modal-title" id="duyuruModalBaslik"></h2></div>' +
      '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button></div>' +
      '<div class="modal-body" id="duyuruModalIcerik"></div>' +
      '<div class="modal-footer"><a href="duyurular.html" class="btn btn-cizgi">Tüm duyurular</a><button type="button" class="btn btn-koyu" data-bs-dismiss="modal">Kapat</button></div>' +
      "</div></div></div>";
    body.appendChild(m.firstChild);
  }
  function duyuruAc(id) {
    var d = V.bul("duyurular", id);
    if (!d) return;
    duyuruModalKur();
    $("#duyuruModalTarih").textContent = V.tarih(d.tarih, true) + " · " + d.tur;
    $("#duyuruModalBaslik").textContent = d.baslik;
    var h = d.gorsel ? '<img class="kapak" src="' + V.foto(d.gorsel) + '" alt="">' : "";
    h += String(d.icerik || "").split(/\n{2,}/).map(function (p) { return "<p>" + e(p) + "</p>"; }).join("");
    if (d.ekler && d.ekler.length) {
      h += '<h3 class="h5 mt-4" style="font-family:var(--sans);font-weight:600">Ekler</h3><ul class="ek-listesi">';
      d.ekler.forEach(function (x) {
        h += '<li><a href="' + e(x.url || "#") + '" download="' + e(x.ad) + '" target="_blank" rel="noopener">' + ekIkon(x.tur) +
          "<span><strong>" + e(x.ad) + '</strong><br><small class="soluk">' + ekTurAdi(x.tur) + " · indir</small></span></a></li>";
      });
      h += "</ul>";
    }
    koy("#duyuruModalIcerik", h);
    bootstrap.Modal.getOrCreateInstance($("#duyuruModal")).show();
  }
  function duyuruTiklamalari(kapsam) {
    kapsam.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-duyuru]");
      if (b) duyuruAc(b.getAttribute("data-duyuru"));
    });
  }

  function miniTakvim(aylar) {
    return '<div class="mini-takvim" aria-hidden="true">' + aylar.map(function (v, i) {
      return '<span class="v' + v + (i === BU_AY ? " simdi" : "") + '">' + AYLAR[i].charAt(0) + "</span>";
    }).join("") + "</div>";
  }
  function takvimMetni(aylar) {
    var en = [], var1 = [];
    aylar.forEach(function (v, i) { if (v === 2) en.push(AYLAR_UZUN[i]); if (v >= 1) var1.push(AYLAR_UZUN[i]); });
    return "Mevsimi: " + (var1.length ? var1.join(", ") : "yok") + ". En lezzetli: " + (en.length ? en.join(", ") : "yok") + ".";
  }

  /* ================= SAYFALAR ================= */
  var S = {};

  /* ---------- ANA SAYFA ---------- */
  S.index = function () {
    // Giriş sahnesi: yıldızlar + harf animasyonu + günün tabağı
    var y = "";
    for (var i = 0; i < 40; i++) y += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;top:" + (Math.random() * 45).toFixed(1) + "%;animation-delay:" + (Math.random() * 4).toFixed(1) + 's"></i>';
    koy(".yildizlar", y);
    var mb = $(".marka-buyuk");
    if (mb) mb.innerHTML = mb.textContent.split("").map(function (h, i) { return '<span class="harf" style="animation-delay:' + (0.15 + i * 0.09) + 's">' + h + "</span>"; }).join("");
    var gt = V.bul("urunler", "kalkan-tava") || V.tablo("urunler")[0];
    var gun = koy("#gunun-tabagi", C.fotoTabakHtml(gt, { boyut: "buyuk", foto: urunFoto(gt)[0] }) +
      '<p class="not">Malzemeleriyle: <a href="urun-detay.html?id=' + gt.id + '">' + e(gt.ad) + "</a>, " + V.fiyat(gt.fiyat) + "</p>");
    if (gun) {
      var t = $("[data-tabak]", gun);
      T.bagla(gun);
      T.kur(t, true);
    }

    // Slider
    var sl = V.tablo("slider").filter(function (s) { return s.aktif !== false; }).sort(function (a, b) { return a.sira - b.sira; });
    var ind = "", ic = "";
    sl.forEach(function (s, i) {
      var u = V.bul("urunler", s.urun) || {};
      ind += '<button type="button" data-bs-target="#imzaSlider" data-bs-slide-to="' + i + '"' + (i === 0 ? ' class="active" aria-current="true"' : "") + ' aria-label="' + e(s.baslik) + '"></button>';
      ic += '<div class="carousel-item' + (i === 0 ? " active" : "") + '"><a class="slayt" href="urun-detay.html?id=' + encodeURIComponent(s.urun) + '">' +
        '<div class="slayt-foto"><img src="' + V.foto(s.foto || (u.foto || [])[0]) + '" alt="' + e(s.baslik) + '" ' + (i ? 'loading="lazy"' : "") + "></div>" +
        '<div class="slayt-metin"><span class="sira">' + String(i + 1).padStart(2, "0") + " / " + String(sl.length).padStart(2, "0") + " · " + e(kategoriAdi(u.kategori)) + "</span>" +
        "<h3>" + e(s.baslik) + "</h3><p>" + e(s.altMetin) + "</p>" + (u.fiyat ? '<div class="fiyat">' + V.fiyat(u.fiyat) + "</div>" : "") +
        '<span class="git">Tabağın ayrıntılarına bakın</span></div></a></div>';
    });
    koy("#imzaSlider .carousel-indicators", ind);
    koy("#imzaSlider .carousel-inner", ic);
    var slEl = $("#imzaSlider");
    if (slEl && window.bootstrap) {
      // Bootstrap 5.0.2'de "ride" yalnızca data-api ile çalışır; JS ile kurulunca döngüyü elle başlat.
      var slayt = new bootstrap.Carousel(slEl, { interval: 5500, ride: "carousel", pause: "hover", touch: true });
      slayt.cycle();
      slEl.addEventListener("mouseenter", function () { slEl.classList.add("durdu"); });
      slEl.addEventListener("mouseleave", function () { slEl.classList.remove("durdu"); });
    }

    // Bu ay denizde
    var buAy = V.tablo("baliklar").filter(function (b) { return b.aylar[BU_AY] >= 1; })
      .sort(function (a, b) { return b.aylar[BU_AY] - a.aylar[BU_AY]; });
    koy("#bu-ay-baslik", AYLAR_UZUN[BU_AY] + " ayında denizde");
    koy("#bu-ay-liste", buAy.slice(0, 8).map(function (b) {
      return '<div class="col-6 col-md-4 col-lg-3"><a class="balik-kart" href="balik.html?id=' + b.id + '">' + C.balikGorsel(b) +
        "<h3>" + e(b.ad) + '</h3><span class="latince">' + e(b.latince) + "</span>" +
        '<p class="ozet mb-0">' + (b.aylar[BU_AY] === 2 ? "Tam mevsiminde" : "Tezgâhta bulunur") + "</p></a></div>";
    }).join(""));

    // Menü kesiti (şablonun sekmeli menüsü)
    var kat = V.tablo("kategoriler").slice().sort(function (a, b) { return a.sira - b.sira; });
    var sek = "", pan = "";
    kat.forEach(function (k, i) {
      sek += '<li class="nav-item" role="presentation"><button class="nav-link' + (i === 0 ? " active" : "") + '" id="sek-' + k.id + '" data-bs-toggle="tab" data-bs-target="#pan-' + k.id + '" type="button" role="tab" aria-controls="pan-' + k.id + '" aria-selected="' + (i === 0) + '">' + e(k.ad) + "</button></li>";
      var us = V.nerede("urunler", "kategori", k.id);
      pan += '<div class="tab-pane fade' + (i === 0 ? " show active" : "") + '" id="pan-' + k.id + '" role="tabpanel" aria-labelledby="sek-' + k.id + '"><div class="row g-0 gx-lg-5">' +
        us.map(function (u) { return '<div class="col-lg-6">' + menuSatir(u) + "</div>"; }).join("") + "</div></div>";
    });
    koy("#menu-sekmeler", sek);
    koy("#menu-paneller", pan);

    // Duyurular: en yeni 5
    var dy = V.duyurularSirali().slice(0, 5);
    var dl = koy("#ana-duyurular", dy.map(duyuruSatir).join(""));
    if (dl) duyuruTiklamalari(dl);

    // Hikâye
    var hk = V.tablo("sayfalar").hakkimizda || {};
    koy("#hikaye-giris", e(hk.giris || ""));

    // Rakamlar (şablonun sayaçları)
    var ist = V.tablo("istatistikler");
    koy("#ana-sayaclar", (ist.sayaclar || []).slice(0, 4).map(function (s) {
      return '<div><div class="sayi">' + e(s.onEk || "") + '<span data-toggle="counter-up">' + V.sayi(s.deger) + "</span>" + e(s.sonEk || "") + "</div>" +
        '<div class="etiket">' + e(s.etiket) + '</div><div class="aciklama">' + e(s.aciklama) + "</div></div>";
    }).join(""));
  };

  /* ---------- TÜM MENÜ ---------- */
  S.menu = function () {
    var kat = V.tablo("kategoriler").slice().sort(function (a, b) { return a.sira - b.sira; });
    koy("#menu-atla", kat.map(function (k) { return '<a class="btn btn-cizgi me-2 mb-2" href="#' + k.id + '">' + e(k.ad) + "</a>"; }).join(""));
    var el = koy("#tum-menu", kat.map(function (k, i) {
      var us = V.nerede("urunler", "kategori", k.id);
      return '<section id="' + k.id + '" class="bolum sik su-' + Math.min(i, 3) + '" aria-labelledby="b-' + k.id + '"><div class="container">' +
        '<div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4"><div><h2 class="bolum-baslik" id="b-' + k.id + '">' + e(k.ad) + '</h2><p class="bolum-giris mb-0">' + e(k.aciklama) + "</p></div>" +
        '<a class="btn btn-cizgi" href="' + k.sayfa + '">Yalnızca ' + e(k.ad.toLocaleLowerCase("tr")) + "</a></div>" +
        '<div class="row g-4">' + us.map(function (u) { return '<div class="col-sm-6 col-lg-4 col-xl-3">' + tabakKart(u) + "</div>"; }).join("") + "</div></div></section>";
    }).join(""));
    kartlariBagla(el);
  };

  /* ---------- KATEGORİ SAYFALARI ---------- */
  S.kategori = function () {
    var id = body.getAttribute("data-kategori"), k = V.bul("kategoriler", id);
    if (!k) return;
    $$("[data-sayfa-baslik]").forEach(function (x) { x.textContent = k.ad; });
    var ac = $("[data-sayfa-aciklama]"); if (ac) ac.textContent = k.aciklama;
    var us = V.nerede("urunler", "kategori", id);
    var el = koy("#kategori-urunler", us.map(function (u) { return '<div class="col-sm-6 col-lg-4">' + tabakKart(u) + "</div>"; }).join("") ||
      '<p class="soluk">Bu kategoride şu an tabak bulunmuyor. Tezgâh dolunca menü de dolacak.</p>');
    kartlariBagla(el);
    var diger = V.tablo("kategoriler").filter(function (x) { return x.id !== id; });
    koy("#diger-kategoriler", diger.map(function (x) { return '<a class="btn btn-cizgi me-2 mb-2" href="' + x.sayfa + '">' + e(x.ad) + "</a>"; }).join("") +
      '<a class="btn btn-koyu me-2 mb-2" href="menu.html">Tüm menü</a>');
  };

  /* ---------- ÜRÜN DETAY ---------- */
  S["urun-detay"] = function () {
    var u = V.bul("urunler", param("id"));
    if (!u) {
      koy("#urun", '<div class="container bolum"><h2>Bu tabağı bulamadık</h2><p class="soluk">Menümüz mevsime göre değişiyor; aradığınız tabak bugün menüde olmayabilir.</p><a class="btn btn-koyu" href="menu.html">Menüye dönün</a></div>');
      return;
    }
    document.title = u.ad + " | Kerte Deniz Mutfağı";
    var k = V.bul("kategoriler", u.kategori) || {};
    $$("[data-sayfa-baslik]").forEach(function (x) { x.textContent = u.ad; });
    var bc = $(".breadcrumb li:nth-child(2)");
    if (bc) bc.innerHTML = '<a href="' + (k.sayfa || "menu.html") + '">' + e(k.ad || "Menümüz") + "</a>";
    var ac = $("[data-sayfa-aciklama]"); if (ac) ac.textContent = u.kisa;

    var b = u.balik ? V.bul("baliklar", u.balik) : null;
    var h = '<section class="bolum su-0"><div class="container"><div class="urun-ust">';
    h += '<div class="urun-sahne" id="urun-sahne">' + C.fotoTabakHtml(u, { boyut: "buyuk", foto: urunFoto(u)[0] }) +
      '<div class="kontroller"><span>Malzemeler, tabağa konuldukları sırayla</span><button type="button" class="tabak-dugme" aria-pressed="false"><i class="bi bi-layers" aria-hidden="true"></i><span>Malzemeleri göster</span></button></div></div>';
    h += '<div class="urun-bilgi"><p class="soluk mb-2">' + e(k.ad || "") + "</p><h2 class=\"display-5 mb-3\">" + e(u.ad) + "</h2>";
    h += '<div class="d-flex align-items-baseline gap-3 flex-wrap"><span class="fiyat">' + V.fiyat(u.fiyat) + '</span><span class="porsiyon">' + e(u.porsiyon || "") + "</span></div>";
    h += '<p class="mt-3" style="font-size:18px">' + e(u.aciklama) + "</p>";
    if (u.ozellikler && u.ozellikler.length) h += '<ul class="ozellik-listesi">' + u.ozellikler.map(function (o) { return "<li>" + e(o) + "</li>"; }).join("") + "</ul>";
    h += '<div class="mb-3"><span class="d-block fw-semibold mb-2">Alerjen bilgisi</span>' + (u.alerjen && u.alerjen.length ? u.alerjen.map(function (a) { return '<span class="etiket-kutu uyari">' + e(a) + "</span>"; }).join("") : '<span class="etiket-kutu">Bilinen alerjen içermez</span>') + "</div>";
    if (b) {
      var mv = b.aylar[BU_AY];
      h += '<div class="p-3 mt-3" style="background:#fff;border-left:3px solid var(--deniz-cami)"><div class="d-flex gap-3 align-items-center"><div style="width:120px;flex:none">' + C.balikGorsel(b) + "</div><div>" +
        '<strong>Bu tabaktaki balık: <a href="balik.html?id=' + b.id + '">' + e(b.ad) + '</a></strong><br><span class="soluk small">' +
        (mv === 2 ? "Şu an tam mevsiminde." : mv === 1 ? "Şu an tezgâhta bulunuyor." : "Şu an mevsimi değil; servis öncesi sorunuz.") + "</span>" +
        miniTakvim(b.aylar) + "</div></div></div>";
    }
    h += '<div class="d-flex gap-2 flex-wrap mt-4"><a class="btn btn-primary py-3 px-4" href="rezervasyon.html?not=' + encodeURIComponent(u.ad) + '">Bu tabak için masa ayırtın</a><a class="btn btn-cizgi py-3 px-4" href="' + (k.sayfa || "menu.html") + '">' + e(k.ad || "Menü") + " kategorisine dönün</a></div>";
    h += "</div></div></div></section>";

    // Malzemeler tablosu + galeri
    h += '<section class="bolum sik su-1"><div class="container"><div class="row g-5">';
    h += '<div class="col-lg-5"><h2 class="h1 mb-3">Tabakta neler var?</h2><table class="table malzeme-tablo"><thead><tr><th scope="col">Malzeme</th><th scope="col">Ayrıntı</th></tr></thead><tbody>' +
      (u.katmanlar || []).map(function (x) { return "<tr><td><span class=\"renk-nokta\" style=\"background:" + e(x.renk || "#E3A83A") + '"></span>' + e(x.etiket) + '</td><td class="soluk">' + e(x.not || "") + "</td></tr>"; }).join("") +
      "</tbody></table></div>";
    var fotolar = urunFoto(u);
    h += '<div class="col-lg-7"><h2 class="h1 mb-3">Görseller</h2><div class="galeri">' + fotolar.map(function (f, i) {
      return '<a href="' + V.foto(f) + '" target="_blank" rel="noopener" aria-label="' + e(u.ad) + " görseli " + (i + 1) + ' (büyük boy, yeni sekme)"><img src="' + V.foto(f, true) + '" alt="' + e(u.ad) + (u.foto && u.foto.length ? "" : " için mekân görseli") + '" loading="lazy"></a>';
    }).join("") + "</div>" + (u.foto && u.foto.length ? "" : '<p class="soluk small mt-2">Bu tabağın fotoğrafı yakında eklenecek.</p>') + "</div>";
    h += "</div></div></section>";

    // Aynı kategoriden diğer tabaklar
    var benzer = V.nerede("urunler", "kategori", u.kategori).filter(function (x) { return x.id !== u.id; }).slice(0, 3);
    if (benzer.length) {
      h += '<section class="bolum sik su-2"><div class="container"><h2 class="h1 mb-4">' + e(k.ad || "") + ' kategorisinden</h2><div class="row g-4" id="benzer">' +
        benzer.map(function (x) { return '<div class="col-md-4">' + tabakKart(x) + "</div>"; }).join("") + "</div></div></section>";
    }
    koy("#urun", h);
    var sahne = $("#urun-sahne");
    T.bagla(sahne, { dugme: $(".tabak-dugme", sahne), otomatik: true, gecikme: 600 });
    kartlariBagla($("#benzer") || document.createElement("div"));
  };

  /* ---------- BİRİM SAYFALARI ---------- */
  S.birim = function () {
    var b = V.bul("birimler", body.getAttribute("data-birim"));
    if (!b) return;
    $$("[data-sayfa-baslik]").forEach(function (x) { x.textContent = b.ad; });
    var ac = $("[data-sayfa-aciklama]"); if (ac) ac.textContent = b.giris;
    var f = b.foto || [];
    var h = '<section class="bolum su-0"><div class="container"><div class="row g-5 align-items-center">';
    h += '<div class="col-lg-6"><div class="foto-dizi' + (f.length < 3 ? " iki" : "") + '">' + f.slice(0, 3).map(function (x, i) { return '<img src="' + V.foto(x, i > 0) + '" alt="' + e(b.ad) + " birimi, görsel " + (i + 1) + '" loading="lazy">'; }).join("") + "</div></div>";
    h += '<div class="col-lg-6"><h2 class="bolum-baslik">' + e(b.baslik) + "</h2>" + (b.paragraflar || []).map(function (p) { return '<p style="font-size:18px">' + e(p) + "</p>"; }).join("");
    h += '<div class="birim-rakam">' + (b.rakamlar || []).map(function (r) { return "<div><strong>" + e(r.deger) + "</strong><span>" + e(r.etiket) + "</span></div>"; }).join("") + "</div>";
    h += '<h3 class="h4" style="font-family:var(--sans);font-weight:600">Ekip</h3><ul class="ekip-liste">' + (b.ekip || []).map(function (x) { return "<li><strong>" + e(x.ad) + "</strong><span>" + e(x.rol) + "</span></li>"; }).join("") + "</ul>";
    h += "</div></div></div></section>";
    var digerleri = V.tablo("birimler").filter(function (x) { return x.id !== b.id; });
    h += '<section class="bolum sik koyu"><div class="container d-flex flex-wrap justify-content-between align-items-center gap-3"><h2 class="h1 m-0">Diğer birimlerimiz</h2><div>' +
      digerleri.map(function (x) { return '<a class="btn btn-cizgi me-2 mb-2" href="' + x.sayfa + '">' + e(x.ad) + "</a>"; }).join("") + "</div></div></section>";
    koy("#birim", h);
  };

  /* ---------- HAKKIMIZDA ---------- */
  S.hakkimizda = function () {
    var hk = V.tablo("sayfalar").hakkimizda;
    koy("#hk-baslik", e(hk.baslik));
    koy("#hk-giris", e(hk.giris));
    koy("#hk-metin", (hk.paragraflar || []).map(function (p) { return "<p>" + e(p) + "</p>"; }).join(""));
    koy("#hk-zaman", (hk.zamanCizelgesi || []).map(function (z) { return '<li><div class="yil">' + e(z.yil) + "</div><p>" + e(z.olay) + "</p></li>"; }).join(""));
    koy("#gorsel-listesi", V.tablo("gorselKaynaklari").map(function (g) {
      return '<li><a href="' + e(g.url) + '" target="_blank" rel="noopener">' + e(g.dosya) + "</a>: " + e(g.fotografci) + "</li>";
    }).join(""));
  };

  /* ---------- MİSYON-VİZYON ---------- */
  S["misyon-vizyon"] = function () {
    var s = V.tablo("sayfalar");
    koy("#misyon", e(s.misyon));
    koy("#vizyon", e(s.vizyon));
    koy("#degerler", (s.degerler || []).map(function (d) {
      return '<div class="col-md-6"><div class="deger-kart"><h3>' + e(d.baslik) + "</h3><p class=\"mb-0\">" + e(d.metin) + "</p></div></div>";
    }).join(""));
  };

  /* ---------- DUYURULAR (tümü, yeniden eskiye) ---------- */
  S.duyurular = function () {
    var tum = V.duyurularSirali();
    var turler = ["Tümü"].concat(tum.map(function (d) { return d.tur; }).filter(function (t, i, a) { return a.indexOf(t) === i; }));
    var secili = "Tümü";
    var liste = $("#duyuru-listesi");
    function ciz() {
      var l = tum.filter(function (d) { return secili === "Tümü" || d.tur === secili; });
      liste.innerHTML = l.map(duyuruSatir).join("") || '<p class="soluk p-4">Bu türde duyuru yok.</p>';
      koy("#duyuru-sayi", l.length + " duyuru, en yeniden en eskiye");
    }
    koy("#duyuru-filtre", turler.map(function (t) { return '<button type="button" class="btn' + (t === secili ? " active" : "") + '" aria-pressed="' + (t === secili) + '">' + e(t) + "</button>"; }).join(""));
    $("#duyuru-filtre").addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b) return;
      secili = b.textContent;
      $$("#duyuru-filtre button").forEach(function (x) { x.classList.toggle("active", x === b); x.setAttribute("aria-pressed", x === b); });
      ciz();
    });
    ciz();
    duyuruTiklamalari(liste);
    if (param("id")) duyuruAc(param("id"));
  };

  /* ---------- BALIK REHBERİ ---------- */
  S["balik-rehberi"] = function () {
    var tum = V.tablo("baliklar");
    function kart(b) {
      return '<div class="col-sm-6 col-lg-4" data-balik-ad="' + e((b.ad + " " + b.latince + " " + b.pisirme.join(" ")).toLocaleLowerCase("tr")) + '" data-mevsim="' + b.aylar[BU_AY] + '">' +
        '<a class="balik-kart" href="balik.html?id=' + b.id + '">' + C.balikGorsel(b) + "<h3>" + e(b.ad) + '</h3><span class="latince">' + e(b.latince) + "</span>" +
        '<p class="ozet">' + e(b.derinlik) + ", " + e(b.pisirme.slice(0, 2).join(" ve ").toLocaleLowerCase("tr")) + " için ideal. Yağ: " + e(b.yag.toLocaleLowerCase("tr")) + ".</p>" +
        miniTakvim(b.aylar) + '<span class="visually-hidden">' + takvimMetni(b.aylar) + "</span></a></div>";
    }
    var h = "";
    GRUP_SIRA.forEach(function (g, i) {
      var bl = tum.filter(function (b) { return b.grup === g; });
      if (!bl.length) return;
      var G = GRUPLAR[g];
      h += '<section class="dalis-bolum dalis-' + g + '" id="' + g + '" aria-labelledby="g-' + g + '">';
      if (i < 2) h += '<div class="yuzen-baliklar" aria-hidden="true">' + bl.slice(0, 2).map(function (b, j) { return '<div class="yuzen" style="top:' + (20 + j * 45) + "%;animation-duration:" + (38 + j * 14) + "s;animation-delay:-" + (j * 9) + 's">' + C.balikSvg(b) + "</div>"; }).join("") + "</div>";
      h += '<div class="container position-relative"><div class="row mb-4 align-items-end"><div class="col-lg-7"><span class="derinlik-etiket">' + G.derinlik + '</span><h2 class="bolum-baslik mt-1" id="g-' + g + '">' + G.ad + '</h2><p class="bolum-giris mb-0">' + G.metin + "</p></div></div>";
      h += '<div class="row g-4">' + bl.map(kart).join("") + "</div></div></section>";
    });
    koy("#rehber", h);

    // Mevsim takvimi (tüm türler × 12 ay)
    var tb = '<table class="mevsim-tablo"><caption class="visually-hidden">Türlere göre aylık mevsim takvimi</caption><thead><tr><th scope="col">Tür</th>' + AYLAR.map(function (a, i) { return '<th scope="col"' + (i === BU_AY ? ' class="simdi"' : "") + ">" + a + "</th>"; }).join("") + "</tr></thead><tbody>";
    GRUP_SIRA.forEach(function (g) {
      tum.filter(function (b) { return b.grup === g; }).forEach(function (b) {
        tb += '<tr><td class="ad"><a href="balik.html?id=' + b.id + '">' + e(b.ad) + "</a></td>" + b.aylar.map(function (v, i) {
          return '<td class="v' + v + (i === BU_AY ? " simdi" : "") + '"><span class="visually-hidden">' + (v === 2 ? "en lezzetli" : v === 1 ? "bulunur" : "yok") + "</span></td>";
        }).join("") + "</tr>";
      });
    });
    koy("#mevsim-takvimi", tb + "</tbody></table>");

    // Arama ve filtre
    var ara = $("#rehber-ara"), sadece = $("#rehber-mevsim");
    function suz() {
      var q = (ara.value || "").trim().toLocaleLowerCase("tr"), m = sadece.checked, gorunen = 0;
      $$("[data-balik-ad]").forEach(function (k) {
        var g = (!q || k.getAttribute("data-balik-ad").indexOf(q) >= 0) && (!m || k.getAttribute("data-mevsim") !== "0");
        k.hidden = !g; if (g) gorunen++;
      });
      $$(".dalis-bolum").forEach(function (s) { s.hidden = !$$("[data-balik-ad]", s).some(function (k) { return !k.hidden; }); });
      koy("#rehber-sonuc", gorunen + " tür gösteriliyor");
    }
    ara.addEventListener("input", suz);
    sadece.addEventListener("change", suz);
    koy("#rehber-ay", "Yalnızca " + AYLAR_UZUN[BU_AY].toLocaleLowerCase("tr") + " ayında bulunanlar");
    suz();
  };

  /* ---------- BALIK DETAY ---------- */
  S.balik = function () {
    var b = V.bul("baliklar", param("id"));
    if (!b) { koy("#balik", '<div class="container bolum"><h2>Bu türü rehberimizde bulamadık.</h2><a class="btn btn-koyu" href="balik-rehberi.html">Balık rehberine dönün</a></div>'); return; }
    document.title = b.ad + " | Balık Rehberi | Kerte";
    $$("[data-sayfa-baslik]").forEach(function (x) { x.textContent = b.ad; });
    var ac = $("[data-sayfa-aciklama]"); if (ac) ac.innerHTML = '<em class="serif">' + e(b.latince) + "</em>, " + e(GRUPLAR[b.grup].ad.toLocaleLowerCase("tr"));
    var tabaklar = V.nerede("urunler", "balik", b.id);
    var h = '<section class="bolum su-0"><div class="container"><div class="balik-detay-ust">';
    h += "<div>" + C.balikGorsel(b, false) + "</div>";
    h += '<div><p style="font-size:19px">' + e(b.bilgi) + '</p><dl class="bilgi-izgara mt-4">' +
      "<div><dt>Yaşadığı derinlik</dt><dd>" + e(b.derinlik) + "</dd></div><div><dt>Yağ oranı</dt><dd>" + e(b.yag) + "</dd></div>" +
      "<div><dt>Tat</dt><dd>" + e(b.tat) + "</dd></div><div><dt>Doku</dt><dd>" + e(b.doku) + "</dd></div>" +
      "<div><dt>Pişirme</dt><dd>" + e(b.pisirme.join(", ")) + "</dd></div><div><dt>Grup</dt><dd>" + e(GRUPLAR[b.grup].ad) + "</dd></div></dl></div>";
    h += "</div></div></section>";
    h += '<section class="bolum sik su-1"><div class="container"><h2 class="h1 mb-2">Mevsim takvimi</h2><p class="soluk">' + takvimMetni(b.aylar) + '</p><div class="buyuk-takvim mt-4">' +
      b.aylar.map(function (v, i) { return '<div class="v' + v + (i === BU_AY ? " simdi" : "") + '"><div class="kutu"></div>' + AYLAR[i] + "</div>"; }).join("") + "</div>" +
      '<div class="takvim-aciklama mt-3"><span><i style="background:var(--derin)"></i>En lezzetli dönemi</span><span><i style="background:var(--deniz-cami)"></i>Bulunur</span><span><i style="background:rgba(58, 95, 108,.12)"></i>Yok ya da av yasağı</span><span><i style="outline:2px solid var(--pirinc)"></i>Bu ay</span></div></div></section>';
    h += '<section class="bolum sik su-2"><div class="container"><div class="row g-5"><div class="col-lg-6"><h2 class="h2">Tezgâhta nasıl seçilir?</h2><p>' + e(b.secim) + '</p></div><div class="col-lg-6"><h2 class="h2">Sorumlu tüketim</h2><p>' + e(b.sorumlu) + "</p></div></div></div></section>";
    if (tabaklar.length) {
      h += '<section class="bolum sik koyu derin"><div class="container"><h2 class="h1 mb-4">Menümüzde ' + e(b.ad.toLocaleLowerCase("tr")) + '</h2><div class="row g-4" id="balik-tabaklar">' +
        tabaklar.map(function (u) { return '<div class="col-md-6 col-lg-4">' + tabakKart(u) + "</div>"; }).join("") + "</div></div></section>";
    }
    koy("#balik", h);
    if ($("#balik-tabaklar")) kartlariBagla($("#balik-tabaklar"));
  };

  /* ---------- RAKAMLARLA KERTE ---------- */
  S.rakamlarla = function () {
    var ist = V.tablo("istatistikler");
    var say = ist.sayaclar || [];
    // Liman sahnesine iğneli rakamlar (Sayılarla KOÜ düzeninden esinlenildi)
    var yerler = [[12, 6, 130], [31, 30, 60], [52, 0, 110], [71, 26, 70], [88, 4, 140], [52, 52, 0]];
    koy("#rakam-pinler", say.slice(0, 6).map(function (s, i) {
      var y = yerler[i] || [50, 50, 60];
      return '<div class="rakam-pin" style="left:' + y[0] + "%;top:" + y[1] + '%"><div class="sayi">' + e(s.onEk || "") + '<span data-toggle="counter-up">' + V.sayi(s.deger) + "</span>" + e(s.sonEk || "") + '</div><div class="etiket">' + e(s.etiket) + '</div>' +
        (y[2] ? '<span class="hat" style="height:' + y[2] + 'px" aria-hidden="true"></span>' : "") + "</div>";
    }).join(""));
    koy("#sayac-izgara", say.map(function (s) {
      return '<div><div class="sayi">' + e(s.onEk || "") + V.sayi(s.deger) + e(s.sonEk || "") + '</div><div class="etiket">' + e(s.etiket) + '</div><div class="aciklama">' + e(s.aciklama) + "</div></div>";
    }).join(""));
    if (window.Chart) KerteGrafik.ciz(ist);
  };

  /* ---------- İLETİŞİM ---------- */
  S.iletisim = function () {
    var A = V.tablo("ayarlar"), M = A.musteriIliskileri || {};
    var hr = A.harita || {};
    var src = "https://maps.google.com/maps?q=" + hr.enlem + "," + hr.boylam + "&z=" + (hr.yakinlik || 15) + "&hl=tr&output=embed";
    var ifr = $("#harita");
    if (ifr) ifr.src = src;
    koy("#harita-link", '<a href="https://www.google.com/maps/search/?api=1&query=' + hr.enlem + "," + hr.boylam + '" target="_blank" rel="noopener">Google Haritalar\'da açın <span class="visually-hidden">(yeni sekme)</span></a>');
    koy("#il-adres", e(A.adres));
    koy("#il-telefon", '<a href="tel:' + A.telefon.replace(/\s/g, "") + '">' + e(A.telefon) + "</a>");
    koy("#il-eposta", '<a href="mailto:' + e(A.eposta) + '">' + e(A.eposta) + "</a>");
    koy("#il-saat", (A.calisma || []).map(function (c) { return e(c.gun) + ": " + e(c.saat); }).join("<br>"));
    koy("#temsilci", "<strong>" + e(M.ad) + "</strong>, " + e(M.unvan) + ' (<a href="mailto:' + e(M.eposta) + '">' + e(M.eposta) + "</a>)");

    var form = $("#sikayet-form");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if ($(".gizli-tuzak input", form).value) return; // bot tuzağı
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        var ilk = $(":invalid", form); if (ilk) ilk.focus();
        return;
      }
      var veri = {
        id: "KRT-" + new Date().getFullYear() + "-" + String(Date.now()).slice(-5),
        tarih: new Date().toISOString(),
        tur: form.tur.value, baslik: form.baslik.value.trim(), icerik: form.icerik.value.trim(),
        ad: form.ad.value.trim(), eposta: form.eposta.value.trim(), telefon: form.telefon.value.trim(),
        alici: M.eposta, durum: "Yeni"
      };
      var mesajlar = V.tablo("mesajlar");
      mesajlar.unshift(veri);
      V.kaydet("mesajlar", mesajlar);
      var konu = "[" + veri.tur + "] " + veri.baslik + " (" + veri.id + ")";
      var govde = veri.icerik + "\n\n— " + veri.ad + " <" + veri.eposta + ">" + (veri.telefon ? " · " + veri.telefon : "");
      koy("#gonderildi-metin", "Mesajınız <strong>" + e(M.ad) + "</strong> adlı müşteri ilişkileri temsilcimize (" + e(M.eposta) + ") iletilmek üzere kaydedildi. Takip numaranız: <strong>" + veri.id + "</strong>. Size " + e(veri.eposta) + " adresinden 2 iş günü içinde dönüş yapılacak.");
      $("#mailto-link").href = "mailto:" + M.eposta + "?subject=" + encodeURIComponent(konu) + "&body=" + encodeURIComponent(govde);
      form.hidden = true;
      var g = $("#gonderildi"); g.classList.add("goster"); g.focus();
    });
    $("#yeni-mesaj").addEventListener("click", function () {
      form.reset(); form.classList.remove("was-validated"); form.hidden = false; $("#gonderildi").classList.remove("goster"); form.ad.focus();
    });
    var sayac = $("#icerik-sayac"), ic = form.icerik;
    ic.addEventListener("input", function () { sayac.textContent = ic.value.length + " / 1500"; });
  };

  /* ---------- REZERVASYON ---------- */
  S.rezervasyon = function () {
    var form = $("#rez-form");
    var bugun = new Date(); bugun.setMinutes(bugun.getMinutes() - bugun.getTimezoneOffset());
    form.tarih.min = bugun.toISOString().slice(0, 10);
    if (param("not")) form.not.value = param("not") + " için masa ayırtmak istiyorum.";
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) { var ilk = $(":invalid", form); if (ilk) ilk.focus(); return; }
      var r = { id: "RZ-" + String(Date.now()).slice(-6), olusturma: new Date().toISOString(), ad: form.ad.value.trim(), eposta: form.eposta.value.trim(), telefon: form.telefon.value.trim(),
        tarih: form.tarih.value, saat: form.saat.value, kisi: parseInt(form.kisi.value, 10), alan: form.alan.value, not: form.not.value.trim(), durum: "Onay bekliyor" };
      var t = V.tablo("rezervasyonlar"); t.unshift(r); V.kaydet("rezervasyonlar", t);
      koy("#rez-sonuc-metin", "<strong>" + e(r.ad) + "</strong>, " + V.tarih(r.tarih, true) + " saat " + e(r.saat) + " için " + r.kisi + " kişilik talebiniz alındı (" + r.id + "). Onay için sizi " + e(r.telefon) + " numarasından arayacağız.");
      form.hidden = true; var s = $("#rez-sonuc"); s.classList.add("goster"); s.focus();
    });
  };

  /* ---------- 404 ---------- */
  S["404"] = function () {};

  /* ================= GRAFİKLER (Chart.js) =================
   * Palet: Kerte renklerinden türetildi ve dataviz doğrulayıcısından geçti
   * (açık zemin, 4 slot: renk körlüğü ayrımı ΔE ≥ 10.4, kontrast ≥ 3:1).
   */
  var KerteGrafik = {
    renk: ["#1468a8", "#bf7310", "#08957c", "#9c3a8f"],
    metin: "#0A2632", metin2: "#3A5F6C", izgara: "#E3EAE7",
    ortak: function () {
      Chart.defaults.font.family = '"Manrope", system-ui, sans-serif';
      Chart.defaults.font.size = 13;
      Chart.defaults.color = this.metin2;
      Chart.defaults.plugins.tooltip.backgroundColor = "#0A3D52";
      Chart.defaults.plugins.tooltip.titleColor = "#F4F8F7";
      Chart.defaults.plugins.tooltip.bodyColor = "#F4F8F7";
      Chart.defaults.plugins.tooltip.padding = 10;
      Chart.defaults.plugins.tooltip.cornerRadius = 3;
      Chart.defaults.plugins.tooltip.boxPadding = 4;
      Chart.defaults.plugins.legend.labels.usePointStyle = true;
      Chart.defaults.plugins.legend.labels.pointStyle = "rectRounded";
      Chart.defaults.plugins.legend.labels.color = this.metin;
      Chart.defaults.plugins.legend.align = "start";
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) Chart.defaults.animation = false;
    },
    eksen: function (ek) {
      return Object.assign({ grid: { color: this.izgara, drawTicks: false }, border: { display: false }, ticks: { padding: 8 } }, ek || {});
    },
    tablo: function (id, basliklar, satirlar) {
      var el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = '<details class="mt-2"><summary class="small soluk">Verileri tablo olarak göster</summary><div class="table-responsive mt-2"><table class="table table-sm"><thead><tr>' +
        basliklar.map(function (b) { return '<th scope="col">' + e(b) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        satirlar.map(function (s) { return "<tr>" + s.map(function (x, i) { return (i ? "<td>" : '<th scope="row">') + e(x) + (i ? "</td>" : "</th>"); }).join("") + "</tr>"; }).join("") + "</tbody></table></div></details>";
    },
    // Çizgi grafiklerinde serinin adını son noktanın yanına yazar (seçici doğrudan etiket)
    sonEtiket: {
      id: "sonEtiket",
      afterDatasetsDraw: function (ch) {
        if (ch.config.type !== "line") return;
        var c = ch.ctx;
        ch.data.datasets.forEach(function (d, i) {
          var m = ch.getDatasetMeta(i); if (m.hidden) return;
          var p = m.data[m.data.length - 1]; if (!p) return;
          c.save(); c.font = '600 12px "Manrope", sans-serif'; c.fillStyle = "#0A2632"; c.textBaseline = "middle";
          c.fillText(d.label, p.x + 8, p.y); c.restore();
        });
      }
    },
    ciz: function (ist) {
      var R = this.renk, ay = ist.aylar, self = this;
      this.ortak();
      Chart.register(this.sonEtiket);

      // 1) Aylık misafir: 2024 ve 2025 (değişim zaman içinde → çizgi)
      var ym = Object.keys(ist.aylikMisafir);
      new Chart(document.getElementById("g-misafir"), {
        type: "line",
        data: { labels: ay, datasets: ym.map(function (y, i) {
          return { label: y, data: ist.aylikMisafir[y], borderColor: R[i], backgroundColor: R[i], borderWidth: 2, pointRadius: 0, pointHoverRadius: 5, pointHoverBorderColor: "#fff", pointHoverBorderWidth: 2, tension: .3 };
        }) },
        options: { maintainAspectRatio: false, layout: { padding: { right: 44 } }, interaction: { mode: "index", intersect: false },
          plugins: { tooltip: { callbacks: { label: function (c) { return " " + c.dataset.label + ": " + V.sayi(c.parsed.y) + " misafir"; } } } },
          scales: { x: self.eksen({ grid: { display: false } }), y: self.eksen({ beginAtZero: true, ticks: { padding: 8, callback: function (v) { return V.sayi(v); } } }) } }
      });
      this.tablo("t-misafir", ["Ay"].concat(ym), ay.map(function (a, i) { return [a].concat(ym.map(function (y) { return V.sayi(ist.aylikMisafir[y][i]); })); }));

      // 2) Tür dağılımı: sıralı yatay çubuk (tek seri → tek renk)
      var td = ist.turDagilimi, sira = td.etiketler.map(function (x, i) { return [x, td.degerler[i]]; }).sort(function (a, b) { return b[1] - a[1]; });
      new Chart(document.getElementById("g-tur"), {
        type: "bar",
        data: { labels: sira.map(function (s) { return s[0]; }), datasets: [{ label: "Payı (%)", data: sira.map(function (s) { return s[1]; }), backgroundColor: R[0], borderRadius: 4, borderSkipped: "start", barPercentage: .62, categoryPercentage: .9 }] },
        options: { indexAxis: "y", maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return " %" + c.parsed.x + " (2025, ağırlık olarak)"; } } } },
          scales: { x: self.eksen({ beginAtZero: true, ticks: { padding: 8, callback: function (v) { return "%" + v; } } }), y: self.eksen({ grid: { display: false } }) } }
      });
      this.tablo("t-tur", ["Tür grubu", "Pay"], sira.map(function (s) { return [s[0], "%" + s[1]]; }));

      // 3) Mevsimlere göre tedarik: yığılmış çubuk (4 grup → 4 slot, aralarında 2px boşluk)
      var mt = ist.mevsimTedarik, gr = [["yuzey", "Yüzey balıkları"], ["kiyi", "Kıyı balıkları"], ["dip", "Dip balıkları"], ["yumusakca", "Yumuşakçalar"]];
      new Chart(document.getElementById("g-mevsim"), {
        type: "bar",
        data: { labels: mt.etiketler, datasets: gr.map(function (g, i) {
          return { label: g[1], data: mt[g[0]], backgroundColor: R[i], borderColor: "#ffffff", borderWidth: { top: 2 }, borderSkipped: false, borderRadius: i === gr.length - 1 ? { topLeft: 4, topRight: 4 } : 0, barPercentage: .55 };
        }) },
        options: { maintainAspectRatio: false, interaction: { mode: "index", intersect: false },
          plugins: { tooltip: { callbacks: { label: function (c) { return " " + c.dataset.label + ": " + c.parsed.y.toLocaleString("tr-TR") + " ton"; },
            footer: function (it) { var t = it.reduce(function (s, x) { return s + x.parsed.y; }, 0); return "Toplam: " + t.toLocaleString("tr-TR", { maximumFractionDigits: 1 }) + " ton"; } } } },
          scales: { x: self.eksen({ stacked: true, grid: { display: false } }), y: self.eksen({ stacked: true, beginAtZero: true, title: { display: true, text: "ton", color: self.metin2 } }) } }
      });
      this.tablo("t-mevsim", ["Mevsim"].concat(gr.map(function (g) { return g[1]; })), mt.etiketler.map(function (m, i) { return [m].concat(gr.map(function (g) { return mt[g[0]][i].toLocaleString("tr-TR") + " t"; })); }));

      // 4) Misafir memnuniyeti: 5 üzerinden puan (tek seri)
      var mm = ist.memnuniyet;
      new Chart(document.getElementById("g-memnuniyet"), {
        type: "bar",
        data: { labels: mm.etiketler, datasets: [{ label: "Puan (5 üzerinden)", data: mm.degerler, backgroundColor: R[2], borderRadius: 4, borderSkipped: "start", barPercentage: .62 }] },
        options: { indexAxis: "y", maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return " " + c.parsed.x.toLocaleString("tr-TR") + " / 5"; } } } },
          scales: { x: self.eksen({ min: 0, max: 5, ticks: { stepSize: 1, padding: 8 } }), y: self.eksen({ grid: { display: false } }) } }
      });
      this.tablo("t-memnuniyet", ["Başlık", "Puan"], mm.etiketler.map(function (x, i) { return [x, mm.degerler[i].toLocaleString("tr-TR") + " / 5"]; }));

      // 5) Teknelerin limana uzaklığı (sıralı kategoriler, tek seri)
      var tm = ist.tekneMesafe;
      new Chart(document.getElementById("g-tekne"), {
        type: "bar",
        data: { labels: tm.etiketler, datasets: [{ label: "Tekne sayısı", data: tm.degerler, backgroundColor: R[1], borderRadius: 4, borderSkipped: "start", barPercentage: .55 }] },
        options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return " " + c.parsed.y + " tekne"; } } } },
          scales: { x: self.eksen({ grid: { display: false } }), y: self.eksen({ beginAtZero: true, ticks: { stepSize: 1, padding: 8 } }) } }
      });
      this.tablo("t-tekne", ["Uzaklık", "Tekne"], tm.etiketler.map(function (x, i) { return [x, String(tm.degerler[i])]; }));
    }
  };
  window.KerteGrafik = KerteGrafik;

  /* ================= çalıştır ================= */
  var calis = S[sayfa] || (body.hasAttribute("data-kategori") ? S.kategori : body.hasAttribute("data-birim") ? S.birim : null);
  if (calis) {
    try { calis(); } catch (err) { console.error("Sayfa oluşturulamadı:", err); }
  }
})();
