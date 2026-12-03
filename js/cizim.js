/*
 * KERTE — çizim motoru
 * ---------------------------------------------------------------
 * 1) Tabak katmanları: menüdeki her tabağın malzemeleri, perspektifte
 *    görülen SVG katmanları olarak koddan üretilir (resim dosyası yok).
 *    Admin panelinden yeni tabak eklendiğinde animasyon otomatik oluşur.
 * 2) Balık illüstrasyonları: balık rehberindeki türlerin yan görünüşü.
 * Tüm çizimler sabit tohumlu rastgele sayılarla üretilir; her yenilemede
 * aynı görünürler.
 */
(function () {
  "use strict";

  var sayac = 0;
  function uid(p) { sayac += 1; return "k" + p + sayac; }

  // Tohumlu rastgele sayı üreteci (mulberry32)
  function rng(tohum) {
    var a = 0;
    for (var i = 0; i < tohum.length; i++) a = (a * 31 + tohum.charCodeAt(i)) | 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function f(n) { return Math.round(n * 10) / 10; }

  // Renk yardımcıları
  function hex2rgb(h) {
    h = h.replace("#", "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function ton(h, oran) { // oran > 0 açar, < 0 koyulaştırır
    var c = hex2rgb(h);
    var r = c.map(function (v) {
      return Math.round(oran >= 0 ? v + (255 - v) * oran : v * (1 + oran));
    });
    return "rgb(" + r.join(",") + ")";
  }

  // Elips içinde rastgele nokta
  function elipsNokta(r, cx, cy, rx, ry) {
    var a = r() * Math.PI * 2, d = Math.sqrt(r());
    return [cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d];
  }

  // Uzunlamasına incelen (tapered) bir eğriyi dolu şekle çevirir
  function incelenSekil(noktalar, genislik) {
    var sol = [], sag = [];
    for (var i = 0; i < noktalar.length; i++) {
      var p = noktalar[i];
      var q = noktalar[Math.min(i + 1, noktalar.length - 1)];
      var o = noktalar[Math.max(i - 1, 0)];
      var dx = q[0] - o[0], dy = q[1] - o[1];
      var l = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / l, ny = dx / l;
      var w = genislik(i / (noktalar.length - 1)) / 2;
      sol.push([p[0] + nx * w, p[1] + ny * w]);
      sag.push([p[0] - nx * w, p[1] - ny * w]);
    }
    var tum = sol.concat(sag.reverse());
    return "M" + tum.map(function (p) { return f(p[0]) + "," + f(p[1]); }).join(" L") + " Z";
  }

  /* =============================================================
   * TABAK KATMANLARI — viewBox 0 0 400 150, merkez (200, 75)
   * ============================================================= */
  var K = {};

  K.tabak = function () {
    var g = uid("t"), s = uid("s"), r = rng("tabak"), o = "";
    o += '<defs><radialGradient id="' + g + '" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#f6f2ea"/><stop offset=".7" stop-color="#e4ddcf"/><stop offset="1" stop-color="#cfc6b5"/></radialGradient>' +
      '<radialGradient id="' + s + '"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>';
    o += '<ellipse cx="200" cy="112" rx="196" ry="30" fill="url(#' + s + ')"/>';
    o += '<ellipse cx="200" cy="93" rx="188" ry="45" fill="#7f5534"/>';
    o += '<ellipse cx="200" cy="86" rx="188" ry="44" fill="url(#' + g + ')"/>';
    o += '<ellipse cx="200" cy="86" rx="181" ry="40.5" fill="none" stroke="#a87444" stroke-width="2.2" opacity=".55"/>';
    o += '<ellipse cx="200" cy="90" rx="132" ry="27" fill="#ded6c7" opacity=".85"/>';
    o += '<ellipse cx="200" cy="88" rx="132" ry="27" fill="none" stroke="#cfc5b3" stroke-width="1.4"/>';
    for (var i = 0; i < 90; i++) {
      var p = elipsNokta(r, 200, 86, 180, 40);
      o += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(0.5 + r() * 1.1) + '" fill="#6d5c4a" opacity="' + f(0.15 + r() * 0.3) + '"/>';
    }
    return o;
  };

  K.biftek = function (k, r) {
    var renk = k.renk || "#efe3d6", g = uid("b"), o = "";
    o += '<defs><radialGradient id="' + g + '" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="' + ton(renk, 0.25) + '"/><stop offset="1" stop-color="' + ton(renk, -0.12) + '"/></radialGradient></defs>';
    // deri bandı
    o += '<ellipse cx="200" cy="88" rx="118" ry="33" fill="#3f4a4f"/>';
    o += '<rect x="82" y="74" width="236" height="14" fill="#4d5a5f"/>';
    for (var i = 0; i < 26; i++) {
      var x = 90 + i * 8.8;
      o += '<path d="M' + f(x) + ',78 q4,5 8,0" fill="none" stroke="#7d8a8f" stroke-width="1" opacity=".55"/>';
    }
    // üst yüz (karın boşluğu çentikli)
    o += '<path d="M82,74 A118,33 0 1 1 318,74 A118,33 0 0 1 230,104 Q212,88 196,105 A118,33 0 0 1 82,74 Z" fill="url(#' + g + ')"/>';
    o += '<ellipse cx="200" cy="72" rx="86" ry="22" fill="none" stroke="' + ton(renk, -0.18) + '" stroke-width="1.3" opacity=".7"/>';
    o += '<ellipse cx="200" cy="72" rx="52" ry="13" fill="none" stroke="' + ton(renk, -0.18) + '" stroke-width="1.2" opacity=".6"/>';
    o += '<ellipse cx="200" cy="72" rx="9" ry="5" fill="' + ton(renk, 0.35) + '" stroke="' + ton(renk, -0.3) + '" stroke-width="1.4"/>';
    return o;
  };

  K.pane = function (k, r) {
    var g = uid("p"), o = "";
    o += '<defs><radialGradient id="' + g + '" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#e9b25a"/><stop offset=".75" stop-color="#cc8a37"/><stop offset="1" stop-color="#a5651f"/></radialGradient></defs>';
    o += '<ellipse cx="200" cy="90" rx="122" ry="34" fill="#8a5420"/>';
    o += '<rect x="78" y="74" width="244" height="16" fill="#9a5f24"/>';
    o += '<path d="M78,74 A122,34 0 1 1 322,74 A122,34 0 0 1 232,106 Q212,90 194,107 A122,34 0 0 1 78,74 Z" fill="url(#' + g + ')"/>';
    for (var i = 0; i < 170; i++) {
      var p = elipsNokta(r, 200, 76, 118, 32);
      var c = r() < 0.5 ? "#f3c977" : "#9b5a1c";
      o += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(0.7 + r() * 1.5) + '" fill="' + c + '" opacity="' + f(0.45 + r() * 0.5) + '"/>';
    }
    return o;
  };

  K.dilim = function (k, r) {
    var renk = k.renk || "#f1d9cf", o = "", g = uid("d");
    o += '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + ton(renk, 0.3) + '"/><stop offset="1" stop-color="' + ton(renk, -0.15) + '"/></linearGradient></defs>';
    var acilar = [-34, -17, 0, 17, 34];
    acilar.forEach(function (a, i) {
      var cx = 200 + (i - 2) * 30, cy = 76 + Math.abs(i - 2) * 3;
      o += '<g transform="translate(' + cx + ',' + cy + ') rotate(' + a + ') scale(1,.42)">';
      o += '<ellipse rx="70" ry="38" fill="url(#' + g + ')" stroke="' + ton(renk, -0.25) + '" stroke-width="2" opacity=".96"/>';
      o += '<path d="M-52,-6 Q0,-30 52,-6" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/>';
      o += '<path d="M-40,12 Q0,-4 40,12" fill="none" stroke="' + ton(renk, -0.2) + '" stroke-width="2" opacity=".45"/>';
      o += '</g>';
    });
    return o;
  };

  function balikGovde(l, h, cx, cy) {
    var x0 = cx - l / 2;
    return "M" + x0 + "," + cy +
      " C" + f(x0 + l * 0.14) + "," + f(cy - h * 0.62) + " " + f(x0 + l * 0.55) + "," + f(cy - h * 0.66) + " " + f(x0 + l * 0.8) + "," + f(cy - h * 0.2) +
      " L" + f(x0 + l * 0.86) + "," + f(cy - h * 0.09) +
      " L" + f(x0 + l * 1.0) + "," + f(cy - h * 0.58) +
      " L" + f(x0 + l * 0.93) + "," + cy +
      " L" + f(x0 + l * 1.0) + "," + f(cy + h * 0.58) +
      " L" + f(x0 + l * 0.86) + "," + f(cy + h * 0.09) +
      " C" + f(x0 + l * 0.6) + "," + f(cy + h * 0.58) + " " + f(x0 + l * 0.2) + "," + f(cy + h * 0.52) + " " + x0 + "," + cy + " Z";
  }

  K.butunbalik = function (k, r) {
    var renk = k.renk || "#6f8a9a", g = uid("f"), o = "", l = 300, h = 74, cx = 200, cy = 74;
    o += '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + ton(renk, -0.35) + '"/><stop offset=".55" stop-color="' + ton(renk, 0.15) + '"/><stop offset="1" stop-color="#e9ece8"/></linearGradient></defs>';
    o += '<g transform="translate(0,' + f(cy * 0.28) + ') scale(1,.72)">';
    o += '<path d="' + balikGovde(l, h, cx, cy) + '" fill="url(#' + g + ')" stroke="' + ton(renk, -0.5) + '" stroke-width="1.5"/>';
    // sırt yüzgeci
    o += '<path d="M' + (cx - 30) + ',' + f(cy - h * 0.58) + ' q30,-22 70,-6 l-8,10 Z" fill="' + ton(renk, -0.3) + '" opacity=".85"/>';
    // ızgara izleri
    for (var i = 0; i < 6; i++) {
      var x = cx - 95 + i * 34;
      o += '<path d="M' + x + ',' + f(cy - h * 0.5) + ' l24,' + f(h) + '" stroke="#2a1a10" stroke-width="5" stroke-linecap="round" opacity=".42"/>';
    }
    // solungaç, göz
    o += '<path d="M' + (cx - 108) + ',' + f(cy - h * 0.42) + ' q14,' + f(h * 0.42) + ' 0,' + f(h * 0.84) + '" fill="none" stroke="' + ton(renk, -0.55) + '" stroke-width="2"/>';
    o += '<circle cx="' + (cx - 128) + '" cy="' + f(cy - h * 0.12) + '" r="7" fill="#f4f1e6" stroke="#222" stroke-width="1"/><circle cx="' + (cx - 127) + '" cy="' + f(cy - h * 0.12) + '" r="3.4" fill="#111"/>';
    o += '</g>';
    return o;
  };

  K.kabuk = function (k, r) {
    var g = uid("kb"), o = "", l = 310, h = 96, cx = 200, cy = 72;
    o += '<defs><radialGradient id="' + g + '" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#fbfaf6"/><stop offset=".7" stop-color="#e6e2d8"/><stop offset="1" stop-color="#c9c2b2"/></radialGradient></defs>';
    o += '<g transform="translate(0,' + f(cy * 0.3) + ') scale(1,.7)">';
    var x0 = cx - l / 2;
    o += '<path d="M' + x0 + ',' + cy + ' C' + f(x0 + 40) + ',' + (cy - h * 0.7) + ' ' + f(x0 + l - 40) + ',' + (cy - h * 0.7) + ' ' + f(x0 + l) + ',' + cy + ' C' + f(x0 + l - 40) + ',' + (cy + h * 0.7) + ' ' + f(x0 + 40) + ',' + (cy + h * 0.7) + ' ' + x0 + ',' + cy + ' Z" fill="url(#' + g + ')" stroke="#b9b09c" stroke-width="1.5"/>';
    o += '<path d="M' + (cx - 40) + ',' + (cy - 30) + ' l14,12 l-6,10 l18,9 l-4,14 l12,8" fill="none" stroke="#8f8673" stroke-width="2" stroke-linejoin="round"/>';
    o += '</g>';
    for (var i = 0; i < 140; i++) {
      var p = elipsNokta(r, 200, 74, 140, 28);
      o += '<rect x="' + f(p[0]) + '" y="' + f(p[1]) + '" width="' + f(1 + r() * 2) + '" height="' + f(1 + r() * 2) + '" fill="' + (r() < 0.6 ? "#ffffff" : "#a59c8a") + '" opacity=".8" transform="rotate(' + f(r() * 90) + ' ' + f(p[0]) + ' ' + f(p[1]) + ')"/>';
    }
    return o;
  };

  K.kucukbalik = function (k, r) {
    var renk = k.renk || "#c98f3a", o = "", g = uid("kf");
    o += '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + ton(renk, -0.25) + '"/><stop offset="1" stop-color="' + ton(renk, 0.35) + '"/></linearGradient></defs>';
    var n = 7;
    for (var i = 0; i < n; i++) {
      var a = -48 + (96 / (n - 1)) * i;
      o += '<g transform="translate(200,118) rotate(' + f(a) + ') translate(0,-62) rotate(-90) scale(1,.55)">';
      o += '<path d="' + balikGovde(118, 30, 0, 0) + '" fill="url(#' + g + ')" stroke="' + ton(renk, -0.45) + '" stroke-width="1.2"/>';
      for (var j = 0; j < 14; j++) {
        o += '<circle cx="' + f(-50 + r() * 92) + '" cy="' + f(-8 + r() * 16) + '" r="' + f(0.8 + r() * 1.4) + '" fill="' + ton(renk, -0.35) + '" opacity=".55"/>';
      }
      o += '<circle cx="-48" cy="-3" r="2.6" fill="#1b1b1b"/>';
      o += '</g>';
    }
    return o;
  };

  K.ahtapot = function (k, r) {
    var g = uid("a"), o = "", pts = [];
    o += '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5e2232"/><stop offset=".5" stop-color="#9c3f45"/><stop offset="1" stop-color="#c86a4e"/></linearGradient></defs>';
    for (var i = 0; i <= 80; i++) {
      var t = i / 80, th = -0.4 + t * Math.PI * 2.5, rr = 118 * Math.pow(1 - t, 0.85) + 6;
      pts.push([200 + Math.cos(th) * rr, 78 + Math.sin(th) * rr * 0.36]);
    }
    var gen = function (t) { return 34 * (1 - t) + 3; };
    o += '<path d="' + incelenSekil(pts, gen) + '" fill="url(#' + g + ')" stroke="#3d1520" stroke-width="1.2"/>';
    for (i = 2; i < 70; i += 3) {
      var p = pts[i], q = pts[i + 1], t2 = i / 80;
      var dx = q[0] - p[0], dy = q[1] - p[1], l = Math.sqrt(dx * dx + dy * dy) || 1;
      var w = gen(t2) * 0.32;
      o += '<ellipse cx="' + f(p[0] + (-dy / l) * w) + '" cy="' + f(p[1] + (dx / l) * w) + '" rx="' + f(gen(t2) * 0.17) + '" ry="' + f(gen(t2) * 0.11) + '" fill="#f1cdb9" stroke="#9c5a4a" stroke-width=".8"/>';
    }
    for (i = 0; i < 40; i++) {
      var pp = pts[Math.floor(r() * 60)];
      o += '<circle cx="' + f(pp[0] + (r() - 0.5) * 14) + '" cy="' + f(pp[1] + (r() - 0.5) * 6) + '" r="' + f(1 + r() * 2.4) + '" fill="#1d0b0b" opacity="' + f(0.25 + r() * 0.35) + '"/>';
    }
    return o;
  };

  K.halka = function (k, r) {
    var renk = k.renk || "#9b4a7a", o = "", kalin = /a|e/i.test(k.etiket || "") && hex2rgb(renk)[0] > 180;
    for (var i = 0; i < 8; i++) {
      var p = elipsNokta(r, 200, 74, 108, 24);
      var rx = 20 + r() * 12;
      o += '<g transform="rotate(' + f(-25 + r() * 50) + ' ' + f(p[0]) + ' ' + f(p[1]) + ')">';
      o += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1] + 2) + '" rx="' + f(rx) + '" ry="' + f(rx * 0.38) + '" fill="none" stroke="' + ton(renk, -0.4) + '" stroke-width="' + (kalin ? 9 : 6) + '" opacity=".5"/>';
      o += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(rx) + '" ry="' + f(rx * 0.38) + '" fill="none" stroke="' + renk + '" stroke-width="' + (kalin ? 8 : 5) + '"/>';
      o += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1] - 1) + '" rx="' + f(rx) + '" ry="' + f(rx * 0.38) + '" fill="none" stroke="' + ton(renk, 0.5) + '" stroke-width="1.4" opacity=".8"/>';
      o += '</g>';
    }
    return o;
  };

  K.karides = function (k, r) {
    var o = "", g = uid("kr");
    o += '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6a27a"/><stop offset="1" stop-color="#d4593a"/></linearGradient></defs>';
    var n = 7;
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 + 0.3;
      var cx = 200 + Math.cos(a) * 88, cy = 76 + Math.sin(a) * 26;
      var pts = [];
      for (var j = 0; j <= 30; j++) {
        var t = j / 30, th = a + Math.PI * 0.6 + t * Math.PI * 1.25, rr = 30 - t * 10;
        pts.push([cx + Math.cos(th) * rr, cy + Math.sin(th) * rr * 0.5]);
      }
      o += '<path d="' + incelenSekil(pts, function (t) { return 18 * (1 - t * 0.7); }) + '" fill="url(#' + g + ')" stroke="#a8432a" stroke-width="1"/>';
      for (j = 4; j < 28; j += 5) {
        o += '<circle cx="' + f(pts[j][0]) + '" cy="' + f(pts[j][1]) + '" r="' + f(7 * (1 - j / 40)) + '" fill="none" stroke="#fbd3bd" stroke-width="1" opacity=".55"/>';
      }
      var e = pts[30];
      o += '<path d="M' + f(e[0]) + ',' + f(e[1]) + ' l-7,-6 l3,8 l-6,4 Z" fill="#c4452c"/>';
    }
    return o;
  };

  K.salata = function (k, r) {
    var o = "", i, p;
    for (i = 0; i < 14; i++) {
      p = elipsNokta(r, 200, 76, 112, 26);
      var yesil = ["#3f7a3a", "#4f8f45", "#2f6a34", "#5d9a48"][Math.floor(r() * 4)];
      o += '<path d="M' + f(p[0] - 26) + ',' + f(p[1]) + ' l8,-6 l4,4 l6,-9 l5,6 l7,-8 l4,8 l8,-4 l-2,8 l6,2 Q' + f(p[0]) + ',' + f(p[1] + 12) + ' ' + f(p[0] - 26) + ',' + f(p[1]) + ' Z" fill="' + yesil + '" transform="rotate(' + f(-30 + r() * 60) + ' ' + f(p[0]) + ' ' + f(p[1]) + ')"/>';
    }
    for (i = 0; i < 4; i++) { // domates
      p = elipsNokta(r, 200, 72, 90, 18);
      o += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="19" ry="9" fill="#c8312a"/><ellipse cx="' + f(p[0]) + '" cy="' + f(p[1] - 1) + '" rx="14" ry="6" fill="#e2574a"/>';
      for (var s = 0; s < 4; s++) o += '<ellipse cx="' + f(p[0] - 8 + s * 5) + '" cy="' + f(p[1] - 1) + '" rx="1.6" ry="1" fill="#f6dc8a"/>';
    }
    for (i = 0; i < 4; i++) { // salatalık
      p = elipsNokta(r, 200, 72, 95, 18);
      o += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="17" ry="8" fill="#3d7a35"/><ellipse cx="' + f(p[0]) + '" cy="' + f(p[1] - 1) + '" rx="14" ry="6" fill="#d6e8b8"/><ellipse cx="' + f(p[0]) + '" cy="' + f(p[1] - 1) + '" rx="6" ry="2.6" fill="#b9d48f"/>';
    }
    for (i = 0; i < 4; i++) { // soğan
      p = elipsNokta(r, 200, 70, 90, 18);
      o += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="16" ry="6.5" fill="none" stroke="#8d3d72" stroke-width="3.4"/><ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="12" ry="4.6" fill="none" stroke="#f0e4ee" stroke-width="1.4"/>';
    }
    return o;
  };

  // Yeşillikler: tabağa serilmiş yaprak salkımları (perspektifte yassı)
  K.ot = function (k, r) {
    var renk = k.renk || "#4f7f45", o = "", et = (k.etiket || "").toLowerCase();
    var buyuk = /defne|biberiye/.test(et), ince = /dereotu|biberiye/.test(et);
    var salkim = buyuk ? 6 : 9;
    for (var i = 0; i < salkim; i++) {
      var p = elipsNokta(r, 200, 76, 112, 22);
      var a = r() * Math.PI * 2;
      var sapUz = buyuk ? 34 + r() * 14 : 16 + r() * 10;
      var sx = p[0] + Math.cos(a) * sapUz, sy = p[1] + Math.sin(a) * sapUz * 0.35;
      o += '<path d="M' + f(p[0]) + ',' + f(p[1]) + ' Q' + f((p[0] + sx) / 2 + 4) + ',' + f((p[1] + sy) / 2 - 3) + ' ' + f(sx) + ',' + f(sy) + '" fill="none" stroke="' + ton(renk, -0.35) + '" stroke-width="' + (buyuk ? 1.8 : 1.3) + '" stroke-linecap="round"/>';
      var yaprak = buyuk ? 1 : (ince ? 7 : 5);
      for (var j = 0; j < yaprak; j++) {
        var b = r() * Math.PI * 2, d = buyuk ? 0 : 3 + r() * 7;
        var lx = sx + Math.cos(b) * d, ly = sy + Math.sin(b) * d * 0.45;
        var rx = buyuk ? 24 + r() * 8 : (ince ? 7 + r() * 3 : 6 + r() * 3);
        var ry = buyuk ? 6.5 : (ince ? 1.4 : 3.2 + r() * 1.5);
        var donus = buyuk ? (a * 180 / Math.PI) : r() * 180;
        var c = ton(renk, (r() - 0.4) * 0.35);
        o += '<ellipse cx="' + f(lx) + '" cy="' + f(ly) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + c + '" transform="rotate(' + f(donus) + ' ' + f(lx) + ' ' + f(ly) + ') scale(1 1)"/>';
        if (buyuk) o += '<line x1="' + f(lx - rx * 0.85) + '" y1="' + f(ly) + '" x2="' + f(lx + rx * 0.85) + '" y2="' + f(ly) + '" stroke="' + ton(renk, 0.35) + '" stroke-width=".9" transform="rotate(' + f(donus) + ' ' + f(lx) + ' ' + f(ly) + ')"/>';
        else if (!ince) o += '<ellipse cx="' + f(lx - 1) + '" cy="' + f(ly - 1) + '" rx="' + f(rx * 0.45) + '" ry="' + f(ry * 0.4) + '" fill="#fff" opacity=".18" transform="rotate(' + f(donus) + ' ' + f(lx) + ' ' + f(ly) + ')"/>';
      }
    }
    return o;
  };

  K.limon = function () {
    var o = "";
    [[146, 80, -14], [254, 76, 18]].forEach(function (d) {
      o += '<g transform="translate(' + d[0] + ',' + d[1] + ') rotate(' + d[2] + ') scale(1,.62)">';
      o += '<path d="M-48,0 A48,40 0 0 1 48,0 Z" fill="#e9b81f"/>';
      o += '<path d="M-43,0 A43,35 0 0 1 43,0 Z" fill="#fbf3d2"/>';
      o += '<path d="M-39,0 A39,31 0 0 1 39,0 Z" fill="#f6d955"/>';
      for (var i = 1; i < 6; i++) {
        var a = Math.PI + (Math.PI / 6) * i;
        o += '<line x1="0" y1="0" x2="' + f(Math.cos(a) * 38) + '" y2="' + f(Math.sin(a) * 30) + '" stroke="#fbf3d2" stroke-width="1.6"/>';
      }
      o += '<rect x="-48" y="0" width="96" height="9" fill="#d9a514"/>';
      o += '</g>';
    });
    return o;
  };

  K.tane = function (k, r) {
    var renk = k.renk || "#c9a24a", o = "";
    for (var i = 0; i < 70; i++) {
      var p = elipsNokta(r, 200, 78, 130, 30);
      var rr = 1.6 + r() * 3.4;
      o += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(rr) + '" ry="' + f(rr * 0.7) + '" fill="' + ton(renk, (r() - 0.5) * 0.5) + '" transform="rotate(' + f(r() * 180) + ' ' + f(p[0]) + ' ' + f(p[1]) + ')"/>';
    }
    return o;
  };

  K.sos = function (k, r) {
    var renk = k.renk || "#c9b54a", o = "", g = uid("so"), pts = [];
    o += '<defs><radialGradient id="' + g + '" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="' + ton(renk, 0.4) + '"/><stop offset=".6" stop-color="' + renk + '"/><stop offset="1" stop-color="' + ton(renk, -0.2) + '"/></radialGradient></defs>';
    for (var i = 0; i < 14; i++) {
      var a = (i / 14) * Math.PI * 2, d = 0.82 + r() * 0.22;
      pts.push([200 + Math.cos(a) * 128 * d, 80 + Math.sin(a) * 32 * d]);
    }
    var yol = "M" + f((pts[0][0] + pts[13][0]) / 2) + "," + f((pts[0][1] + pts[13][1]) / 2);
    for (i = 0; i < 14; i++) {
      var p = pts[i], q = pts[(i + 1) % 14];
      yol += " Q" + f(p[0]) + "," + f(p[1]) + " " + f((p[0] + q[0]) / 2) + "," + f((p[1] + q[1]) / 2);
    }
    o += '<path d="' + yol + ' Z" fill="url(#' + g + ')" opacity=".93"/>';
    o += '<ellipse cx="160" cy="72" rx="40" ry="6" fill="#fff" opacity=".22"/>';
    for (i = 0; i < 4; i++) {
      var pp = elipsNokta(r, 200, 80, 150, 36);
      o += '<ellipse cx="' + f(pp[0]) + '" cy="' + f(pp[1]) + '" rx="' + f(3 + r() * 4) + '" ry="' + f(2 + r() * 2) + '" fill="' + renk + '" opacity=".8"/>';
    }
    return o;
  };

  K.pure = function (k, r) {
    var renk = k.renk || "#e6cf6e", o = "", g = uid("pu");
    o += '<defs><radialGradient id="' + g + '" cx="40%" cy="25%" r="80%"><stop offset="0" stop-color="' + ton(renk, 0.35) + '"/><stop offset="1" stop-color="' + ton(renk, -0.18) + '"/></radialGradient></defs>';
    o += '<ellipse cx="200" cy="92" rx="118" ry="28" fill="' + ton(renk, -0.3) + '"/>';
    o += '<path d="M82,90 C92,40 308,40 318,90 Q200,124 82,90 Z" fill="url(#' + g + ')"/>';
    o += '<path d="M120,74 Q200,48 280,74" fill="none" stroke="' + ton(renk, -0.22) + '" stroke-width="3" opacity=".6"/>';
    o += '<path d="M140,86 Q205,66 262,84" fill="none" stroke="' + ton(renk, 0.4) + '" stroke-width="2.4" opacity=".7"/>';
    return o;
  };

  K.kup = function (k, r) {
    var renk = k.renk || "#c94a3a", o = "";
    var kupler = [];
    for (var i = 0; i < 16; i++) kupler.push(elipsNokta(r, 200, 76, 112, 26));
    kupler.sort(function (a, b) { return a[1] - b[1]; });
    kupler.forEach(function (p) {
      var s = 9 + r() * 7, x = p[0], y = p[1];
      o += '<path d="M' + f(x) + ',' + f(y - s * 0.5) + ' l' + f(s) + ',' + f(s * 0.3) + ' l' + f(-s) + ',' + f(s * 0.3) + ' l' + f(-s) + ',' + f(-s * 0.3) + ' Z" fill="' + ton(renk, 0.25) + '"/>';
      o += '<path d="M' + f(x - s) + ',' + f(y - s * 0.2) + ' l' + f(s) + ',' + f(s * 0.3) + ' v' + f(s * 0.8) + ' l' + f(-s) + ',' + f(-s * 0.3) + ' Z" fill="' + renk + '"/>';
      o += '<path d="M' + f(x) + ',' + f(y + s * 0.1) + ' l' + f(s) + ',' + f(-s * 0.3) + ' v' + f(s * 0.8) + ' l' + f(-s) + ',' + f(s * 0.3) + ' Z" fill="' + ton(renk, -0.25) + '"/>';
    });
    return o;
  };

  K.krema = function (k, r) {
    var renk = k.renk || "#f6f0e0", o = "", g = uid("kr");
    o += '<defs><radialGradient id="' + g + '" cx="40%" cy="30%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="' + ton(renk, -0.12) + '"/></radialGradient></defs>';
    o += '<ellipse cx="200" cy="96" rx="62" ry="12" fill="#000" opacity=".12"/>';
    o += '<path d="M140,86 C140,44 260,44 262,84 C264,104 140,106 140,86 Z" fill="url(#' + g + ')"/>';
    o += '<path d="M162,66 Q200,48 240,62" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>';
    o += '<path d="M156,84 Q205,74 250,86" fill="none" stroke="' + ton(renk, -0.15) + '" stroke-width="2" opacity=".6"/>';
    return o;
  };

  K.cubuk = function (k, r) {
    var renk = k.renk || "#4f8a4a", o = "";
    for (var i = 0; i < 34; i++) {
      var p = elipsNokta(r, 200, 78, 120, 28), a = r() * Math.PI, l = 18 + r() * 22;
      var x2 = p[0] + Math.cos(a) * l, y2 = p[1] + Math.sin(a) * l * 0.4;
      var c = ton(renk, (r() - 0.5) * 0.4);
      o += '<line x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>';
      o += '<circle cx="' + f((p[0] + x2) / 2) + '" cy="' + f((p[1] + y2) / 2) + '" r="2.6" fill="' + ton(renk, -0.3) + '"/>';
    }
    return o;
  };

  K.yarim = function (k, r) {
    var renk = k.renk || "#b8432f", o = "", g = uid("y");
    o += '<defs><radialGradient id="' + g + '" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="' + ton(renk, 0.3) + '"/><stop offset="1" stop-color="' + ton(renk, -0.35) + '"/></radialGradient></defs>';
    o += '<ellipse cx="200" cy="88" rx="84" ry="30" fill="' + ton(renk, -0.45) + '"/>';
    o += '<ellipse cx="200" cy="80" rx="82" ry="30" fill="url(#' + g + ')"/>';
    o += '<path d="M200,64 l9,9 l12,2 l-9,8 l3,12 l-15,-6 l-15,6 l3,-12 l-9,-8 l12,-2 Z" fill="' + ton(renk, -0.45) + '" opacity=".85"/>';
    o += '<ellipse cx="170" cy="70" rx="30" ry="6" fill="#fff" opacity=".28"/>';
    return o;
  };

  /* =============================================================
   * TABAK BİLEŞENİ
   * ============================================================= */
  function katmanSvg(k, tohum) {
    var ciz = K[k.tip] || K.tane;
    return '<svg viewBox="0 0 400 150" aria-hidden="true" focusable="false">' + ciz(k, rng(tohum)) + "</svg>";
  }

  /**
   * Tabak HTML'i üretir.
   * secenek: { etiketler: true|false, boyut: "kucuk"|"orta"|"buyuk", baslik }
   * Davranış (aç/kapa, hover) js/tabak.js tarafından bağlanır.
   */
  function tabakHtml(urun, secenek) {
    secenek = secenek || {};
    var kat = (urun.katmanlar || []).slice().reverse(); // alttan üste
    var n = kat.length;
    // açık hâlde katmanlar arası boşluk (cqw): kap yüksekliği 108cqw, katman ~32cqw
    var ara = Math.max(6, Math.min(15, (60 - 2.4 * (n - 1)) / Math.max(n - 1, 1)));
    var o = '<div class="tabak tabak-' + (secenek.boyut || "orta") + (secenek.etiketler === false ? " etiketsiz" : "") + '" data-tabak style="--n:' + n + ";--ara:" + ara.toFixed(2) + '">';
    o += '<div class="tabak-sahne">';
    o += '<div class="tabak-zemin">' + '<svg viewBox="0 0 400 150" aria-hidden="true" focusable="false">' + K.tabak() + "</svg></div>";
    kat.forEach(function (k, i) {
      var yon = i % 2 === 0 ? "sag" : "sol";
      o += '<div class="katman" style="--i:' + i + ";--g:" + (n - 1 - i) + '">' + katmanSvg(k, (urun.id || "x") + i + k.tip) + "</div>";
      if (secenek.etiketler !== false) {
        o += '<div class="katman-etiket ' + yon + '" style="--i:' + i + ";--g:" + (n - 1 - i) + '"><span class="cizgi" aria-hidden="true"></span><span class="yazi"><strong>' +
          esc(k.etiket) + "</strong>" + (k.not ? "<small>" + esc(k.not) + "</small>" : "") + "</span></div>";
      }
    });
    o += '<div class="kirintilar" aria-hidden="true">' + new Array(9).join("<i></i>") + "</div>";
    o += "</div>";
    // Ekran okuyucular için malzeme listesi
    o += '<ul class="visually-hidden">' + (urun.katmanlar || []).map(function (k) {
      return "<li>" + esc(k.etiket) + (k.not ? ", " + esc(k.not) : "") + "</li>";
    }).join("") + "</ul>";
    o += "</div>";
    return o;
  }

  /**
   * Gerçek fotoğraflı tabak: üzerine gelince (ya da .acik olunca) malzemeler
   * fotoğrafın üstünde alttan üste doğru tek tek dizilir.
   * katmanlar dizisi üstten alta yazılır; ilk eleman en üstte durur.
   */
  function fotoTabakHtml(urun, secenek) {
    secenek = secenek || {};
    var kat = urun.katmanlar || [];
    var n = kat.length;
    var fotoAd = secenek.foto || (urun.foto && urun.foto[0]);
    var V = window.Veri;
    var src = fotoAd ? (V ? V.foto(fotoAd, secenek.boyut !== "buyuk") : fotoAd) : "";
    var o = '<div class="foto-tabak ft-' + (secenek.boyut || "orta") + (secenek.etiketler === false ? " etiketsiz" : "") + '" data-tabak style="--n:' + n + '">';
    o += '<div class="ft-gorsel">' + (src ? '<img src="' + esc(src) + '" alt="' + esc(urun.ad || "") + '"' + (secenek.boyut === "buyuk" ? "" : ' loading="lazy"') + ">" : '<span class="ft-bos" aria-hidden="true"></span>') + "</div>";
    if (secenek.etiketler !== false && n) {
      o += '<div class="ft-yigin" aria-hidden="true">';
      kat.forEach(function (k, i) {
        o += '<span class="ft-malzeme" style="--i:' + i + ";--g:" + (n - 1 - i) + '"><i style="background:' + esc(k.renk || "#E0A93B") + '"></i><b>' + esc(k.etiket) + "</b>" +
          (k.not ? "<small>" + esc(k.not) + "</small>" : "") + "</span>";
      });
      o += "</div>";
    }
    o += '<ul class="visually-hidden">' + kat.map(function (k) { return "<li>" + esc(k.etiket) + (k.not ? ", " + esc(k.not) : "") + "</li>"; }).join("") + "</ul>";
    return o + "</div>";
  }

  /** Balığın gerçek fotoğrafı; fotoğraf yoksa çizime döner */
  function balikGorsel(b, kucuk) {
    if (b && b.foto) {
      var src = window.Veri ? window.Veri.foto(b.foto, kucuk !== false) : b.foto;
      return '<span class="balik-foto"><img src="' + esc(src) + '" alt="' + esc(b.ad || "") + ' fotoğrafı" loading="lazy"></span>';
    }
    return balikSvg(b);
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* =============================================================
   * BALIK İLLÜSTRASYONU — viewBox 0 0 320 140
   * ============================================================= */
  var SEKIL = { ince: [270, 48], uzun: [270, 70], dolgun: [250, 104], kisa: [230, 78] };

  function balikSvg(b) {
    var renk = b.renk || "#7d97a6", g = uid("bl"), o = "";
    var cx = 160, cy = 70;
    o += '<svg viewBox="0 0 320 140" class="balik-cizim" role="img" aria-label="' + esc(b.ad) + ' çizimi"><defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + ton(renk, -0.4) + '"/><stop offset=".5" stop-color="' + ton(renk, 0.1) + '"/><stop offset="1" stop-color="#f4f8f7"/></linearGradient></defs>';

    if (b.sekil === "yassi") {
      var uzun = b.id === "dil";
      var rx = uzun ? 130 : 105, ry = uzun ? 42 : 58;
      o += '<ellipse cx="' + (cx - 10) + '" cy="' + cy + '" rx="' + (rx + 8) + '" ry="' + (ry + 8) + '" fill="' + ton(renk, -0.25) + '" opacity=".55"/>';
      o += '<ellipse cx="' + (cx - 10) + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + g + ')" stroke="' + ton(renk, -0.5) + '" stroke-width="1.4"/>';
      o += '<path d="M' + (cx - 10 + rx) + ',' + cy + ' l26,-20 l6,20 l-6,20 Z" fill="' + ton(renk, -0.2) + '"/>';
      var r = rng(b.id);
      for (var i = 0; i < (uzun ? 10 : 26); i++) {
        var p = elipsNokta(r, cx - 10, cy, rx * 0.8, ry * 0.75);
        o += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(uzun ? 2 : 2.5 + r() * 2) + '" fill="' + ton(renk, -0.45) + '" opacity=".55"/>';
      }
      o += '<circle cx="' + (cx - rx + 26) + '" cy="' + (cy - 14) + '" r="5" fill="#f4f1e6" stroke="#222"/><circle cx="' + (cx - rx + 26) + '" cy="' + (cy - 14) + '" r="2.4" fill="#111"/>';
      o += '<circle cx="' + (cx - rx + 38) + '" cy="' + (cy - 22) + '" r="5" fill="#f4f1e6" stroke="#222"/><circle cx="' + (cx - rx + 38) + '" cy="' + (cy - 22) + '" r="2.4" fill="#111"/>';
      return o + "</svg>";
    }
    if (b.sekil === "ahtapot") {
      var gg = uid("ah");
      o = o.replace("</defs>", '<radialGradient id="' + gg + '" cx="40%" cy="30%" r="70%"><stop offset="0" stop-color="' + ton(renk, 0.3) + '"/><stop offset="1" stop-color="' + ton(renk, -0.35) + '"/></radialGradient></defs>');
      for (var t = 0; t < 8; t++) {
        var pts = [], yon = t < 4 ? -1 : 1, bas = 96 + (t % 4) * 16;
        for (var j = 0; j <= 40; j++) {
          var u = j / 40;
          var x = bas + yon * u * (60 + (t % 4) * 18) + Math.sin(u * 6 + t) * 8;
          var yy = 74 + u * 50 - Math.pow(u, 3) * 40 * ((t % 2) ? 1 : -0.4);
          pts.push([x + (t < 4 ? 0 : 40), yy]);
        }
        o += '<path d="' + incelenSekil(pts, function (u) { return 16 * (1 - u) + 2; }) + '" fill="url(#' + gg + ')" stroke="' + ton(renk, -0.5) + '" stroke-width="1"/>';
      }
      o += '<ellipse cx="150" cy="48" rx="46" ry="38" fill="url(#' + gg + ')" stroke="' + ton(renk, -0.5) + '" stroke-width="1.2"/>';
      o += '<circle cx="134" cy="66" r="5" fill="#f4e7c8" stroke="#222"/><circle cx="134" cy="66" r="2.2" fill="#111"/>';
      o += '<circle cx="166" cy="66" r="5" fill="#f4e7c8" stroke="#222"/><circle cx="166" cy="66" r="2.2" fill="#111"/>';
      return o + "</svg>";
    }
    if (b.sekil === "kalamar") {
      o += '<path d="M40,70 C70,46 190,48 230,62 L262,40 L258,70 L262,100 L230,78 C190,92 70,94 40,70 Z" fill="url(#' + g + ')" stroke="' + ton(renk, -0.5) + '" stroke-width="1.3"/>';
      var rr = rng(b.id);
      for (var m = 0; m < 30; m++) {
        o += '<circle cx="' + f(70 + rr() * 150) + '" cy="' + f(58 + rr() * 24) + '" r="' + f(1 + rr() * 2) + '" fill="' + ton(renk, -0.5) + '" opacity=".5"/>';
      }
      for (m = 0; m < 6; m++) {
        o += '<path d="M42,' + (64 + m * 2.4) + ' q-14,' + (-10 + m * 4) + ' -32,' + (-8 + m * 4) + '" fill="none" stroke="' + ton(renk, -0.25) + '" stroke-width="3" stroke-linecap="round"/>';
      }
      o += '<circle cx="58" cy="66" r="6" fill="#f4f1e6" stroke="#222"/><circle cx="58" cy="66" r="3" fill="#111"/>';
      return o + "</svg>";
    }

    var s = SEKIL[b.sekil] || SEKIL.uzun, l = s[0], h = s[1];
    // yüzgeçler
    o += '<path d="M' + f(cx - l * 0.05) + ',' + f(cy - h * 0.6) + ' q' + f(l * 0.12) + ',' + f(-h * 0.45) + ' ' + f(l * 0.24) + ',' + f(-h * 0.02) + ' Z" fill="' + ton(renk, -0.3) + '" opacity=".9"/>';
    o += '<path d="M' + f(cx + l * 0.05) + ',' + f(cy + h * 0.5) + ' q' + f(l * 0.08) + ',' + f(h * 0.3) + ' ' + f(l * 0.18) + ',' + f(-h * 0.06) + ' Z" fill="' + ton(renk, -0.15) + '" opacity=".85"/>';
    o += '<path d="' + balikGovde(l, h, cx, cy) + '" fill="url(#' + g + ')" stroke="' + ton(renk, -0.55) + '" stroke-width="1.3"/>';
    // türe özgü desenler
    if (b.id === "palamut") {
      for (var d = 0; d < 7; d++) o += '<path d="M' + f(cx - 60 + d * 22) + ',' + f(cy - h * 0.48) + ' l18,' + f(h * 0.3) + '" stroke="' + ton(renk, -0.6) + '" stroke-width="3" stroke-linecap="round" opacity=".7"/>';
    }
    if (b.id === "cipura") {
      o += '<path d="M' + f(cx - l * 0.4) + ',' + f(cy - h * 0.38) + ' q10,-6 20,0" stroke="#d9b14a" stroke-width="5" stroke-linecap="round" fill="none"/>';
    }
    if (b.id === "istavrit") {
      for (var sc = 0; sc < 16; sc++) o += '<path d="M' + f(cx - l * 0.25 + sc * 9) + ',' + f(cy - 2) + ' l5,3 l-5,3" fill="none" stroke="' + ton(renk, -0.5) + '" stroke-width="1.2"/>';
    }
    if (b.id === "barbun") {
      o += '<path d="M' + f(cx - l * 0.47) + ',' + f(cy + 8) + ' q-6,14 -16,18 M' + f(cx - l * 0.45) + ',' + f(cy + 9) + ' q-2,16 -10,22" stroke="#e7b9a6" stroke-width="2" fill="none" stroke-linecap="round"/>';
    }
    if (b.id === "levrek") {
      for (var lv = 0; lv < 10; lv++) o += '<circle cx="' + f(cx - l * 0.28 + lv * 14) + '" cy="' + f(cy - h * 0.28) + '" r="1.6" fill="' + ton(renk, -0.5) + '" opacity=".6"/>';
    }
    // yan çizgi, solungaç, göz
    o += '<path d="M' + f(cx - l * 0.32) + ',' + f(cy - h * 0.12) + ' Q' + f(cx + l * 0.1) + ',' + f(cy - h * 0.2) + ' ' + f(cx + l * 0.33) + ',' + f(cy - h * 0.05) + '" fill="none" stroke="' + ton(renk, -0.45) + '" stroke-width="1" opacity=".7"/>';
    o += '<path d="M' + f(cx - l * 0.33) + ',' + f(cy - h * 0.36) + ' q' + f(l * 0.04) + ',' + f(h * 0.36) + ' 0,' + f(h * 0.72) + '" fill="none" stroke="' + ton(renk, -0.55) + '" stroke-width="1.6"/>';
    var gx = cx - l * 0.41, gy = cy - h * 0.1, gr = Math.max(4, h * 0.075);
    o += '<circle cx="' + f(gx) + '" cy="' + f(gy) + '" r="' + f(gr) + '" fill="#f4f1e6" stroke="#222" stroke-width="1"/><circle cx="' + f(gx + 0.6) + '" cy="' + f(gy) + '" r="' + f(gr * 0.5) + '" fill="#111"/>';
    o += '<path d="M' + f(cx - l * 0.36) + ',' + f(cy + h * 0.05) + ' q' + f(l * 0.08) + ',' + f(h * 0.1) + ' ' + f(l * 0.13) + ',' + f(h * 0.34) + '" fill="' + ton(renk, -0.1) + '" opacity=".7"/>';
    return o + "</svg>";
  }

  window.KerteCizim = { tabakHtml: tabakHtml, fotoTabakHtml: fotoTabakHtml, katmanSvg: katmanSvg, balikSvg: balikSvg, balikGorsel: balikGorsel, TURLER: Object.keys(K).filter(function (t) { return t !== "tabak"; }) };
})();
