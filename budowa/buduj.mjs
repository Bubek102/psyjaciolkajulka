/* Buduje całą stronę z budowa/dane.mjs.  Użycie:  node budowa/buduj.mjs  (bez żadnych zależności) */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ADRES, KONTAKT, ZAPISY, GRUPY, USLUGI, OPINIE, OPINIE_GLOWNA, CERTYFIKATY, FAQ, SYGNALY, PORADY, DOBOR,
} from "./dane.mjs";

const TU = dirname(fileURLToPath(import.meta.url));
const CEL = join(TU, "..");
const PIES = readFileSync(join(TU, "pies.svg"), "utf8").trim();
const POLITYKA = readFileSync(join(TU, "polityka.html"), "utf8").trim();
const usluga = (id) => {
  const u = USLUGI.find((x) => x.id === id);
  if (!u) throw new Error(`Nie ma usługi „${id}” w dane.mjs`);
  return u;
};
const adresUslugi = (u) => `/oferta/${u.id}`;

/* ---------- Tekst ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const zLinkami = (s) => esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

/* Polska typografia: spójniki, liczby z jednostką i myślniki nie zostają same na końcu linii. */
const nbsp = (s) => {
  let p;
  do { p = s; s = s.replace(/(^|[\s\u00a0(„])([aiouwzAIOUWZ])\s+/g, "$1$2\u00a0"); } while (s !== p);
  return s
    .replace(/(\d)\s+(zł|minut|godzin|psów|psy|spotkań|treningów|spacerów|konsultacji|miesi|tygodni|miejsc|m\b)/g, "$1\u00a0$2")
    .replace(/\b(ok|min|np)\.\s+/g, "$1.\u00a0")
    .replace(/(\S)\s+([–×])\s/g, "$1\u00a0$2 ");
};
const typografia = (html) => {
  let surowe = 0;
  return html.split(/(<[^>]+>)/).map((c) => {
    if (c.startsWith("<")) {
      if (/^<(script|style|svg)\b/i.test(c)) surowe++;
      if (/^<\/(script|style|svg)>/i.test(c)) surowe--;
      return c;
    }
    return surowe || !c.trim() ? c : nbsp(c);
  }).join("");
};

/* ---------- Części wspólne ---------- */
const ik = (id, k = "") => `<svg class="ik${k ? " " + k : ""}" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="#i-${id}"/></svg>`;

const IKONY = `<svg width="0" height="0" class="ikony" aria-hidden="true">
  <symbol id="i-lapa" viewBox="0 0 64 64"><ellipse cx="32" cy="42" rx="14" ry="12"/><ellipse cx="14" cy="28" rx="6.5" ry="8.5" transform="rotate(-20 14 28)"/><ellipse cx="25" cy="16" rx="6.5" ry="9"/><ellipse cx="39" cy="16" rx="6.5" ry="9"/><ellipse cx="50" cy="28" rx="6.5" ry="8.5" transform="rotate(20 50 28)"/></symbol>
  <symbol id="i-dol" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M6 9.5l6 6 6-6"/></symbol>
  <symbol id="i-tel" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/></g></symbol>
  <symbol id="i-ig" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></g></symbol>
  <symbol id="i-tiktok" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.4 4.6 5 5"/></symbol>
  <symbol id="i-fb" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M14 21v-8h3l.5-3.5H14V7.6c0-1 .4-1.6 1.7-1.6H18V3a20 20 0 0 0-2.8-.2C12.6 2.8 11 4.4 11 7.2v2.3H8V13h3v8"/></symbol>
  <symbol id="i-ok" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
</svg>`;

/* Smycz: linka z karabińczykiem, która dopina się do wskazanej usługi (ruch w app.js). */
const SMYCZ = `<span class="smycz" aria-hidden="true"><span class="smycz__linka"></span><svg class="smycz__hak" viewBox="0 0 38 24" width="38" height="24"><path class="smycz__luk" d="M2 0v4a8 8 0 0 0 8 8h4"/><path class="smycz__metal" d="M13 8.5h3.5v7H13zM16.5 12h3a6 6 0 0 1 6-5.5h4a5.5 5.5 0 0 1 0 11h-5"/></svg></span>`;

const listaUslug = () => `<div class="lista" data-smycz>
      ${SMYCZ}
      ${GRUPY.map((g) => `<div class="lista__grupa">
        <p class="lista__tytul">${esc(g.nazwa)}</p>
        <ul>${g.uslugi.map(usluga).map((u) => `
          <li><a href="${adresUslugi(u)}"><span>${esc(u.nazwa)}</span><span class="lista__cena">${esc(u.cenaMenu)}</span></a></li>`).join("")}
        </ul>
      </div>`).join("\n      ")}
      <a class="lista__calosc" href="/oferta">Cała oferta i cennik na jednej stronie</a>
    </div>`;

const obraz = (plik, alt, { sizes, eager = false, w = 800, h = 1000, klasa = "" }) => {
  const s = [480, 800, 1100].map((n) => `/assets/zdjecia/${plik}-${n}.webp ${n}w`).join(", ");
  return `<img${klasa ? ` class="${klasa}"` : ""} src="/assets/zdjecia/${plik}-800.webp" srcset="${s}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
};

const zewn = 'target="_blank" rel="noopener"';

const naglowek = (aktywna) => {
  const l = (href, t, id) => `<a href="${href}"${aktywna === id ? ' aria-current="page"' : ""}>${t}</a>`;
  return `<a class="pomin" href="#tresc">Przejdź do treści</a>
<header class="gora" data-gora>
  <div class="wrap gora__pasek">
    <a class="marka" href="/" aria-label="PSYjaciółka Julka, strona główna">
      <img src="/assets/logo-112.webp" width="56" height="56" alt="">
      <span>PSYjaciółka Julka</span>
    </a>
    <nav class="gora__menu" aria-label="Główna nawigacja">
      <div class="rozwin" data-rozwin>
        <a class="rozwin__przycisk" href="/oferta" data-rozwin-przycisk="menu-oferta"${aktywna === "oferta" ? ' aria-current="page"' : ""}>Oferta ${ik("dol")}</a>
        <div class="rozwin__panel rozwin__panel--menu" id="menu-oferta"><div class="rozwin__wnetrze">${listaUslug()}</div></div>
      </div>
      ${l("/o-mnie", "O mnie", "o-mnie")}
      ${l("/#opinie", "Opinie", "opinie")}
      ${l("/psia-wiedza", "Psia wiedza", "psia-wiedza")}
      ${l("/#kontakt", "Kontakt", "kontakt")}
    </nav>
    <a class="btn btn--limonka gora__cta" href="${ZAPISY.konsultacja}" ${zewn}>Umów konsultację</a>
    <button type="button" class="hamburger" aria-label="Otwórz menu" aria-expanded="false" aria-controls="menu-telefon"><span></span><span></span></button>
  </div>
  <div class="menu-telefon" id="menu-telefon" hidden>
    <div class="wrap">
      <div class="rozwin rozwin--telefon" data-rozwin>
        <a class="rozwin__przycisk" href="/oferta" data-rozwin-przycisk="telefon-oferta">Oferta ${ik("dol")}</a>
        <div class="rozwin__panel" id="telefon-oferta"><div class="rozwin__wnetrze">${listaUslug()}</div></div>
      </div>
      <a href="/o-mnie">O mnie</a>
      <a href="/#opinie">Opinie</a>
      <a href="/psia-wiedza">Psia wiedza</a>
      <a href="/#kontakt">Kontakt</a>
      <div class="menu-telefon__akcje">
        <a class="btn btn--limonka btn--duzy" href="${ZAPISY.konsultacja}" ${zewn}>Umów konsultację</a>
        <a class="btn btn--obrys btn--duzy" href="${KONTAKT.telefonLink}">${ik("tel")} ${KONTAKT.telefon}</a>
      </div>
    </div>
  </div>
</header>`;
};

const stopka = () => `<footer class="stopka">
  <div class="wrap stopka__siatka">
    <div class="stopka__marka">
      <img src="/assets/logo-360.webp" width="132" height="132" alt="PSYjaciółka Julka, szkolenie i terapia behawioralna psów" loading="lazy">
      <p>Julia Przewoźna, behawiorystka i trenerka psów. Warszawa i online.</p>
    </div>
    <nav class="stopka__oferta" aria-label="Oferta">
      <p class="stopka__tytul">Oferta</p>
      <ul>${USLUGI.map((u) => `<li><a href="${adresUslugi(u)}">${esc(u.nazwa)}</a></li>`).join("")}<li><a href="/oferta">Cały cennik</a></li></ul>
    </nav>
    <div>
      <p class="stopka__tytul">Kontakt</p>
      <ul>
        <li><a href="${KONTAKT.telefonLink}">${KONTAKT.telefon}</a></li>
        <li><a href="mailto:${KONTAKT.email}">${KONTAKT.email}</a></li>
        <li><a href="${KONTAKT.facebook}" ${zewn}>Facebook</a></li>
        <li><a href="${KONTAKT.instagram}" ${zewn}>Instagram</a></li>
        <li><a href="${KONTAKT.tiktok}" ${zewn}>TikTok</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap stopka__dol">
    <p>© ${new Date().getFullYear()} PSYjaciółka Julka</p>
    <p><a href="/polityka-prywatnosci">Polityka prywatności</a> <button type="button" class="jak-link" data-zgoda-otworz>Ustawienia cookies</button></p>
  </div>
</footer>`;

const FIRMA = {
  "@type": "ProfessionalService",
  "@id": `${ADRES}/#firma`,
  name: "PSYjaciółka Julka",
  description: "Szkolenie i terapia behawioralna psów: konsultacje w domu i online, treningi, kursy dla szczeniąt i spacery grupowe.",
  url: `${ADRES}/`,
  telephone: "+48782699548",
  email: KONTAKT.email,
  image: `${ADRES}/assets/og-julka.jpg`,
  logo: `${ADRES}/assets/ikona-512.png`,
  priceRange: "90–1080 zł",
  areaServed: { "@type": "City", name: "Warszawa" },
  founder: { "@type": "Person", name: "Julia Przewoźna", jobTitle: "Behawiorystka i trenerka psów" },
  sameAs: [KONTAKT.instagram, KONTAKT.tiktok, KONTAKT.facebook],
};
const oferty = (u) => u.ceny.map((c) => ({
  "@type": "Offer", name: c.nazwa, price: c.kwota.replace(/\D/g, ""), priceCurrency: "PLN", url: ADRES + adresUslugi(u),
}));
const okruszki = (...p) => ({
  "@type": "BreadcrumbList",
  itemListElement: p.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: ADRES + url })),
});

