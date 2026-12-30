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
| `/` | logo, hasło, rozwijana oferta, trzy ścieżki wyboru, opinie, kontakt |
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
| `budowa/buduj.mjs` | szablony stron, mapa witryny, dane dla Google |
| `styles.css`, `app.js` | wygląd i zachowanie: rozwijana oferta, menu, dobór zajęć |
| `pies.css`, `pies.js`, `budowa/pies.svg` | rysunkowy pies w sekcji kontaktu |
| `zgoda.js` | pytanie o zgodę i Google Analytics 4 (działa tylko na właściwej domenie i dopiero po zgodzie) |
| `assets/` | zdjęcia, logo, ikony, certyfikaty, fonty (Gabarito i DM Sans, hostowane lokalnie) |

## Publikacja

Vercel jest połączony z tym repozytorium:

- wypchnięcie na `main` publikuje stronę na https://www.psyjaciolkajulka.pl,
- każda inna gałąź dostaje własny adres podglądu.

Podgląd na komputerze: `npx serve .`

## Zapisy

- Cal.com (`cal.com/psyjaciolka-julka`): konsultacje, trening indywidualny, spacery grupowe.
- Formularze Google: kursy (szczeniak na chacie, psie przedszkole, posłuszeństwo podstawowe).

Ceny i opisy w Cal.com oraz w formularzach zmienia się osobno, tam. Strona ich nie pobiera.
