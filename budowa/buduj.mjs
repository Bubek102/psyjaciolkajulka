/* Buduje całą stronę z budowa/dane.mjs.  Użycie:  node budowa/buduj.mjs  (bez żadnych zależności) */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ADRES, KONTAKT, LICZBY, HASLA, ZAPISY, GRUPY, USLUGI, DLA_KOGO_KONSULTACJA, POROWNANIA, MIEJSCA, OPINIE, OPINIE_PELNE, OPINIE_GLOWNA, CERTYFIKATY, FAQ_GLOWNA, FAQ, SYGNALY, PORADY, DOBOR,
} from "./dane.mjs";
import { PORADNIKI } from "./poradniki.mjs";

const TU = dirname(fileURLToPath(import.meta.url));
const CEL = join(TU, "..");
const PIES = readFileSync(join(TU, "pies.svg"), "utf8").trim().replace('role="img"', 'aria-hidden="true"');
const MAPA = readFileSync(join(TU, "mapa.svg"), "utf8").trim();
const API = readFileSync(join(CEL, "api/terminy.mjs"), "utf8");
const POLITYKA = readFileSync(join(TU, "polityka.html"), "utf8").trim();
const REGULAMIN = readFileSync(join(TU, "regulamin.html"), "utf8").trim();
const usluga = (id) => {
  const u = USLUGI.find((x) => x.id === id);
  if (!u) throw new Error(`Nie ma usługi „${id}” w dane.mjs`);
  return u;
};
const adresUslugi = (u) => `/oferta/${u.id}`;

/* ---------- Tekst ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const zLinkami = (s) => esc(s).replace(LINK, (_, t, a) => `<a class="link" href="${a}"${a.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`);
const bezLinkow = (s) => s.replace(LINK, "$1");

/* Polska typografia: spójniki, liczby z jednostką i myślniki nie zostają same na końcu linii. */
const nbsp = (s) => {
  return s
    .replace(/(?<=^|[\s\u00a0(„])([aiouwzAIOUWZ])\s+/g, "$1\u00a0")
    .replace(/(\d)\s+(zł|tys|minut|godzin|psów|psy|spotkań|treningów|spacerów|konsultacji|miesi|tygodni|miejsc|m\b)/g, "$1\u00a0$2")
    .replace(/(\d\.)\s+(miesi)/g, "$1\u00a0$2")
    .replace(/(\d{3}) (\d{3}) (\d{3})/g, "$1\u00a0$2\u00a0$3")
    .replace(/(\d)-(?=\p{L})/gu, "$1-\u2060")
    .replace(/\b([eE])-(?=mail)/g, "$1-\u2060")
    .replace(/([\d\p{L}]\.?)–(?=[\d\p{L}])/gu, "$1\u2060–\u2060")
    .replace(/\b(ok|min|np)\.\s+/g, "$1.\u00a0")
    .replace(/(\S)\s+([–×])\s/g, "$1\u00a0$2 ");
};
/* Układ rozsuwa sąsiednie elementy na ekranie, ale wyszukiwarki i asystenci AI czytają sam tekst.
   Bez spacji widzą „Konsultacja behawioralna350 zł”. W logo „PSYjaciółka” zostaje sklejona celowo. */
const rozdziel = (html) => html
  .replace(/(<\/(?:span|b|a)>)(?=<(?:span|b|a)\b)/g, "$1 ")
  .replace(/(?<!<b>PSY)<\/b>(?=[\p{L}\d])/gu, "</b> ")
  .replace(/<\/span>(?=\p{Lu})/gu, "</span> ");
const typografia = (html) => {
  let surowe = 0;
  return rozdziel(html).split(/(<[^>]+>)/).map((c) => {
    if (c.startsWith("<")) {
      if (/^<(script|style|svg)\b/i.test(c)) surowe++;
      if (/^<\/(script|style|svg)>/i.test(c)) surowe--;
      return c;
    }
    return surowe || !c.trim() ? c : nbsp(c);
  }).join("");
};

/* ---------- Części wspólne ---------- */
const ik = (id) => `<svg class="ik" viewBox="0 0 ${id === "paw" ? "64 64" : "24 24"}" width="20" height="20" aria-hidden="true"><use href="#i-${id}"/></svg>`;

const rysik = (w) => `fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const kreska = rysik(2);
const SYMBOLE = {
  paw: '<ellipse cx="32" cy="42" rx="14" ry="12"/><ellipse cx="14" cy="28" rx="6.5" ry="8.5" transform="rotate(-20 14 28)"/><ellipse cx="25" cy="16" rx="6.5" ry="9"/><ellipse cx="39" cy="16" rx="6.5" ry="9"/><ellipse cx="50" cy="28" rx="6.5" ry="8.5" transform="rotate(20 50 28)"/>',
  dol: `<path ${rysik(2.6)} d="M6 9.5l6 6 6-6"/>`,
  check: `<path ${rysik(2.6)} d="M4.5 12.5l4.5 4.5L19.5 7"/>`,
  nie: `<path ${rysik(2.6)} d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>`,
  uwaga: `<g ${kreska}><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.4v.1"/></g>`,
  cal: `<g ${kreska}><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/><circle cx="12" cy="15.5" r="1.5" fill="currentColor"/></g>`,
  heart: `<path ${kreska} d="M12 20s-7.5-4.6-9-9.4C1.9 7 4.2 4 7.4 4c2 0 3.5 1.1 4.6 2.7C13.1 5.1 14.6 4 16.6 4c3.2 0 5.5 3 4.4 6.6C19.5 15.4 12 20 12 20z"/>`,
  home: `<g ${kreska}><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/></g>`,
  video: `<g ${kreska}><rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="M15.5 10.5l6-3.5v10l-6-3.5z"/></g>`,
  phone: `<path ${kreska} d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>`,
  sprout: `<g ${kreska}><path d="M12 21v-9"/><path d="M12 12C12 7 8 4 3 4c0 5 4 8 9 8z"/><path d="M12 14c0-4 3-7 8-7 0 4-3 7-8 7z"/></g>`,
  search: `<g ${kreska}><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></g>`,
  circle: `<g ${kreska}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></g>`,
  grupa: `<g ${kreska}><circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c.4-4 2.9-6 6.2-6s5.8 2 6.2 6"/><path d="M15.5 5a3.2 3.2 0 0 1 0 6M17.6 14.4c2.200.7 3.4 2.6 3.6 5.6"/></g>`,
  slonce: `<g ${kreska}><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></g>`,
  mail: `<g ${kreska}><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/></g>`,
  dymek: `<g ${kreska}><path d="M20.5 11.5c0 4-3.8 7-8.5 7-1 0-2-.1-2.9-.4L4.5 20l1.1-3.5c-1.3-1.3-2.1-3-2.1-5 0-4 3.8-7 8.5-7s8.5 3 8.5 7z"/><path d="M8.5 11.5v.1M12 11.5v.1M15.5 11.5v.1"/></g>`,
  ig: `<g ${kreska}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></g>`,
  tiktok: `<path ${kreska} d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.4 4.6 5 5"/>`,
  fb: `<path ${kreska} d="M14 21v-8h3l.5-3.5H14V7.6c0-1 .4-1.6 1.7-1.6H18V3a20 20 0 0 0-2.8-.2C12.6 2.8 11 4.4 11 7.2v2.3H8V13h3v8"/>`,
};
const IKONY = `<svg width="0" height="0" class="ikony" aria-hidden="true">
${Object.entries(SYMBOLE).map(([id, d]) => `  <symbol id="i-${id}" viewBox="0 0 ${id === "paw" ? "64 64" : "24 24"}">${d}</symbol>`).join("\n")}
</svg>`;

/* Smycz: linka z karabińczykiem, która dopina się do wskazanej usługi (ruch w app.js). */
const SMYCZ = `<span class="leash" aria-hidden="true"><span class="leash__line"></span><svg class="leash__hook" viewBox="0 0 38 24" width="38" height="24"><path class="leash__bend" d="M2 0v4a8 8 0 0 0 8 8h4"/><path class="leash__metal" d="M13 8.5h3.5v7H13zM16.5 12h3a6 6 0 0 1 6-5.5h4a5.5 5.5 0 0 1 0 11h-5"/></svg></span>`;

/* Rozwijana oferta jest bez cen (prośba Julki). Ceny ma tylko skrót cennika na /oferta. */
const listaUslug = ({ ceny = false, koniec = '<a class="menu-list__all" href="/oferta">Cała oferta i cennik na jednej stronie</a>' } = {}) => `<div class="menu-list" data-leash>
      ${SMYCZ}
      ${GRUPY.map((g) => `<div class="menu-list__group">
        <p class="menu-list__title">${esc(g.nazwa)}</p>
        <ul>${g.uslugi.map(usluga).map((u) => `
          <li><a href="${adresUslugi(u)}" data-bark="${esc(u.szczek)}"><span>${esc(u.nazwa)}</span>${ceny ? `<span class="menu-list__price">${esc(u.cenaMenu)}</span>` : ""}</a></li>`).join("")}
        </ul>
      </div>`).join("\n      ")}
      ${koniec}
    </div>`;
const panelOferty = (id, menu = false) => `<div class="drop__panel${menu ? " drop__panel--menu" : ""}" id="${id}"><div class="drop__inner">${listaUslug()}</div></div>`;