const strony = [];
function strona({ url, plik, tytul, opis, aktywna, tresc, dane = [], skrypty = [], css = [], klasa = "", noindex = false, preload = "" }) {
  const kanon = ADRES + url;
  const html = `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(tytul)}</title>
  <meta name="description" content="${esc(opis)}">
${noindex ? '  <meta name="robots" content="noindex, follow">\n' : `  <link rel="canonical" href="${kanon}">\n`}  <meta name="theme-color" content="#d2f6ce">
  <link rel="icon" href="/assets/ikona.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/ikona-192.png" type="image/png" sizes="192x192">
  <link rel="apple-touch-icon" href="/assets/ikona-apple.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pl_PL">
  <meta property="og:site_name" content="PSYjaciółka Julka">
  <meta property="og:url" content="${kanon}">
  <meta property="og:title" content="${esc(tytul)}">
  <meta property="og:description" content="${esc(opis)}">
  <meta property="og:image" content="${ADRES}/assets/og-julka.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="/assets/fonts/gabarito-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
${preload ? `  ${preload}\n` : ""}  <link rel="stylesheet" href="/styles.css">
${css.map((c) => `  <link rel="stylesheet" href="${c}">\n`).join("")}${dane.length ? `  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": dane })}</script>\n` : ""}</head>
<body${klasa ? ` class="${klasa}"` : ""}>
${typografia(naglowek(aktywna))}
<main id="tresc">
${typografia(tresc)}
</main>
${typografia(stopka())}
${IKONY}
<script src="/app.js" defer></script>
${skrypty.map((s) => `<script src="${s}" defer></script>\n`).join("")}<script src="/zgoda.js" defer></script>
</body>
</html>
`;
  const cel = join(CEL, plik);
  mkdirSync(dirname(cel), { recursive: true });
  writeFileSync(cel, html, "utf8");
  strony.push({ url, plik, noindex });
}

/* ---------- Klocki treści ---------- */
const cytat = (id, klasa = "") => {
  const o = OPINIE[id];
  return `<figure class="cytat${klasa ? " " + klasa : ""}">
      <blockquote><p>${esc(o.tekst)}</p></blockquote>
      <figcaption>${esc(o.kto)}</figcaption>
    </figure>`;
};

const brakTerminu = `<p class="brak-terminu">Nie widzisz terminu dla siebie albo masz pytanie? Zadzwoń: <a href="${KONTAKT.telefonLink}">${KONTAKT.telefon}</a> lub napisz: <a href="mailto:${KONTAKT.email}">${KONTAKT.email}</a>.</p>`;

const linkiUslug = (ids) => `<ul class="skroty">${ids.map(usluga).map((u) => `
          <li><a href="${adresUslugi(u)}"><span>${esc(u.nazwa)}</span><span class="skroty__cena">${esc(u.cenaMenu)}</span></a></li>`).join("")}
        </ul>`;

const kontakt = (zPsem, naOfercie = false) => `<section class="kontakt" id="kontakt">
  <div class="wrap kontakt__siatka">
    <div class="kontakt__tekst">
      <h2>Porozmawiajmy o Twoim psie</h2>
      <p>Umów się już dziś! Wybierz termin zajęć lub napisz do mnie.</p>
      <div class="kontakt__glowne">
        <a class="btn btn--limonka btn--duzy" href="${KONTAKT.telefonLink}">${ik("tel")} Zadzwoń: ${KONTAKT.telefon}</a>
        ${naOfercie ? `<a class="btn btn--bialy btn--duzy" href="mailto:${KONTAKT.email}">Napisz e-mail</a>` : '<a class="btn btn--bialy btn--duzy" href="/oferta">Wybierz zajęcia</a>'}
      </div>
      <ul class="kontakt__linki">
        <li><a href="mailto:${KONTAKT.email}">${ik("mail")} ${KONTAKT.email}</a></li>
        <li><a href="${KONTAKT.facebook}" ${zewn}>${ik("fb")} Facebook</a></li>
        <li><a href="${KONTAKT.instagram}" ${zewn}>${ik("ig")} Instagram</a></li>
        <li><a href="${KONTAKT.tiktok}" ${zewn}>${ik("tiktok")} TikTok</a></li>
      </ul>
    </div>
    ${zPsem ? `<div class="pies-scena" aria-hidden="true">
      ${PIES}
      <div class="bark">Hau!</div>
    </div>` : ""}
  </div>
</section>`;

/* ---------- Strona główna ---------- */
strona({
  url: "/", plik: "index.html", aktywna: "start",
  tytul: "PSYjaciółka Julka: behawiorystka i trenerka psów, Warszawa",
  opis: "Spokojny pies, szczęśliwy opiekun. Konsultacje behawioralne w domu i online, treningi, psie przedszkole i spacery grupowe w Warszawie. Zobacz ofertę i cennik.",
  css: ["/pies.css"], skrypty: ["/pies.js"],
  preload: '<link rel="preload" as="image" type="image/webp" href="/assets/zdjecia/julka-z-psami-800.webp" imagesrcset="/assets/zdjecia/julka-z-psami-480.webp 480w, /assets/zdjecia/julka-z-psami-800.webp 800w, /assets/zdjecia/julka-z-psami-1100.webp 1100w" imagesizes="(max-width: 860px) 88vw, 460px">',
  dane: [
    { ...FIRMA, hasOfferCatalog: { "@type": "OfferCatalog", name: "Oferta i cennik", itemListElement: USLUGI.map((u) => ({ "@type": "OfferCatalog", name: u.nazwa, url: ADRES + adresUslugi(u), itemListElement: oferty(u) })) } },
    { "@type": "WebSite", "@id": `${ADRES}/#strona`, url: `${ADRES}/`, name: "PSYjaciółka Julka", inLanguage: "pl", publisher: { "@id": `${ADRES}/#firma` } },
  ],
  tresc: `<section class="hero">
  <div class="wrap hero__siatka">
    <div class="hero__tekst">
      <h1><span>Spokojny pies.</span> <span>Szczęśliwy opiekun.</span></h1>
      <p class="hero__lead">Pomagam psom i ich opiekunom zrozumieć się nawzajem: bez krzyku, bez przemocy, za to z cierpliwością i konkretnym planem.</p>
      <div class="rozwin rozwin--hero" data-rozwin>
        <div class="hero__akcje">
          <a class="btn btn--limonka btn--duzy" href="/oferta" data-rozwin-przycisk="hero-oferta">Oferta i cennik ${ik("dol")}</a>
          <a class="btn btn--bialy btn--duzy" href="${ZAPISY.konsultacja}" ${zewn}>Umów konsultację</a>
        </div>
        <div class="rozwin__panel" id="hero-oferta"><div class="rozwin__wnetrze">${listaUslug()}</div></div>
      </div>
    </div>
    <div class="hero__obraz">
      ${obraz("julka-z-psami", "Julia stoi w lesie, przed nią siedzą dwa psy i patrzą na nią z uwagą", { sizes: "(max-width: 860px) 88vw, 460px", eager: true, w: 800, h: 1067, klasa: "hero__zdjecie" })}
      <img class="hero__logo" src="/assets/logo-720.webp" srcset="/assets/logo-360.webp 360w, /assets/logo-720.webp 720w" sizes="(max-width: 860px) 40vw, 270px" width="360" height="360" alt="Logo PSYjaciółka Julka: szkolenie i terapia behawioralna psów">
    </div>
  </div>
</section>

<section class="drogi" id="oferta">
  <div class="wrap">
    <h2>Czego teraz potrzebujecie?</h2>
    <div class="drogi__siatka">
      <article class="droga droga--duza">
        ${obraz("konsultacja", usluga("konsultacja-behawioralna").zdjecie.alt, { sizes: "(max-width: 860px) 92vw, 380px" })}
        <div class="droga__tekst">
          <h3>Coś Cię martwi w zachowaniu psa</h3>
          <p>Lęk, agresja, niszczenie, trudne spacery. Najpierw przyczyna, potem zachowanie. Współpracę zawsze zaczynam od konsultacji w domu, gdzie mieszka psiak.</p>
          ${linkiUslug(GRUPY[0].uslugi)}
        </div>
      </article>
      <article class="droga">
        ${obraz("szczeniak", usluga("szczeniak-na-chacie").zdjecie.alt, { sizes: "(max-width: 860px) 92vw, 260px" })}
        <div class="droga__tekst">
          <h3>Masz w domu szczeniaka</h3>
          <p>Pies nie rodzi się z instrukcją obsługi. Od tego masz mnie!</p>
          ${linkiUslug(GRUPY[1].uslugi)}
        </div>
      </article>
      <article class="droga">
        ${obraz("posluszenstwo", usluga("posluszenstwo-podstawowe").zdjecie.alt, { sizes: "(max-width: 860px) 92vw, 260px" })}
        <div class="droga__tekst">
          <h3>Chcecie się uczyć i spacerować</h3>
          <p>Dobra komunikacja na co dzień, sam na sam albo w małej grupie.</p>
          ${linkiUslug(GRUPY[2].uslugi)}
        </div>
      </article>
    </div>
    <p class="drogi__stopka">Nie wiesz, co wybrać? <a href="/oferta#dobierz">Odpowiedz na dwa pytania</a>, a podpowiem.</p>
  </div>
</section>

<section class="powitanie" id="o-mnie">
  <div class="wrap powitanie__siatka">
    <div>
      <h2>Cześć, miło Cię tu gościć!</h2>
      <p class="mocny">Nazywam się Julia Przewoźna. Rodzice nigdy nie zgodzili się na psa, a więc postanowiłam się zbuntować. I tak psy stały się całym moim światem :) Prywatnym i zawodowym.</p>
    </div>
    <div>
      <p>Jestem behawiorystką i trenerką psów. Uwielbiam dzielić się wiedzą, doświadczeniem i edukować. Kogo? Ludzi! Nosz tak, marzyłam o pracy z psami, ale prawda jest taka, że moje zadanie to przede wszystkim praca z Wami :)</p>
      <p>To Wy na co dzień mieszkacie razem pod jednym dachem, a ja jestem na Waszej wspólnej drodze tylko na chwilę, aby pokazać Wam nowe możliwości i podsunąć konkretne rozwiązania.</p>
      <p><a class="btn btn--obrys" href="/o-mnie">Poznaj mnie i moje kwalifikacje</a></p>
    </div>
  </div>
</section>

<section class="opinie" id="opinie">
  <div class="wrap">
    <h2>Co mówią opiekunowie</h2>
    <div class="opinie__siatka">
      ${cytat(OPINIE_GLOWNA.duza, "cytat--duzy")}
      <div class="opinie__male">
        ${OPINIE_GLOWNA.male.map((o) => cytat(o)).join("\n        ")}
      </div>
    </div>
    <p class="opinie__zrodlo">To fragmenty rekomendacji z mojego profilu na Facebooku. <a href="${KONTAKT.facebook}" ${zewn}>Więcej opinii na Facebooku</a></p>
  </div>
</section>

${kontakt(true)}`,
});

