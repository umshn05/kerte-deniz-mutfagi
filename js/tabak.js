/*
 * KERTE — tabak davranışı
 * Fareyle üstüne gelince (masaüstü), dokununca (mobil) ya da klavyeyle
 * odaklanınca tabaktaki malzemeler üst üste ayrılır.
 */
(function () {
  "use strict";
  var hoverVar = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var azHareket = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ac(t, durum) {
    t.classList.toggle("acik", durum);
    var d = t._dugme;
    if (d) {
      d.setAttribute("aria-pressed", durum ? "true" : "false");
      var y = d.querySelector("span");
      if (y) y.textContent = durum ? "Malzemeleri gizle" : "Malzemeleri göster";
    }
  }

  /**
   * kapsam: tetikleyici eleman (kart ya da sahne). İçindeki .tabak aranır.
   * secenek.otomatik: görünür olunca kendiliğinden aç
   * secenek.dugme: aç/kapa düğmesi elemanı
   */
  function bagla(kapsam, secenek) {
    secenek = secenek || {};
    var t = kapsam.matches && kapsam.matches("[data-tabak]") ? kapsam : kapsam.querySelector("[data-tabak]");
    if (!t || t._bagli) return;
    t._bagli = true;
    if (secenek.dugme) {
      t._dugme = secenek.dugme;
      secenek.dugme.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        t._kilit = !t.classList.contains("acik");
        ac(t, t._kilit);
      });
    }
    if (hoverVar) {
      kapsam.addEventListener("mouseenter", function () { ac(t, true); });
      kapsam.addEventListener("mouseleave", function () { if (!t._kilit) ac(t, false); });
    }
    kapsam.addEventListener("focusin", function () { ac(t, true); });
    kapsam.addEventListener("focusout", function (e) { if (!kapsam.contains(e.relatedTarget) && !t._kilit) ac(t, false); });

    // Dokunmatik cihazlarda ve "otomatik" sahnelerde: görünür olunca aç
    if ((!hoverVar || secenek.otomatik) && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (girdiler) {
        girdiler.forEach(function (g) {
          if (secenek.otomatik) {
            if (g.isIntersecting) setTimeout(function () { ac(t, true); }, secenek.gecikme || 300);
          } else {
            ac(t, g.intersectionRatio > 0.65);
          }
        });
      }, { threshold: secenek.otomatik ? 0.3 : [0, 0.65, 1] });
      io.observe(t);
    }
  }

  /** Sahneye iniş: katmanlar yukarıdan düşüp tabağa dizilir, ardından açılır */
  function kur(t, sonraAc) {
    if (azHareket) { if (sonraAc) ac(t, true); return; }
    t.classList.add("kurulum");
    var n = parseInt(getComputedStyle(t).getPropertyValue("--n"), 10) || 4;
    var sure = 400 + n * 160 + 800;
    setTimeout(function () {
      t.classList.remove("kurulum");
      if (sonraAc) setTimeout(function () { ac(t, true); t._kilit = true; }, 350);
    }, sure);
  }

  window.KerteTabak = { bagla: bagla, ac: ac, kur: kur };
})();
