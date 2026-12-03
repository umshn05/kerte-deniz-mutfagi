/*
 * KERTE — ortak yerleşim
 * Header (menü çubuğu), iç sayfa başlığı, footer ve derinlik ölçeri
 * TEK yerden üretir; böylece tüm sayfalarda birebir aynıdırlar.
 * Şablonun (Restoran) navbar ve footer işaretlemesi korunmuştur.
 */
(function () {
  "use strict";
  var V = window.Veri, A = V.tablo("ayarlar");
  var body = document.body;
  var sayfa = body.getAttribute("data-sayfa") || "";
  var grup = body.getAttribute("data-grup") || sayfa;

  var PUSULA = '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><g fill="none" stroke="#E3A83A" stroke-width="1"><circle cx="20" cy="20" r="18.5" opacity=".55"/></g>' +
    '<path d="M20 2 L23 17 L20 20 L17 17 Z" fill="#F4F8F7"/><path d="M20 38 L17 23 L20 20 L23 23 Z" fill="#B3CCD3"/>' +
    '<path d="M2 20 L17 17 L20 20 L17 23 Z" fill="#B3CCD3"/><path d="M38 20 L23 23 L20 20 L23 17 Z" fill="#B3CCD3"/>' +
    '<path d="M8 8 L19 18 L18 19 Z M32 8 L21 18 L22 19 Z M8 32 L18 21 L19 22 Z M32 32 L22 21 L21 22 Z" fill="#E3A83A"/></svg>';

  function aktif(k) { return grup === k || sayfa === k ? " active" : ""; }
  function akt(s) { return sayfa === s ? " active" : ""; }

  /* ---------------- HEADER ---------------- */
  function header() {
    var kat = V.tablo("kategoriler").slice().sort(function (a, b) { return a.sira - b.sira; });
    var bir = V.tablo("birimler");
    var h = '<a class="atla-link" href="#icerik">İçeriğe geç</a>';
    h += '<div class="container-fluid position-relative p-0">';
    h += '<nav class="navbar navbar-expand-xl navbar-dark bg-dark px-4 px-lg-5 py-3 py-xl-0" aria-label="Ana menü">';
    h += '<a href="index.html" class="navbar-brand p-0 d-flex align-items-center" aria-label="' + V.esc(A.ad) + ' ana sayfa">' + PUSULA +
      '<span><span class="marka-yazi">' + V.esc(A.ad) + '</span><span class="marka-alt">' + V.esc(A.altAd) + "</span></span></a>";
    h += '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Menüyü aç/kapat"><span class="fa fa-bars"></span></button>';
    h += '<div class="collapse navbar-collapse" id="navbarCollapse"><div class="navbar-nav ms-auto py-0 pe-xl-4">';
    h += '<a href="index.html" class="nav-item nav-link' + akt("index") + '">Ana Sayfa</a>';
    h += '<a href="hakkimizda.html" class="nav-item nav-link' + akt("hakkimizda") + '">Hakkımızda</a>';
    h += '<a href="misyon-vizyon.html" class="nav-item nav-link' + akt("misyon-vizyon") + '">Misyon-Vizyon</a>';
    // Menümüz (Ürünlerimiz) alt menüsü
    h += '<div class="nav-item dropdown"><a href="menu.html" class="nav-link dropdown-toggle' + aktif("menu") + '" data-bs-toggle="dropdown" role="button" aria-expanded="false">Menümüz</a>';
    h += '<div class="dropdown-menu m-0"><a href="menu.html" class="dropdown-item' + akt("menu") + '">Tüm menü<small>Kategorilere göre bütün tabaklar</small></a><div class="dropdown-divider"></div>';
    kat.forEach(function (k) {
      h += '<a href="' + k.sayfa + '" class="dropdown-item' + akt(k.id) + '">' + V.esc(k.ad) + "</a>";
    });
    h += "</div></div>";
    // Birimlerimiz alt menüsü
    h += '<div class="nav-item dropdown"><a href="#" class="nav-link dropdown-toggle' + aktif("birimler") + '" data-bs-toggle="dropdown" role="button" aria-expanded="false">Birimlerimiz</a><div class="dropdown-menu m-0">';
    bir.forEach(function (b) {
      h += '<a href="' + b.sayfa + '" class="dropdown-item' + akt("birim-" + b.id) + '">' + V.esc(b.ad) + "</a>";
    });
    h += "</div></div>";
    h += '<a href="balik-rehberi.html" class="nav-item nav-link' + aktif("rehber") + '">Balık Rehberi</a>';
    h += '<a href="rakamlarla.html" class="nav-item nav-link' + akt("rakamlarla") + '">Rakamlarla</a>';
    h += '<a href="duyurular.html" class="nav-item nav-link' + akt("duyurular") + '">Duyurular</a>';
    h += '<a href="iletisim.html" class="nav-item nav-link' + akt("iletisim") + '">İletişim</a>';
    h += "</div>";
    h += '<a href="rezervasyon.html" class="btn btn-primary py-2 px-4 mt-3 mt-xl-0">Rezervasyon</a>';
    h += "</div></nav>";
    return h;
  }

  /* ---------------- İÇ SAYFA BAŞLIĞI ---------------- */
  function sayfaBasi() {
    var baslik = body.getAttribute("data-baslik");
    if (!baslik) return "";
    var aciklama = body.getAttribute("data-aciklama") || "";
    var ust = body.getAttribute("data-ust"), ustLink = body.getAttribute("data-ust-link");
    var h = '<header class="sayfa-basi"><div class="container position-relative">';
    h += '<nav aria-label="Konumunuz"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="index.html">Ana Sayfa</a></li>';
    if (ust) h += '<li class="breadcrumb-item">' + (ustLink ? '<a href="' + ustLink + '">' + V.esc(ust) + "</a>" : V.esc(ust)) + "</li>";
    h += '<li class="breadcrumb-item active" aria-current="page" data-sayfa-baslik>' + V.esc(baslik) + "</li></ol></nav>";
    h += '<h1 data-sayfa-baslik>' + V.esc(baslik) + "</h1>";
    if (aciklama) h += '<p class="aciklama" data-sayfa-aciklama>' + V.esc(aciklama) + "</p>";
    h += "</div>" + dalgaSvg(body.getAttribute("data-dalga-renk") || "#F4F8F7") + "</header>";
    return h;
  }

  function dalgaSvg(renk) {
    return '<svg class="dalga-alt" viewBox="0 0 2880 90" preserveAspectRatio="none" aria-hidden="true">' +
      '<path fill="' + renk + '" opacity=".35" d="M0 50 Q180 20 360 50 T720 50 T1080 50 T1440 50 T1800 50 T2160 50 T2520 50 T2880 50 V90 H0Z"/>' +
      '<path fill="' + renk + '" d="M0 64 Q240 40 480 64 T960 64 T1440 64 T1920 64 T2400 64 T2880 64 V90 H0Z"/></svg>';
  }

  /* ---------------- FOOTER ---------------- */
  function footer() {
    var kat = V.tablo("kategoriler").slice().sort(function (a, b) { return a.sira - b.sira; });
    var bir = V.tablo("birimler");
    var s = A.sosyal || {};
    var f = '<footer class="container-fluid bg-dark text-light footer pt-5" aria-label="Site alt bilgisi"><div class="container py-5"><div class="row g-5">';
    f += '<div class="col-lg-4 col-md-6"><div class="d-flex align-items-center gap-3 mb-3">' + PUSULA.replace("<svg ", '<svg width="40" height="40" ') +
      '<span class="marka-yazi">' + V.esc(A.ad) + "</span></div>";
    f += "<p>" + V.esc(A.kisaTanitim) + "</p>";
    f += '<div class="d-flex pt-2 gap-2">';
    if (s.instagram) f += '<a class="btn btn-outline-light btn-social" href="' + s.instagram + '" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram"></i></a>';
    if (s.facebook) f += '<a class="btn btn-outline-light btn-social" href="' + s.facebook + '" target="_blank" rel="noopener" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>';
    if (s.x) f += '<a class="btn btn-outline-light btn-social" href="' + s.x + '" target="_blank" rel="noopener" aria-label="X (Twitter)"><i class="fab fa-twitter"></i></a>';
    if (s.youtube) f += '<a class="btn btn-outline-light btn-social" href="' + s.youtube + '" target="_blank" rel="noopener" aria-label="YouTube"><i class="fab fa-youtube"></i></a>';
    f += "</div></div>";

    f += '<div class="col-lg-2 col-md-6"><h2 class="footer-baslik">Kurumsal</h2>' +
      '<a class="btn btn-link" href="hakkimizda.html">Hakkımızda</a><a class="btn btn-link" href="misyon-vizyon.html">Misyon-Vizyon</a>';
    bir.forEach(function (b) { f += '<a class="btn btn-link" href="' + b.sayfa + '">' + V.esc(b.ad) + "</a>"; });
    f += '<a class="btn btn-link" href="rakamlarla.html">Rakamlarla Kerte</a></div>';

    f += '<div class="col-lg-2 col-md-6"><h2 class="footer-baslik">Menümüz</h2>';
    kat.forEach(function (k) { f += '<a class="btn btn-link" href="' + k.sayfa + '">' + V.esc(k.ad) + "</a>"; });
    f += '<a class="btn btn-link" href="balik-rehberi.html">Balık Rehberi</a><a class="btn btn-link" href="duyurular.html">Duyurular</a></div>';

    f += '<div class="col-lg-4 col-md-6"><h2 class="footer-baslik">İletişim</h2>';
    f += '<p class="mb-2"><i class="fa fa-map-marker-alt me-3" aria-hidden="true"></i>' + V.esc(A.adres) + "</p>";
    f += '<p class="mb-2"><i class="fa fa-phone-alt me-3" aria-hidden="true"></i><a href="tel:' + A.telefon.replace(/\s/g, "") + '">' + V.esc(A.telefon) + "</a></p>";
    f += '<p class="mb-3"><i class="fa fa-envelope me-3" aria-hidden="true"></i><a href="mailto:' + A.eposta + '">' + V.esc(A.eposta) + "</a></p>";
    (A.calisma || []).forEach(function (c) {
      f += '<p class="mb-1 d-flex justify-content-between gap-3"><span>' + V.esc(c.gun) + '</span><span class="text-end" style="color:var(--sedef)">' + V.esc(c.saat) + "</span></p>";
    });
    f += "</div></div></div>";

    var t = A.tasarimci || {};
    f += '<div class="container"><div class="copyright"><div class="row g-3">';
    f += '<div class="col-md-7 text-center text-md-start">&copy; ' + new Date().getFullYear() + ' <a class="border-bottom" href="index.html">' + V.esc(A.ad + " " + A.altAd) + "</a>. Tüm hakları saklıdır.<br>";
    f += '<span class="tasarimci">Web tasarımı: <strong>' + V.esc(t.ad) + "</strong> (" + V.esc(t.no) + "), " + V.esc(t.bolum) + ", " + V.esc(t.ders) + "</span><br>";
    /* Şablon lisansı gereği yazar bağlantısı korunmuştur (htmlcodex.com/credit-removal) */
    f += 'Designed By <a class="border-bottom" href="https://htmlcodex.com" target="_blank" rel="noopener">HTML Codex</a> · Distributed By <a class="border-bottom" href="https://themewagon.com" target="_blank" rel="noopener">ThemeWagon</a> · Yönetim paneli <a class="border-bottom" href="https://adminlte.io" target="_blank" rel="noopener">AdminLTE</a></div>';
    f += '<div class="col-md-5 text-center text-md-end"><div class="footer-menu">' +
      '<a href="rezervasyon.html">Rezervasyon</a><a href="hakkimizda.html#gorseller">Görsel kaynakları</a><a href="admin/giris.html">Yönetim Paneli</a></div></div>';
    f += "</div></div></div></footer>";
    f += '<a href="#" class="btn btn-lg btn-primary btn-lg-square back-to-top" aria-label="Sayfanın başına dön"><i class="bi bi-arrow-up"></i></a>';
    return f;
  }

  /* ---------------- DERİNLİK ÖLÇER ---------------- */
  function derinlikOlcer() {
    var max = parseInt(body.getAttribute("data-derinlik") || "40", 10);
    var el = document.createElement("div");
    el.className = "derinlik-olcer";
    el.setAttribute("aria-hidden", "true");
    var cetvel = "";
    for (var i = 0; i <= 8; i++) cetvel += '<span style="top:' + (i * 12.5) + '%"></span>';
    el.innerHTML = '<div class="cetvel">' + cetvel + '</div><div class="isaret"></div><div class="deger">0 m</div>';
    body.appendChild(el);
    var isaret = el.querySelector(".isaret"), deger = el.querySelector(".deger");
    var bekliyor = false;
    function guncelle() {
      bekliyor = false;
      var h = document.documentElement.scrollHeight - innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0;
      isaret.style.top = deger.style.top = (p * 100) + "%";
      deger.textContent = Math.round(p * max) + " m";
      var r = el.getBoundingClientRect();
      var alt = document.elementFromPoint(innerWidth - 40, r.top + r.height * p);
      el.classList.toggle("karanlik", !!(alt && alt.closest(".koyu, .sahne, .sayfa-basi, .footer, .dalis-dip, .dalis-yumusakca, .rakam-sahne, .urun-sahne")));
    }
    addEventListener("scroll", function () { if (!bekliyor) { bekliyor = true; requestAnimationFrame(guncelle); } }, { passive: true });
    addEventListener("resize", guncelle);
    guncelle();
  }

  /* ---------------- GÖRÜNÜNCE BELİRME ---------------- */
  function gorunum() {
    var els = document.querySelectorAll(".gorunum");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("gorundu"); }); return; }
    var io = new IntersectionObserver(function (g) {
      g.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("gorundu"); io.unobserve(x.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------------- yerleştir ---------------- */
  var hYer = document.getElementById("kerte-header");
  if (hYer) hYer.outerHTML = header() + "</div>";
  // header() bir container açar; sayfa başlığını aynı kapsayıcıya ekleriz
  var sYer = document.getElementById("kerte-sayfa-basi");
  if (sYer) sYer.outerHTML = sayfaBasi();
  var fYer = document.getElementById("kerte-footer");
  if (fYer) fYer.outerHTML = footer();
  if (A.ad) document.title = document.title.replace("{ad}", A.ad);

  window.KerteYerlesim = { derinlikOlcer: derinlikOlcer, gorunum: gorunum, dalgaSvg: dalgaSvg, PUSULA: PUSULA };
  document.addEventListener("DOMContentLoaded", function () { derinlikOlcer(); gorunum(); });
})();