/* ---------- Oferta i cennik ---------- */
const cenyLista = (u) => `<dl class="ceny">${u.ceny.map((c) => `<div><dt>${esc(c.nazwa)}</dt><dd>${esc(c.kwota)}</dd></div>`).join("")}</dl>`;

strona({
  url: "/oferta", plik: "oferta/index.html", aktywna: "oferta",
  tytul: "Oferta i cennik: konsultacje, treningi, szczeniaki | PSYjaciółka Julka",
  opis: "Wszystkie usługi i ceny w jednym miejscu: konsultacja behawioralna 350 zł, online 200 zł, trening od 100 zł, psie przedszkole 750 zł, spacery grupowe 90 zł.",
  dane: [FIRMA, okruszki(["Strona główna", "/"], ["Oferta i cennik", "/oferta"]),
    { "@type": "ItemList", itemListElement: USLUGI.map((u, i) => ({ "@type": "ListItem", position: i + 1, name: u.nazwa, url: ADRES + adresUslugi(u) })) },
    { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.p, acceptedAnswer: { "@type": "Answer", text: f.o } })) }],
  tresc: `<section class="glowa">
  <div class="wrap">
    <h1>Oferta i cennik</h1>
    <p class="glowa__lead">Wszystkie zajęcia i ceny w jednym miejscu. Kliknij nazwę, a przejdziesz do opisu i zapisów.</p>
  </div>
</section>
<div class="wrap cennik">
  ${GRUPY.map((g) => `<section class="cennik__grupa" aria-labelledby="g-${g.id}">
    <h2 id="g-${g.id}">${esc(g.nazwa)}</h2>
    ${g.uslugi.map(usluga).map((u) => `<article class="pozycja">
      <div class="pozycja__opis">
        <h3><a href="${adresUslugi(u)}">${esc(u.nazwa)}</a></h3>
        <p class="pozycja__rodzaj">${esc(u.rodzaj)}</p>
        <p>${esc(u.skrot)}</p>
      </div>
      ${cenyLista(u)}
    </article>`).join("\n    ")}
  </section>`).join("\n  ")}
  <p class="cennik__uwaga">Pierwsza konsultacja behawioralna ma w cenie dojazd na terenie Warszawy. Poza Warszawą dojazd jest dodatkowo płatny: 2 zł/km.</p>
</div>

<section class="dobor" id="dobierz">
  <div class="wrap dobor__siatka">
    <div>
      <h2>Nie wiesz, co wybrać?</h2>
      <p>Odpowiedz na dwa pytania, a podpowiem, od czego zacząć.</p>
    </div>
    <form class="dobor__form" data-dobor>
      <fieldset>
        <legend>Co Was do mnie sprowadza?</legend>
        ${DOBOR.potrzeby.map((o) => `<label><input type="radio" name="potrzeba" value="${o.id}"><span>${esc(o.t)}</span></label>`).join("\n        ")}
      </fieldset>
      <fieldset>
        <legend>Jak chcecie pracować?</legend>
        ${DOBOR.miejsca.map((o) => `<label><input type="radio" name="miejsce" value="${o.id}"><span>${esc(o.t)}</span></label>`).join("\n        ")}
      </fieldset>
      <div class="dobor__wynik" aria-live="polite"><p>Zaznacz obie odpowiedzi, a tutaj pojawi się moja propozycja.</p></div>
    </form>
    <script type="application/json" id="dobor-dane">${JSON.stringify(Object.fromEntries(Object.entries(DOBOR.wynik).map(([k, [id, dl]]) => { const u = usluga(id); return [k, { nazwa: u.nazwa, cena: u.cenaMenu, url: adresUslugi(u), opis: nbsp(dl) }]; })))}</script>
  </div>
</section>

<section class="pytania" id="pytania">
  <div class="wrap pytania__siatka">
    <h2>Zanim się umówisz</h2>
    <div class="pytania__lista">
      ${FAQ.map((f) => `<details><summary>${esc(f.p)}</summary><p>${esc(f.o)}</p></details>`).join("\n      ")}
    </div>
  </div>
</section>

${kontakt(false, true)}`,
});