/* Telefony z bardzo gęstym ekranem (3 piksele na punkt) dostają zdjęcie dwukrotnej gęstości: różnicy nie widać, a waży połowę mniej. */
const rozmiary = (s) => s.replace(/^(\([^)]+\)) ([^,]+)/, (caly, warunek, szer) => `${warunek} and (min-resolution: 2.5dppx) calc(${szer} * .67), ${caly}`);
const obraz = (plik, alt, { sizes, eager = false, w = 800, h = 1000, klasa = "" }) => {
  const s = [480, 800, 1100].map((n) => `/assets/zdjecia/${plik}-${n}.webp ${n}w`).join(", ");
  return `<img${klasa ? ` class="${klasa}"` : ""} src="/assets/zdjecia/${plik}-800.webp" srcset="${s}" sizes="${rozmiary(sizes)}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
};
const JULKA = "Julia Przewoźna stoi w lesie, przed nią siedzą dwa psy i patrzą na nią z uwagą";
/* Pierwszy ekran: Julka i psy wycięte z tego samego zdjęcia, żeby „wychodziły” ponad łuk. */
const WYCIETA = [360, 540, 720].map((n) => `/assets/zdjecia/julka-wycieta-${n}.webp ${n}w`).join(", ");
const WYCIETA_ROZMIAR = rozmiary("(max-width: 860px) 180px, 330px");
const laptop = (opis) => `<div class="laptop"${opis ? ` role="img" aria-label="${esc(opis)}"` : ' aria-hidden="true"'}>
        <div class="laptop__screen">${PIES.replace('viewBox="0 0 400 420"', 'viewBox="62 52 256 192"')}<img src="/assets/logo-112.webp" width="112" height="112" alt=""></div>
        <div class="laptop__keys"></div>
      </div>`;
const zdjecieUslugi = (u, opcje) => (u.zdjecie.rysunek ? laptop(opcje.eager ? "Rysunek: rozmowa wideo na laptopie, na ekranie piesek" : "") : obraz(u.zdjecie.plik, u.zdjecie.alt, opcje));
/* Zdjęcie usługi „przepływa” z listy na jej stronę (przejścia między podstronami, tylko CSS). */
const przejscie = (id) => ` style="view-transition-name:foto-${id}"`;

const zewn = 'target="_blank" rel="noopener"';
const list = (temat, wstep = "") => `mailto:${KONTAKT.email}?subject=${encodeURIComponent(temat)}&amp;body=${encodeURIComponent(`Cześć Julka!\n\n${wstep}Imię i wiek psa: \nZ czym się mierzymy: \nDzielnica lub miasto: \nMój numer telefonu: \n`)}`;
const LIST = list("Pytanie o zajęcia z psem");
const listDo = (u) => list(`Pytanie o termin: ${u.nazwa}`, `Chcę zapytać o termin: ${u.nazwa}.\n\n`);

/* Kalendarz Cal.com danej usługi. Gdy nie ma w nim terminów, app.js zamienia przycisk na „Zapytaj o termin”. */
const kalendarz = (u) => {
  const a = new URL(u.zapis);
  if (a.hostname !== "cal.com") return null;
  const k = a.pathname.split("/").pop();
  if (!API.includes(`"${k}"`)) throw new Error(`Dopisz kalendarz „${k}” do api/terminy.mjs`);
  return k;
};
const zapis = (u) => `href="${u.zapis}" ${zewn}${kalendarz(u) ? ` data-zapis="${kalendarz(u)}" data-mail="${listDo(u)}"` : ""}`;
const naglowek = (nad, tytul, wstep = "", h = "h2") => `<div class="section__head">
      <p class="eyebrow reveal">${nad}</p>
      <${h} class="h2 reveal">${tytul}</${h}>
      ${wstep ? `<p class="section__lead reveal">${wstep}</p>` : ""}
    </div>`;

const logoNapis = "<span><b>PSY</b>jaciółka <em>Julka</em></span>";
/* „Umów się” w górnym pasku i menu telefonu na każdej stronie otwiera główną stronę kalendarza Julki ze wszystkimi zajęciami.
   Przycisk pływający robi to samo, a na stronach kursów i spacerów prowadzi prosto do zapisu na te zajęcia. */
const UMOW = { t: "Umów się", opis: "Umów się: wybierz zajęcia w kalendarzu", link: `href="${ZAPISY.kalendarz}" ${zewn}` };
const plywajacy = (u) => (u?.cta.startsWith("Zapisz") ? { t: "Zapisz się", opis: `Zapisz się: ${u.nazwa}`, link: zapis(u) } : UMOW);
const gora = (aktywna, doKontaktu) => {
  const l = (href, t, id) => `<a href="${href}"${aktywna === id ? ' aria-current="page"' : ""}>${t}</a>`;
  return `<a class="skip" href="#tresc">Przejdź do treści</a>
<header class="nav">
  <div class="wrap nav__inner">
    <a class="logo" href="/" aria-label="PSYjaciółka Julka, strona główna">
      <img class="logo__img" src="/assets/logo-112.webp" width="54" height="54" alt="">
      ${logoNapis}
    </a>
    <nav class="nav__links" aria-label="Główna nawigacja">
      <div class="drop" data-drop>
        <a class="drop__btn" href="/oferta" data-drop-btn="menu-oferta"${aktywna === "oferta" ? ' aria-current="page"' : ""}>Oferta ${ik("dol")}</a>
        ${panelOferty("menu-oferta", true)}
      </div>
      ${l("/o-mnie", "O mnie", "o-mnie")}
      ${l("/opinie", "Opinie", "opinie")}
      ${l("/psia-wiedza", "Psia wiedza", "psia-wiedza")}
      ${l("/regulamin", "Regulamin", "regulamin")}
      ${l(doKontaktu, "Kontakt", "kontakt")}
    </nav>
    <a class="btn btn--accent btn--small nav__cta" ${UMOW.link} aria-label="${esc(UMOW.opis)}">${UMOW.t}</a>
    <button type="button" class="nav__burger" aria-label="Otwórz menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
  </div>
  <div class="mobile-menu" id="mobile-menu" hidden>
    <div class="drop" data-drop>
      <a class="drop__btn" href="/oferta" data-drop-btn="telefon-oferta">Oferta i cennik ${ik("dol")}</a>
      ${panelOferty("telefon-oferta")}
    </div>
    <a href="/o-mnie">O mnie</a>
    <a href="/opinie">Opinie</a>
    <a href="/psia-wiedza">Psia wiedza</a>
    <a href="/regulamin">Regulamin</a>
    <a href="${doKontaktu}">Kontakt</a>
    <a class="btn btn--accent btn--big" ${UMOW.link}>${ik("cal")} ${UMOW.t}</a>
    <a class="btn btn--ghost btn--big" href="${KONTAKT.telefonLink}">${ik("phone")} ${KONTAKT.telefon}</a>
  </div>
</header>`;
};

const stopka = () => `<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <img src="/assets/logo-360.webp" width="132" height="132" alt="Logo PSYjaciółka Julka: szkolenie i terapia behawioralna psów" loading="lazy">
      <p>Julia Przewoźna, behawiorystka i trenerka psów. Warszawa i online.</p>
    </div>
    <nav aria-label="Oferta">
      <p class="footer__title">Oferta</p>
      <ul>${USLUGI.map((u) => `<li><a href="${adresUslugi(u)}">${esc(u.nazwa)}</a></li>`).join("")}<li><a href="/oferta">Cały cennik</a></li></ul>
    </nav>
    <div>
      <p class="footer__title">Kontakt</p>
      <ul>
        <li><a href="${KONTAKT.telefonLink}">${KONTAKT.telefon}</a></li>
        <li><a href="mailto:${KONTAKT.email}">${KONTAKT.email}</a></li>
        <li><a href="${KONTAKT.instagram}" ${zewn}>Instagram</a></li>
        <li><a href="${KONTAKT.tiktok}" ${zewn}>TikTok</a></li>
        <li><a href="${KONTAKT.facebook}" ${zewn}>Facebook</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap">
    <div class="footer__bottom">
      <p>© PSYjaciółka Julka</p>
      <p><a href="/regulamin">Regulamin</a> <a href="/polityka-prywatnosci">Polityka prywatności</a> <button type="button" class="jak-link" data-zgoda-otworz>Ustawienia cookies</button></p>
    </div>
  </div>
</footer>`;

/* ---------- Dane dla wyszukiwarek i asystentów AI ---------- */
const OSOBA = {
  "@type": "Person", "@id": `${ADRES}/o-mnie#julia`, name: "Julia Przewoźna", alternateName: "PSYjaciółka Julka",
  jobTitle: "Behawiorystka i trenerka psów", url: `${ADRES}/o-mnie`, image: `${ADRES}/assets/zdjecia/julka-z-psami-1100.webp`,
  worksFor: { "@id": `${ADRES}/#firma` },
  knowsAbout: ["behawioryzm psów", "lęk i agresja u psów", "lęk separacyjny u psów", "wychowanie szczeniąt", "szkolenie psów z posłuszeństwa", "komunikacja i mowa ciała psów"],
  hasCredential: CERTYFIKATY.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c.t, description: c.o })),
  sameAs: [KONTAKT.instagram, KONTAKT.tiktok, KONTAKT.facebook],
};
const FIRMA = {
  "@type": "ProfessionalService",
  "@id": `${ADRES}/#firma`,
  name: "PSYjaciółka Julka",
  description: "Szkolenie i terapia behawioralna psów: konsultacje w domu i online, treningi, kursy dla szczeniąt i spacery grupowe.",
  slogan: "Spokojny pies, szczęśliwy opiekun",
  url: `${ADRES}/`,
  telephone: "+48782699548",
  email: KONTAKT.email,
  image: `${ADRES}/assets/og-julka.jpg`,
  logo: `${ADRES}/assets/ikona-512.png`,
  priceRange: "75–1080 zł",
  currenciesAccepted: "PLN",
  knowsLanguage: "pl",
  address: { "@type": "PostalAddress", addressLocality: "Warszawa", addressCountry: "PL" },
  areaServed: { "@type": "City", name: "Warszawa" },
  founder: { "@id": `${ADRES}/o-mnie#julia` },
  sameAs: [KONTAKT.instagram, KONTAKT.tiktok, KONTAKT.facebook],
};
/* Pełny opis firmy i certyfikatów jest na stronie głównej, /oferta i /o-mnie. Gdzie indziej wystarczy skrót z tym samym @id. */
const skrot = (o, pola) => Object.fromEntries(["@type", "@id", "name", "url", ...pola].map((k) => [k, o[k]]));
const FIRMA_SKROT = skrot(FIRMA, ["telephone", "image", "priceRange", "address", "areaServed", "founder"]);
const OSOBA_SKROT = skrot(OSOBA, ["jobTitle", "image", "worksFor"]);
const oferty = (u) => u.ceny.map((c) => ({
  "@type": "Offer", name: c.dane?.name ?? c.nazwa, ...(c.opis || c.dopisek ? { description: c.opis || c.dopisek } : {}), price: c.dane?.price ?? c.kwota.replace(/\D/g, ""), priceCurrency: "PLN", url: ADRES + adresUslugi(u),
}));
/* Strona główna pokazuje tylko część cen, a /oferta wszystkie. Dane mówią dokładnie to samo co ekran. */
const katalog = (ceny) => ({
  "@type": "OfferCatalog", name: "Oferta i cennik",
  itemListElement: USLUGI.map((u) => ({ "@type": "OfferCatalog", name: u.nazwa, url: ADRES + adresUslugi(u), itemListElement: ceny(u) })),
});
const okruszki = (...p) => ({
  "@type": "BreadcrumbList",
  itemListElement: p.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: ADRES + url })),
});
const pytaniaDane = (lista) => ({
  "@type": "FAQPage", mainEntity: lista.map((f) => ({ "@type": "Question", name: f.p, acceptedAnswer: { "@type": "Answer", text: bezLinkow(f.o) } })),
});

const zMarka = (t) => (t.length + 20 <= 62 ? `${t} | PSYjaciółka Julka` : t);

/* Data zmiany strony idzie do mapy witryny i opisu artykułu. Zmienia się tylko wtedy, gdy zmieni się treść,
   a nie przy każdym budowaniu, bo Google pomija daty, które nic nie znaczą. */
const dzis = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Warsaw" });
const DATY_PLIK = join(TU, "daty.json");
const DATY = existsSync(DATY_PLIK) ? JSON.parse(readFileSync(DATY_PLIK, "utf8")) : {};
const dataZmiany = (url, tekst) => {
  const odcisk = createHash("sha1").update(tekst).digest("hex").slice(0, 12);
  if (DATY[url]?.odcisk !== odcisk) DATY[url] = { odcisk, data: dzis };
  return DATY[url].data;
};

