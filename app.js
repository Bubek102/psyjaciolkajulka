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
  requestAnimationFrame(onScroll); // odczyt scrollY od razu wymuszałby układanie strony przed wczytaniem fontów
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
  function floor() { // dolna granica widocznej części strony: okienko zgody zasłania to, co pod nim
    var z = $("#zgoda");
    return z && !z.hidden ? z.getBoundingClientRect().top : window.innerHeight;
  }
  function bringIntoView(d) {
    var bottom = d.panel.getBoundingClientRect().top + $(".drop__inner", d.panel).scrollHeight;
    var missing = bottom - floor() + 24;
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
  if ($(".glance")) clip($(".glance"));
  $$("[data-leash]").forEach(function (list) {
    $$("li a", list).forEach(function (a) {
      var point = function () { setLeash(list, a); };
      a.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") point(); });
      a.addEventListener("focus", point);
    });
  });

  /* ---------- Piesek przy ofercie komentuje wskazaną kartę albo zajęcia ---------- */
  $$(".cards .card, .cards [data-bark]").forEach(function (el) {
    var from = el.matches(".card") ? $("[data-bark]", el) : el;
    var say = function () { if (window.psyMow) window.psyMow(from.getAttribute("data-bark")); };
    el.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") say(); });
    if (from === el) el.addEventListener("focus", say);
  });

  /* ---------- Animacje wejścia ---------- */
  var reveals = $$(".reveal");
  if (hasIO && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      var last = -1;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in"); io.unobserve(entry.target);
        last = Math.max(last, reveals.indexOf(entry.target));
      });
      // po skoku do kotwicy albo szybkim przewinięciu odsłaniamy też to, co zostało ominięte po drodze
      reveals.slice(0, Math.max(last, 0)).forEach(function (el) {
        if (!el.classList.contains("is-in")) { el.classList.add("is-in"); io.unobserve(el); }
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

  /* ---------- Głębia zdjęcia: las i Julka przesuwają się minimalnie w przeciwne strony ---------- */
  var depth = $("[data-glebia]");
  if (depth && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    var stage = depth.closest("section"), queued = false, mx = 0, my = 0;
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1;
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; depth.style.setProperty("--mx", mx.toFixed(3)); depth.style.setProperty("--my", my.toFixed(3)); });
    });
    stage.addEventListener("pointerleave", function () { depth.style.setProperty("--mx", 0); depth.style.setProperty("--my", 0); });
  }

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

  /* ---------- Wolne terminy z kalendarza ----------
     Źródło: api/terminy.mjs. Gdy nie odpowie, przyciski zostają zwykłymi linkami do Cal.com.
     Gdy kalendarz jest pusty, przycisk zamienia się w „Zapytaj o termin”, żeby nikt nie trafił w ślepy zaułek. */
  var booking = $$("[data-zapis]"), slotBox = $("[data-terminy]"), nearest = $("[data-najblizszy]");
  if (window.fetch && (booking.length || nearest)) {
    var pl = function (iso, o) { o.timeZone = "Europe/Warsaw"; return new Intl.DateTimeFormat("pl-PL", o).format(new Date(iso)); };
    var hour = function (iso) { return pl(iso, { hour: "2-digit", minute: "2-digit" }); };
    var slotUrl = function (base, iso) {
      var day = iso.slice(0, 10);
      return base + "?month=" + day.slice(0, 7) + "&date=" + day + "&slot=" + encodeURIComponent(new Date(iso).toISOString());
    };
    var link = function (href, text) {
      var a = document.createElement("a");
      a.href = href; a.target = "_blank"; a.rel = "noopener"; a.textContent = text || "";
      return a;
    };
    var ask = function (a) {
      var label = a.getAttribute("aria-label"), icon = $("use", a);
      a.href = a.getAttribute("data-mail");
      a.removeAttribute("target"); a.removeAttribute("rel");
      if (icon) icon.setAttribute("href", "#i-mail");
      if (label) a.setAttribute("aria-label", label.replace(/^[^:]+/, "Zapytaj o termin"));
      a.lastChild.textContent = (icon ? " " : "") + "Zapytaj o termin";
    };
    fetch("/api/terminy").then(function (r) {
      if (!r.ok || !/json/.test(r.headers.get("content-type") || "")) throw new Error("brak terminów");
      return r.json();
    }).then(function (free) {
      booking.forEach(function (a) { var t = free[a.getAttribute("data-zapis")]; if (t && !t.length) ask(a); });
      var next = nearest && free[nearest.getAttribute("data-najblizszy")];
      if (next && next.length) {
        nearest.append("Najbliższy termin konsultacji: ", link(slotUrl(nearest.getAttribute("data-link"), next[0]), pl(next[0], { weekday: "long", day: "numeric", month: "long" }) + ", " + hour(next[0])));
        nearest.classList.add("is-on");
      }
      var mine = slotBox && free[slotBox.getAttribute("data-terminy")];
      if (!mine) return;
      var p = document.createElement("p");
      if (mine.length) {
        p.textContent = "Najbliższe wolne terminy";
        var ul = document.createElement("ul");
        mine.forEach(function (iso) {
          var li = document.createElement("li"), a = link(slotUrl(slotBox.getAttribute("data-link"), iso));
          var day = document.createElement("span"), h = document.createElement("b");
          day.textContent = pl(iso, { weekday: "short", day: "numeric", month: "long" }); h.textContent = hour(iso);
          a.append(day, " ", h); li.append(a); ul.append(li);
        });
        slotBox.append(p, ul);
      } else {
        p.textContent = "W kalendarzu nie ma teraz wolnych terminów. Napisz albo zadzwoń i zapytaj o najbliższy.";
        slotBox.append(p); slotBox.classList.add("slots--brak");
        var steps = $(".booking__steps"); if (steps) steps.hidden = true;
        var alt = $(".booking__alt"); if (alt) alt.firstChild.textContent = "Zadzwoń: ";
        var title = $(".booking__cta h3"); if (title) title.textContent = "Zapytaj o termin";
      }
      slotBox.hidden = false;
    }).catch(function () {});
  }

  /* ---------- Wiek szczeniaka: ile zostało do końca 5. miesiąca ---------- */
  var age = $("[data-wiek]");
  if (age) {
    var born = $("input", age), say = $(".age__out", age);
    var iso = function (d) { return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
    var today = function () { var d = new Date(); d.setHours(0, 0, 0, 0); return d; };
    var count = function (n, one, few, many) {
      var u = n % 10, t = n % 100;
      return n + "\u00a0" + (n === 1 ? one : u >= 2 && u <= 4 && (t < 12 || t > 14) ? few : many);
    };
    age.addEventListener("submit", function (e) { e.preventDefault(); });
    born.max = iso(today());
    born.addEventListener("input", function () {
      say.textContent = "";
      if (!/^20\d\d-/.test(born.value)) return;
      var b = born.value.split("-").map(Number), now = today();
      if (born.value > iso(now)) {
        say.append("Szczeniak dopiero do Was przyjedzie? Przygotujemy dom razem: ", inner("/oferta/konsultacja-online", "konsultacja online"), ".");
        return;
      }
      // 31. dnia miesiąca + 5 miesięcy może wypaść poza krótszym miesiącem, wtedy liczy się jego ostatni dzień
      var end = new Date(b[0], b[1] - 1 + 5, 1);
      end.setDate(Math.min(b[2], new Date(end.getFullYear(), end.getMonth() + 1, 0).getDate()));
      var days = Math.round((end - now) / 864e5), strong = document.createElement("b");
      var when = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" }).format(end);
      if (days > 0) {
        strong.textContent = "Zdążycie!";
        say.append(strong, " Szczeniak skończy 5 miesięcy " + when + ". Czas na zapis: " + (days < 14 ? count(days, "dzień", "dni", "dni") : count(Math.floor(days / 7), "tydzień", "tygodnie", "tygodni")) + ".");
        if (age.getAttribute("data-wiek") === "psie-przedszkole" && days < 45) say.append(" Nowa grupa rusza raz w miesiącu, więc nie zwlekaj z formularzem.");
      } else {
        strong.textContent = "To już starszy pies.";
        say.append(strong, " Skończył 5 miesięcy " + when + ". Dla niego mam ", inner("/oferta/posluszenstwo-podstawowe", "posłuszeństwo podstawowe"), " i ", inner("/oferta/trening-indywidualny", "trening indywidualny"), ".");
      }
    });
  }
  function inner(href, text) { var a = document.createElement("a"); a.href = href; a.textContent = text; return a; }

  /* ---------- Dobór zajęć ---------- */
  var form = $("[data-matcher]"), data = $("#dobor-dane");
  if (form && data) {
    var results = JSON.parse(data.textContent), out = $(".matcher__result"), touched = false;
    // dotyk lub mysz: dosuwamy propozycję w całości na ekran; przy klawiaturze strona nie skacze
    form.addEventListener("pointerdown", function () { touched = true; });
    form.addEventListener("keydown", function () { touched = false; });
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
      var above = out.firstChild.getBoundingClientRect().top - nav.offsetHeight - 30;
      var below = a.getBoundingClientRect().bottom + 40 - floor();
      var by = above < 0 ? above : Math.max(0, Math.min(below, above));
      if (touched && by) window.scrollBy({ top: by, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Telefon: zwinięte listy i opinie ---------- */
  $$(".more").forEach(function (b) {
    var box = document.getElementById(b.getAttribute("aria-controls")), label = $("span", b), more = label.textContent;
    b.addEventListener("click", function () {
      var open = box.classList.toggle("is-open");
      b.setAttribute("aria-expanded", open);
      label.textContent = open ? b.getAttribute("data-mniej") : more;
      if (!open) b.scrollIntoView({ block: "nearest" });
    });
  });

  // link „Przeczytaj całość” ze strony usługi: wskazana opinia jest od razu rozwinięta
  var openTarget = function () {
    var t = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    var b = t && t.matches(".story") && $(".more", t);
    if (b && b.getAttribute("aria-expanded") === "false") b.click();
  };
  openTarget();
  window.addEventListener("hashchange", openTarget);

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
      // przycisk liczy się jako widoczny dopiero, gdy widać go prawie całego; sekcje od pierwszego piksela
      var part = target.classList.contains("btn") ? .85 : 0;
      new IntersectionObserver(function (e) {
        e = e[e.length - 1]; seen[i] = part ? e.intersectionRatio >= part : e.isIntersecting; update();
      }, { threshold: part }).observe(target);
    });
  };
  var fab = $(".fab"), bar = $(".bar"), contact = $("#kontakt"), foot = $(".footer");
  if (hasIO && fab) watch(fab, [$(".hero, .phero"), $(".matcher"), contact, foot].filter(Boolean), "is-hidden", true);
  if (hasIO && bar) watch(bar, [$(".phero__actions .btn"), $("#cena .booking__go"), contact, foot].filter(Boolean), "is-visible", false);

  /* ---------- Pomiar zapisów ----------
     Tylko gdy ktoś zgodził się na statystyki (wtedy zgoda.js wczytuje Google Analytics). */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || typeof window.gtag !== "function") return;
    var h = a.getAttribute("href");
    var kind = /cal\.com|docs\.google\.com\/forms/.test(h) ? "zapis_klik" : h.indexOf("tel:") === 0 ? "telefon_klik" : h.indexOf("mailto:") === 0 ? "email_klik" : null;
    if (!kind) return;
    // „miejsce” mówi, który przycisk działa: pierwszy ekran, menu, sekcja współpracy, pasek na telefonie…
    var where = a.closest("section, header, footer, .bar") || a;
    window.gtag("event", kind, { strona: location.pathname, cel: h.split("?")[0], miejsce: where.id || where.className.split(" ")[0] || "strona", transport_type: "beacon" });
  });
})();