/* ---------- Podstrony usług ---------- */
const rysunekOnline = `<div class="online" role="img" aria-label="Rysunek: rozmowa wideo na laptopie, na ekranie piesek">
        <div class="online__ekran">${PIES.replace('viewBox="0 0 400 420"', 'viewBox="62 52 256 192"').replace('role="img"', 'aria-hidden="true"')}<img src="/assets/logo-112.webp" width="112" height="112" alt=""></div>
        <div class="online__klawiatura"></div>
      </div>`;

const blok = (b) => `<section class="blok">
      <h2>${esc(b.tytul)}</h2>
      <div class="blok__tresc">
        ${(b.akapity || []).map((a) => `<p>${zLinkami(a)}</p>`).join("")}
        ${b.lista ? `<ul class="odhaczone">${b.lista.map((x) => `<li>${ik("ok")}<span>${esc(x)}</span></li>`).join("")}</ul>` : ""}
        ${b.kroki ? `<ol class="kroki">${b.kroki.map((k) => `<li><h3>${esc(k.t)}</h3><p>${esc(k.o)}</p></li>`).join("")}</ol>` : ""}
        ${b.po ? `<p>${esc(b.po)}</p>` : ""}
      </div>
    </section>`;

for (const u of USLUGI) {
  const pelne = u.ceny.some((c) => c.lista);
  strona({
    url: adresUslugi(u), plik: `oferta/${u.id}.html`, aktywna: "oferta", klasa: "ma-pasek",
    tytul: `${u.nazwa}${/[!?]$/.test(u.nazwa) ? " Kurs indywidualny" : ""} | PSYjaciółka Julka`,
    opis: u.opisSeo,
    css: u.zdjecie.rysunek ? ["/pies.css"] : [],
    dane: [
      { "@type": "Service", "@id": `${ADRES}${adresUslugi(u)}#usluga`, name: u.nazwa, serviceType: u.rodzaj, description: u.opisSeo, url: ADRES + adresUslugi(u), provider: FIRMA, ...(u.id === "konsultacja-online" ? {} : { areaServed: { "@type": "City", name: "Warszawa" } }), offers: oferty(u) },
      okruszki(["Strona główna", "/"], ["Oferta i cennik", "/oferta"], [u.nazwa, adresUslugi(u)]),
    ],
    tresc: `<section class="glowa glowa--usluga">
  <div class="wrap glowa__siatka">
    <div class="glowa__tekst">
      <nav class="okruszki" aria-label="Okruszki"><a href="/oferta">Oferta i cennik</a></nav>
      <h1>${esc(u.nazwa)}</h1>
      <p class="glowa__rodzaj">${esc(u.rodzaj)}</p>
      <p class="mocny">${esc(u.lead)}</p>
      ${u.opis.map((o) => `<p>${esc(o)}</p>`).join("\n      ")}
    </div>
    <div class="glowa__obraz">
      ${u.zdjecie.rysunek ? rysunekOnline : obraz(u.zdjecie.plik, u.zdjecie.alt, { sizes: "(max-width: 860px) 92vw, 420px", eager: true })}
    </div>
  </div>
</section>

<section class="wrap koszt${pelne ? " koszt--karty" : ""}" id="cena" aria-label="Cena i zapisy">
  <div class="koszt__panel">
    <div class="koszt__ceny">
      ${u.ceny.map((c) => `<div class="koszt__cena${c.wyroznij ? " koszt__cena--plus" : ""}">
        <p class="koszt__kwota">${esc(c.kwota)}</p>
        <p class="koszt__nazwa">${esc(c.nazwa)}</p>
        ${c.wyroznij ? `<p class="koszt__plus">${esc(c.wyroznij)}</p>` : ""}
        ${c.opis ? `<p class="koszt__opis">${esc(c.opis)}</p>` : ""}
        ${c.lista ? `<p class="koszt__opis">W cenie:</p><ul>${c.lista.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      </div>`).join("\n      ")}
      ${(u.fakty || []).map((f) => `<div class="koszt__fakt"><p class="koszt__haslo">${esc(f.t)}</p><p class="koszt__nazwa">${esc(f.o)}</p></div>`).join("\n      ")}
    </div>
    <div class="koszt__zapis">
      ${u.cenaUwaga ? `<p>${esc(u.cenaUwaga)}</p>` : ""}
      <a class="btn btn--limonka btn--duzy" href="${u.zapis}" ${zewn}>${esc(u.cta)}</a>
    </div>
  </div>
  <div class="koszt__pod">
    ${u.poZapisie ? `<p>${esc(u.poZapisie)}</p>` : ""}
    ${brakTerminu}
  </div>
</section>

<div class="wrap bloki">
    ${u.bloki.map(blok).join("\n    ")}
</div>

<section class="glos">
  <div class="wrap">
    ${cytat(u.opinia, "cytat--duzy")}
    <p class="opinie__zrodlo">Fragment rekomendacji z Facebooka. <a href="/#opinie">Więcej opinii</a></p>
  </div>
</section>

<section class="wrap dalej">
  <h2>Zobacz też</h2>
  ${linkiUslug(u.zobaczTez)}
  <p><a href="/oferta">Cała oferta i cennik</a></p>
</section>

<div class="pasek" data-pasek>
  <span><b>${esc(u.cenaMenu)}</b></span>
  <a class="btn btn--limonka" href="${u.zapis}" ${zewn}>${esc(u.cta)}</a>
</div>`,
  });
}

/* ---------- O mnie ---------- */
const glowny = CERTYFIKATY.find((c) => c.glowny);
const cert = (c) => `<li><a href="/assets/certyfikaty/${c.plik}.webp" data-powieksz data-w="${c.w}" data-h="${c.h}">
          <img src="/assets/certyfikaty/${c.plik}-m.webp" width="${Math.round((c.w * 300) / c.h)}" height="300" alt="Certyfikat: ${esc(c.t)}" loading="lazy" decoding="async">
          <span><b>${esc(c.t)}</b>${esc(c.o)}</span></a></li>`;
strona({
  url: "/o-mnie", plik: "o-mnie.html", aktywna: "o-mnie",
  tytul: "O mnie: Julia Przewoźna, behawiorystka psów | PSYjaciółka Julka",
  opis: "Julia Przewoźna, behawiorystka i trenerka psów z Warszawy. Moja droga od wolontariatu w schroniskach do PSYjaciółki, moja misja i 13 certyfikatów.",
  dane: [FIRMA, okruszki(["Strona główna", "/"], ["O mnie", "/o-mnie"])],
  tresc: `<section class="glowa glowa--usluga">
  <div class="wrap glowa__siatka">
    <div class="glowa__tekst">
      <h1>Cześć, miło Cię tu gościć!</h1>
      <p class="mocny">Nazywam się Julia Przewoźna. Rodzice nigdy nie zgodzili się na psa, a więc postanowiłam się zbuntować. I tak psy stały się całym moim światem :) Prywatnym i zawodowym.</p>
      <p>Jestem behawiorystką i trenerką psów. Uwielbiam dzielić się wiedzą, doświadczeniem i edukować. Kogo? Ludzi! Nosz tak, marzyłam o pracy z psami, ale prawda jest taka, że moje zadanie to przede wszystkim praca z Wami :)</p>
      <p>Od zawsze chciałam pomagać, a dziś chcę mieć swój udział w tworzeniu lepszego świata dla psów: takiego, w którym są rozumiane, ich potrzeby respektowane, a relacje z człowiekiem budowane na zaufaniu i wzajemnym szacunku.</p>
    </div>
    <div class="glowa__obraz">
      ${obraz("julka-z-psami", "Julia stoi w lesie, przed nią siedzą dwa psy i patrzą na nią z uwagą", { sizes: "(max-width: 860px) 92vw, 420px", eager: true, w: 800, h: 1067 })}
    </div>
  </div>
