/*
 * KERTE YÖNETİM PANELİ — ortak iskelet ve yardımcılar
 * AdminLTE 4 düzeni (app-header, app-sidebar, app-main, app-footer)
 * burada tek yerden üretilir. Sunucu kodu yoktur: veriler js/veri.js
 * aracılığıyla tarayıcıda saklanır ve ön yüz aynı veriyi okur.
 */
(function () {
  "use strict";
  var V = window.Veri, e = V.esc;
  var body = document.body;
  var sayfa = body.getAttribute("data-panel") || "";
  var OTURUM = "kerte-oturum";
  // Düzenleme modundaki form sayfaları: menüde listeyi işaretle, başlıkta "Düzenle" yaz
  var duzenleme = /-form$/.test(sayfa) && new URLSearchParams(location.search).has("id");
  var LISTE = { "urun-form": "urunler", "duyuru-form": "duyurular", "balik-form": "baliklar" };
  var aktif = duzenleme ? LISTE[sayfa] : sayfa;

  /* ---------- Giriş kontrolü (yalnızca arayüz gösterimi) ---------- */
  var oturum = null;
  try { oturum = JSON.parse(sessionStorage.getItem(OTURUM) || "null"); } catch (x) {}
  if (oturum) oturum.ad = "Umut Şahin"; // panel yöneticisi
  if (sayfa !== "giris" && !oturum) { location.replace("giris.html?geri=" + encodeURIComponent(location.pathname.split("/").pop() + location.search)); return; }

  var MENU = [
    { s: "index", ad: "Gösterge paneli", ikon: "bi-speedometer2", href: "index.html" },
    { baslik: "İçerik" },
    { ad: "Menü (ürünler)", ikon: "bi-egg-fried", alt: [
      { s: "urunler", ad: "Tüm tabaklar", href: "urunler.html" },
      { s: "urun-form", ad: "Yeni tabak ekle", href: "urun-form.html" },
      { s: "kategoriler", ad: "Kategoriler", href: "kategoriler.html" }] },
    { s: "slider", ad: "Ana sayfa slider'ı", ikon: "bi-collection-play", href: "slider.html" },
    { ad: "Duyurular", ikon: "bi-megaphone", alt: [
      { s: "duyurular", ad: "Tüm duyurular", href: "duyurular.html" },
      { s: "duyuru-form", ad: "Yeni duyuru ekle", href: "duyuru-form.html" }] },
    { ad: "Balık rehberi", ikon: "bi-water", alt: [
      { s: "baliklar", ad: "Tüm türler", href: "baliklar.html" },
      { s: "balik-form", ad: "Yeni tür ekle", href: "balik-form.html" }] },
    { s: "birimler", ad: "Birimler", ikon: "bi-diagram-3", href: "birimler.html" },
    { s: "sayfalar", ad: "Kurumsal sayfalar", ikon: "bi-file-earmark-text", href: "sayfalar.html" },
    { s: "istatistikler", ad: "Rakamlar ve grafikler", ikon: "bi-bar-chart-line", href: "istatistikler.html" },
    { baslik: "Gelenler" },
    { s: "mesajlar", ad: "Şikayet ve öneriler", ikon: "bi-envelope", href: "mesajlar.html", rozet: "mesaj" },
    { s: "rezervasyonlar", ad: "Rezervasyonlar", ikon: "bi-calendar-check", href: "rezervasyonlar.html", rozet: "rez" },
    { baslik: "Site" },
    { s: "ayarlar", ad: "Site ayarları", ikon: "bi-gear", href: "ayarlar.html" },
    { ad: "Siteyi görüntüle", ikon: "bi-box-arrow-up-right", href: "../index.html", yeni: true }
  ];

  function rozetSay(tur) {
    if (tur === "mesaj") return V.tablo("mesajlar").filter(function (m) { return m.durum === "Yeni"; }).length;
    if (tur === "rez") return V.tablo("rezervasyonlar").filter(function (r) { return r.durum === "Onay bekliyor"; }).length;
    return 0;
  }

  var PUSULA = '<svg viewBox="0 0 40 40" width="33" height="33" aria-hidden="true" class="brand-image"><circle cx="20" cy="20" r="20" fill="#0A3D52"/><circle cx="20" cy="20" r="16.5" fill="none" stroke="#E3A83A" stroke-width="1.2"/><path d="M20 4 L23 17 L20 20 L17 17 Z" fill="#F4F8F7"/><path d="M20 36 L17 23 L20 20 L23 23 Z" fill="#B3CCD3"/><path d="M4 20 L17 17 L20 20 L17 23 Z" fill="#B3CCD3"/><path d="M36 20 L23 23 L20 20 L23 17 Z" fill="#B3CCD3"/></svg>';

  function ustCubuk() {
    var yeni = rozetSay("mesaj");
    return '<nav class="app-header navbar navbar-expand bg-body" aria-label="Üst çubuk"><div class="container-fluid">' +
      '<ul class="navbar-nav"><li class="nav-item"><a class="nav-link" data-lte-toggle="sidebar" href="#" role="button" aria-label="Kenar menüsünü aç/kapat"><i class="bi bi-list"></i></a></li>' +
      '<li class="nav-item d-none d-md-block"><a href="../index.html" class="nav-link" target="_blank" rel="noopener">Siteyi görüntüle</a></li></ul>' +
      '<ul class="navbar-nav ms-auto">' +
      '<li class="nav-item"><a class="nav-link position-relative" href="mesajlar.html" aria-label="' + yeni + ' yeni mesaj"><i class="bi bi-bell"></i>' + (yeni ? '<span class="navbar-badge badge text-bg-warning">' + yeni + "</span>" : "") + "</a></li>" +
      '<li class="nav-item dropdown user-menu"><a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false"><img src="img/avatar.png" class="user-image rounded-circle shadow" alt=""><span class="d-none d-md-inline">' + e(oturum ? oturum.ad : "") + "</span></a>" +
      '<ul class="dropdown-menu dropdown-menu-lg dropdown-menu-end"><li class="user-header text-bg-primary"><img src="img/avatar.png" class="rounded-circle shadow" alt=""><p>' + e(oturum ? oturum.ad : "") + "<small>Kerte yönetim paneli</small></p></li>" +
      '<li class="user-footer"><a href="ayarlar.html" class="btn btn-default btn-flat">Ayarlar</a><a href="#" class="btn btn-default btn-flat float-end" data-cikis>Çıkış yapın</a></li></ul></li>' +
      "</ul></div></nav>";
  }

  function kenarMenu() {
    var h = '<aside class="app-sidebar shadow" data-bs-theme="dark"><div class="sidebar-brand"><a href="index.html" class="brand-link">' + PUSULA +
      '<span class="brand-text">Kerte <small>yönetim</small></span></a></div>';
    h += '<div class="sidebar-wrapper"><nav class="mt-2" aria-label="Panel menüsü"><ul class="nav sidebar-menu flex-column" data-lte-toggle="treeview" data-accordion="false">';
    MENU.forEach(function (m) {
      if (m.baslik) { h += '<li class="nav-header">' + e(m.baslik) + "</li>"; return; }
      if (m.alt) {
        var acik = m.alt.some(function (a) { return a.s === aktif; });
        h += '<li class="nav-item' + (acik ? " menu-open" : "") + '"><a href="#" class="nav-link' + (acik ? " active" : "") + '"><i class="nav-icon bi ' + m.ikon + '"></i><p>' + e(m.ad) + '<i class="nav-arrow bi bi-chevron-right"></i></p></a><ul class="nav nav-treeview">';
        m.alt.forEach(function (a) {
          h += '<li class="nav-item"><a href="' + a.href + '" class="nav-link' + (a.s === aktif ? " active" : "") + '"><i class="nav-icon bi bi-dot"></i><p>' + e(a.ad) + "</p></a></li>";
        });
        h += "</ul></li>";
        return;
      }
      var r = m.rozet ? rozetSay(m.rozet) : 0;
      h += '<li class="nav-item"><a href="' + m.href + '" class="nav-link' + (m.s === aktif ? " active" : "") + '"' + (m.yeni ? ' target="_blank" rel="noopener"' : "") + '><i class="nav-icon bi ' + m.ikon + '"></i><p>' + e(m.ad) +
        (r ? '<span class="nav-badge badge text-bg-warning">' + r + "</span>" : "") + "</p></a></li>";
    });
    h += '<li class="nav-item"><a href="#" class="nav-link" data-cikis><i class="nav-icon bi bi-box-arrow-left"></i><p>Çıkış yapın</p></a></li>';
    h += "</ul></nav></div></aside>";
    return h;
  }

  function sayfaBasligi() {
    var b = duzenleme ? "Düzenle" : body.getAttribute("data-baslik") || "";
    var ust = body.getAttribute("data-ust");
    return '<div class="app-content-header"><div class="container-fluid"><div class="row align-items-center g-2"><div class="col-sm-6"><h1 class="mb-0" id="panel-baslik">' + e(b) + "</h1></div>" +
      '<div class="col-sm-6"><ol class="breadcrumb float-sm-end mb-0"><li class="breadcrumb-item"><a href="index.html">Panel</a></li>' + (ust ? '<li class="breadcrumb-item">' + e(ust) + "</li>" : "") +
      '<li class="breadcrumb-item active" aria-current="page">' + e(b) + "</li></ol></div></div></div></div>";
  }

  function altBilgi() {
    var t = V.tablo("ayarlar").tasarimci || {};
    return '<footer class="app-footer"><div class="float-end d-none d-sm-inline">Panel şablonu: <a href="https://adminlte.io" target="_blank" rel="noopener">AdminLTE 4</a></div>' +
      "<strong>Kerte Deniz Mutfağı</strong> yönetim paneli. Tasarım: " + e(t.ad) + " (" + e(t.no) + ")</footer>";
  }

  /* ---------- yerleştir ---------- */
  if (sayfa !== "giris") {
    var w = document.getElementById("panel");
    var main = w.querySelector(".app-main");
    main.insertAdjacentHTML("afterbegin", sayfaBasligi());
    w.insertAdjacentHTML("afterbegin", ustCubuk() + kenarMenu());
    w.insertAdjacentHTML("beforeend", altBilgi());
    document.addEventListener("click", function (ev) {
      if (ev.target.closest("[data-cikis]")) { ev.preventDefault(); sessionStorage.removeItem(OTURUM); location.href = "giris.html"; }
    });
  }
  // Bildirim ve onay kapsayıcıları
  body.insertAdjacentHTML("beforeend", '<div class="toast-container position-fixed bottom-0 end-0 p-3" id="bildirimler" aria-live="polite" aria-atomic="false"></div>' +
    '<div class="modal fade" id="onayModal" tabindex="-1" aria-labelledby="onayBaslik" aria-hidden="true"><div class="modal-dialog modal-dialog-centered"><div class="modal-content">' +
    '<div class="modal-header"><h2 class="modal-title fs-5" id="onayBaslik">Emin misiniz?</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button></div>' +
    '<div class="modal-body" id="onayMetin"></div><div class="modal-footer"><button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Vazgeçin</button><button type="button" class="btn btn-danger" id="onayEvet">Sil</button></div></div></div></div>');

  /* =================================================================
   * YARDIMCILAR
   * ================================================================= */
  var Panel = {
    oturum: oturum,
    param: function (ad) { return new URLSearchParams(location.search).get(ad); },
    $: function (s, k) { return (k || document).querySelector(s); },
    $$: function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); },

    bildir: function (mesaj, tur) {
      var id = "t" + Date.now();
      var renk = tur === "hata" ? "text-bg-danger" : tur === "uyari" ? "text-bg-warning" : "text-bg-success";
      document.getElementById("bildirimler").insertAdjacentHTML("beforeend",
        '<div id="' + id + '" class="toast align-items-center ' + renk + ' border-0" role="status"><div class="d-flex"><div class="toast-body">' + e(mesaj) +
        '</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Kapat"></button></div></div>');
      var el = document.getElementById(id);
      var t = new bootstrap.Toast(el, { delay: 3500 }); t.show();
      el.addEventListener("hidden.bs.toast", function () { el.remove(); });
    },

    /** Silme gibi geri alınamayan işlemler için onay penceresi */
    onayla: function (metin, dugme) {
      return new Promise(function (coz) {
        var m = document.getElementById("onayModal");
        document.getElementById("onayMetin").textContent = metin;
        var evet = document.getElementById("onayEvet");
        evet.textContent = dugme || "Sil";
        var modal = bootstrap.Modal.getOrCreateInstance(m), sonuc = false;
        evet.onclick = function () { sonuc = true; modal.hide(); };
        m.addEventListener("hidden.bs.modal", function h() { m.removeEventListener("hidden.bs.modal", h); coz(sonuc); });
        modal.show();
      });
    },

    /** Dosyayı okur. Görseller tarayıcıda küçültülür (depolama sınırı için). */
    dosyaOku: function (dosya, secenek) {
      secenek = secenek || {};
      var max = secenek.maxGen || 1400, sinir = secenek.sinir || 1.5 * 1024 * 1024;
      var tur = /pdf$/i.test(dosya.type) || /\.pdf$/i.test(dosya.name) ? "pdf" :
        /word|officedocument|msword/i.test(dosya.type) || /\.docx?$/i.test(dosya.name) ? "word" :
          /^image\//.test(dosya.type) ? "resim" : "diger";
      return new Promise(function (coz, red) {
        var fr = new FileReader();
        fr.onerror = function () { red(new Error("Dosya okunamadı: " + dosya.name)); };
        if (tur === "resim") {
          fr.onload = function () {
            var img = new Image();
            img.onload = function () {
              var o = Math.min(1, max / Math.max(img.width, img.height));
              var c = document.createElement("canvas"); c.width = Math.round(img.width * o); c.height = Math.round(img.height * o);
              c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
              coz({ ad: dosya.name, tur: tur, boyut: dosya.size, url: c.toDataURL("image/jpeg", 0.8) });
            };
            img.onerror = function () { red(new Error("Görsel açılamadı: " + dosya.name)); };
            img.src = fr.result;
          };
          fr.readAsDataURL(dosya);
        } else if (dosya.size <= sinir) {
          fr.onload = function () { coz({ ad: dosya.name, tur: tur, boyut: dosya.size, url: fr.result }); };
          fr.readAsDataURL(dosya);
        } else {
          // Büyük dosya: bu dönem yalnızca adı kaydedilir; 2. dönemde sunucuya yüklenecek
          coz({ ad: dosya.name, tur: tur, boyut: dosya.size, url: "", not: "Dosya büyük olduğu için yalnızca adı kaydedildi; sunucu bağlantısıyla yüklenecek." });
        }
      });
    },
    boyut: function (b) { return b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB"; },
    ekIkon: function (tur) {
      return { pdf: "bi-file-earmark-pdf text-danger", word: "bi-file-earmark-word text-primary", resim: "bi-file-earmark-image text-success" }[tur] || "bi-file-earmark";
    },

    /** Görsel seçici: kütüphanedeki fotoğraflar + yükleme */
    KUTUPHANE: ["levrek-marin", "lakerda", "fava", "deniz-borulcesi", "hamsi-tava-2", "lufer-kozde", "kalkan-tava", "tuzda-levrek", "palamut-bugulama", "kabak-tatlisi", "irmik-helvasi", "ayva-tatlisi", "lufer-izgara", "ahtapot-1", "ahtapot-2", "kalamar-1", "kalamar-2", "karides-1", "karides-2", "hamsi-tava", "barbun-tava", "levrek-tezgah", "meze-sofrasi", "aksam-sofrasi", "mekan-gunbatimi", "balik-vitrini", "tekne-iskele", "tekne-acik-deniz", "sef-tabak", "sef-servis", "deniz-urunleri-buz", "tezgah-balik", "deniz-alacakaranlik", "gunbatimi-kiyi", "fener-masa", "davet-masa"],

    KUTUPHANE_BALIK: ["hamsi", "lufer", "palamut", "istavrit", "levrek", "cipura", "kefal", "barbun", "mezgit", "kalkan", "dil", "ahtapot", "kalamar"].map(function (x) { return "balik/" + x; }),

    /**
     * Tekrarlanan satırlar (ekip, zaman çizelgesi, sayaçlar...).
     * sutunlar: [{ ad, etiket, tur: "text"|"number"|"color"|"select", secenekler, gen }]
     */
    satirlar: function (kap, sutunlar, veri, secenek) {
      secenek = secenek || {};
      kap.classList.add("satir-duzen");
      function satirHtml(r) {
        r = r || {};
        return '<tr>' + sutunlar.map(function (s) {
          var v = r[s.ad] == null ? "" : r[s.ad];
          var etk = ' aria-label="' + e(s.etiket) + '"';
          var inp;
          if (s.tur === "select") inp = '<select class="form-select form-select-sm" data-ad="' + s.ad + '"' + etk + ">" + s.secenekler.map(function (o) { var d = o.d != null ? o.d : o; return '<option value="' + e(d) + '"' + (String(d) === String(v) ? " selected" : "") + ">" + e(o.e || o) + "</option>"; }).join("") + "</select>";
          else if (s.tur === "color") inp = '<input type="color" class="form-control form-control-color form-control-sm" data-ad="' + s.ad + '" value="' + e(v || "#E3A83A") + '"' + etk + ">";
          else inp = '<input type="' + (s.tur || "text") + '" class="form-control form-control-sm" data-ad="' + s.ad + '" value="' + e(v) + '"' + etk + (s.tur === "number" ? ' step="any"' : "") + ">";
          return '<td style="' + (s.gen ? "width:" + s.gen : "") + '">' + inp + "</td>";
        }).join("") +
          '<td class="text-end text-nowrap"><button type="button" class="btn btn-sm btn-outline-secondary" data-yukari aria-label="Yukarı taşı"><i class="bi bi-arrow-up"></i></button> ' +
          '<button type="button" class="btn btn-sm btn-outline-secondary" data-asagi aria-label="Aşağı taşı"><i class="bi bi-arrow-down"></i></button> ' +
          '<button type="button" class="btn btn-sm btn-outline-danger" data-satir-sil aria-label="Satırı sil"><i class="bi bi-trash"></i></button></td></tr>';
      }
      kap.innerHTML = '<div class="table-responsive"><table class="table table-sm align-middle mb-2"><thead><tr>' + sutunlar.map(function (s) { return '<th scope="col">' + e(s.etiket) + "</th>"; }).join("") +
        '<th scope="col" class="text-end">Sıra / sil</th></tr></thead><tbody>' + (veri || []).map(satirHtml).join("") + "</tbody></table></div>" +
        '<button type="button" class="btn btn-sm btn-outline-primary" data-satir-ekle><i class="bi bi-plus-lg"></i> ' + e(secenek.ekleYazi || "Satır ekle") + "</button>";
      var tb = kap.querySelector("tbody");
      kap.addEventListener("click", function (ev) {
        var t = ev.target.closest("button"); if (!t) return;
        var tr = t.closest("tr");
        if (t.hasAttribute("data-satir-ekle")) { tb.insertAdjacentHTML("beforeend", satirHtml(secenek.yeni ? secenek.yeni() : {})); tb.lastElementChild.querySelector("input,select").focus(); }
        else if (t.hasAttribute("data-satir-sil")) tr.remove();
        else if (t.hasAttribute("data-yukari") && tr.previousElementSibling) tb.insertBefore(tr, tr.previousElementSibling);
        else if (t.hasAttribute("data-asagi") && tr.nextElementSibling) tb.insertBefore(tr.nextElementSibling, tr);
        else return;
        kap.dispatchEvent(new Event("input", { bubbles: true }));
      });
      return {
        oku: function () {
          return Panel.$$("tbody tr", kap).map(function (tr) {
            var r = {};
            sutunlar.forEach(function (s) {
              var el = tr.querySelector('[data-ad="' + s.ad + '"]'); var v = el.value;
              r[s.ad] = s.tur === "number" ? (v === "" ? 0 : parseFloat(v)) : v;
            });
            return r;
          });
        }
      };
    },

    /** Paragraf listesi ⇄ textarea (boş satırla ayrılır) */
    paragraflar: function (dizi) { return (dizi || []).join("\n\n"); },
    paragrafOku: function (metin) { return String(metin || "").split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean); },

    /** Form doğrulama (Bootstrap stilleri) */
    dogrula: function (form) {
      form.classList.add("was-validated");
      if (!form.checkValidity()) {
        var ilk = form.querySelector(":invalid");
        if (ilk) ilk.focus();
        Panel.bildir("Kaydetmeden önce işaretli alanları düzeltin.", "hata");
        return false;
      }
      return true;
    },

    /** Kaydet + bildir */
    kaydedildi: function (ok, sonra) {
      if (ok) { Panel.bildir("Kaydedildi. Değişiklik sitede hemen görünür."); if (sonra) setTimeout(sonra, 900); }
      else Panel.bildir("Kaydedilemedi: tarayıcı depolama alanı dolu olabilir. Büyük görselleri silip tekrar deneyin.", "hata");
    },

    /** Kaydedilmemiş değişiklik uyarısı */
    degisiklikIzle: function (form) {
      var kirli = false;
      form.addEventListener("input", function () { kirli = true; });
      window.addEventListener("beforeunload", function (ev) { if (kirli) { ev.preventDefault(); ev.returnValue = ""; } });
      return { temizle: function () { kirli = false; } };
    }
  };

  window.Panel = Panel;
})();