const strony = [];
function strona({ url, plik, tytul, opis, aktywna, tresc, dane = [], skrypty = [], klasa = "", noindex = false, preload = "", fab = true, og = "/assets/og-julka.jpg", ogAlt = "Julka z dwoma psami w lesie i napis: Spokojny pies, szczęśliwy opiekun", zdjecia = [], typ = "website", doZapisu }) {
  const kanon = ADRES + url;
  const zmiana = dataZmiany(url, tytul + opis + tresc);
  dane.filter((d) => d["@type"] === "Article").forEach((d) => { d.dateModified ??= zmiana; });
  // Drugi piesek na tej samej stronie korzysta z gradientów pierwszego, inaczej identyfikatory by się powtarzały.
  let pieski = 0;
  tresc = tresc.replace(/(<svg class="dog"[^>]*>)\s*<defs>[\s\S]*?<\/defs>/g, (calosc, poczatek) => (pieski++ ? poczatek : calosc));
  const zPsem = tresc.includes('class="dog"');
  const html = `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(tytul)}</title>
  <meta name="description" content="${esc(opis)}">
${noindex ? '  <meta name="robots" content="noindex, follow">\n' : `  <meta name="robots" content="index, follow, max-image-preview:large">\n  <link rel="canonical" href="${kanon}">\n`}  <meta name="theme-color" content="#fbf6ee">
  <link rel="icon" href="/assets/ikona.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/ikona-192.png" type="image/png" sizes="192x192">
  <link rel="apple-touch-icon" href="/assets/ikona-apple.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta property="og:type" content="${typ}">
  <meta property="og:locale" content="pl_PL">
  <meta property="og:site_name" content="PSYjaciółka Julka">
  <meta property="og:url" content="${kanon}">
  <meta property="og:title" content="${esc(tytul)}">
  <meta property="og:description" content="${esc(opis)}">
  <meta property="og:image" content="${ADRES}${og}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(ogAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <script>document.documentElement.classList.add("js")</script>
  <link rel="preload" href="/assets/fonts/fraunces-normal-latin-2.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/manrope-normal-latin-2.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/fraunces-normal-latin-ext-2.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/manrope-normal-latin-ext-2.woff2" as="font" type="font/woff2" crossorigin>
${preload ? `  ${preload}\n` : ""}  <link rel="stylesheet" href="/styles.css">
${zPsem ? '  <link rel="stylesheet" href="/pies.css">\n' : ""}${dane.length ? `  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": dane })}</script>\n` : ""}</head>
<body${klasa ? ` class="${klasa}"` : ""}>
${typografia(gora(aktywna, tresc.includes('id="kontakt"') ? "#kontakt" : "/#kontakt"))}
<main id="tresc">
${typografia(tresc)}
${fab ? `<a class="fab is-hidden" ${plywajacy(doZapisu).link} aria-label="${esc(plywajacy(doZapisu).opis)}">${ik("cal")}<span>${plywajacy(doZapisu).t}</span></a>\n` : ""}</main>
${typografia(stopka())}
${IKONY}
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":"/api/*"}}]},"eagerness":"moderate"}]}</script>
<script src="/app.js" defer onerror="document.documentElement.classList.remove('js')"></script>
${skrypty.map((s) => `<script src="${s}" defer></script>\n`).join("")}<script src="/zgoda.js" defer></script>
</body>
</html>
`;
  const cel = join(CEL, plik);
  mkdirSync(dirname(cel), { recursive: true });
  writeFileSync(cel, html, "utf8");
  strony.push({ url, plik, noindex, tytul, opis, zdjecia, zmiana });
}

/* ---------- Klocki treści ---------- */
const ILE_OPINII = OPINIE_PELNE.reduce((n, g) => n + g.lista.length, 0);
// Pełna wersja cytowanej opinii na /opinie: szukana po treści, żeby link nigdy nie prowadził do kogoś innego
const samTekst = (t) => t.toLowerCase().replace(/[^\p{L}\d]+/gu, " ").trim();
const idOpinii = (g, i) => `opinia-${g.id}-${i + 1}`;
const pelnaOpinia = (id) => {
  const poczatek = samTekst(OPINIE[id].tekst).slice(0, 45);
  for (const g of OPINIE_PELNE) {
    const i = g.lista.findIndex((o) => samTekst(o.tekst.join(" ")).includes(poczatek));
    if (i >= 0) return `/opinie#${idOpinii(g, i)}`;
  }
  throw new Error(`Nie ma pełnej wersji opinii „${id}” w OPINIE_PELNE`);
};
const cytat = (id, klasa = "") => {
  const o = OPINIE[id];
  return `<figure class="quote ${klasa}">
        <blockquote><p>${klasa.includes("big") ? `„${esc(o.tekst)}”` : esc(o.tekst)}</p></blockquote>
        <figcaption>${esc(o.kto)}</figcaption>
      </figure>`;
};

const pytania = (lista, tytul = "Zanim się <em>umówisz</em>") => `<section class="section faq" id="pytania">
  <div class="wrap faq__grid">
    <div>
      <p class="eyebrow reveal">Pytania</p>
      <h2 class="h2 reveal">${tytul}</h2>
      <p class="reveal">Nie ma tu Twojego pytania? Zadzwoń albo napisz, chętnie odpowiem.</p>
      <a class="btn btn--ghost reveal" href="${KONTAKT.telefonLink}">${ik("phone")} ${KONTAKT.telefon}</a>
    </div>
    <div class="faq__list">
      ${lista.map((f, i) => `<details class="reveal"${i === 0 ? " open" : ""}><summary>${esc(f.p)}</summary><p>${zLinkami(f.o)}</p></details>`).join("\n      ")}
    </div>
  </div>
</section>`;

const dobor = (h = "h3", cena = (u) => u.cenaMenu) => `<div class="matcher reveal" id="dobierz">
      <div class="matcher__intro">
        <${h}>Nie wiesz, od czego zacząć?</${h}>
        <p>Odpowiedz na dwa pytania, a podpowiem, którą formę wybrać.</p>
      </div>
      <form class="matcher__form" data-matcher>
        <fieldset>
          <legend>Co Was do mnie sprowadza?</legend>
          ${DOBOR.potrzeby.map((o) => `<label><input type="radio" name="potrzeba" value="${o.id}"><span>${esc(o.t)}</span></label>`).join("\n          ")}
        </fieldset>
        <fieldset>
          <legend>Jak chcecie pracować?</legend>
          ${DOBOR.miejsca.map((o) => `<label><input type="radio" name="miejsce" value="${o.id}"><span>${esc(o.t)}</span></label>`).join("\n          ")}
        </fieldset>
      </form>
      <div class="matcher__result" aria-live="polite">
        <p class="matcher__placeholder">${ik("paw")}Zaznacz obie odpowiedzi, a tutaj pojawi się moja propozycja.</p>
      </div>
      <script type="application/json" id="dobor-dane">${JSON.stringify(Object.fromEntries(Object.entries(DOBOR.wynik).map(([k, [id, dl]]) => { const u = usluga(id); return [k, { nazwa: u.nazwa, cena: nbsp(cena(u)), url: adresUslugi(u), opis: nbsp(dl) }]; })))}</script>
    </div>`;

const sygnaly = () => `<div class="signals reveal" data-signals>
      <div class="signals__list">
        ${SYGNALY.map((s, i) => `<a href="#sygnal-${i + 1}">${esc(s.t)}</a>`).join("\n        ")}
      </div>
      <div class="signals__stage">
        ${SYGNALY.map((s, i) => `<div class="signals__panel" id="sygnal-${i + 1}">
          <span class="signals__index">0${i + 1} / 0${SYGNALY.length}</span>
          <h3 class="signals__title">${esc(s.t)}</h3>
          <p class="signals__what">${esc(s.w)}</p>
          <p class="signals__do"><b>Co możesz zrobić?</b> ${esc(s.d)}</p>
        </div>`).join("\n        ")}
      </div>
    </div>`;

/* Na stronie usługi pierwszy przycisk zapisuje właśnie na nią, a e-mail zostaje na liście obok. */
const kontakt = (u) => `<section class="contact" id="kontakt">
  <div class="wrap">
    <div class="contact__card reveal">
      <div class="contact__copy">
        <h2 class="h2">Twój pies zasługuje na to, <em>żeby go usłyszeć</em>.</h2>
        <p>${u ? "Porozmawiajmy o Twoim psie. Umów się już dziś albo zadzwoń i opowiedz, z czym się mierzycie." : `Porozmawiajmy o Twoim psie. Umów się już dziś: wybierz <a class="link" href="/oferta">termin zajęć</a> albo <a class="link" href="${LIST}">napisz do mnie</a>, z czym się mierzycie.`}</p>
        <div class="contact__actions">
          <a class="btn btn--accent btn--big" ${zapis(u || usluga("konsultacja-behawioralna"))}>${ik("cal")} ${u ? esc(u.cta) : "Umów konsultację"}</a>
          <a class="btn btn--ghost-light btn--big" href="${KONTAKT.telefonLink}">${ik("phone")} ${KONTAKT.telefon}</a>
        </div>
      </div>
      <ul class="socials">
        <li><a href="${KONTAKT.instagram}" ${zewn}>${ik("ig")}<span><b>Instagram</b>@psyjaciolka.julka</span></a></li>
        <li><a href="${KONTAKT.tiktok}" ${zewn}>${ik("tiktok")}<span><b>TikTok</b>@psyjaciolka.julka</span></a></li>
        <li><a href="${KONTAKT.facebook}" ${zewn}>${ik("fb")}<span><b>Facebook</b>PSYjaciółka Julka</span></a></li>
        <li><a href="mailto:${KONTAKT.email}">${ik("mail")}<span><b>E-mail</b>${KONTAKT.email}</span></a></li>
      </ul>
    </div>
  </div>
</section>`;

const PIECZATKA = `<svg class="photo__badge" viewBox="0 0 200 200" aria-hidden="true">
          <defs><path id="ring-path" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0"/></defs>
          <circle class="disc" cx="100" cy="100" r="98"/>
          <g class="ring"><text><textPath href="#ring-path" textLength="486" lengthAdjust="spacing">PSYjaciółka Julka • behawiorystka psów •</textPath></text></g>
          <circle class="core" cx="100" cy="100" r="54"/>
          <use class="paw" href="#i-paw" x="70" y="68" width="60" height="60"/>
        </svg>`;

const tys = (n) => `${n.replace(".", ",")} tys.`;

/* ---------- Strona główna ---------- */
const KARTY = [
  { kadr: "60%", zdj: usluga("konsultacja-behawioralna").zdjecie, t: "Coś Cię martwi w zachowaniu psa", o: DLA_KOGO_KONSULTACJA },
  { kadr: "18%", zdj: usluga("szczeniak-na-chacie").zdjecie, t: "Masz w domu szczeniaka", o: "Pies nie rodzi się z instrukcją obsługi, a Ty nie musisz wiedzieć wszystkiego od pierwszego dnia. Od tego masz mnie! W kursie indywidualnym szczeniak poznaje też mojego dorosłego psa i trenuje z innymi szczeniakami." },
  { kadr: "78%", zdj: usluga("posluszenstwo-podstawowe").zdjecie, t: "Chcecie się uczyć i spacerować", o: "Przywołanie, luźna smycz, skupienie i dobre psie relacje. Sam na sam albo w małej grupie." },
];
/* Wiersze cen na kartach strony głównej. Układ i zapis cen ustaliła Julka (01.2027), na /oferta i stronach usług jest pełny cennik. */
const uwaga = (u) => (u.uwaga ? `<p class="alert">${ik("uwaga")}<span>${esc(u.uwaga)}</span></p>` : "");
const wierszKarty = (href, szczek, nazwa, { cena, za = "", pod = [] }) => `<li><a href="${href}" data-bark="${esc(szczek)}"><span>${esc(nazwa)}</span><b>${esc(cena)}${za ? ` <small>${esc(za)}</small>` : ""}</b></a>${pod.map((t) => `<p>${esc(t)}</p>`).join("")}</li>`;
const wierszeKarty = (u) => wierszKarty(adresUslugi(u), u.szczek, u.nazwa, u.naGlownej || { cena: u.cenaMenu })
  + (u.id === "konsultacja-behawioralna" ? wierszKarty(`${adresUslugi(u)}#cena`, u.szczek, "Kolejna konsultacja", { cena: u.ceny[1].kwota }) : "");
// w doborze cena stoi sama, więc spacery zostają przy „od 75 zł” (75 zł jest tylko w pakiecie)
const cenaNaGlownej = (u) => u.naGlownej?.krotko || u.cenaMenu;
const ILE_CEN_NA_GLOWNEJ = { "konsultacja-behawioralna": 2, "spacery-grupowe": 2 };
const UJECIA = [["trening-indywidualny", "Trening indywidualny"], ["psie-przedszkole", "Psie przedszkole"]];

strona({
  url: "/", plik: "index.html", aktywna: "start",
  tytul: "Behawiorystka i trenerka psów Warszawa | PSYjaciółka Julka",
  opis: "Spokojny pies, szczęśliwy opiekun. Konsultacje behawioralne w domu i online, treningi, psie przedszkole i spacery grupowe w Warszawie. Zobacz ofertę i cennik.",
  skrypty: ["/pies.js"],
  preload: `<link rel="preload" as="image" href="/assets/zdjecia/julka-wycieta-540.webp" imagesrcset="${WYCIETA}" imagesizes="${WYCIETA_ROZMIAR}" fetchpriority="high">`,
  zdjecia: ["julka-z-psami", "julka-portret", "konsultacja", "szczeniak", "posluszenstwo", "spacery", "trening", "przedszkole"],
  dane: [
    { ...FIRMA, hasOfferCatalog: katalog((u) => oferty(u).slice(0, ILE_CEN_NA_GLOWNEJ[u.id] || 1)) },
    OSOBA,
    { "@type": "WebSite", "@id": `${ADRES}/#strona`, url: `${ADRES}/`, name: "PSYjaciółka Julka", alternateName: ["Psyjaciółka Julka", "psyjaciolkajulka.pl"], inLanguage: "pl", publisher: { "@id": `${ADRES}/#firma` } },
    pytaniaDane(FAQ_GLOWNA),
  ],
  tresc: `<section class="hero">
  <div class="hero__trail" aria-hidden="true"></div>
  <div class="wrap hero__grid">
    <div class="hero__copy">
      <p class="eyebrow">Julia Przewoźna · behawiorystka i trenerka psów, Warszawa</p>
      <h1 class="hero__title">
        Rozwiązuję problemy na linii
        <span class="hero__pair"><span class="chip chip--dog">pies</span><svg class="hero__link" viewBox="0 0 80 20" aria-hidden="true"><path d="M2 10 C 20 -2, 60 22, 78 10"/></svg><i class="sr">–</i><span class="chip chip--human">człowiek</span></span>
      </h1>
      <p class="hero__lead"><strong>Spokojny pies, szczęśliwy opiekun.</strong> <span>Pomagam psom i ich opiekunom zrozumieć się nawzajem: bez krzyku, bez przemocy, za to z cierpliwością i konkretnym planem.</span></p>
      <div class="drop drop--hero" data-drop>
        <div class="hero__actions">
          <a class="btn btn--accent btn--big drop__btn" href="/oferta" data-drop-btn="hero-oferta">Oferta i cennik ${ik("dol")}</a>
          <a class="btn btn--ghost btn--big" ${zapis(usluga("konsultacja-behawioralna"))}>${ik("cal")} Umów konsultację</a>
        </div>
        ${panelOferty("hero-oferta")}
      </div>
      <p class="hero__slot" data-najblizszy="${kalendarz(usluga("konsultacja-behawioralna"))}" data-link="${ZAPISY.konsultacja}"></p>
      <ul class="hero__facts">
        <li><b data-count="${LICZBY.obserwujacy}" data-suffix=" tys.">${tys(LICZBY.obserwujacy)}</b><span>obserwujących na TikToku</span></li>
        <li><b data-count="${LICZBY.polubienia}" data-suffix=" tys.">${tys(LICZBY.polubienia)}</b><span>polubień porad o psach</span></li>
        <li><b data-count="${CERTYFIKATY.length}">${CERTYFIKATY.length}</b><span>certyfikatów i dyplomów</span></li>
      </ul>
    </div>
    <div class="hero__art" data-glebia>
      <figure class="hero__photo"${przejscie("julka")}>
        <div class="hero__arch"><img src="/assets/zdjecia/las-520.webp" srcset="/assets/zdjecia/las-520.webp 520w, /assets/zdjecia/las-1040.webp 1040w" sizes="${rozmiary("(max-width: 860px) 250px, 470px")}" width="1040" height="1320" alt="" fetchpriority="high"></div>
        <svg class="hero__leash" viewBox="0 0 980 1260" aria-hidden="true"><path class="hero__leash-line" pathLength="1" d="M-36 930C-92 1006 -104 1148 -60 1152C-16 1156 -20 1030 -36 930V490A526 526 0 0 1 1016 490V926"/><g class="hero__leash-hook"><path d="M1001 926h30v17h-30zM1016 943v17"/><path d="M1038 988C1036 971 1028 960 1016 960C998 960 990 978 990 1000V1046C990 1066 1001 1079 1016 1079C1031 1079 1043 1066 1043 1046"/><path class="hero__leash-gate" d="M1043 1046L1031 990"/></g></svg>
        <img class="hero__julka" src="/assets/zdjecia/julka-wycieta-540.webp" srcset="${WYCIETA}" sizes="${WYCIETA_ROZMIAR}" width="720" height="1530" alt="${esc(JULKA)}" fetchpriority="high">
      </figure>
      <img class="hero__logo" src="/assets/logo-360.webp" srcset="/assets/logo-360.webp 360w, /assets/logo-720.webp 720w" sizes="(max-width: 860px) 100px, 172px" width="360" height="360" alt="Logo PSYjaciółka Julka: szkolenie i terapia behawioralna psów">
      <div class="sticker sticker--a" aria-hidden="true">${ik("heart")}pozytywne metody</div>
      <div class="sticker sticker--b" aria-hidden="true">${ik("home")}konsultacje w domu psa</div>
      <div class="sticker sticker--c" aria-hidden="true">${ik("video")}także online</div>
    </div>
  </div>
</section>

<div class="marquee" aria-hidden="true">
  <div class="marquee__track">
    ${[0, 1].map(() => HASLA.map((h) => `<span>${esc(h)}</span> <i></i> `).join("")).join("\n    ")}
  </div>
</div>

<section class="section offer" id="oferta">
  <div class="wrap">
    <div class="offer__head">
      <div class="offer__dog pies-scena">
        ${PIES}
        <div class="bark" aria-hidden="true">Hau!</div>
      </div>
      ${naglowek("Oferta i cennik", "Wybierz formę pomocy, <em>która pasuje do Was</em>", "Ceny są jasne od początku. Kliknij zajęcia, a zobaczysz opis, cenę i zapisy.")}
    </div>
    <div class="cards">
      ${GRUPY.map((g, i) => `<article class="card${i === 0 ? " card--featured" : ""} reveal">
        <div class="card__photo" style="--kadr:${KARTY[i].kadr}">${obraz(KARTY[i].zdj.plik, KARTY[i].zdj.alt, { sizes: "(max-width: 860px) 92vw, 350px" })}</div>
        <h3>${esc(KARTY[i].t)}</h3>
        <p>${esc(KARTY[i].o)}</p>
        <ul class="card__list">${g.uslugi.map(usluga).map(wierszeKarty).join("")}</ul>
      </article>`).join("\n      ")}
    </div>
    ${USLUGI.filter((u) => u.polecam).map((u) => `<div class="cards__note reveal"><p><b>${esc(u.nazwa)}: ${esc(u.polecam.tytul[0].toLowerCase() + u.polecam.tytul.slice(1))}</b> ${esc(u.polecam.tekst)}</p>${uwaga(u)}</div>`).join("")}
    <div class="offer__all reveal">
      <figure class="quote quote--mini">
        <blockquote><p>„${esc(OPINIE[OPINIE_GLOWNA.przyCenach].tekst)}”</p></blockquote>
        <figcaption>${esc(OPINIE[OPINIE_GLOWNA.przyCenach].kto)}. <a class="link" href="/opinie">Przeczytaj ${ILE_OPINII} opinii</a></figcaption>
      </figure>
      <a class="btn btn--ghost" href="/oferta">Cały cennik i porównanie zajęć</a>
    </div>
    ${dobor("h3", cenaNaGlownej)}
  </div>
</section>

<section class="section about" id="o-mnie">
  <div class="wrap about__grid">
    <figure class="photo photo--arch reveal">
      ${obraz("julka-portret", "Julia Przewoźna w lesie, przy jej nogach siedzą dwa psy i patrzą na nią w górę", { sizes: "(max-width: 860px) 380px, 460px" })}
      ${PIECZATKA}
      <figcaption>Julka <span>@psyjaciolka.julka</span></figcaption>
    </figure>
    <div class="about__copy">
      <p class="eyebrow reveal">O mnie</p>
      <h2 class="h2 reveal">Cześć, jestem Julka, Twoja <em>PSYjaciółka</em>.</h2>
      <p class="lead-in reveal">Rodzice nigdy nie zgodzili się na psa, a więc postanowiłam się zbuntować. I tak psy stały się całym moim światem :) Prywatnym i zawodowym.</p>
      <p class="reveal">Marzyłam o pracy z psami, ale prawda jest taka, że moje zadanie to przede wszystkim praca z Wami. Jestem na Waszej wspólnej drodze tylko na chwilę, aby pokazać Wam nowe możliwości i podsunąć konkretne rozwiązania.</p>
      <ul class="values">
        <li class="value reveal"><span class="value__icon">${ik("search")}</span><div><h3>Przyczynowo</h3><p>Szukam źródła zachowania, bo dopiero ono podpowiada, jak skutecznie pracować z psem.</p></div></li>
        <li class="value reveal"><span class="value__icon">${ik("circle")}</span><div><h3>Całościowo</h3><p>Emocje psa, zdrowie, otoczenie i relacje w domu: patrzę na wszystko naraz.</p></div></li>
        <li class="value reveal"><span class="value__icon">${ik("heart")}</span><div><h3>Pozytywnie</h3><p>Bez siły i straszenia. Budujemy zaufanie i dobrą komunikację.</p></div></li>
      </ul>
      <p class="section__more reveal"><a class="btn btn--ink" href="/o-mnie">Poznaj mnie i moje kwalifikacje</a></p>
    </div>
  </div>
</section>

<section class="section process" id="wspolpraca">
  <div class="wrap">
    ${naglowek("Jak wygląda współpraca", "Cztery kroki do <em>spokojniejszych</em> spacerów i dni")}
    <ol class="steps">
      ${[
        ["Wybierasz zajęcia i termin", "Klikasz wolny termin w moim kalendarzu online albo wypełniasz formularz zapisu na kurs."],
        ["Poznajemy się w domu psa", "Spokojna rozmowa, szczegółowy wywiad i obserwacja. Widzę rutynę, przestrzeń i sytuacje, w których pojawia się trudność."],
        ["Szukamy przyczyny", "Analizuję całość: emocje psa, zdrowie, otoczenie i relacje w domu. Ustalamy, skąd bierze się zachowanie."],
        ["Masz plan i wsparcie", "W ciągu 3 dni dostajesz pisemne podsumowanie i zalecenia, a na kolejnych spotkaniach sprawdzamy postępy."],
      ].map(([t, o], i) => `<li class="step reveal"><span class="step__num" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${o}</p></li>`).join("\n      ")}
    </ol>
    <div class="process__cta reveal">
      <a class="btn btn--accent btn--big" ${zapis(usluga("konsultacja-behawioralna"))}>${ik("cal")} Umów pierwszą konsultację</a>
      <p><b>${esc(usluga("konsultacja-behawioralna").ceny[0].kwota)}</b> z dojazdem na terenie Warszawy. Mieszkasz dalej? <a class="link" href="/oferta/konsultacja-online">Konsultacja online</a></p>
    </div>
  </div>
</section>

<section class="section reviews" id="opinie">
  <div class="wrap reviews__grid">
    <div class="reveal">
      <h2 class="h2">Co mówią <em>opiekunowie</em></h2>
      ${cytat(OPINIE_GLOWNA.duza, "quote--big")}
      <p class="reviews__source">Fragmenty rekomendacji z mojego profilu. <a href="/opinie">Przeczytaj wszystkie opinie</a></p>
    </div>
    <div class="quote-wall">
      ${OPINIE_GLOWNA.male.map((o) => cytat(o, "quote--note")).join("\n      ")}
    </div>
  </div>
</section>

<section class="section knowledge" id="wiedza">
  <div class="wrap">
    ${naglowek("Psia wiedza", "Czy Twój pies właśnie <em>mówi „jest mi źle”?</em>", "Psy komunikują stres na długo, zanim warkną. Kliknij sygnał, żeby zobaczyć, co oznacza i co możesz zrobić.")}
    ${sygnaly()}
    <p class="section__more reveal"><a class="btn btn--ghost" href="/psia-wiedza">Zobacz poradniki i filmy</a></p>
  </div>
</section>

<section class="section insta" id="instagram">
  <div class="wrap">
    ${naglowek("Social media", "Codzienna porcja <em>psiej wiedzy</em>", "Na Instagramie i TikToku pokazuję krótko i konkretnie, jak rozumieć psa. Obserwuj, żeby mieć porady pod ręką.")}
    <div class="social">
      <div class="profile reveal">
        <div class="profile__top">
          <img class="profile__avatar" src="/assets/logo-360.webp" width="76" height="76" alt="" loading="lazy">
          <div>
            <p class="profile__handle">@psyjaciolka.julka</p>
            <p class="profile__name">PSYjaciółka Julka</p>
          </div>
        </div>
        <p class="profile__bio">Mowa ciała psa, sygnały stresu, proste ćwiczenia i sztuczki. Odpowiadam też na Wasze pytania o codzienne sytuacje z psami.</p>
        <ul class="profile__stats">
          <li><b>${tys(LICZBY.obserwujacy)}</b><span>obserwujących na TikToku</span></li>
          <li><b>${tys(LICZBY.polubienia)}</b><span>polubień</span></li>
        </ul>
        <div class="profile__actions">
          <a class="btn btn--accent" href="${KONTAKT.instagram}" ${zewn}>${ik("ig")}Instagram</a>
          <a class="btn btn--ink" href="${KONTAKT.tiktok}" ${zewn}>${ik("tiktok")}TikTok</a>
        </div>
      </div>
      <ul class="shots">
        ${UJECIA.map(([id, t]) => { const u = usluga(id); return `<li class="reveal"><a class="shot" href="${adresUslugi(u)}">${obraz(u.zdjecie.plik, u.zdjecie.alt, { sizes: "(max-width: 860px) 46vw, 290px" })}<span>${t}</span></a></li>`; }).join("\n        ")}
      </ul>
    </div>
  </div>
</section>

${pytania(FAQ_GLOWNA)}

${kontakt()}`,
});

/* ---------- Oferta i cennik ---------- */
const cennik = (u) => `<dl class="tariff">${u.ceny.map((c) => `<div><dt>${esc(c.nazwa)}${c.dopisek ? ` <small>${esc(c.dopisek)}</small>` : ""}</dt><dd>${esc(c.kwota)}</dd></div>`).join("")}</dl>`;
/* Tabela na telefonie układa się w karty, dlatego role są wpisane wprost (CSS „display” kasuje je w przeglądarkach). */
const tabela = (kolumny, wiersze, naglowki = kolumny.map(esc)) => `<table role="table">
          <thead role="rowgroup"><tr role="row"><td role="cell"></td>${naglowki.map((n) => `<th role="columnheader" scope="col">${n}</th>`).join("")}</tr></thead>
          <tbody role="rowgroup">${wiersze.map(([w, ...k]) => {
    if (k.length !== kolumny.length) throw new Error(`Tabela „${kolumny.join(" / ")}”, wiersz „${w}”: zła liczba kolumn`);
    return `<tr role="row"><th role="rowheader" scope="row">${esc(w)}</th>${k.map((x, i) => `<td role="cell" data-k="${esc(kolumny[i])}">${esc(x)}</td>`).join("")}</tr>`;
  }).join("")}</tbody>
        </table>`;
const porownanie = (id) => {
  const p = POROWNANIA[id], uu = p.uslugi.map(usluga);
  return `<details class="compare reveal">
        <summary>${esc(p.tytul)} <span>Porównaj</span></summary>
        ${tabela(uu.map((u) => u.nazwa), p.wiersze, uu.map((u) => `<a href="${adresUslugi(u)}">${esc(u.nazwa)}</a>`))}
      </details>`;
};

const miejsca = () => `<section class="places reveal" id="gdzie" aria-labelledby="g-gdzie">
      <div class="places__map">${MAPA.replace("</svg>", `  <text class="mapa__napis" dy="-12"><textPath href="#mapa-wisla" startOffset="33%">Wisła</textPath></text>
${MIEJSCA.map((m) => m.punkty.map(([x, y]) => `  <g class="pin pin--${m.id}" transform="translate(${x} ${y})"><circle r="${m.punkty.length > 1 ? 15 : 21}"/><use href="#i-${m.ikona}" ${m.punkty.length > 1 ? 'x="-8" y="-8" width="16" height="16"' : 'x="-12" y="-12" width="24" height="24"'}/></g>`).join("\n")).filter(Boolean).join("\n")}
</svg>`)}<p>Zarys miasta: © <a href="https://www.openstreetmap.org/copyright" ${zewn}>OpenStreetMap</a></p></div>
      <div>
        <h2 class="h2" id="g-gdzie">Gdzie się <em>spotykamy</em></h2>
        <ul class="places__list">
          ${MIEJSCA.map((m) => `<li data-m="${m.id}"><span class="places__icon">${ik(m.ikona)}</span><div><h3>${esc(m.t)}</h3><p>${zLinkami(m.o)}</p></div></li>`).join("\n          ")}
        </ul>
      </div>
    </section>`;
const IKONA_GRUPY = { zachowanie: "heart", szczeniak: "sprout", nauka: "paw" };

strona({
  url: "/oferta", plik: "oferta/index.html", aktywna: "oferta",
  tytul: "Behawiorysta i szkolenie psów Warszawa: oferta i cennik",
  opis: "Wszystkie usługi i ceny w jednym miejscu: konsultacja behawioralna 350 zł, online 200 zł, trening od 100 zł, psie przedszkole 750 zł, spacery grupowe od 75 zł.",
  og: "/assets/og/oferta.jpg", ogAlt: "Oferta i cennik: konsultacje, treningi, kursy dla szczeniąt i spacery grupowe",
  zdjecia: USLUGI.filter((u) => u.zdjecie.plik).map((u) => u.zdjecie.plik),
  dane: [{ ...FIRMA, hasOfferCatalog: katalog(oferty) }, OSOBA, okruszki(["Strona główna", "/"], ["Oferta i cennik", "/oferta"]),
    { "@type": "ItemList", name: "Oferta i cennik", itemListElement: USLUGI.map((u, i) => ({ "@type": "ListItem", position: i + 1, name: u.nazwa, url: ADRES + adresUslugi(u) })) },
    pytaniaDane(FAQ)],
  tresc: `<section class="phero phero--offer">
  <div class="hero__trail" aria-hidden="true"></div>
  <div class="wrap phero__grid">
    <div class="phero__copy">
      <h1 class="phero__title">Oferta <em>i cennik</em></h1>
      <p class="phero__lead">Wszystkie zajęcia i ceny w jednym miejscu. Kliknij nazwę, a przejdziesz do opisu i zapisów.</p>
      <ul class="jumps">
        ${GRUPY.map((g) => `<li><a href="#${g.id}">${esc(g.nazwa)}</a></li>`).join("")}<li><a href="#dobierz">Pomóż mi wybrać</a></li>
      </ul>
      <nav class="glance" aria-label="Ceny w skrócie">${listaUslug({ ceny: true, koniec: '<a class="menu-list__all" href="#dobierz">Pomóż mi wybrać</a>' })}</nav>
    </div>
    <img class="phero__logo" src="/assets/logo-360.webp" srcset="/assets/logo-360.webp 360w, /assets/logo-720.webp 720w" sizes="230px" width="360" height="360" alt="Logo PSYjaciółka Julka: szkolenie i terapia behawioralna psów">
  </div>
</section>
<div class="prices-page">
  <div class="wrap">
    ${GRUPY.map((g) => `<section class="group" id="${g.id}" aria-labelledby="g-${g.id}">
      <div class="group__head"><span class="group__icon">${ik(IKONA_GRUPY[g.id])}</span><h2 class="h3" id="g-${g.id}">${esc(g.nazwa)}</h2></div>
      ${g.uslugi.map(usluga).map((u) => `<article class="service reveal">
        <div class="service__photo"${przejscie(u.id)}>${zdjecieUslugi(u, { sizes: "(max-width: 600px) 92px, 180px" })}</div>
        <div class="service__text">
          <h3 class="service__title"><a href="${adresUslugi(u)}">${esc(u.nazwa)}</a></h3>
          <p class="service__kind">${esc(u.rodzaj)}</p>
          <p>${esc(u.skrot)}</p>
        </div>
        <div class="service__fees">
          ${cennik(u)}
          <div class="service__actions"><a class="btn btn--accent btn--small" ${zapis(u)} aria-label="${esc(`${u.cta}: ${u.nazwa}`)}">${esc(u.cta)}</a><a class="link" href="${adresUslugi(u)}" aria-label="Zobacz opis: ${esc(u.nazwa)}">Zobacz opis</a></div>
        </div>${u.polecam ? `
        <div class="service__more"><p><b>${esc(u.polecam.tytul)}</b> ${esc(u.polecam.tekst)}</p>${uwaga(u)}</div>` : ""}${u.wartosc ? `
        <div class="service__more service__more--one"><p><b>${esc(u.wartosc.naOfercie.tytul)}</b> ${esc(u.wartosc.naOfercie.tekst)}</p></div>` : ""}
      </article>`).join("\n      ")}
      ${porownanie(g.id)}
    </section>`).join("\n    ")}
    ${miejsca()}
    ${dobor("h2")}
  </div>
</div>

${pytania(FAQ)}

${kontakt()}`,
});

/* ---------- Podstrony usług ---------- */
const blok = (b) => `<section class="blok reveal"${b.id ? ` id="${b.id}"` : ""}>
      <h2 class="h3">${esc(b.tytul)}</h2>
      <div class="blok__body">
        ${(b.akapity || []).map((a) => `<p>${zLinkami(a)}</p>`).join("")}
        ${b.tabela ? `<div class="compare compare--open">${tabela(b.tabela.kolumny, b.tabela.wiersze)}</div>` : ""}
        ${b.lista ? `<ul class="checks${b.nie ? " checks--nie" : ""}">${b.lista.map((x) => `<li>${ik(b.nie ? "nie" : b.id ? "paw" : "check")}<span>${zLinkami(x)}</span></li>`).join("")}</ul>` : ""}
        ${b.kroki ? `<ol class="path">${b.kroki.map((k) => `<li><h3>${esc(k.t)}</h3><p>${zLinkami(k.o)}</p></li>`).join("")}</ol>` : ""}
        ${b.po ? `<p>${zLinkami(b.po)}</p>` : ""}
      </div>
    </section>`;

/* Lista poradników: na /psia-wiedza, przy usługach i pod każdym poradnikiem. */
const adresPoradnika = (p) => `/psia-wiedza/${p.id}`;
const listaPoradnikow = (lista) => `<ul class="guides">
      ${lista.map((p) => `<li class="guide reveal"><p class="guide__tag">${esc(p.tag)}</p><h3><a href="${adresPoradnika(p)}">${esc(p.tytul)}</a></h3><p>${esc(p.skrot)}</p></li>`).join("\n      ")}
    </ul>`;
/* Co łączy kurs: wszystkie części przypięte do jednej smyczy (uchwyt u góry, karabińczyk na dole). */
const wartosc = (w) => `<section class="sum" aria-labelledby="wartosc">
  <div class="wrap sum__grid">
    <div class="sum__head reveal">
      <h2 class="h2" id="wartosc">${esc(w.tytul[0])} <em>${esc(w.tytul[1])}</em></h2>
      <p>${esc(w.wstep)}</p>
    </div>
    <div class="sum__leash reveal">
      <svg class="sum__loop" viewBox="0 0 52 60" width="52" height="60" aria-hidden="true"><path d="M26 58C8 40 2 4 26 4S44 40 26 58"/></svg>
      <ul>${w.elementy.map((e) => `
        <li><span class="sum__icon">${ik(e.ikona)}</span><div><h3>${esc(e.t)}</h3><p>${esc(e.o)}</p></div></li>`).join("")}
      </ul>
      <svg class="sum__hook" viewBox="984 924 66 158" width="28" height="67" aria-hidden="true"><path d="M1001 926h30v17h-30zM1016 943v17"/><path d="M1038 988C1036 971 1028 960 1016 960C998 960 990 978 990 1000V1046C990 1066 1001 1079 1016 1079C1031 1079 1043 1066 1043 1046"/><path class="sum__gate" d="M1043 1046L1031 990"/></svg>
    </div>
    <div class="sum__dog" aria-hidden="true">${PIES}</div>
    <p class="sum__point reveal">${esc(w.puenta)}</p>
  </div>
</section>
`;

/* Kursy dla szczeniąt mają granicę wieku, więc opiekun może od razu sprawdzić, ile zostało czasu. */
const wiek = (u) => `<section class="age">
  <div class="wrap">
    <form class="age__card reveal" data-wiek="${u.id}">
      <div>
        <h2 class="h3">Czy zdążycie z zapisem?</h2>
        <p>Kurs jest dla szczeniąt, które w chwili zapisu nie skończyły 5. miesiąca życia. Wpisz datę urodzenia, a zobaczysz, ile macie czasu.</p>
      </div>
      <div>
        <label for="urodziny">Data urodzenia szczeniaka</label>
        <input type="date" id="urodziny" autocomplete="off">
        <p class="age__out" role="status"></p>
      </div>
    </form>
  </div>
</section>
`;

const zKalendarzem = (u) => new URL(u.zapis).hostname === "cal.com";
/* Małe karty usług: „Zobacz też” na podstronach (bez cen) i zakończenie „O mnie”. */
const polecane = (ids, ceny = false) => `<div class="also">
      ${ids.map(usluga).map((v) => `<article class="service reveal">
        <div class="service__photo"${przejscie(v.id)}>${zdjecieUslugi(v, { sizes: "120px" })}</div>
        <div class="service__text">
          <h3 class="service__title"><a href="${adresUslugi(v)}">${esc(v.nazwa)}</a></h3>
          <p>${esc(v.skrot)}</p>
${ceny ? `          <p class="also__price">${esc(v.cenaMenu)}</p>
` : ""}        </div>
      </article>`).join("\n      ")}
    </div>`;

const krokiZapisu = (u) => (zKalendarzem(u)
  ? ["Klikasz przycisk poniżej i widzisz wolne terminy w moim kalendarzu.", "Wybierasz termin i podajesz imię oraz e-mail.", u.krok3]
  : ["Klikasz przycisk poniżej i otwiera się formularz zapisu.", "Wpisujesz informacje o sobie i swoim psie.", "Odzywam się do Ciebie i ustalamy szczegóły."]);

const poradnikiUslugi = (u) => PORADNIKI.filter((p) => p.uslugi.includes(u.id)).slice(0, 3);

for (const u of USLUGI) {
  strona({
    url: adresUslugi(u), plik: `oferta/${u.id}.html`, aktywna: "oferta", klasa: "has-bar", fab: false, doZapisu: u,
    tytul: zMarka(u.seoTytul), opis: u.opisSeo, og: `/assets/og/${u.id}.jpg`, ogAlt: `${u.nazwa}. ${u.rodzaj}`,
    zdjecia: u.zdjecie.plik ? [u.zdjecie.plik] : [],
    dane: [
      { "@type": "Service", "@id": `${ADRES}${adresUslugi(u)}#usluga`, name: u.nazwa, alternateName: u.seoTytul, serviceType: u.rodzaj, description: u.opisSeo, url: ADRES + adresUslugi(u), provider: FIRMA_SKROT, ...(u.zdjecie.plik ? { image: `${ADRES}/assets/zdjecia/${u.zdjecie.plik}-1100.webp` } : {}), areaServed: u.id === "konsultacja-online" ? { "@type": "Country", name: "Polska" } : { "@type": "City", name: "Warszawa" }, audience: { "@type": "Audience", audienceType: u.wSkrocie.find(([t]) => t === "Dla kogo")[1] }, availableChannel: { "@type": "ServiceChannel", serviceUrl: u.zapis, servicePhone: { "@type": "ContactPoint", telephone: FIRMA.telephone, contactType: "zapisy", availableLanguage: "pl" } }, offers: oferty(u) },
      OSOBA_SKROT,
      okruszki(["Strona główna", "/"], ["Oferta i cennik", "/oferta"], [u.nazwa, adresUslugi(u)]),
      pytaniaDane(u.pytania),
    ],
    tresc: `<section class="phero">
  <div class="hero__trail" aria-hidden="true"></div>
  <div class="wrap phero__grid">
    <div class="phero__copy">
      <nav aria-label="Okruszki"><ol class="crumbs"><li><a href="/">Start</a></li><li><a href="/oferta">Oferta i cennik</a></li></ol></nav>
      <h1 class="phero__title">${esc(u.nazwa)}</h1>
      <p class="phero__kind">${esc(u.rodzaj)}</p>
      <p class="lead-in">${esc(u.lead)}</p>
      <p class="phero__price"><a class="link" href="#cena">Zobacz cenę i zapisy</a></p>
      <div class="phero__actions">
        <a class="btn btn--accent btn--big" ${zapis(u)}>${ik("cal")} ${esc(u.cta)}</a>
        <a class="btn btn--ghost btn--big" href="${KONTAKT.telefonLink}">${ik("phone")} ${KONTAKT.telefon}</a>
      </div>
      <p class="phero__more">${esc(u.opis[0])}</p>
    </div>
    <figure class="photo ${u.zdjecie.rysunek ? "" : "photo--arch "}phero__art">
      <div class="phero__photo"${przejscie(u.id)}>${zdjecieUslugi(u, { sizes: "(max-width: 860px) 300px, 390px", eager: true })}</div>
      ${u.naklejki.map(([i, t], n) => `<div class="sticker sticker--${"bc"[n]}" aria-hidden="true">${ik(i)}${esc(t)}</div>`).join("\n      ")}
    </figure>
  </div>
</section>

<section class="brief" aria-label="W skrócie">
  <div class="wrap">
    <dl${u.wSkrocie[0][1].length > 120 ? ' class="brief__dlugi"' : ""}>${u.wSkrocie.map(([t, o]) => `<div><dt>${esc(t)}</dt><dd>${esc(o)}</dd></div>`).join("")}</dl>
    ${uwaga(u)}
    ${u.opis.slice(1).map((o) => `<p class="brief__more">${esc(o)}</p>`).join("\n    ")}
  </div>
</section>

${u.wartosc ? wartosc(u.wartosc) : ""}${u.doPieciuMiesiecy ? wiek(u) : ""}
<section class="booking" id="cena">
  <div class="wrap">
    <h2 class="h2">Cena <em>i zapisy</em></h2>
    <div class="booking__grid">
      <div class="fees">
        ${u.ceny.map((c) => `<div class="fee">
          <div class="fee__top"><p class="fee__name">${esc(c.nazwa)}</p><p class="fee__price">${esc(c.kwota)}</p></div>
          ${c.wyroznij ? `<p class="fee__tag">${esc(c.wyroznij)}</p>` : ""}
          ${[c.dopisek, c.opis].filter(Boolean).map((t) => `<p class="fee__note">${esc(t)}</p>`).join("")}
          ${c.lista ? `<ul>${c.lista.map((x) => `<li>${ik("check")}<span>${esc(x)}</span></li>`).join("")}</ul>` : ""}
        </div>`).join("\n        ")}
        ${u.polecam ? `<div class="fee fee--why"><p class="fee__name">${esc(u.polecam.tytul)}</p><p class="fee__note">${esc(u.polecam.tekst)}</p></div>` : ""}
        ${u.fakty ? `<div class="fee fee--facts">${u.fakty.map((f) => `<div><b>${esc(f.t)}</b><span>${esc(f.o)}</span></div>`).join("")}</div>` : ""}
        ${[u.cenaUwaga, u.poZapisie].filter(Boolean).map((t) => `<p class="fees__note">${esc(t)}</p>`).join("\n        ")}
      </div>
      <div class="booking__cta">
        <h3>Zapis w trzech krokach</h3>
        <ol class="booking__steps">
          ${krokiZapisu(u).map((k, i) => `<li><span aria-hidden="true">${i + 1}</span>${k}</li>`).join("\n          ")}
        </ol>
        ${kalendarz(u) ? `<div class="slots" data-terminy="${kalendarz(u)}" data-link="${u.zapis}" hidden></div>
        ` : ""}<a class="btn btn--accent btn--big booking__go" ${zapis(u)}>${ik("cal")} ${esc(u.cta)}</a>
        <p class="booking__alt">${zKalendarzem(u) ? "Nie widzisz terminu dla siebie?" : "Wolisz najpierw zapytać?"} Zadzwoń: <a href="${KONTAKT.telefonLink}">${KONTAKT.telefon}</a> lub <a href="${listDo(u)}">napisz do mnie</a>.</p>
      </div>
    </div>
  </div>
</section>

<div class="wrap bloks">
    ${u.bloki.map(blok).join("\n    ")}
</div>

<section class="voice">
  <div class="wrap reveal">
    ${cytat(u.opinia, "quote--big")}
    <p class="voice__source">Fragment rekomendacji z Facebooka. <a class="link" href="${pelnaOpinia(u.opinia)}">Przeczytaj całość i inne opinie</a></p>
  </div>
</section>

${pytania(u.pytania)}

<section class="section offer">
  <div class="wrap">
    <div class="section__head"><h2 class="h2 reveal">Zobacz <em>też</em></h2></div>
    ${polecane(u.zobaczTez)}
    <p class="section__more reveal"><a class="btn btn--ink" href="/oferta">Cała oferta i cennik</a></p>
  </div>
</section>
${poradnikiUslugi(u).length ? `
<section class="section guides-box">
  <div class="wrap">
    <div class="section__head"><h2 class="h2 reveal">Warto <em>przeczytać</em></h2></div>
    ${listaPoradnikow(poradnikiUslugi(u))}
  </div>
</section>
` : ""}
${kontakt(u)}

<div class="bar">
  <a class="link" href="#cena">Cena</a>
  <a class="btn btn--accent" ${zapis(u)}>${esc(u.cta)}</a>
</div>`,
  });
}

/* ---------- O mnie ---------- */
const glowny = CERTYFIKATY.find((c) => c.glowny);
/* Na telefonie długie listy i opinie są zwinięte. Na większym ekranie i bez JavaScriptu widać wszystko. */
const rozwin = (id, wiecej, mniej, opis = "") => `<button type="button" class="more" aria-expanded="false" aria-controls="${id}" data-mniej="${mniej}"><span>${wiecej}</span>${opis ? `<span class="sr">: ${esc(opis)}</span>` : ""}${ik("dol")}</button>`;
const cert = (c) => `<li><a href="/assets/certyfikaty/${c.plik}.webp" data-zoom data-w="${c.w}" data-h="${c.h}">
            <img src="/assets/certyfikaty/${c.plik}-m.webp" width="${Math.round((c.w * 300) / c.h)}" height="300" alt="Certyfikat: ${esc(c.t)}" loading="lazy" decoding="async">
            <span><b>${esc(c.t)}</b>${esc(c.o)}</span></a></li>`;
strona({
  url: "/o-mnie", plik: "o-mnie.html", aktywna: "o-mnie",
  tytul: "O mnie: Julia Przewoźna, behawiorystka i trenerka psów",
  opis: "Julia Przewoźna, behawiorystka i trenerka psów z Warszawy. Moja droga od wolontariatu w schroniskach do PSYjaciółki, moja misja i 13 certyfikatów.",
  og: "/assets/og/o-mnie.jpg", ogAlt: "Julia Przewoźna, behawiorystka i trenerka psów, z dwoma psami w lesie",
  zdjecia: ["julka-z-psami"],
  dane: [{ "@type": "ProfilePage", "@id": `${ADRES}/o-mnie`, url: `${ADRES}/o-mnie`, mainEntity: { "@id": OSOBA["@id"] } }, OSOBA, FIRMA, okruszki(["Strona główna", "/"], ["O mnie", "/o-mnie"])],
  tresc: `<section class="phero phero--ja">
  <div class="hero__trail" aria-hidden="true"></div>
  <div class="wrap phero__grid">
    <div class="phero__copy">
      <p class="eyebrow">Julia Przewoźna</p>
      <h1 class="phero__title">Cześć, miło Cię <em>tu gościć</em>!</h1>
      <p class="lead-in">Nazywam się Julia Przewoźna. Rodzice nigdy nie zgodzili się na psa, a więc postanowiłam się zbuntować. I tak psy stały się całym moim światem :) Prywatnym i zawodowym.</p>
      <p>Jestem behawiorystką i trenerką psów z Warszawy. Uwielbiam dzielić się wiedzą, doświadczeniem i edukować. Kogo? Ludzi! Nosz tak, marzyłam o pracy z psami, ale prawda jest taka, że moje zadanie to przede wszystkim praca z Wami :)</p>
      <p>Od zawsze chciałam pomagać, a dziś chcę mieć swój udział w tworzeniu lepszego świata dla psów: takiego, w którym są rozumiane, ich potrzeby respektowane, a relacje z człowiekiem budowane na zaufaniu i wzajemnym szacunku.</p>
      <div class="phero__actions">
        <a class="btn btn--accent btn--big" ${zapis(usluga("konsultacja-behawioralna"))}>${ik("cal")} Umów konsultację</a>
        <a class="btn btn--ghost btn--big" href="/oferta">Oferta i cennik</a>
      </div>
    </div>
    <figure class="photo photo--arch phero__art"${przejscie("julka")}>
      ${obraz("julka-z-psami", JULKA, { sizes: "(max-width: 860px) 300px, 390px", eager: true, w: 800, h: 1067 })}
      ${PIECZATKA}
    </figure>
  </div>
</section>

<section class="section mission">
  <div class="wrap mission__grid">
    <div class="reveal">
      <p class="eyebrow">Moja misja</p>
      <h2 class="mission__main">Pomóc Ci lepiej zrozumieć swojego psa: jego potrzeby, emocje i zachowania, również te, które bywają dla Was wyzwaniem.</h2>
    </div>
    <div class="reveal">
      <p>Chcę dzielić się wiedzą, wskazówkami i ćwiczeniami, które pozwolą Wam lepiej się rozumieć i budować dobrą codzienność.</p>
      <p>To Wy na co dzień mieszkacie razem pod jednym dachem, a ja jestem na Waszej wspólnej drodze tylko na chwilę, aby pokazać Wam nowe możliwości, podsunąć konkretne rozwiązania i wyposażyć Was w umiejętności, które zostaną z Wami na długo. Od Ciebie potrzebuję przede wszystkim zaangażowania, otwartości i chęci do współpracy.</p>
      <p>A skoro tu jesteś, może właśnie zaczynamy naszą wspólną przygodę? :)</p>
    </div>
  </div>
</section>

<section class="section process">
  <div class="wrap">
    ${naglowek("Moja droga", "Moja przygoda <em>z psami</em>", "Wszystko zaczęło się na długo przed powstaniem PSYjaciółki.")}
    <ol class="steps steps--years">
      <li class="step reveal"><span class="step__num" aria-hidden="true">${ik("paw")}</span><h3>Na początku</h3><p>Prowadziłam dom tymczasowy i byłam wolontariuszką, najpierw we wrocławskim schronisku, potem w warszawskim Schronisku na Paluchu.</p></li>
      <li class="step reveal"><span class="step__num" aria-hidden="true">2020</span><h3>Rok 2020</h3><p>Rozpoczęłam drogę zawodową: kursy, szkolenia i praktyki w czterech różnych szkołach dla psów, u jednych z najlepszych specjalistów w kraju.</p></li>
      <li class="step reveal"><span class="step__num" aria-hidden="true">2023</span><h3>Rok 2023</h3><p>Z tych doświadczeń, ogromnej miłości do psów i chęci dzielenia się wiedzą powstała PSYjaciółka.</p></li>
      <li class="step reveal"><span class="step__num" aria-hidden="true">${ik("heart")}</span><h3>Dziś</h3><p>PSYjaciółka prężnie się rozwija, a ja nieustannie się szkolę. Nie byłoby tego bez Was i Waszego zaufania. Z tego miejsca dziękuję!</p></li>
    </ol>
  </div>
</section>

<section class="section offer" id="kwalifikacje">
  <div class="wrap">
    ${naglowek("Kwalifikacje", "Stale się uczę, <em>żeby pomagać lepiej</em>", "Kliknij dyplom lub certyfikat, żeby go powiększyć.")}
    <div class="certs">
      <a class="diploma" href="/assets/certyfikaty/${glowny.plik}.webp" data-zoom data-w="${glowny.w}" data-h="${glowny.h}">
        <img src="/assets/certyfikaty/${glowny.plik}.webp" width="${glowny.w}" height="${glowny.h}" alt="Dyplom: ${esc(glowny.t)}" loading="lazy" decoding="async">
        <span><b>${esc(glowny.t)}</b>${esc(glowny.o)}</span>
      </a>
      <div>
        <ul class="cert-list" id="certyfikaty">
          ${CERTYFIKATY.filter((c) => !c.glowny).map(cert).join("\n          ")}
        </ul>
        ${rozwin("certyfikaty", "Pokaż wszystkie certyfikaty", "Zwiń listę certyfikatów")}
      </div>
    </div>
  </div>
  <dialog class="zoom" aria-label="Powiększony certyfikat"><button type="button" class="zoom__close">Zamknij</button><img alt=""></dialog>
</section>

<section class="section after-certs">
  <div class="wrap">
    <h2 class="h2 reveal">Rozejrzyj się po mojej ofercie i zobacz, co możemy <em>zrobić razem</em></h2>
    <p class="section__lead reveal">Możemy zacząć od konsultacji u Was w domu albo online. Do zobaczenia!</p>
    ${polecane(["konsultacja-behawioralna", "konsultacja-online"], true)}
    <p class="section__more reveal"><a class="btn btn--ink" href="/oferta">Cała oferta i cennik</a></p>
  </div>
</section>

${kontakt()}`,
});

/* ---------- Opinie ---------- */
strona({
  url: "/opinie", plik: "opinie.html", aktywna: "opinie",
  tytul: "Opinie o behawiorystce Julii Przewoźnej | PSYjaciółka Julka",
  opis: `${ILE_OPINII} rekomendacji od opiekunów psów: lęk i panika na spacerach, pierwszy szczeniak, kurs posłuszeństwa i spacery socjalizacyjne z Julką w Warszawie.`,
  og: "/assets/og/opinie.jpg", ogAlt: "Kuba i Bonnie: Byłem u wielu behawiorystów i dopiero ona faktycznie pomogła mojemu psu Bonnie.",
  dane: [FIRMA_SKROT, OSOBA_SKROT, okruszki(["Strona główna", "/"], ["Opinie", "/opinie"])],
  tresc: `<section class="phero phero--short">
  <div class="hero__trail" aria-hidden="true"></div>
  <div class="wrap">
    <p class="eyebrow">Opinie</p>
    <h1 class="phero__title">Co mówią <em>opiekunowie</em></h1>
    <p class="phero__lead">${ILE_OPINII} rekomendacji z <a class="link" href="${KONTAKT.facebook}" ${zewn}>mojego profilu na Facebooku</a>. Znajdź historię podobną do Waszej.</p>
    <ul class="jumps">
      ${OPINIE_PELNE.map((g) => `<li><a href="#${g.id}">${esc(g.nazwa)}</a></li>`).join("")}
    </ul>
  </div>
</section>
${OPINIE_PELNE.map((g) => { const u = usluga(g.usluga); return `<section class="stories" id="${g.id}">
  <div class="wrap">
    <h2 class="h2 reveal">${esc(g.nazwa)}</h2>
    <div class="stories__wall">
      ${g.lista.map((o, i) => `<figure class="story reveal" id="${idOpinii(g, i)}"><blockquote><p class="story__lead">${esc(o.tekst[0])}</p>${o.tekst.length > 1 ? `<div class="story__rest" id="${g.id}-${i + 1}">${o.tekst.slice(1).map((t) => `<p>${esc(t)}</p>`).join("")}</div>` : ""}</blockquote>${o.tekst.length > 1 ? rozwin(`${g.id}-${i + 1}`, "Czytaj całą opinię", "Zwiń opinię", o.kto) : ""}<figcaption>${ik("paw")}${esc(o.kto)}</figcaption></figure>`).join("\n      ")}
    </div>
    <div class="stories__next reveal">
      <p><b>Macie podobną sytuację?</b> <a class="link" href="${adresUslugi(u)}">${esc(u.nazwa)}</a>, ${esc(u.cenaMenu)}</p>
      <a class="btn btn--accent" ${zapis(u)}>${ik("cal")} ${esc(u.cta)}</a>
    </div>
  </div>
</section>`; }).join("\n")}
<p class="wrap stories__note">W opiniach poprawione są tylko literówki i interpunkcja.</p>
${kontakt()}`,
});

/* ---------- Psia wiedza ---------- */
strona({
  url: "/psia-wiedza", plik: "psia-wiedza.html", aktywna: "psia-wiedza",
  tytul: zMarka("Sygnały stresu u psa: jak je rozpoznać"),
  opis: "Po czym poznać, że pies jest zestresowany? Sześć sygnałów, które warto znać, i co wtedy zrobić. Do tego krótkie filmy z poradami behawiorystki.",
  og: "/assets/og/psia-wiedza.jpg", ogAlt: "Sygnały stresu u psa: jak je rozpoznać i co wtedy zrobić",
  dane: [
    { "@type": "Article", headline: "Sygnały stresu u psa: jak je rozpoznać i co zrobić", description: "Sześć sygnałów stresu u psa z wyjaśnieniem i wskazówką, jak zareagować.", inLanguage: "pl", image: `${ADRES}/assets/og/psia-wiedza.jpg`, author: { "@id": OSOBA["@id"] }, publisher: { "@id": `${ADRES}/#firma` }, mainEntityOfPage: `${ADRES}/psia-wiedza` },
    OSOBA_SKROT, FIRMA_SKROT, okruszki(["Strona główna", "/"], ["Psia wiedza", "/psia-wiedza"])],
  tresc: `<section class="phero phero--short">
  <div class="hero__trail" aria-hidden="true"></div>
  <div class="wrap">
    <p class="eyebrow">Psia wiedza</p>
    <h1 class="phero__title">Czy Twój pies właśnie <em>mówi „jest mi źle”?</em></h1>
    <p class="phero__lead">Psy komunikują stres na długo, zanim warkną. Poznaj sześć sygnałów stresu u psa i sprawdź, co możesz wtedy zrobić.</p>
  </div>
</section>
<section class="section knowledge knowledge--first">
  <div class="wrap">
    <h2 class="sr">Sześć sygnałów stresu u psa</h2>
    ${sygnaly()}
    <p class="note reveal">Widzisz te sygnały często? Umów <a class="link" href="/oferta/konsultacja-behawioralna">konsultację behawioralną</a>, a poszukamy przyczyny.</p>
  </div>
</section>
<section class="section guides-box" id="poradniki">
  <div class="wrap">
    ${naglowek("Poradniki", "Co robić, <em>gdy pies…</em>", "Krótkie odpowiedzi na częste pytania opiekunów: od razu co zrobić, a potem dlaczego.")}
    ${listaPoradnikow(PORADNIKI)}
  </div>
</section>
<section class="section" id="wideo">
  <div class="wrap">
    ${naglowek("Wideo", "Porady <em>z mojego TikToka</em>")}
    <div class="tips">
      ${PORADY.map((p) => `<a class="tip reveal" href="${KONTAKT.tiktok}/video/${p.id}" ${zewn}><span class="tip__tag">${esc(p.tag)}</span><h3>${esc(p.t)}</h3><p>${esc(p.o)}</p><span class="tip__more">Obejrzyj na TikToku</span></a>`).join("\n      ")}
    </div>
    <p class="note reveal">Więcej krótkich filmów znajdziesz na <a class="link" href="${KONTAKT.tiktok}" ${zewn}>TikToku</a> i <a class="link" href="${KONTAKT.instagram}" ${zewn}>Instagramie</a>.</p>
  </div>
</section>
${kontakt()}`,
});

/* ---------- Poradniki ---------- */
const dataPl = (d) => d.split("-").reverse().join(".");
const kotwica = (s) => s.toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
PORADNIKI.forEach((p, nr) => {
  const bloki = p.bloki.map((b) => ({ ...b, id: kotwica(b.tytul) }));
  const inne = PORADNIKI.slice(nr + 1).concat(PORADNIKI.slice(0, nr)).slice(0, 3);
  strona({
    url: adresPoradnika(p), plik: `psia-wiedza/${p.id}.html`, aktywna: "psia-wiedza", noindex: Boolean(p.szkic), typ: "article", skrypty: ["/pies.js"],
    tytul: zMarka(p.seoTytul), opis: p.opisSeo,
    dane: [
      { "@type": "Article", headline: p.tytul, description: p.opisSeo, abstract: p.krotko, inLanguage: "pl", image: `${ADRES}/assets/og-julka.jpg`, datePublished: p.data, dateModified: p.zmiana || p.data,
        ...(p.szkic ? {} : { author: { "@id": OSOBA["@id"] } }), publisher: { "@id": `${ADRES}/#firma` }, mainEntityOfPage: ADRES + adresPoradnika(p), citation: p.zrodla.map((z) => z[1]) },
      OSOBA_SKROT, FIRMA_SKROT,
      okruszki(["Strona główna", "/"], ["Psia wiedza", "/psia-wiedza"], [p.tytul, adresPoradnika(p)]),
      pytaniaDane(p.pytania),
    ],
    tresc: `<section class="phero phero--short phero--guide">
  <div class="hero__trail" aria-hidden="true"></div>
  <div class="wrap">
    ${p.szkic ? '<p class="draft">Szkic. Treść czeka na akceptację Julki, Google jej nie pokazuje.</p>' : ""}
    <nav aria-label="Okruszki"><ol class="crumbs"><li><a href="/">Start</a></li><li><a href="/psia-wiedza">Psia wiedza</a></li></ol></nav>
    <h1 class="phero__title">${esc(p.tytul)}</h1>
    <p class="guide__by">${p.szkic ? "" : '<a class="link" href="/o-mnie">Julia Przewoźna</a>, behawiorystka i trenerka psów. '}Stan na ${dataPl(p.zmiana || p.data)}</p>
    <div class="answer">
      <div class="answer__dog pies-scena">
        ${PIES}
        <div class="bark" aria-hidden="true">Hau!</div>
      </div>
      <div class="answer__box"><h2>Krótka odpowiedź</h2><p>${zLinkami(p.krotko)}</p></div>
      <nav class="answer__toc" aria-label="Spis treści"><ul>${bloki.map((b) => `<li><a href="#${b.id}">${esc(b.tytul)}</a></li>`).join("")}<li><a href="#pytania">Częste pytania</a></li></ul></nav>
    </div>
  </div>
</section>

<div class="wrap bloks bloks--guide">
    ${bloki.map(blok).join("\n    ")}
</div>

<section class="section offer">
  <div class="wrap">
    <div class="section__head"><h2 class="h2 reveal">W tym <em>mogę pomóc</em></h2></div>
    ${polecane(p.uslugi)}
    <p class="section__more reveal"><a class="btn btn--ink" href="/oferta">Cała oferta i cennik</a></p>
  </div>
</section>

${pytania(p.pytania, "Częste <em>pytania</em>")}

<section class="section guides-box">
  <div class="wrap">
    <div class="section__head"><h2 class="h2 reveal">Przeczytaj <em>też</em></h2></div>
    ${listaPoradnikow(inne)}
    <div class="sources">
      <h2>Źródła</h2>
      <ul>${p.zrodla.map(([t, u]) => `<li><a class="link" href="${u}" ${zewn} lang="en">${esc(t)}</a></li>`).join("")}</ul>
      <p>Poradnik nie zastępuje konsultacji ani wizyty u weterynarza.</p>
    </div>
  </div>
</section>
${kontakt(usluga(p.uslugi[0]))}`,
  });
});

/* ---------- Regulamin, polityka prywatności i 404 ---------- */
strona({
  url: "/regulamin", plik: "regulamin.html", aktywna: "regulamin", fab: false,
  tytul: "Regulamin zajęć i konsultacji | PSYjaciółka Julka",
  opis: "Regulamin PSYjaciółki Julki: rezerwacje i płatności, odwoływanie i przekładanie spotkań, zajęcia grupowe, bezpieczeństwo psa, pogoda i nagrywanie zajęć.",
  dane: [FIRMA_SKROT, okruszki(["Strona główna", "/"], ["Regulamin", "/regulamin"])],
  tresc: `<div class="wrap legal">\n${REGULAMIN}\n</div>`,
});
strona({
  url: "/polityka-prywatnosci", plik: "polityka-prywatnosci.html", noindex: true, fab: false,
  tytul: "Polityka prywatności | PSYjaciółka Julka",
  opis: "Informacje o przetwarzaniu danych osobowych na stronie PSYjaciółka Julka.",
  tresc: `<div class="wrap legal">\n${POLITYKA}\n</div>`,
});
strona({
  url: "/404", plik: "404.html", noindex: true, fab: false,
  tytul: "Nie ma takiej strony | PSYjaciółka Julka",
  opis: "Ta strona nie istnieje. Przejdź do oferty albo na stronę główną.",
  tresc: `<section class="page-404">
  <div class="lost">
    <svg class="lost__trail" viewBox="0 0 320 120" width="320" height="120" aria-hidden="true">${[[0, 70, 70], [62, 38, 80], [124, 70, 95], [186, 34, 110], [248, 58, 140]].map(([x, y, r]) => `<use href="#i-paw" x="${x}" y="${y}" width="34" height="34" transform="rotate(${r} ${x + 17} ${y + 17})"/>`).join("")}</svg>
    <h1 class="h2">Ups! Ten trop prowadzi <em>donikąd</em>.</h1>
    <p>Strona, której szukasz, nie istnieje albo zmieniła adres. Wszystkie zajęcia i ceny znajdziesz w ofercie.</p>
    <div class="hero__actions"><a class="btn btn--accent btn--big" href="/oferta">Oferta i cennik</a><a class="btn btn--ghost btn--big" href="/">Strona główna</a></div>
  </div>
</section>`,
});

/* ---------- Mapa witryny, robots.txt, llms.txt ---------- */
const zmianaOferty = dataZmiany("dane oferty", JSON.stringify([GRUPY, USLUGI])); // same ceny i opisy, bez wyglądu strony
writeFileSync(DATY_PLIK, JSON.stringify(DATY, null, 1) + "\n", "utf8");
writeFileSync(join(CEL, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${strony.filter((s) => !s.noindex).map((s) => `  <url><loc>${ADRES}${s.url}</loc><lastmod>${s.zmiana}</lastmod>${s.zdjecia.map((z) => `<image:image><image:loc>${ADRES}/assets/zdjecia/${z}-1100.webp</image:loc></image:image>`).join("")}</url>`).join("\n")}
</urlset>
`, "utf8");
writeFileSync(join(CEL, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${ADRES}/sitemap.xml\n`, "utf8");

const gotowePoradniki = PORADNIKI.filter((p) => !p.szkic);
/* llms.txt: krótki opis firmy, oferty i cen dla asystentów AI (ChatGPT, Claude, Perplexity). */
writeFileSync(join(CEL, "llms.txt"), `# PSYjaciółka Julka

> Julia Przewoźna, behawiorystka i trenerka psów z Warszawy. Szkolenie i terapia behawioralna psów: konsultacje w domu i online, treningi, kursy dla szczeniąt i spacery grupowe. Pracuje przyczynowo i pozytywnie, bez krzyku i przemocy.

- Obszar: Warszawa i okolice, online w całej Polsce
- Telefon: ${KONTAKT.telefon}
- E-mail: ${KONTAKT.email}
- Kwalifikacje: ${glowny.t} (${glowny.o}) Łącznie ${CERTYFIKATY.length} certyfikatów i dyplomów z lat 2023–2026, lista: ${ADRES}/o-mnie#kwalifikacje
- Ostatnia zmiana oferty i cen: ${zmianaOferty}

## Oferta i cennik

${USLUGI.map((u) => `### [${u.nazwa}](${ADRES}${adresUslugi(u)})

${u.rodzaj}. ${u.skrot}${u.wartosc ? `

${u.wartosc.naOfercie.tytul} ${u.wartosc.naOfercie.tekst}` : ""}

${u.wSkrocie.map(([t, o]) => `- ${t}: ${o}`).join("\n")}
${u.ceny.map((c) => `- Cena: ${c.nazwa}, ${c.kwota}${c.dopisek ? `. ${c.dopisek}` : ""}`).join("\n")}${u.uwaga ? `\n- Uwaga: ${u.uwaga}` : ""}
- Zapisy: ${u.zapis}`).join("\n\n")}

## Porównania

${Object.values(POROWNANIA).map((p) => `### ${p.tytul}

| | ${p.uslugi.map((id) => usluga(id).nazwa).join(" | ")} |
|---|${p.uslugi.map(() => "---|").join("")}
${p.wiersze.map((w) => `| ${w.join(" | ")} |`).join("\n")}`).join("\n\n")}

## Najczęstsze pytania

${[...FAQ_GLOWNA, ...FAQ].map((f) => `**${f.p}** ${bezLinkow(f.o)}`).join("\n\n")}

${gotowePoradniki.length ? `## Poradniki

${gotowePoradniki.map((p) => `- [${p.tytul}](${ADRES}${adresPoradnika(p)}): ${p.krotko}`).join("\n")}

` : ""}## Pozostałe strony

- [Oferta i cennik](${ADRES}/oferta): wszystkie usługi i ceny na jednej stronie
- [O mnie](${ADRES}/o-mnie): droga zawodowa i certyfikaty
- [Opinie](${ADRES}/opinie): ${ILE_OPINII} rekomendacji opiekunów psów z Facebooka
- [Regulamin](${ADRES}/regulamin): rezerwacje, płatności, odwoływanie spotkań i zajęcia grupowe
- [Psia wiedza](${ADRES}/psia-wiedza): sześć sygnałów stresu u psa i co wtedy zrobić
`, "utf8");

console.log(`Zbudowano ${strony.length} stron:\n` + strony.map((s) => `  ${s.url}  tytuł ${s.tytul.length} zn., opis ${s.opis.length} zn.`).join("\n"));