</section>

<section class="misja">
  <div class="wrap misja__siatka">
    <h2>Moja misja</h2>
    <div>
      <p class="misja__glowne">Pomóc Ci lepiej zrozumieć swojego psa: jego potrzeby, emocje i zachowania, również te, które bywają dla Was wyzwaniem.</p>
      <p>Chcę dzielić się wiedzą, wskazówkami i ćwiczeniami, które pozwolą Wam lepiej się rozumieć i budować dobrą codzienność.</p>
      <p>To Wy na co dzień mieszkacie razem pod jednym dachem, a ja jestem na Waszej wspólnej drodze tylko na chwilę, aby pokazać Wam nowe możliwości, podsunąć konkretne rozwiązania i wyposażyć Was w umiejętności, które zostaną z Wami na długo. Od Ciebie potrzebuję przede wszystkim zaangażowania, otwartości i chęci do współpracy.</p>
      <p>A skoro tu jesteś, może właśnie zaczynamy naszą wspólną przygodę? :)</p>
    </div>
  </div>
</section>

<div class="wrap bloki">
  <section class="blok">
    <h2>Moja przygoda z psami</h2>
    <div class="blok__tresc">
      <ol class="kroki">
        <li><h3>Na początku</h3><p>Wszystko zaczęło się na długo przed powstaniem PSYjaciółki. Prowadziłam dom tymczasowy i byłam wolontariuszką, najpierw we wrocławskim schronisku, potem w warszawskim Schronisku na Paluchu.</p></li>
        <li><h3>2020</h3><p>Rozpoczęłam drogę zawodową: kursy, szkolenia i praktyki w czterech różnych szkołach dla psów, u jednych z najlepszych specjalistów w kraju.</p></li>
        <li><h3>2023</h3><p>Z tych doświadczeń, ogromnej miłości do psów i chęci dzielenia się wiedzą powstała PSYjaciółka.</p></li>
        <li><h3>Dziś</h3><p>PSYjaciółka prężnie się rozwija, a ja nieustannie się szkolę. Nie byłoby tego bez Was i Waszego zaufania. Z tego miejsca dziękuję!</p></li>
      </ol>
    </div>
  </section>
