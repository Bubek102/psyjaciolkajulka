/* Najbliższe wolne terminy z kalendarzy Julki (Cal.com). Strona pyta ten adres, a nie Cal.com,
   więc dane odwiedzających nigdzie nie wychodzą. Wynik jest trzymany w pamięci Vercela przez 5 minut.
   Odpowiedź: { "<kalendarz>": ["2027-01-05T09:00:00.000+01:00", …] }, [] = brak terminów, null = nie udało się sprawdzić. */
const KALENDARZE = ["konsultacja-behawioralna", "konsultacjaonline", "trening-indywidualny", "spacer-grupowy"];
const DNI = 60;

async function wolne(slug, od, doDnia) {
  const url = `https://api.cal.com/v2/slots?${new URLSearchParams({ eventTypeSlug: slug, username: "psyjaciolka-julka", start: od, end: doDnia, timeZone: "Europe/Warsaw" })}`;
  const r = await fetch(url, { headers: { "cal-api-version": "2024-09-04" }, signal: AbortSignal.timeout(6000) });
  if (!r.ok) throw new Error(`Cal.com ${r.status}`);
  const { data } = await r.json();
  if (!data || typeof data !== "object") throw new Error("Cal.com: inna odpowiedź niż zwykle");
  // po jednym terminie z trzech najbliższych dni
  return Object.keys(data).sort().map((d) => data[d]?.[0]?.start).filter(Boolean).slice(0, 3);
}

export default async function handler(req, res) {
  const dzien = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
  const w = await Promise.allSettled(KALENDARZE.map((k) => wolne(k, dzien(0), dzien(DNI))));
  const wynik = Object.fromEntries(KALENDARZE.map((k, i) => [k, w[i].status === "fulfilled" ? w[i].value : null]));
  const pelny = w.every((x) => x.status === "fulfilled");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", pelny ? "public, max-age=0, s-maxage=300, stale-while-revalidate=600" : "public, max-age=0, s-maxage=30");
  res.statusCode = 200;
  res.end(JSON.stringify(wynik));
}
