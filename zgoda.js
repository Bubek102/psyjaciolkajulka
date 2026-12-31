/* Zgoda na statystyki odwiedzin (Google Analytics 4, G-4Y47LVGFX5).
   Bez zgody strona nie łączy się z Google i nie zapisuje plików cookies.
   Decyzja zostaje w localStorage; przycisk [data-zgoda-otworz] w stopce pozwala ją zmienić.
   Pomiar działa tylko na domenie produkcyjnej (podgląd Vercela i lokalny serwer niczego nie wysyłają). */
(function () {
  "use strict";

  var GA_ID = "G-4Y47LVGFX5";
  var HOSTY = ["psyjaciolkajulka.pl", "www.psyjaciolkajulka.pl"];
  var KLUCZ = "pj-zgoda-statystyki";
  var naProdukcji = HOSTY.indexOf(location.hostname) !== -1;
  var wczytane = false;

  var czytaj = function () { try { return localStorage.getItem(KLUCZ); } catch (e) { return null; } };
  var zapisz = function (v) { try { localStorage.setItem(KLUCZ, v); } catch (e) { /* tryb prywatny: zapytamy znowu */ } };

  var wlacz = function () {
    if (wczytane || !naProdukcji) return;
    wczytane = true;
    window.dataLayer = window.dataLayer || [];
    // gtag.js wymaga obiektu arguments, nie tablicy.
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  };

  var usunCiasteczka = function () {
    var host = location.hostname;
    var apex = host.replace(/^www\./, "");
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (n !== "_ga" && n.indexOf("_ga_") !== 0) return;
      ["", "; domain=" + host, "; domain=." + host, "; domain=." + apex].forEach(function (d) {
        document.cookie = n + "=; Max-Age=0; path=/" + d;
      });
    });
  };

  var pudlo = document.createElement("section");
  pudlo.className = "zgoda";
  pudlo.id = "zgoda";
  pudlo.setAttribute("aria-label", "Zgoda na statystyki odwiedzin");
  pudlo.hidden = true;
  pudlo.innerHTML =
    '<div class="wrap zgoda__inner">' +
      "<p>Czy mogę liczyć odwiedziny strony w&nbsp;Google Analytics? Jeśli się zgodzisz, przeglądarka zapisze pliki cookies Google. " +
      '<a href="/polityka-prywatnosci#cookies">Polityka prywatności</a></p>' +
      '<div class="zgoda__btns">' +
        '<button type="button" class="btn btn--ghost" data-zgoda="tak">Zgadzam się</button>' +
        '<button type="button" class="btn btn--ghost" data-zgoda="nie">Nie zgadzam się</button>' +
      "</div>" +
    "</div>";
  document.body.appendChild(pudlo);

  pudlo.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-zgoda]") : null;
    if (!b) return;
    var tak = b.getAttribute("data-zgoda") === "tak";
    zapisz(tak ? "tak" : "nie");
    pudlo.hidden = true;
    if (tak) { wlacz(); return; }
    usunCiasteczka();
    // Wczytany gtag.js zapisałby cookies ponownie: przeładowanie go zatrzymuje, a resztki usuwa start strony niżej.
    if (wczytane) location.reload();
  });

  // Pytamy dopiero, gdy pierwszy ekran zejdzie z widoku: na telefonie okienko zasłaniałoby nagłówek i przycisk zapisu.
  // Do tego czasu nic się nie wczytuje, więc czekanie niczego nie mierzy bez zgody.
  function zapytaj() {
    var start = document.querySelector(".hero, .phero");
    var sprawdz = function () {
      var minal = start ? start.getBoundingClientRect().bottom < window.innerHeight * .35 : window.scrollY > window.innerHeight * .5;
      if (!minal) return;
      window.removeEventListener("scroll", sprawdz);
      if (!czytaj()) pudlo.hidden = false;
    };
    window.addEventListener("scroll", sprawdz, { passive: true });
    requestAnimationFrame(sprawdz);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-zgoda-otworz]"), function (b) {
    b.addEventListener("click", function () {
      pudlo.hidden = false;
      var t = pudlo.querySelector('[data-zgoda="tak"]');
      if (t) t.focus();
    });
  });

  var stan = czytaj();
  if (stan === "tak") {
    wlacz();
  } else {
    // Bez zgody nie zostaje żaden plik cookie Google, także po wycofaniu zgody.
    usunCiasteczka();
    if (stan !== "nie" && naProdukcji) zapytaj();
  }
})();