</div>

<section class="kwalifikacje" id="kwalifikacje">
  <div class="wrap">
    <h2>Stale się uczę, żeby pomagać lepiej</h2>
    <div class="kwalifikacje__siatka">
      <a class="dyplom" href="/assets/certyfikaty/${glowny.plik}.webp" data-powieksz data-w="${glowny.w}" data-h="${glowny.h}">
        <img src="/assets/certyfikaty/${glowny.plik}.webp" width="${glowny.w}" height="${glowny.h}" alt="Dyplom: ${esc(glowny.t)}" loading="lazy" decoding="async">
        <span><b>${esc(glowny.t)}</b>${esc(glowny.o)}</span>
      </a>
      <ul class="certyfikaty">
        ${CERTYFIKATY.filter((c) => !c.glowny).map(cert).join("\n        ")}
      </ul>
    </div>
  </div>
  <dialog class="powiekszenie" aria-label="Powiększony certyfikat"><button type="button" class="powiekszenie__zamknij">Zamknij</button><img alt=""></dialog>
</section>

<section class="wrap dalej">
  <h2>Rozejrzyj się po mojej ofercie</h2>
  <p>Zobacz, co możemy zrobić razem. Do zobaczenia!</p>
  <p><a class="btn btn--limonka btn--duzy" href="/oferta">Oferta i cennik</a></p>
