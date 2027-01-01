# psyjaciolkajulka.pl

Strona PSYjaciółki Julki (Julia Przewoźna, behawiorystka i trenerka psów, Warszawa i online).
Statyczne HTML, CSS i JavaScript, bez frameworka. Vercel niczego nie buduje: publikuje pliki z repozytorium.

## Jak zmienić cenę, opis albo link do zapisów

1. Otwórz `budowa/dane.mjs`. To jedyne miejsce z cenami, opisami usług, linkami do zapisów, opiniami, certyfikatami i pytaniami.
2. Uruchom `node budowa/buduj.mjs` (wystarczy Node 18 lub nowszy, bez instalowania czegokolwiek).
3. Zapisz w gicie `dane.mjs` razem z wygenerowanymi plikami HTML i wypchnij.

Cena zmieniona w `dane.mjs` trafia naraz na stronę główną, do cennika, na podstronę usługi i do danych dla Google. Zasady od Julki (01.2027):

- rozwijana oferta jest bez cen, a strona usługi ma jeden cennik w sekcji „Cena i zapisy” (bez kwot w opisach i pytaniach),
- karta na stronie głównej może pokazywać cenę inaczej niż cennik: pole `naGlownej` (szczeniak: 180 zł za spotkanie, spacery: 75 zł w pakiecie),
- porównania i pytania na `/oferta` też są bez cen, bo cennik stoi na tej samej stronie,
- „Umów się” w górnym pasku i menu telefonu na każdej stronie otwiera główną stronę kalendarza (`ZAPISY.kalendarz`).

**Nie poprawiaj ręcznie plików `*.html`** (poza `budowa/polityka.html` i `budowa/regulamin.html`): następne zbudowanie je nadpisze.

## Strony

| Adres | Co zawiera |
|---|---|
| `/` | Julka z psami i logo, najbliższy wolny termin, rozwijana oferta, karty zajęć z cenami i narysowany piesek, dobór w dwóch pytaniach, o mnie, współpraca, opinie, psia wiedza, pytania, kontakt |
| `/oferta` | wszystkie zajęcia i ceny, porównania, mapka miejsc, dobór w dwóch pytaniach, najczęstsze pytania. **Link do wysyłania klientom** |
| `/oferta/konsultacja-behawioralna` i 6 kolejnych | opis usługi, cena, wolne terminy, zapisy; przy kursach dla szczeniąt sprawdzenie wieku |
| `/o-mnie` | historia, kwalifikacje, certyfikaty |
| `/opinie` | 14 pełnych rekomendacji z Facebooka (`OPINIE_PELNE` w `dane.mjs`) |
| `/psia-wiedza` | sygnały stresu, lista poradników i porady z TikToka |
| `/psia-wiedza/…` | 5 poradników z `budowa/poradniki.mjs`. Z polem `szkic: true` są ukryte przed Google i podpisane jako szkic; po akceptacji Julki usuń to pole i zbuduj stronę |
| `/regulamin` | treść w `budowa/regulamin.html`, przepisana z pliku PDF Julki, do którego prowadzi jej kalendarz. Zmiana w jednym miejscu wymaga zmiany w drugim |
| `/polityka-prywatnosci` | treść w `budowa/polityka.html` |

`/cennik` i `/uslugi` przekierowują na `/oferta`.

## Pliki

| Plik | Rola |
|---|---|
| `budowa/dane.mjs` | treści i ceny |
| `budowa/poradniki.mjs` | teksty poradników ze źródłami |
| `budowa/buduj.mjs` | szablony stron, mapa witryny, dane dla Google i asystentów AI |
| `styles.css`, `app.js` | wygląd i zachowanie: rozwijana oferta ze smyczą, menu, dobór zajęć, animacje |
| `pies.css`, `pies.js`, `budowa/pies.svg` | rysunkowy pies na pierwszym ekranie i w rysunku konsultacji online; komentuje usługi wskazane na liście (pole `szczek` w `dane.mjs`) |
| `api/terminy.mjs` | funkcja Vercela: najbliższe wolne terminy z kalendarzy Cal.com |
| `budowa/mapa.svg` | zarys Warszawy, Mokotowa i Wisły na `/oferta` (dane OpenStreetMap, podpis pod mapką jest wymagany) |
| `zgoda.js` | pytanie o zgodę (pojawia się po przewinięciu pierwszego ekranu) i Google Analytics 4 (działa tylko na właściwej domenie i dopiero po zgodzie) |
| `assets/zdjecia/julka-wycieta-*`, `las-*` | dwie warstwy pierwszego ekranu: Julka z psami i las z tego samego zdjęcia |
| `assets/` | zdjęcia, logo, ikony, certyfikaty, fonty (Fraunces i Manrope, hostowane lokalnie; kursywne „ł” w `fraunces-italic-latin-ext-3.woff2` jest przerobione, bo oryginalne wygląda jak „f”) |
| `assets/og/` | obrazki widoczne po wysłaniu linku w wiadomości, po jednym na usługę oraz dla oferty, „O mnie”, opinii i sygnałów stresu. Zawierają tekst (np. nazwę usługi), więc po jego zmianie trzeba je zrobić od nowa |
| `budowa/daty.json` | data ostatniej zmiany treści każdej strony, prowadzona sama przy budowaniu; trafia do mapy witryny. Zapisywać razem ze zmianami |
| `llms.txt`, `sitemap.xml`, `robots.txt` | powstają same przy budowaniu: opis oferty dla asystentów AI, mapa witryny |

## Publikacja

Vercel jest połączony z tym repozytorium:

- wypchnięcie na `main` publikuje stronę na https://www.psyjaciolkajulka.pl,
- każda inna gałąź dostaje własny adres podglądu.

Po każdej publikacji: `node budowa/sprawdz-na-zywo.mjs`. Sprawdza na żywo wszystkie strony, zdjęcia, przekierowania, adresy dla Google i kalendarze Cal.com. Na końcu ma być „błędów 0”.

Podgląd na komputerze: `npx serve .` (bez wolnych terminów, bo te liczy funkcja na Vercelu)

## Zapisy

- Cal.com (`cal.com/psyjaciolka-julka`): konsultacje, trening indywidualny, spacery grupowe.
- Formularze Google: kursy (szczeniak na chacie, psie przedszkole, posłuszeństwo podstawowe).

Statystyki (Google Analytics, tylko po zgodzie) liczą zdarzenia `zapis_klik`, `telefon_klik` i `email_klik` z polami `strona`, `miejsce` i `cel`.

Liczby z TikToka na stronie głównej (`LICZBY` w `dane.mjs`) są wpisane ręcznie, stan na 30.12.2026.

Strona co 5 minut sprawdza wolne terminy w Cal.com (`api/terminy.mjs`) i pokazuje trzy najbliższe. Gdy kalendarz jest pusty,
przycisk „Umów” sam zmienia się w „Zapytaj o termin” i otwiera e-mail do Julki. Po otwarciu terminów w Cal.com wraca bez zmian w kodzie.
Gdy Cal.com nie odpowiada, przyciski prowadzą do kalendarza jak zwykle.

Ceny i opisy w Cal.com oraz w formularzach zmienia się osobno, tam. Strona pobiera tylko terminy, cen i opisów nie.
