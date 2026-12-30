# psyjaciolkajulka.pl

Strona PSYjaciółki Julki (Julia Przewoźna, behawiorystka i trenerka psów, Warszawa i online).
Statyczne HTML, CSS i JavaScript, bez frameworka. Vercel niczego nie buduje: publikuje pliki z repozytorium.

## Jak zmienić cenę, opis albo link do zapisów

1. Otwórz `budowa/dane.mjs`. To jedyne miejsce z cenami, opisami usług, linkami do zapisów, opiniami, certyfikatami i pytaniami.
2. Uruchom `node budowa/buduj.mjs` (wystarczy Node 18 lub nowszy, bez instalowania czegokolwiek).
3. Zapisz w gicie `dane.mjs` razem z wygenerowanymi plikami HTML i wypchnij.

Cena zmieniona w `dane.mjs` trafia naraz do menu „Oferta”, strony głównej, cennika, podstrony usługi, paska na telefonie i danych dla Google.

**Nie poprawiaj ręcznie plików `*.html`** (poza `budowa/polityka.html`): następne zbudowanie je nadpisze.

## Strony

| Adres | Co zawiera |
|---|---|
| `/` | piesek i logo, rozwijana oferta, karty zajęć z cenami, dobór w dwóch pytaniach, o mnie, współpraca, opinie, psia wiedza, pytania, kontakt |
| `/oferta` | wszystkie zajęcia i ceny, dobór w dwóch pytaniach, najczęstsze pytania. **Link do wysyłania klientom** |
| `/oferta/konsultacja-behawioralna` i 6 kolejnych | opis usługi, cena, zapisy |
| `/o-mnie` | historia, kwalifikacje, certyfikaty |
| `/psia-wiedza` | sygnały stresu i porady z TikToka |
| `/polityka-prywatnosci` | treść w `budowa/polityka.html` |

`/cennik` i `/uslugi` przekierowują na `/oferta`.

## Pliki

| Plik | Rola |
|---|---|
| `budowa/dane.mjs` | treści i ceny |
| `budowa/buduj.mjs` | szablony stron, mapa witryny, dane dla Google i asystentów AI |
| `styles.css`, `app.js` | wygląd i zachowanie: rozwijana oferta ze smyczą, menu, dobór zajęć, animacje |
| `pies.css`, `pies.js`, `budowa/pies.svg` | rysunkowy pies na pierwszym ekranie i w rysunku konsultacji online; komentuje usługi wskazane na liście (pole `szczek` w `dane.mjs`) |
| `zgoda.js` | pytanie o zgodę i Google Analytics 4 (działa tylko na właściwej domenie i dopiero po zgodzie) |
| `assets/` | zdjęcia, logo, ikony, certyfikaty, fonty (Fraunces i Manrope, hostowane lokalnie) |
| `assets/og/` | obrazki widoczne po wysłaniu linku w wiadomości, po jednym na usługę. Zawierają nazwę usługi, więc po jej zmianie trzeba je zrobić od nowa |
| `llms.txt`, `sitemap.xml`, `robots.txt` | powstają same przy budowaniu: opis oferty dla asystentów AI, mapa witryny |

## Publikacja

Vercel jest połączony z tym repozytorium:

- wypchnięcie na `main` publikuje stronę na https://www.psyjaciolkajulka.pl,
- każda inna gałąź dostaje własny adres podglądu.

Podgląd na komputerze: `npx serve .`

## Zapisy

- Cal.com (`cal.com/psyjaciolka-julka`): konsultacje, trening indywidualny, spacery grupowe.
- Formularze Google: kursy (szczeniak na chacie, psie przedszkole, posłuszeństwo podstawowe).

Liczby z TikToka na stronie głównej (`LICZBY` w `dane.mjs`) są wpisane ręcznie, stan na 30.12.2026.

Ceny i opisy w Cal.com oraz w formularzach zmienia się osobno, tam. Strona ich nie pobiera.