</section>`,
});

/* ---------- Psia wiedza ---------- */
strona({
  url: "/psia-wiedza", plik: "psia-wiedza.html", aktywna: "psia-wiedza",
  tytul: "Psia wiedza: sygnały stresu i porady o psach | PSYjaciółka Julka",
  opis: "Po czym poznać, że pies jest zestresowany? Sześć sygnałów, które warto znać, i co wtedy zrobić. Do tego krótkie filmy z poradami behawiorystki.",
  dane: [FIRMA, okruszki(["Strona główna", "/"], ["Psia wiedza", "/psia-wiedza"])],
  tresc: `<section class="glowa">
  <div class="wrap">
    <h1>Czy Twój pies właśnie mówi „jest mi źle”?</h1>
    <p class="glowa__lead">Psy komunikują stres na długo, zanim warkną. Poznaj sześć sygnałów i sprawdź, co możesz wtedy zrobić.</p>
  </div>
</section>
<section class="wrap sygnaly" data-sygnaly>
  ${SYGNALY.map((s, i) => `<details name="sygnal"${i === 0 ? " open" : ""}>
    <summary>${esc(s.t)}</summary>
    <div class="sygnal"><p>${esc(s.w)}</p><p class="sygnal__rada"><b>Co możesz zrobić?</b> ${esc(s.d)}</p></div>
  </details>`).join("\n  ")}
