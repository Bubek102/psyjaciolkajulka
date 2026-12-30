(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;
  var modified = function (e) { return e.ctrlKey || e.metaKey || e.shiftKey; }; // otwarcie w nowej karcie działa jak zwykły link

  /* ---------- Nawigacja ---------- */
  var nav = $(".nav"), burger = $(".nav__burger"), menu = $("#mobile-menu");
  var onScroll = function () { nav.classList.toggle("is-scrolled", !menu.hidden || window.scrollY > 20); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  var setMenu = function (open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    onScroll();
  };
  burger.addEventListener("click", function () { setMenu(menu.hidden); });
  menu.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (a && !a.hasAttribute("data-drop-btn")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); } });
  window.matchMedia("(min-width: 1081px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });

  /* ---------- Rozwijana oferta ----------
     Bez JavaScriptu przycisk jest zwykłym linkiem do /oferta. Tutaj staje się przełącznikiem listy. */
  var drops = $$("[data-drop]").map(function (box) {
    var btn = $("[data-drop-btn]", box);
    var panel = document.getElementById(btn.getAttribute("data-drop-btn"));
    var d = { box: box, btn: btn, panel: panel, inNav: panel.classList.contains("drop__panel--menu"), inHero: !!box.closest(".hero") };
    btn.setAttribute("role", "button");
    btn.setAttribute("aria-controls", panel.id);
    btn.setAttribute("aria-expanded", "false");
    d.set = function (open) {
      btn.setAttribute("aria-expanded", String(open));
      panel.classList.toggle("is-open", open);
      if (!open) return;
      clip(panel);
      if (d.inHero) { bringIntoView(d); if (window.psyMow) window.psyMow("Hau! Wybieraj!"); }
    };
    d.isOpen = function () { return btn.getAttribute("aria-expanded") === "true"; };
    btn.addEventListener("click", function (e) {
      if (modified(e)) return;
      e.preventDefault();
      d.set(!d.isOpen());
    });
    btn.addEventListener("keydown", function (e) {
      if (e.key === " ") { e.preventDefault(); d.set(!d.isOpen()); }
      if (e.key === "ArrowDown") { e.preventDefault(); d.set(true); var a = $("a", panel); if (a) a.focus(); }
    });
    box.addEventListener("focusout", function (e) {
      if (d.inNav && e.relatedTarget && !box.contains(e.relatedTarget)) d.set(false);
    });
    return d;
  });
  document.addEventListener("click", function (e) {
    drops.forEach(function (d) { if (d.inNav && d.isOpen() && !d.box.contains(e.target)) d.set(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    drops.forEach(function (d) {
      if (!d.isOpen()) return;
      var inside = d.panel.contains(document.activeElement);
      d.set(false);
      if (inside) d.btn.focus();
    });
  });
  window.addEventListener("pageshow", function (e) { if (e.persisted) { setMenu(false); drops.forEach(function (d) { d.set(false); }); } });

  /* Lista z pierwszego ekranu otwiera się pod przyciskiem: dosuwamy stronę tak, żeby było ją widać,
     ale przycisk nigdy nie chowa się pod górnym paskiem. Liczymy docelową wysokość listy, nie czekając na animację. */
  function bringIntoView(d) {
    var bottom = d.panel.getBoundingClientRect().top + $(".drop__inner", d.panel).scrollHeight;
    var missing = bottom - window.innerHeight + 24;
    var room = d.btn.getBoundingClientRect().top - nav.offsetHeight - 20;
    var by = Math.min(missing, room);
    if (by > 0) window.scrollBy({ top: by, behavior: reduceMotion ? "auto" : "smooth" });
  }

  /* ---------- Smycz: dopina się do usługi pod kursorem lub z fokusem ---------- */
  function setLeash(list, a) {
    var y = 0, el = a;
    while (el && el !== list) { y += el.offsetTop; el = el.offsetParent; }
    list.style.setProperty("--y", y + a.offsetHeight / 2 - 12 + "px");
  }
  function clip(panel) {
    var list = $("[data-leash]", panel);
    var here = $$("li a", list).filter(function (a) { return a.getAttribute("href") === location.pathname.replace(/\.html$/, ""); })[0];
    list.style.setProperty("--y", "0px");
    requestAnimationFrame(function () { requestAnimationFrame(function () { setLeash(list, here || $("li a", list)); }); });
  }
  $$("[data-leash]").forEach(function (list) {
    var inHero = !!list.closest(".hero");
    $$("li a", list).forEach(function (a) {
      var point = function () {
        setLeash(list, a);
        // piesek z pierwszego ekranu komentuje wskazaną usługę
        if (inHero && window.psyMow) window.psyMow(a.getAttribute("data-bark"));
      };
      a.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") point(); });
      a.addEventListener("focus", point);
    });
  });

  /* ---------- Animacje wejścia ---------- */
  var reveals = $$(".reveal");
  if (hasIO && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Liczniki ---------- */
  $$("[data-count]").forEach(function (el) {
    if (reduceMotion || !hasIO) return;
    var raw = el.getAttribute("data-count"), end = parseFloat(raw);
    var decimals = (raw.split(".")[1] || "").length, suffix = el.getAttribute("data-suffix") || "";
    var run = function () {
      var t0 = null;
      var step = function (t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / 1600, 1);
        el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(decimals).replace(".", ",") + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    var seen = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { seen.disconnect(); run(); } });
    seen.observe(el);
  });

  /* ---------- Ślady łapek za kursorem ---------- */
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) $$(".hero__trail").forEach(function (trail) {
    var zone = trail.parentElement, last = null, left = false;
    zone.addEventListener("pointermove", function (e) {
      var r = zone.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (!last) { last = { x: x, y: y }; return; }
      var dx = x - last.x, dy = y - last.y, d = Math.hypot(dx, dy);
      if (d < 64) return;
      var off = left ? -12 : 12; left = !left;
      var paw = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      paw.setAttribute("viewBox", "0 0 64 64");
      paw.innerHTML = '<use href="#i-paw"/>';
      paw.style.left = x - dy / d * off - 11 + "px";
      paw.style.top = y + dx / d * off - 11 + "px";
      paw.style.setProperty("--r", Math.atan2(dy, dx) * 180 / Math.PI + 90 + "deg");
      trail.appendChild(paw);
      setTimeout(function () { paw.remove(); }, 1700);
      last = { x: x, y: y };
    });
    zone.addEventListener("pointerleave", function () { last = null; });
  });

  /* ---------- Sygnały stresu: zakładki ----------
     Wszystkie opisy są w HTML (widzą je wyszukiwarki i osoby bez JavaScriptu), tu dochodzi przełączanie. */
  $$("[data-signals]").forEach(function (box) {
    var list = $(".signals__list", box), tabs = $$("a", list), panels = $$(".signals__panel", box);
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", "Sygnały stresu u psa");
    var show = function (i, instant) {
      tabs.forEach(function (t, j) { t.setAttribute("aria-selected", String(i === j)); t.tabIndex = i === j ? 0 : -1; });
      panels.forEach(function (p, j) { p.classList.toggle("is-on", i === j); p.classList.remove("is-changing"); });
      // akcji z klawiatury nie animujemy: mają być natychmiastowe
      if (!instant) { void panels[i].offsetWidth; panels[i].classList.add("is-changing"); }
    };
    tabs.forEach(function (t, i) {
      t.id = panels[i].id + "-zakladka";
      t.setAttribute("role", "tab");
      t.setAttribute("aria-controls", panels[i].id);
      panels[i].setAttribute("role", "tabpanel");
      panels[i].setAttribute("aria-labelledby", t.id);
      t.addEventListener("click", function (e) { e.preventDefault(); show(i); });
      t.addEventListener("keydown", function (e) {
        var dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (e.key === " ") { e.preventDefault(); show(i, true); }
        if (!dir) return;
        e.preventDefault();
        var n = (i + dir + tabs.length) % tabs.length;
        show(n, true); tabs[n].focus();
      });
    });
    var fromUrl = panels.map(function (p) { return "#" + p.id; }).indexOf(location.hash);
    show(Math.max(0, fromUrl), true);
  });

  /* ---------- Dobór zajęć ---------- */
  var form = $("[data-matcher]"), data = $("#dobor-dane");
  if (form && data) {
    var results = JSON.parse(data.textContent), out = $(".matcher__result");
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    form.addEventListener("change", function () {
      var need = $("[name=potrzeba]:checked", form), where = $("[name=miejsce]:checked", form);
      if (!need || !where) return;
      var w = results[need.value + "-" + where.value];
      out.classList.remove("is-ready"); void out.offsetWidth;
      out.innerHTML = "<small>Polecam</small><h3></h3><p></p>";
      $("h3", out).textContent = w.nazwa + ", " + w.cena;
      $("p", out).textContent = w.opis;
      var a = document.createElement("a");
      a.className = "btn"; a.href = w.url; a.textContent = "Zobacz opis i zapisy";
      out.appendChild(a);
      out.classList.add("is-ready");
    });
  }

  /* ---------- Certyfikaty: powiększenie ---------- */
  var zoom = $(".zoom");
  if (zoom && zoom.showModal) {
    var big = $("img", zoom);
    $$("[data-zoom]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (modified(e)) return;
        e.preventDefault();
        big.width = a.getAttribute("data-w"); big.height = a.getAttribute("data-h");
        big.src = a.href; big.alt = $("img", a).alt;
        zoom.showModal();
      });
    });
    zoom.addEventListener("click", function (e) { if (e.target !== big) zoom.close(); });
    zoom.addEventListener("close", function () { big.removeAttribute("src"); });
  }

  /* ---------- Telefon: przycisk „Umów się” i pasek z ceną ---------- */
  var watch = function (el, hideWhenVisible, cls, on) {
    var seen = hideWhenVisible.map(function () { return true; });
    var update = function () { el.classList.toggle(cls, seen.some(Boolean) === on); };
    hideWhenVisible.forEach(function (target, i) {
      new IntersectionObserver(function (e) { seen[i] = e[0].isIntersecting; update(); }).observe(target);
    });
  };
  var fab = $(".fab"), bar = $(".bar"), contact = $("#kontakt"), foot = $(".footer");
  if (hasIO && fab) watch(fab, [$(".hero, .phero"), contact, foot].filter(Boolean), "is-hidden", true);
  if (hasIO && bar) watch(bar, [$(".phero__actions"), $("#cena .booking__go"), contact, foot].filter(Boolean), "is-visible", false);

  /* ---------- Pomiar zapisów ----------
     Tylko gdy ktoś zgodził się na statystyki (wtedy zgoda.js wczytuje Google Analytics). */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || typeof window.gtag !== "function") return;
    var h = a.getAttribute("href");
    var kind = /cal\.com|docs\.google\.com\/forms/.test(h) ? "zapis_klik" : h.indexOf("tel:") === 0 ? "telefon_klik" : h.indexOf("mailto:") === 0 ? "email_klik" : null;
    if (kind) window.gtag("event", kind, { strona: location.pathname, cel: h.split("?")[0], transport_type: "beacon" });
  });
})();
