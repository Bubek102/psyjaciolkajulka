/* Kontrola strony po publikacji: porównuje to, co widzi klient, z plikami w tym folderze.
   Użycie: node budowa/sprawdz-na-zywo.mjs            (www.psyjaciolkajulka.pl)
           node budowa/sprawdz-na-zywo.mjs http://127.0.0.1:8931   (podgląd lokalny) */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const KATALOG = join(dirname(fileURLToPath(import.meta.url)), "..");
const DOMENA = "https://www.psyjaciolkajulka.pl";
const BAZA = (process.argv[2] || DOMENA).replace(/\/$/, "");
const zywa = BAZA === DOMENA;
let ile = 0, zle = 0;
const wynik = (ok, co, info = "") => { ile++; if (!ok) zle++; if (!ok || info) console.log(ok ? "OK  " : "BŁĄD", co, info); };
const pobierz = (adres, o = {}) => fetch(adres.startsWith("http") ? adres : BAZA + adres, { redirect: "manual", signal: AbortSignal.timeout(20000), ...o });
const czytaj = (p) => readFileSync(join(KATALOG, p), "utf8").replace(/\r/g, "");
const proba = async (co, f) => { try { await f(); } catch (e) { wynik(false, co, e.message); } };

/* 1. Każda strona z mapy witryny: ta sama treść, właściwy adres kanoniczny, wpuszczona do Google */
const strony = [...czytaj("sitemap.xml").matchAll(/<url><loc>([^<]+)</g)].map((m) => m[1].slice(DOMENA.length) || "/");
const zasoby = new Set(["/llms.txt", "/robots.txt", "/sitemap.xml"]);
await Promise.all(strony.map((u) => proba(u, async () => {
  const plik = u === "/" ? "index.html" : existsSync(join(KATALOG, `${u}.html`)) ? `${u}.html` : `${u}/index.html`;
  const r = await pobierz(u), html = (await r.text()).replace(/\r/g, "");
  wynik(r.status === 200, `${u} odpowiada`, r.status === 200 ? "" : `kod ${r.status}`);
  wynik(html === czytaj(plik), `${u} ma najnowszą treść`, html === czytaj(plik) ? "" : "inna niż w tym folderze");
  const kan = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  wynik(kan === (u === "/" ? `${DOMENA}/` : DOMENA + u), `${u} adres kanoniczny`, kan === (u === "/" ? `${DOMENA}/` : DOMENA + u) ? "" : String(kan));
  wynik(!/name="robots"[^>]*noindex/.test(html) && !/noindex/.test(r.headers.get("x-robots-tag") || ""), `${u} wpuszczona do Google`);
  for (const m of html.matchAll(/(?:src|href|content)="(?:https:\/\/www\.psyjaciolkajulka\.pl)?(\/[^"#?]+\.(?:css|js|webp|jpg|png|svg|woff2|ico|webmanifest))"/g)) zasoby.add(m[1]);
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) m[1].split(",").forEach((x) => zasoby.add(x.trim().split(" ")[0]));
})));

/* 2. Zdjęcia, fonty, skrypty, obrazki do udostępniania */
const kolejka = [...zasoby];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let z; (z = kolejka.pop());) await proba(z, async () => { const r = await pobierz(z); await r.arrayBuffer(); wynik(r.status === 200, z, r.status === 200 ? "" : `kod ${r.status}`); });
}));

/* 3. Przekierowania i strona błędu */
const dokad = async (z, cel) => proba(z, async () => {
  const r = await pobierz(z), l = r.headers.get("location") || "";
  const ok = r.status >= 300 && r.status < 400 && new URL(l, z.startsWith("http") ? z : BAZA).href === new URL(cel, BAZA).href;
  wynik(ok, `${z} prowadzi do ${cel}`, ok ? "" : `kod ${r.status} ${l}`);
});
await dokad("/cennik", "/oferta");
await dokad("/uslugi", "/oferta");
await dokad("/polityka-prywatnosci.html", "/polityka-prywatnosci");
if (zywa) await dokad("https://psyjaciolkajulka.pl/", `${DOMENA}/`);
await proba("strona błędu", async () => { const r = await pobierz("/nie-ma-takiej-strony"); wynik(r.status === 404 && (await r.text()).includes("Ten trop"), "strona błędu 404"); });

/* 4. Tylko na serwerze Vercela: wolne terminy i pliki robocze, których nie wolno wystawić */
if (zywa) {
  await proba("/api/terminy", async () => {
    const r = await pobierz("/api/terminy"); wynik(r.status === 200, "/api/terminy odpowiada", r.status === 200 ? "" : `kod ${r.status}`);
    if (r.status !== 200) return;
    for (const [k, t] of Object.entries(await r.json())) wynik(Array.isArray(t), `kalendarz ${k}`, t === null ? "Cal.com nie odpowiedział" : t.length ? `najbliższy ${t[0]}` : "brak terminów, przycisk pyta o termin");
  });
  for (const p of ["/budowa/dane.mjs", "/budowa/buduj.mjs", "/README.md", "/_dla-julki/"]) await proba(p, async () => { const r = await pobierz(p); wynik(r.status === 404, `${p} ukryty`, r.status === 404 ? "" : `kod ${r.status}`); });
}

console.log(`${BAZA}: ${strony.length} stron, ${zasoby.size} plików, sprawdzeń ${ile}, błędów ${zle}`);
process.exitCode = zle ? 1 : 0;
