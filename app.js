(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  document.documentElement.classList.add("js");

  /* ---------- Góra strony ---------- */
  var gora = $("[data-gora]");
  var przewin = function () { gora.classList.toggle("jest-nizej", window.scrollY > 24); };
  przewin();
  window.addEventListener("scroll", przewin, { passive: true });

  /* ---------- Rozwijana oferta ----------
     Bez JavaScriptu przycisk jest zwykłym linkiem do /oferta. Tutaj staje się przełącznikiem listy. */
  var rozwijane = $$("[data-rozwin]").map(function (box) {
    var przycisk = $("[data-rozwin-przycisk]", box);
    var panel = document.getElementById(przycisk.getAttribute("data-rozwin-przycisk"));
    var r = { box: box, przycisk: przycisk, panel: panel, wMenu: panel.classList.contains("rozwin__panel--menu") };
    przycisk.setAttribute("role", "button");
    przycisk.setAttribute("aria-controls", panel.id);
    przycisk.setAttribute("aria-expanded", "false");
    r.ustaw = function (otworz) {
      przycisk.setAttribute("aria-expanded", String(otworz));
      panel.classList.toggle("jest-otwarty", otworz);
      if (otworz) dopnij(panel);
      if (otworz && !r.wMenu && !panel.closest("#menu-telefon")) pokazListe(r);
    };
    r.otwarte = function () { return przycisk.getAttribute("aria-expanded") === "true"; };
    przycisk.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return; // otwarcie w nowej karcie działa jak zwykły link
      e.preventDefault();
      r.ustaw(!r.otwarte());
    });
    przycisk.addEventListener("keydown", function (e) {
      if (e.key === " ") { e.preventDefault(); r.ustaw(!r.otwarte()); }
      if (e.key === "ArrowDown") { e.preventDefault(); r.ustaw(true); var a = $("a", panel); if (a) a.focus(); }
    });
    box.addEventListener("focusout", function (e) {
      if (r.wMenu && e.relatedTarget && !box.contains(e.relatedTarget)) r.ustaw(false);
    });
    return r;
  });
  document.addEventListener("click", function (e) {
    rozwijane.forEach(function (r) { if (r.wMenu && r.otwarte() && !r.box.contains(e.target)) r.ustaw(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    rozwijane.forEach(function (r) {
      if (!r.otwarte()) return;
      var wSrodku = r.panel.contains(document.activeElement);
      r.ustaw(false);
      if (wSrodku) r.przycisk.focus();
    });
  });

  /* Lista z pierwszego ekranu otwiera się pod przyciskiem: dosuwamy stronę tak, żeby było ją widać,
     ale przycisk nigdy nie chowa się pod górnym paskiem. */
  function pokazListe(r) {
    var spokojnie = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(function () {
      if (!r.otwarte()) return;
      var brakuje = r.panel.getBoundingClientRect().bottom - window.innerHeight + 24;
      var zapas = r.przycisk.getBoundingClientRect().top - gora.offsetHeight - 20;
      var ile = Math.min(brakuje, zapas);
      if (ile > 0) window.scrollBy({ top: ile, behavior: spokojnie ? "auto" : "smooth" });
    }, spokojnie ? 0 : 340);
  }

  /* ---------- Smycz: dopina się do usługi pod kursorem lub z fokusem ---------- */
  var wysokosc = function (lista, a) {
    var y = 0, el = a;
    while (el && el !== lista) { y += el.offsetTop; el = el.offsetParent; }
    return y + a.offsetHeight / 2 - 12;
  };
  var ustawSmycz = function (lista, a) { lista.style.setProperty("--y", wysokosc(lista, a) + "px"); };
  function dopnij(panel) {
    var lista = $("[data-smycz]", panel);
    var tu = $$("li a", lista).filter(function (a) { return a.getAttribute("href") === location.pathname.replace(/\.html$/, ""); })[0];
    var cel = tu || $("li a", lista);
    lista.style.setProperty("--y", "0px");
    requestAnimationFrame(function () { requestAnimationFrame(function () { ustawSmycz(lista, cel); }); });
  }
  $$("[data-smycz]").forEach(function (lista) {
    $$("li a", lista).forEach(function (a) {
      a.addEventListener("pointerenter", function () { ustawSmycz(lista, a); });
      a.addEventListener("focus", function () { ustawSmycz(lista, a); });
    });
  });

  /* ---------- Menu w telefonie ---------- */
  var hamburger = $(".hamburger"), menu = $("#menu-telefon");
  var ustawMenu = function (otworz) {
    hamburger.setAttribute("aria-expanded", String(otworz));
    hamburger.setAttribute("aria-label", otworz ? "Zamknij menu" : "Otwórz menu");
    menu.hidden = !otworz;
    document.documentElement.classList.toggle("menu-otwarte", otworz);
  };
  hamburger.addEventListener("click", function () { ustawMenu(menu.hidden); });
  menu.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (a && !a.hasAttribute("data-rozwin-przycisk")) ustawMenu(false);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { ustawMenu(false); hamburger.focus(); } });
  window.matchMedia("(min-width: 1061px)").addEventListener("change", function (m) { if (m.matches) ustawMenu(false); });
  window.addEventListener("pageshow", function (e) { if (e.persisted) { ustawMenu(false); rozwijane.forEach(function (r) { r.ustaw(false); }); } });

  /* ---------- Pasek z ceną na telefonie: pojawia się, gdy panel z ceną zniknie z ekranu ---------- */
  var pasek = $("[data-pasek]"), cena = $("#cena .koszt__panel"), stopka = $(".stopka");
  if (pasek && cena && "IntersectionObserver" in window) {
    var widac = { cena: true, stopka: false };
    var odswiez = function () { pasek.classList.toggle("jest-widoczny", !widac.cena && !widac.stopka); };
    new IntersectionObserver(function (w) { widac.cena = w[0].isIntersecting; odswiez(); }).observe(cena);
    new IntersectionObserver(function (w) { widac.stopka = w[0].isIntersecting; odswiez(); }, { rootMargin: "0px 0px -120px 0px" }).observe(stopka);
  }

  /* ---------- Dobór zajęć ---------- */
  var form = $("[data-dobor]"), daneDoboru = $("#dobor-dane");
  if (form && daneDoboru) {
    var wyniki = JSON.parse(daneDoboru.textContent), wynik = $(".dobor__wynik", form);
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    form.addEventListener("change", function () {
      var p = $("[name=potrzeba]:checked", form), m = $("[name=miejsce]:checked", form);
      if (!p || !m) return;
      var w = wyniki[p.value + "-" + m.value];
      var h = document.createElement("h3"), o = document.createElement("p"), a = document.createElement("a");
      h.textContent = w.nazwa + ", " + w.cena;
      o.textContent = w.opis;
      a.className = "btn btn--limonka"; a.href = w.url; a.textContent = "Zobacz opis i zapisy";
      wynik.replaceChildren(h, o, a);
      wynik.classList.remove("jest-nowy"); void wynik.offsetWidth; wynik.classList.add("jest-nowy");
    });
  }

  /* ---------- Certyfikaty: powiększenie ---------- */
  var okno = $(".powiekszenie");
  if (okno && okno.showModal) {
    var duzy = $("img", okno);
    $$("[data-powieksz]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        duzy.width = a.getAttribute("data-w"); duzy.height = a.getAttribute("data-h");
        duzy.src = a.href; duzy.alt = $("img", a).alt;
        okno.showModal();
      });
    });
    okno.addEventListener("click", function (e) { if (e.target !== duzy) okno.close(); });
    okno.addEventListener("close", function () { duzy.removeAttribute("src"); });
  }
})();