</section>
<section class="porady">
  <div class="wrap">
    <h2>Porady z mojego TikToka</h2>
    <ul class="porady__lista">
      ${PORADY.map((p) => `<li><a href="${KONTAKT.tiktok}/video/${p.id}" ${zewn}><h3>${esc(p.t)}</h3><p>${esc(p.o)}</p><span>Obejrzyj na TikToku</span></a></li>`).join("\n      ")}
    </ul>
    <p class="porady__profile">Więcej krótkich filmów znajdziesz na <a href="${KONTAKT.tiktok}" ${zewn}>TikToku</a> i <a href="${KONTAKT.instagram}" ${zewn}>Instagramie</a>.</p>
  </div>
</section>
${kontakt(false)}`,
});

/* ---------- Polityka prywatności i 404 ---------- */
strona({
  url: "/polityka-prywatnosci", plik: "polityka-prywatnosci.html", noindex: true,
  tytul: "Polityka prywatności | PSYjaciółka Julka",
  opis: "Informacje o przetwarzaniu danych osobowych na stronie PSYjaciółka Julka.",
  tresc: `<div class="wrap prawne">\n${POLITYKA}\n</div>`,
});
strona({
  url: "/404", plik: "404.html", noindex: true,
  tytul: "Nie ma takiej strony | PSYjaciółka Julka",
  opis: "Ta strona nie istnieje. Przejdź do oferty albo na stronę główną.",
  tresc: `<section class="glowa zguba">
  <div class="wrap">
    <svg class="zguba__slad" viewBox="0 0 320 110" width="320" height="110" aria-hidden="true"><use href="#i-lapa" x="0" y="66" width="34" height="34" transform="rotate(70 17 83)"/><use href="#i-lapa" x="70" y="30" width="34" height="34" transform="rotate(80 87 47)"/><use href="#i-lapa" x="140" y="62" width="34" height="34" transform="rotate(95 157 79)"/><use href="#i-lapa" x="210" y="26" width="34" height="34" transform="rotate(110 227 43)"/><use href="#i-lapa" x="276" y="56" width="34" height="34" transform="rotate(130 293 73)"/></svg>
    <h1>Ten trop się urwał</h1>
    <p class="glowa__lead">Nie ma takiej strony. Wszystkie zajęcia i ceny znajdziesz w ofercie.</p>
    <p><a class="btn btn--limonka btn--duzy" href="/oferta">Oferta i cennik</a> <a class="btn btn--bialy btn--duzy" href="/">Strona główna</a></p>
  </div>
</section>`,
});

/* ---------- Mapa witryny ---------- */
const dzis = new Date().toISOString().slice(0, 10);
writeFileSync(join(CEL, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${strony.filter((s) => !s.noindex).map((s) => `  <url><loc>${ADRES}${s.url}</loc><lastmod>${dzis}</lastmod></url>`).join("\n")}
</urlset>
`, "utf8");
writeFileSync(join(CEL, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${ADRES}/sitemap.xml\n`, "utf8");

console.log(`Zbudowano ${strony.length} stron:\n` + strony.map((s) => `  ${s.url}  (${s.plik})`).join("\n"));
