/*
 * JEDYNE miejsce z cenami, linkami do zapisów i treścią usług.
 * Po każdej zmianie uruchom:  node budowa/buduj.mjs
 * Skrypt zapisze gotowe strony HTML w głównym folderze.
 */

export const ADRES = "https://www.psyjaciolkajulka.pl";

export const KONTAKT = {
  telefon: "782 699 548",
  telefonLink: "tel:+48782699548",
  email: "psyjaciolkajulka@gmail.com",
  instagram: "https://www.instagram.com/psyjaciolka.julka/",
  tiktok: "https://www.tiktok.com/@psyjaciolka.julka",
  facebook: "https://www.facebook.com/profile.php?id=100081899448421",
};

/* Liczby z profilu TikTok, stan na 30.12.2026. Warto odświeżać co kilka miesięcy. */
export const LICZBY = { obserwujacy: "23.7", polubienia: "447" };

/* Hasła na ruchomej taśmie pod pierwszym ekranem. */
export const HASLA = ["spokojny pies, szczęśliwy opiekun", "bez krzyku", "bez przemocy", "najpierw przyczyna, potem zachowanie", "współpraca i wspólne działanie", "na naukę nigdy nie jest za późno", "dobre psie relacje"];

/* Linki do zapisów. Nowy formularz Google = podmiana jednej linijki tutaj. Formularze są te same co w opisie kalendarza Cal.com (decyzja Julki). */
export const ZAPISY = {
  kalendarz: "https://cal.com/psyjaciolka-julka?redirect=false", // wszystkie zajęcia: przycisk „Umów się” w górnym pasku
  konsultacja: "https://cal.com/psyjaciolka-julka/konsultacja-behawioralna",
  online: "https://cal.com/psyjaciolka-julka/konsultacjaonline",
  trening: "https://cal.com/psyjaciolka-julka/trening-indywidualny",
  spacery: "https://cal.com/psyjaciolka-julka/spacer-grupowy",
  szczeniak: "https://docs.google.com/forms/d/e/1FAIpQLScZYTMJJ898D4XxgCw-jSvk1OQfciHunhLZ0lHBnnqtyKtOCg/viewform",
  przedszkole: "https://docs.google.com/forms/d/e/1FAIpQLSc-FKfbvpGwcqH45tiXiaBsXIiVg-x1VH1UdzW_inwaJkibQA/viewform",
  posluszenstwo: "https://docs.google.com/forms/d/e/1FAIpQLSf_EKgbvGizGIPbOfc-kN9DZbtcQn-GKuhY72RgmrsTkQof5g/viewform",
};

export const GRUPY = [
  { id: "zachowanie", nazwa: "Trudne zachowania", uslugi: ["konsultacja-behawioralna", "konsultacja-online"] },
  { id: "szczeniak", nazwa: "Szczeniak do 5. miesiąca", uslugi: ["szczeniak-na-chacie", "psie-przedszkole"] },
  { id: "nauka", nazwa: "Nauka i spacery", uslugi: ["trening-indywidualny", "posluszenstwo-podstawowe", "spacery-grupowe"] },
];

/* Porównania pod grupami na /oferta. Kolejność kolumn = kolejność usług w „uslugi”. */
/* Porównania na /oferta są bez cen, bo cennik stoi tuż nad nimi (prośba Julki o niepowtarzanie cen). */
export const POROWNANIA = {
  zachowanie: { tytul: "W domu czy online?", uslugi: ["konsultacja-behawioralna", "konsultacja-online"], wiersze: [
    ["Wybierz, jeśli", "mieszkacie w Warszawie lub okolicy i chcesz, żebym zobaczyła psa tam, gdzie żyje", "mieszkasz dalej albo wolisz rozmowę zdalną"],
    ["Czas", "ok. 2 godzin", "ok. 1,5 godziny"],
    ["Na czym pracujemy", "wywiad i obserwacja psa w domu", "wywiad i nagrania, które przygotujesz przed spotkaniem"],
    ["Po spotkaniu", "pisemne podsumowanie i zalecenia w ciągu 3 dni", "zalecenia i plan dalszej pracy"],
  ] },
  szczeniak: { tytul: "Kurs indywidualny czy przedszkole?", uslugi: ["szczeniak-na-chacie", "psie-przedszkole"], wiersze: [
    ["Wybierz, jeśli", "chcesz programu tylko dla Was, startu we własnym domu i spotkań z innymi psami", "wolisz uczyć się od początku w małej grupie szczeniąt"],
    ["Spotkania", "6", "8"],
    ["Kto uczestniczy", "Wy, a do tego mój dorosły pies i inne szczeniaki pod moją opieką", "do 3 psów, dobranych pod wiek i temperament"],
    ["Gdzie", "w domu, na spacerach i w mieście", "stacjonarnie i w terenie, pierwsze spotkanie online"],
    ["Między spotkaniami", "kontakt telefoniczny i nagrania instruktażowe", "podsumowania zajęć i zadania domowe"],
  ] },
  nauka: { tytul: "Trening, kurs czy spacery?", uslugi: ["trening-indywidualny", "posluszenstwo-podstawowe", "spacery-grupowe"], wiersze: [
    ["Wybierz, jeśli", "chcesz planu ułożonego pod Was", "chcesz uczyć psa skupienia wśród innych psów", "Twój pies potrzebuje spokojnych psich znajomości"],
    ["Dla kogo", "szczenięta, młode i dorosłe psy", "psy od 5. miesiąca życia", "psy, które wcześniej poznam na spotkaniu zapoznawczym, bez suk w trakcie cieczki"],
    ["Grupa", "tylko Wy", "2–4 psy", "3–6 psów"],
    ["Czas", "60 minut, pierwsze spotkanie 30 minut", "7 spotkań po ok. 60 minut", "ok. 1,5 godziny, w każdą niedzielę"],
    ["Gdzie", "park na Mokotowie albo u Was w domu", "park na Mokotowie, przy złej pogodzie sala", "Wał Zawadowski"],
  ] },
};

/* Mapka na /oferta. Punkty w układzie rysunku budowa/mapa.svg (460 × 500). */
export const MIEJSCA = [
  { id: "dom", ikona: "home", punkty: [[126, 226], [214, 132], [330, 214]], t: "W Waszym domu", o: "Konsultacje behawioralne i pierwsze spotkanie kursu dla szczeniaka. Pierwsza konsultacja ma w cenie dojazd na terenie Warszawy. Poza Warszawą dojazd jest dodatkowo płatny: 2 zł/km." },
  { id: "mokotow", ikona: "paw", punkty: [[205, 306]], t: "Park na Mokotowie", o: "[Treningi indywidualne](/oferta/trening-indywidualny) i [kurs posłuszeństwa](/oferta/posluszenstwo-podstawowe), od razu wśród bodźców i rozproszeń." },
  { id: "wal", ikona: "slonce", punkty: [[284, 337]], t: "Wał Zawadowski", o: "Niedzielne [spacery grupowe](/oferta/spacery-grupowe): spokojne tempo i duże otwarte przestrzenie." },
  { id: "online", ikona: "video", punkty: [], t: "Online", o: "[Konsultacje przez Google Meet](/oferta/konsultacja-online), gdziekolwiek mieszkasz." },
];

/* Tekst od Julki (01.2027): „Dla kogo” na stronie konsultacji i opis pierwszej karty na stronie głównej. */
export const DLA_KOGO_KONSULTACJA = "Dla opiekunów, którzy chcą lepiej zrozumieć swojego psa, jego potrzeby i zachowania, także te trudne, jak lęk, reaktywność, agresja czy problemy z zostawaniem samemu, oraz dla tych, którzy po prostu chcą lepiej poznać i świadomie wspierać swojego psa.";

/* Strony usług mają jeden cennik, w sekcji „Cena i zapisy” (prośba Julki). Dlatego w pytaniach i opisach usług nie podajemy kwot.
   cenaMenu: krótka cena na listach. naGlownej: inny zapis ceny na karcie strony głównej (krotko: w doborze zajęć na tej stronie).
   dopisek: druga linijka ceny. uwaga: ważna informacja widoczna na /oferta i na stronie usługi. */
export const USLUGI = [
  {
    id: "konsultacja-behawioralna",
    nazwa: "Konsultacja behawioralna",
    rodzaj: "Spotkanie w Waszym domu, ok. 2 godzin",
    skrot: "Spokojna rozmowa w Waszym domu, znalezienie przyczyny i konkretny plan działania.",
    cenaMenu: "350 zł",
    ikona: "home",
    naklejki: [["home", "w Waszym domu"], ["check", "pisemne podsumowanie"]],
    szczek: "Pogadamy?",
    seoTytul: "Behawiorystka psów Warszawa: konsultacja w domu, 350 zł",
    wSkrocie: [
      ["Dla kogo", DLA_KOGO_KONSULTACJA],
      ["Gdzie", "w Waszym domu, Warszawa i okolice"],
      ["Ile trwa", "ok. 2 godzin"],
      ["Co dostajesz", "plan pracy i pisemne podsumowanie w ciągu 3 dni"],
    ],
    pytania: [
      { p: "Ile konsultacji będzie potrzebował mój pies?", o: "To zależy od problemu, postępów i tempa pracy psa. Najczęściej po około dwóch tygodniach rekomenduję kolejne spotkanie. W pakiecie widujemy się zazwyczaj co tydzień lub co dwa tygodnie." },
      { p: "Czy przyjeżdżasz poza Warszawę?", o: "Tak. Dojazd poza Warszawą jest dodatkowo płatny, a stawkę za kilometr znajdziesz przy cenach. Jeśli mieszkasz daleko, wybierz [konsultację online](/oferta/konsultacja-online)." },
    ],
    opisSeo: "Konsultacja behawioralna psa w Twoim domu w Warszawie: ok. 2 godzin, plan pracy i pisemne podsumowanie. Pierwsza wizyta 350 zł z dojazdem, pakiet 4 spotkań 900 zł.",
    lead: "Współpracę zawsze zaczynam od konsultacji w domu, gdzie mieszka psiak.",
    opis: [
      "Analizuję sytuację całościowo, biorąc pod uwagę emocje psa, zdrowie, środowisko oraz relacje w domu. Konsultacja to przede wszystkim spokojna rozmowa, zrozumienie problemu i ułożenie konkretnego planu działania.",
      "Nie warto czekać, aż trudności się utrwalą. Im wcześniej przyjrzymy się przyczynom zachowania i wprowadzimy odpowiednie wsparcie, tym większa szansa na poprawę komfortu życia zarówno psa, jak i jego opiekunów.",
    ],
    zdjecie: { plik: "konsultacja", alt: "Julia siedzi na trawie obok czarnego psa, oboje patrzą na park" },
    ceny: [
      { kwota: "350 zł", nazwa: "Pierwsza konsultacja", lista: ["dojazd do Waszego domu na terenie Warszawy", "spotkanie trwające ok. 2 godzin", "pisemne podsumowanie i zalecenia w ciągu 3 dni"] },
      { kwota: "250 zł", nazwa: "Kolejna konsultacja, 1 godzina", opis: "Do 2 miesięcy od ostatniego spotkania. Po tym czasie cena i czas trwania są takie jak przy pierwszej konsultacji." },
      { kwota: "900 zł", nazwa: "Pakiet 4 konsultacji", wyroznij: "Polecany", opis: "200 zł taniej, do wykorzystania przez 2 miesiące. Często zalecam kolejne spotkania w formie dopasowanej do Waszych potrzeb, dlatego przygotowałam ten pakiet." },
    ],
    cenaUwaga: "Poza Warszawą dojazd jest dodatkowo płatny: 2 zł/km.",
    cta: "Umów konsultację",
    zapis: ZAPISY.konsultacja,
    krok3: "W ciągu 24 godzin dostajesz ode mnie e-mail z potwierdzeniem i wszystkimi najważniejszymi informacjami. Sprawdź też folder ze spamem.",
    bloki: [
      { tytul: "Co obejmuje pierwsza konsultacja", lista: ["szczegółowy wywiad", "analizę zachowania psa", "omówienie możliwych przyczyn problemów", "indywidualne zalecenia i plan dalszej pracy", "pisemne podsumowanie po spotkaniu"] },
      { tytul: "Najpierw przyczyna, potem zachowanie", akapity: ["Nie skupiam się wyłącznie na tym, jak „wyeliminować” dane zachowanie, ale przede wszystkim skąd ono się bierze. Dopiero zrozumienie jego przyczyny pozwala dobrać odpowiedni plan działania i skutecznie pracować z psem."] },
      { tytul: "Co dalej?", kroki: [
        { t: "Po około dwóch tygodniach", o: "Najczęściej rekomenduję kolejne spotkanie. Omawiamy zmiany, analizujemy postępy, odpowiadam na Wasze pytania i w razie potrzeby zmieniamy wcześniejsze założenia." },
        { t: "W ramach pakietu", o: "Spotykamy się zazwyczaj co tydzień lub co dwa tygodnie, zależnie od potrzeb psa i tempa pracy." },
        { t: "Kolejne etapy", o: "Kontynuujemy indywidualną pracę behawioralną albo dobieramy inną formę wsparcia: zajęcia treningowe, konsultacje spacerowe, zajęcia grupowe, spacery komunikacyjno-socjalizacyjne lub spotkania z dobranym psem 1:1." },
      ] },
    ],
    opinia: "paulina",
    zobaczTez: ["konsultacja-online", "trening-indywidualny"],
  },
  {
    id: "konsultacja-online",
    nazwa: "Konsultacja online",
    rodzaj: "Rozmowa przez Google Meet, ok. 1,5 godziny",
    skrot: "Pracujemy razem, gdziekolwiek mieszkasz. Rozmowa przez Google Meet i analiza nagrań.",
    cenaMenu: "200 zł",
    ikona: "video",
    naklejki: [["video", "Google Meet"], ["check", "analiza nagrań"]],
    szczek: "Halo, hau?",
    seoTytul: "Behawiorystka psów online: konsultacja wideo za 200 zł",
    wSkrocie: [
      ["Dla kogo", "opiekunowie spoza Warszawy i każdy, kto woli rozmowę zdalną"],
      ["Gdzie", "online, przez Google Meet"],
      ["Ile trwa", "ok. 1,5 godziny"],
      ["Co dostajesz", "analizę nagrań, zalecenia i plan dalszej pracy"],
    ],
    pytania: [
      { p: "Czy konsultacja online z behawiorystką ma sens?", o: "Tak. Sprawdza się przy problemach behawioralnych, w codziennym wychowaniu psa i przed pojawieniem się szczeniaka w domu. Pracujemy na nagraniach, dlatego potrzebne jest zaangażowanie z Waszej strony." },
      { p: "Jakie nagrania przygotować?", o: "Konkretne sytuacje lub zachowania psa, o których chcesz porozmawiać. Do tego poproszę o dokładny opis problemu w formularzu zgłoszeniowym. Nagrania analizuję przed spotkaniem." },
      { p: "Jak dostanę link do spotkania?", o: "Wysyłam go mailem. Rozmawiamy przez Google Meet." },
    ],
    opisSeo: "Behawiorystka psów online: rozmowa przez Google Meet, ok. 1,5 godziny, analiza nagrań i plan pracy z psem. Cena 200 zł, gdziekolwiek mieszkasz.",
    lead: "Jesteś spoza Warszawy? Pracujemy razem, gdziekolwiek mieszkasz.",
    opis: [
      "To forma współpracy dla osób, które nie mogą spotkać się stacjonarnie lub potrzebują wsparcia niezależnie od miejsca zamieszkania. Sprawdza się przy problemach behawioralnych, w codziennym wychowaniu psa i przy przygotowaniu na pojawienie się szczeniaka w domu.",
      "Rozmawiamy przez Google Meet, a spotkanie trwa ok. 1,5 godziny, zależnie od problemu oraz potrzeb Waszych i psa.",
    ],
    zdjecie: { rysunek: "online" },
    ceny: [{ kwota: "200 zł", nazwa: "Konsultacja online" }],
    fakty: [{ t: "ok. 1,5 godziny", o: "zależnie od problemu i potrzeb" }, { t: "Google Meet", o: "link dostajesz mailem" }],
    cta: "Umów konsultację online",
    zapis: ZAPISY.online,
    krok3: "W ciągu 24 godzin dostajesz ode mnie e-mail z potwierdzeniem i linkiem do Google Meet. Sprawdź też folder ze spamem.",
    bloki: [
      { tytul: "Przed spotkaniem", lista: ["link do spotkania wysyłam mailem", "proszę o dokładny opis problemu w formularzu zgłoszeniowym", "proszę o konkretne nagrania sytuacji lub zachowań psa, żeby lepiej je przeanalizować"] },
      { tytul: "Dlaczego nagrania są ważne", akapity: ["W konsultacji online mocno wspieramy się nagraniami. Wymagają zaangażowania ze strony opiekunów, ale są niezbędne, by dobrze zrozumieć problem. Ja również w razie potrzeby przygotowuję dla Was nagrania dopasowane do Waszej sytuacji."] },
      { tytul: "Jak przebiega spotkanie", akapity: ["Robię szczegółowy wywiad i analizuję zachowanie psa oraz Wasze codzienne rutyny. Patrzę całościowo: na emocje psa, środowisko, potrzeby i relację z opiekunami. Tłumaczę, skąd biorą się zachowania i jak nad nimi pracować. Dostajesz konkretne wskazówki do wdrożenia na co dzień."] },
      { tytul: "Konsultacja obejmuje", lista: ["szczegółowy wywiad", "analizę problemowych zachowań", "omówienie możliwych przyczyn", "indywidualne zalecenia i plan dalszej pracy", "wcześniejszą analizę nagrań"] },
    ],
    opinia: "kuba-online",
    zobaczTez: ["konsultacja-behawioralna", "szczeniak-na-chacie"],
  },
  {
    id: "szczeniak-na-chacie",
    doPieciuMiesiecy: true,
    nazwa: "ALERT! Szczeniak na chacie!",
    rodzaj: "Kurs indywidualny dla szczeniąt do 5. miesiąca",
    skrot: "Program ułożony tylko dla Was: w domu, na spacerach i wśród innych psów.",
    cenaMenu: "1080 zł",
    naGlownej: { cena: "180 zł", za: "za spotkanie", krotko: "180 zł za spotkanie", pod: ["Cały kurs – 1080 zł"] },
    ikona: "sprout",
    naklejki: [["heart", "program tylko dla Was"], ["grupa", "treningi ze szczeniakami"]],
    szczek: "Jestem malutki!",
    seoTytul: "Szkolenie szczeniaka w domu, Warszawa: kurs indywidualny",
    wSkrocie: [
      ["Dla kogo", "szczenięta, które nie skończyły 5. miesiąca życia"],
      ["Gdzie", "Warszawa: w Twoim domu, na spacerach i w mieście"],
      ["Ile trwa", "6 indywidualnych spotkań, najlepiej raz w tygodniu"],
      ["Co dostajesz", "program dla Was, spotkania z innymi psami, nagrania instruktażowe i kontakt telefoniczny"],
    ],
    pytania: [
      { p: "Czym kurs indywidualny różni się od psiego przedszkola?", o: "W kursie indywidualnym program układam tylko dla Was: zaczynamy w Twoim domu i idziemy w Waszym tempie. Do tego dochodzą spotkania z moim dorosłym psem i wspólne treningi z innymi szczeniakami, które też prowadzę indywidualnie. [Psie przedszkole](/oferta/psie-przedszkole) to 8 spotkań w grupie do 3 psów, z nauką wśród innych szczeniąt." },
      { p: "Czy w kursie indywidualnym szczeniak pozna inne psy?", o: "Tak. W kursie są spotkania z moim stabilnym, dorosłym psem oraz spotkania i wspólne treningi z innymi szczeniakami, które również są pod moją indywidualną opieką. Tak szczeniak uczy się psiej komunikacji." },
      { p: "Czy mogę zapłacić w ratach?", o: "Tak, płatność za cały kurs możesz rozłożyć na 2 raty." },
      { p: "Czy mogę umówić tylko jedno spotkanie?", o: "Tak. Możesz umówić samą pierwszą konsultację domową (2 godziny) albo pojedyncze spotkania (1 godzina). Największą wartość daje jednak regularna, zaplanowana współpraca." },
      { p: "Gdzie odbywa się kurs dla szczeniaka?", o: "W Warszawie. Zaczynamy od dwugodzinnej konsultacji w Twoim domu, a kolejne spotkania planujemy według Waszych potrzeb: w domu, na spacerach i w mieście." },
    ],
    opisSeo: "Kurs dla szczeniaka w Warszawie: praca w domu, spotkania z dorosłym psem, treningi z innymi szczeniakami, pierwsze spacery. 6 spotkań, 1080 zł, 2 raty.",
    lead: "Najlepsza inwestycja w przyszłość Twojego psa: indywidualny start bez stresu.",
    opis: [
      "Szczeniak w domu? A razem z nim dziesiątki pytań: jak nauczyć go zostawać samemu, jak wyglądają pierwsze spacery, co robić, gdy podgryza, kradnie przedmioty albo nie potrafi się wyciszyć. To nie zwykłe przedszkole z kilkoma komendami, tylko indywidualny program dla Was, a w nim także spotkania z moim dorosłym psem i treningi z innymi szczeniakami!",
      "Pierwsze tygodnie decydują o dalszym życiu psa. Pies nie rodzi się z instrukcją obsługi, a Ty nie musisz wiedzieć wszystkiego od pierwszego dnia. Od tego masz mnie!",
    ],
    /* Co wyróżnia kurs: treść od Julki (02.01.2027). Ma być mocno widoczna, bez cen. */
    wartosc: {
      tytul: ["Dużo więcej niż", "spotkania w domu"],
      wstep: "To kurs indywidualny, ale szczeniak nie uczy się w nim tylko z Tobą i ze mną. Poznaje też mojego dorosłego psa i inne szczeniaki.",
      elementy: [
        { ikona: "home", t: "Konsultacja w domu i spotkania indywidualne", o: "Zaczynamy u Was, a program dopasowuję do Waszego tempa i potrzeb." },
        { ikona: "paw", t: "Spotkania z moim stabilnym, dorosłym psem", o: "Szczeniak uczy się przy nim, jak zachować się wśród dorosłych psów." },
        { ikona: "dymek", t: "Nauka psiej komunikacji", o: "Ty uczysz się czytać mowę ciała psa, a szczeniak porozumiewać się z innymi psami." },
        { ikona: "grupa", t: "Wspólne treningi z innymi szczeniakami", o: "Spotykacie się i ćwiczycie ze szczeniakami, które również są pod moją indywidualną opieką." },
        { ikona: "sprout", t: "Pierwsze spacery, socjalizacja i habituacja", o: "Szczeniak krok po kroku poznaje świat i oswaja się z tym, co nowe." },
        { ikona: "heart", t: "Wsparcie w różnych sytuacjach", o: "Dowiadujesz się, jak pomagać szczeniakowi na co dzień." },
      ],
      puenta: "Największą wartością tego kursu jest połączenie tych wszystkich elementów. To ono naprawdę go wyróżnia.",
      naOfercie: { tytul: "Dostajesz dużo więcej niż spotkania w domu.", tekst: "W kursie są też spotkania z moim stabilnym, dorosłym psem, nauka psiej komunikacji i wspólne treningi z innymi szczeniakami, które również są pod moją indywidualną opieką. Do tego pierwsze spacery, socjalizacja i habituacja. Największą wartością jest właśnie połączenie tych wszystkich elementów." },
    },
    zdjecie: { plik: "szczeniak", alt: "Szczeniak o brązowo-czarnej sierści stoi w kojcu i patrzy z zaciekawieniem" },
    ceny: [
      { kwota: "1080 zł", nazwa: "Cały kurs, 6 spotkań", wyroznij: "Płatność w 2 ratach" },
      { kwota: "300 zł", nazwa: "Pojedynczo: pierwsza konsultacja domowa, 2 godziny" },
      { kwota: "180 zł", nazwa: "Pojedynczo: każde kolejne spotkanie, 1 godzina" },
    ],
    cta: "Zapisz się na kurs",
    zapis: ZAPISY.szczeniak,
    poZapisie: "Największą wartość daje regularna, zaplanowana współpraca, ale możesz też skorzystać z pojedynczych spotkań.",
    bloki: [
      { tytul: "Czego się nauczysz", lista: ["rozumienia mowy ciała i potrzeb psa: snu, odpoczynku, zabawy", "nauki czystości i zostawania samemu", "radzenia sobie z podgryzaniem i innymi szczenięcymi zachowaniami", "socjalizacji, habituacji i pierwszych spacerów", "przywołania, luźnej smyczy, rezygnacji i oddawania skarbów", "psich sztuczek i kontroli emocji"] },
      { tytul: "Jak wygląda współpraca", kroki: [
        { t: "Konsultacja w Twoim domu", o: "Zaczynamy od dwugodzinnego spotkania u Was." },
        { t: "Pięć kolejnych spotkań", o: "Planujemy je według Waszych potrzeb: w domu, na spacerach i w mieście. Szczeniak poznaje mojego dorosłego psa i trenuje z innymi szczeniakami pod moją opieką." },
        { t: "Stałe tempo", o: "Rekomenduję spotkania co najmniej raz w tygodniu." },
      ] },
      { tytul: "W skład kursu wchodzi", lista: ["6 indywidualnych spotkań, w tym dwugodzinna konsultacja w Twoim domu", "spotkania z moim stabilnym, dorosłym psem", "spotkania i wspólne treningi z innymi szczeniakami", "program dopasowany do Waszego tempa i potrzeb", "ćwiczenia i zadania do pracy w domu", "materiały, wskazówki i moje nagrania instruktażowe", "zalecenia dopasowane do postępów", "kontakt telefoniczny między spotkaniami"] },
    ],
    opinia: "martyna",
    zobaczTez: ["psie-przedszkole", "konsultacja-online"],
  },
  {
    id: "psie-przedszkole",
    doPieciuMiesiecy: true,
    nazwa: "Psie przedszkole",
    rodzaj: "Kurs grupowy dla szczeniąt do 5. miesiąca",
    skrot: "Osiem spotkań w grupie do 3 psów: nauka, socjalizacja i dobre psie relacje.",
    cenaMenu: "750 zł",
    ikona: "grupa",
    naklejki: [["grupa", "do 3 psów w grupie"], ["check", "dyplom na koniec"]],
    szczek: "Idę do szkoły!",
    seoTytul: "Psie przedszkole Warszawa: grupa do 3 psów, 750 zł",
    wSkrocie: [
      ["Dla kogo", "szczenięta, które nie skończyły 5. miesiąca życia"],
      ["Gdzie", "Warszawa: zajęcia stacjonarne i w terenie, pierwsze spotkanie online"],
      ["Ile trwa", "8 spotkań"],
      ["Co dostajesz", "podsumowania zajęć, zadania domowe i dyplom"],
    ],
    pytania: [
      { p: "Kiedy startuje nowa grupa psiego przedszkola?", o: "Nowe grupy tworzę raz w miesiącu. Trwa nabór, więc wystarczy, że wypełnisz formularz zapisu." },
      { p: "Ile psów jest w grupie?", o: "Maksymalnie 3. Grupę dobieram pod wiek i temperament psów." },
      { p: "Do jakiego wieku można zapisać szczeniaka?", o: "Szczeniak w chwili zapisu nie może mieć skończonego 5. miesiąca życia. Dla starszych psów mam [posłuszeństwo podstawowe](/oferta/posluszenstwo-podstawowe)." },
    ],
    opisSeo: "Psie przedszkole w Warszawie dla szczeniąt do 5. miesiąca: 8 spotkań, grupa do 3 psów, zajęcia praktyczne i w terenie, dyplom. Cały kurs 750 zł, nowa grupa co miesiąc.",
    lead: "Kameralna grupa do 3 psów: nauka, socjalizacja i dobre psie relacje.",
    opis: [
      "Pierwsze miesiące to kluczowy etap rozwoju psa. Podczas zajęć nie tylko Twój szczeniak zdobędzie nowe umiejętności, ale i Ty nauczysz się, jak go rozumieć, motywować i mądrze prowadzić.",
      "Nie chodzi o kilkanaście komend, lecz o fundament dobrej relacji i zaufania.",
    ],
    zdjecie: { plik: "przedszkole", alt: "Szczeniak rasy beagle leży na trawie w zielonych szelkach" },
    ceny: [{ kwota: "750 zł", nazwa: "Cały kurs, 8 spotkań" }],
    fakty: [{ t: "maksymalnie 3 psy", o: "kameralna grupa" }, { t: "co miesiąc", o: "nowa grupa, trwa nabór" }],
    cta: "Zapisz się na edycję",
    zapis: ZAPISY.przedszkole,
    poZapisie: "Nowe grupy tworzę raz w miesiącu. Zadbajmy o dobry start od pierwszych wspólnych tygodni!",
    bloki: [
      { tytul: "Czego się nauczymy", lista: ["skupienia na opiekunie i przywołania", "luźnej smyczy, rezygnacji i oddawania przedmiotów", "siadu, waruj, czekania i wysyłania na miejsce", "zabawy, wyciszania i targetowania", "spokojnej obecności innych psów i nowych bodźców"] },
      { tytul: "Jak wygląda kurs", kroki: [
        { t: "1 spotkanie online", o: "Potrzeby szczeniaka, czystość, podgryzanie, pierwsze spacery." },
        { t: "5 spotkań praktycznych", o: "Ćwiczymy razem, stacjonarnie." },
        { t: "2 spotkania w terenie", o: "Nauka wśród rozproszeń i kontrolowany kontakt z dobranym psem dorosłym." },
      ] },
      { tytul: "Dostajesz", lista: ["podsumowania zajęć i wskazówki", "ćwiczenia i zadania domowe", "dyplom ukończenia kursu", "grupę dobraną pod wiek i temperament psów"] },
    ],
    opinia: "julia",
    zobaczTez: ["szczeniak-na-chacie", "posluszenstwo-podstawowe"],
  },
  {
    id: "trening-indywidualny",
    nazwa: "Trening indywidualny",
    rodzaj: "Szkolenie z posłuszeństwa jeden na jeden",
    skrot: "Uczysz się pracować ze swoim psem: przywołanie, skupienie, luźna smycz i sztuczki.",
    cenaMenu: "od 100 zł",
    ikona: "paw",
    naklejki: [["paw", "park na Mokotowie"], ["heart", "tylko Ty i Twój pies"]],
    szczek: "Smaczek?",
    seoTytul: "Trenerka psów Warszawa: trening indywidualny od 100 zł",
    wSkrocie: [
      ["Dla kogo", "szczenięta, młode i dorosłe psy"],
      ["Gdzie", "Warszawa: park na Mokotowie albo u Was w domu"],
      ["Ile trwa", "60 minut, pierwsze spotkanie 30 minut"],
      ["Co dostajesz", "plan dopasowany do Was i ćwiczenia do samodzielnej pracy"],
    ],
    pytania: [
      { p: "Gdzie w Warszawie odbywają się treningi?", o: "W parku na Mokotowie, więc pies od razu ćwiczy wśród bodźców i rozproszeń. Możliwe są też treningi u Was w domu." },
      { p: "Czy dorosły pies może się jeszcze nauczyć?", o: "Tak, na naukę nigdy nie jest za późno. Zajęcia są dla szczeniąt, młodych psów i dorosłych." },
      { p: "Jak często się spotykać?", o: "Najlepiej 1–2 razy w tygodniu, bo kluczowa jest systematyczność. Po zajęciach dostajesz ćwiczenia do samodzielnej pracy." },
    ],
    opisSeo: "Trening indywidualny psa w Warszawie, w parku na Mokotowie lub u Was w domu. Spotkanie zapoznawcze 100 zł, trening 60 min 180 zł, pakiet 6 treningów 900 zł.",
    lead: "Nauczę Cię, jak naprawdę pracować ze swoim psem.",
    opis: [
      "Nie chodzi o suche powtarzanie ćwiczeń, ale o dobrą komunikację między Wami. Dowiesz się, jak uczy się pies, jak wprowadzać i utrwalać zachowania oraz budować jego motywację i skupienie na Tobie. Zajęcia są dla szczeniąt, młodych psów i dorosłych. Na naukę nigdy nie jest za późno.",
      "Plan treningowy dobieram indywidualnie do Waszych potrzeb. Skupiamy się na tym, co jest dla Was najważniejsze: czy to spokojny spacer, przywołanie, sztuczki, czy zachowania potrzebne w codziennym życiu.",
    ],
    zdjecie: { plik: "trening", alt: "Czekoladowy pies opiera głowę o opiekuna i patrzy prosto w obiektyw" },
    ceny: [
      { kwota: "100 zł", nazwa: "Spotkanie zapoznawcze, 30 minut" },
      { kwota: "180 zł", nazwa: "Pojedynczy trening, 60 minut" },
      { kwota: "900 zł", nazwa: "Pakiet 6 treningów", wyroznij: "150 zł za trening", opis: "Na koniec egzamin i dyplom." },
    ],
    cta: "Umów trening",
    zapis: ZAPISY.trening,
    krok3: "W ciągu 24 godzin dostajesz ode mnie e-mail z potwierdzeniem, informacjami organizacyjnymi i pinezką miejsca. Sprawdź też folder ze spamem.",
    bloki: [
      { tytul: "Czego nauczysz psa", lista: ["skupienia uwagi", "pozostawania w pozycji", "przywołania", "rezygnacji", "oddawania zdobyczy", "chodzenia przy nodze", "zatrzymania w ruchu", "…i czego dusza zapragnie ;)"] },
      { tytul: "Jak wyglądają zajęcia", akapity: ["Spotykamy się w parku na Mokotowie, więc od razu pracujecie wśród bodźców i rozproszeń. Możliwe są też treningi u Was w domu. Najlepiej spotykać się 1–2 razy w tygodniu, bo kluczowa jest systematyczność.", "Pierwsze spotkanie (30 minut) jest zapoznawcze: poznaję Was, Wasz poziom i potrzeby, tłumaczę, jak uczy się pies, i wprowadzamy pierwsze ćwiczenia."] },
      { tytul: "Jak się przygotować", lista: ["ulubione zabawki psa", "woda dla Ciebie i psa", "karma lub smaczki, najlepiej porcja posiłku psa, którą wydasz w trakcie treningu"], po: "Po zajęciach dostajesz ćwiczenia do samodzielnej pracy." },
      { tytul: "Trening czy konsultacja?", akapity: ["To zajęcia z nauki zachowań i współpracy, a nie z problemów behawioralnych. Przy agresji czy lęku zacznij od [konsultacji behawioralnej](/oferta/konsultacja-behawioralna)."] },
    ],
    opinia: "aleksandra",
    zobaczTez: ["posluszenstwo-podstawowe", "konsultacja-behawioralna"],
  },
  {
    id: "posluszenstwo-podstawowe",
    nazwa: "Posłuszeństwo podstawowe",
    rodzaj: "Kurs grupowy dla psów od 5. miesiąca, stopień I",
    skrot: "Siedem spotkań w grupie 2–4 psów. Pies uczy się skupienia także wśród innych psów.",
    cenaMenu: "650 zł",
    ikona: "check",
    naklejki: [["grupa", "grupa 2–4 psów"], ["check", "dyplom na koniec"]],
    szczek: "Siad? Umiem!",
    seoTytul: "Szkolenie psów Warszawa Mokotów: kurs posłuszeństwa",
    wSkrocie: [
      ["Dla kogo", "psy od 5. miesiąca życia"],
      ["Gdzie", "Warszawa: park na Mokotowie, przy złej pogodzie sala"],
      ["Ile trwa", "7 spotkań po ok. 60 minut"],
      ["Co dostajesz", "podsumowania zajęć, zadania domowe i dyplom"],
    ],
    pytania: [
      { p: "Od jakiego wieku można zacząć kurs posłuszeństwa?", o: "Od 5. miesiąca życia. Dla młodszych psów mam [psie przedszkole](/oferta/psie-przedszkole) i [kurs indywidualny dla szczeniąt](/oferta/szczeniak-na-chacie)." },
      { p: "Gdzie odbywają się zajęcia i co, jeśli pada?", o: "Głównie w terenie, w parku na warszawskim Mokotowie, a przy złej pogodzie w sali. Spotkanie wprowadzające jest online." },
      { p: "Mój pies reaguje agresją na inne psy. Czy to kurs dla niego?", o: "Przy agresji lub lęku zacznij od [konsultacji behawioralnej](/oferta/konsultacja-behawioralna). Kiedy poznamy przyczynę, wspólnie wybierzemy dalszą formę pracy." },
    ],
    opisSeo: "Kurs posłuszeństwa podstawowego dla psów od 5. miesiąca, Warszawa Mokotów: 7 spotkań po 60 minut, grupa 2–4 psy, zadania domowe i dyplom. Cały kurs 650 zł.",
    lead: "Współpraca i wspólne działanie.",
    opis: [
      "Chcesz, żeby Twój pies nie tylko znał komendy, ale chciał z Tobą pracować i potrafił skupić się na Tobie także wśród innych psów? Krok po kroku zbudujemy solidne podstawy Waszej współpracy.",
      "Nauczę Cię komunikować się z psem, budować motywację i rozwijać umiejętności, które przydadzą się na co dzień.",
    ],
    zdjecie: { plik: "posluszenstwo", alt: "Trzy psy stoją na trawie obok pachołka treningowego" },
    ceny: [{ kwota: "650 zł", nazwa: "Cały kurs, 7 spotkań" }],
    fakty: [{ t: "2–4 psy", o: "kameralna grupa" }, { t: "7 × 60 minut", o: "1 online i 6 praktycznych" }],
    cta: "Zapisz się na kurs",
    zapis: ZAPISY.posluszenstwo,
    poZapisie: "Kurs jest dla psów od 5. miesiąca życia. Chcesz spokojniejszych spacerów, skuteczniejszego przywołania i treningów, które sprawiają przyjemność? Zacznijmy budować dobrą współpracę!",
    bloki: [
      { tytul: "Czego nauczy się pies", lista: ["skupienia na opiekunie", "siadu, waruj, stój i pozycji przy nodze", "przywołania", "zostawania i spokojnego czekania", "luźnej smyczy", "rezygnacji z bodźców", "spokojnego mijania psów i ludzi"] },
      { tytul: "Czego nauczysz się Ty", lista: ["jak budować motywację i nagradzać", "jak prowadzić zrozumiały, atrakcyjny trening", "jak stopniować trudność ćwiczeń", "jak czytać psie sygnały", "jak przenosić zachowania do codzienności"] },
      { tytul: "Jak wygląda kurs", akapity: ["To 7 spotkań po ok. 60 minut: 1 online (wprowadzenie) i 6 praktycznych. Zajęcia odbywają się głównie w terenie, w parku na Mokotowie, a przy złej pogodzie w sali.", "Pracujemy w grupach po 2–4 psy. Dostajesz podsumowania zajęć, zadania domowe i dyplom ukończenia kursu."] },
    ],
    opinia: "dominik",
    zobaczTez: ["trening-indywidualny", "spacery-grupowe"],
  },
  {
    id: "spacery-grupowe",
    nazwa: "Spacery grupowe",
    rodzaj: "Spacery socjalizacyjno-komunikacyjne w każdą niedzielę",
    skrot: "Niedzielny spacer w grupie 3–6 psów. Uczymy się spokoju i czytania psich sygnałów.",
    cenaMenu: "75 zł w pakiecie",
    naGlownej: { cena: "75 zł", za: "za spacer", pod: ["W pakiecie 4 spotkań za 300 zł, do wykorzystania w ciągu 3 miesięcy.", "Cena pojedynczego spaceru poza pakietem – 90 zł."] },
    uwaga: "Suki w trakcie cieczki nie mogą uczestniczyć w spacerach grupowych.",
    polecam: { tytul: "Dlaczego polecam pakiet?", tekst: "Regularność w tego typu zajęciach ma ogromne znaczenie. Dzięki stałemu składowi psiaki mogą rozwijać swoje relacje, lepiej się poznawać i coraz sprawniej komunikować, zamiast co tydzień spotykać zupełnie nowe psy. Zależy mi na zachowaniu harmonii i właśnie takiej formule spotkań." },
    ikona: "slonce",
    naklejki: [["slonce", "w każdą niedzielę"], ["grupa", "3–6 psów"]],
    szczek: "Idziemy?!",
    seoTytul: "Spacery socjalizacyjne dla psów w Warszawie, co niedzielę",
    wSkrocie: [
      ["Dla kogo", "psy niepewne, wycofane lub nerwowo reagujące na inne psy"],
      ["Gdzie", "Wał Zawadowski, Warszawa"],
      ["Ile trwa", "ok. 1,5 godziny, w każdą niedzielę"],
      ["Grupa", "3–6 psów, dobierana świadomie"],
    ],
    pytania: [
      { p: "Mój pies boi się innych psów. Czy może dołączyć?", o: "Spacery są właśnie dla psów niepewnych, wycofanych lub nerwowo reagujących. Najpierw spotykamy się zapoznawczo i oceniamy, czy grupa będzie dla niego dobra. Przy silnym lęku lub agresji zacznij od [konsultacji behawioralnej](/oferta/konsultacja-behawioralna)." },
      { p: "Gdzie i kiedy są spacery socjalizacyjne w Warszawie?", o: "W każdą niedzielę na Wale Zawadowskim, ok. 1,5 godziny." },
      { p: "Czy suka w cieczce może przyjść na spacer grupowy?", o: "Nie. Suki w trakcie cieczki nie mogą uczestniczyć w spacerach grupowych." },
      { p: "Czy psy biegają luzem?", o: "Psy są głównie na smyczach i nie ma przypadkowych kontaktów. Kontrolowane interakcje odbywają się w dobranych parach." },
      { p: "Dlaczego bez smaczków?", o: "Bo na spacerach skupiamy się na naturalnej psiej komunikacji. Zabierz smycz min. 5 m (bez flexi), wodę dla psa i wygodne obuwie." },
    ],
    opisSeo: "Spacery socjalizacyjne dla psów w Warszawie, w każdą niedzielę na Wale Zawadowskim: grupa 3–6 psów, ok. 1,5 godziny. 75 zł za spacer w pakiecie 4, pojedynczo 90 zł.",
    lead: "Bo dobre psie relacje zaczynają się od zrozumienia.",
    opis: [
      "Nie każdy pies musi być duszą towarzystwa, ale każdy może uczyć się spokojnego funkcjonowania wśród innych psów. Spacery są dla psów niepewnych, wycofanych lub nerwowo reagujących na inne psy, a także dla tych, którym brakuje dobrych psich znajomości.",
      "Opiekunowie uczą się czytać psią komunikację i mądrze wspierać swojego psa.",
    ],
    zdjecie: { plik: "spacery", alt: "Grupa psów i opiekunów na rozległej łące podczas spaceru, na pierwszym planie czarny pies na pomarańczowej smyczy" },
    ceny: [
      { kwota: "75 zł", nazwa: "Spacer w pakiecie 4 spotkań", dopisek: "Pakiet 4 spacerów: 300 zł, do wykorzystania w ciągu 3 miesięcy.", dane: { name: "Pakiet 4 spacerów", price: "300" } },
      { kwota: "90 zł", nazwa: "Cena pojedynczego spaceru poza pakietem", dopisek: "Za psa, ok. 1,5 godziny." },
    ],
    fakty: [{ t: "6 miejsc", o: "w każdą niedzielę" }],
    cta: "Zapisz się na spacer",
    zapis: ZAPISY.spacery,
    krok3: "W ciągu 48 godzin dostajesz ode mnie e-mail ze szczegółami organizacyjnymi. Do zobaczenia na spacerze!",
    bloki: [
      { tytul: "Jak wyglądają spacery", lista: ["grupa 3–6 psów, spokojne tempo, duże otwarte przestrzenie", "psy głównie na smyczach, bez przypadkowych kontaktów", "mijanie innych psów, obserwacja komunikacji, kontrolowane interakcje w dobranych parach", "ok. 1,5 godziny, Wał Zawadowski"] },
      { tytul: "Jak dołączyć", akapity: ["Zapraszam wyłącznie psy, które znam. Pierwszy krok to spotkanie zapoznawcze: porozmawiamy i ocenimy, czy grupa będzie dla psa dobra. Grupy i psie interakcje dobieram świadomie.", "To nie miejsce na pracę z silną agresją czy lękiem. Wtedy serdecznie zapraszam na [konsultację behawioralną](/oferta/konsultacja-behawioralna)."] },
      { tytul: "Co zabrać", lista: ["smycz min. 5 m (bez flexi)", "wodę dla psa", "wygodne obuwie"], po: "Zostaw w domu jedzenie i smaczki: skupiamy się na naturalnej komunikacji." },
    ],
    opinia: "wiktoria",
    zobaczTez: ["trening-indywidualny", "konsultacja-behawioralna"],
  },
];

/* Opinie z Facebooka (rekomendacje strony PSYjaciółka Julka). Fragmenty dosłowne: poprawione tylko literówki i interpunkcja, skróty oznaczone […]. */
export const OPINIE = {
  kuba: { kto: "Kuba i Bonnie", tekst: "Byłem u wielu behawiorystów i dopiero ona faktycznie pomogła mojemu psu Bonnie. Ogromna wiedza, empatia i zero oceniania – od razu czuć, że to osoba z powołania." },
  "kuba-online": { kto: "Kuba i Bonnie", tekst: "Do tego Julka wspiera nie tylko na spotkaniach, ale też później online. Pełen profesjonalizm i ogromne zaangażowanie." },
  monika: { kto: "Monika i Kiwi", tekst: "Kiwi bardzo bała się nowego miejsca, w trakcie spacerów wpadała w panikę i próbowała uciekać. […] Dzięki temu Kiwi polubiła spacery, a wszystko dookoła przestało być takie straszne." },
  paulina: { kto: "Paulina i Nika", tekst: "Zgłosiłam się z moim lękliwym psem na konsultacje i już po pierwszej wizycie miałyśmy spory progres. Julia przekazała mi bardzo dużo praktycznych tipów jak pracować z Niką, które wcielałam stopniowo na każdym spacerze i naprawdę widzę ogromną różnicę." },
  "paulina-krotko": { kto: "Paulina i Nika", tekst: "Zgłosiłam się z moim lękliwym psem na konsultacje i już po pierwszej wizycie miałyśmy spory progres." },
  martyna: { kto: "Martyna i Loki", tekst: "Zgłosiliśmy się do niej, kiedy nasz Loki miał zaledwie 3 miesiące. […] Jej wskazówki okazały się nieocenione – wszystko, co nam doradziła, działa w praktyce i pozwala nam na życie z psem bez frustracji czy nieporozumień." },
  maja: { kto: "Maja", tekst: "W ciągu 2,5 tygodnia zauważyliśmy znaczną poprawę zachowania psa, a co więcej nauczyliśmy się pięknie współpracować. Piesek zrobił ogromny progres." },
  emilia: { kto: "Emilia i Nala", tekst: "Bez Julki nie udałoby się nam osiągnąć tak wspaniałych efektów i nawiązać tak silnej i bliskiej więzi z naszym psem." },
  dominik: { kto: "Dominik i Tokio", tekst: "Zarówno ja jak i Tokio, mój prawie 2 letni Golden Retriever, mieliśmy przyjemność ukończyć kurs z posłuszeństwa i cały czas bywamy na spacerach socjalizacyjnych. OGROMNA polecajka, mocne 12/10!" },
  aleksandra: { kto: "Aleksandra", tekst: "Pracowałam z nią odkąd tylko pojawił się u mnie mój szczeniak. Zaczęłyśmy od podstaw posłuszeństwa i komend a jak przyszedł okres nastoletni to przepracowywałyśmy na bieżąco problemy. Julka ma ogromną cierpliwość […]." },
  julia: { kto: "Julia", tekst: "Świetne zajęcia, cudowna atmosfera i ogrom wiedzy przekazanej w przystępny sposób. Widać zaangażowanie, cierpliwość i serce do pracy z psami." },
  wiktoria: { kto: "Wiktoria i Zoltan", tekst: "Spacery socjalizacyjne odbywające się co niedziele to zawsze bardzo wyczekiwany przeze mnie czas. Podczas nich bardzo odpoczywa mi głowa, a Zoltan też zawsze ma wtedy ogromną frajdę, a potem śpi godzinami." },
};
/* Pełne rekomendacje na /opinie, z podziałem na sprawy. Imiona bez nazwisk; „[…]” = Facebook uciął dalszy ciąg na zrzucie. */
export const OPINIE_PELNE = [
  { id: "zachowanie", nazwa: "Lęk, panika i trudne zachowania", usluga: "konsultacja-behawioralna", lista: [
    { kto: "Kuba i Bonnie", tekst: ["Z całego serca polecam Julkę! Byłem u wielu behawiorystów i dopiero ona faktycznie pomogła mojemu psu Bonnie. Ogromna wiedza, empatia i zero oceniania – od razu czuć, że to osoba z powołania.", "Spacery socjalizacyjne są świetnie prowadzone, w małych grupach, Bonnie je uwielbia, a ja wynoszę z nich masę praktycznej wiedzy. Po spotkaniach czuję się dużo pewniej z psem, a to widać też po niej – nasza relacja bardzo się poprawiła.", "Do tego Julka wspiera nie tylko na spotkaniach, ale też później online. Pełen profesjonalizm i ogromne zaangażowanie. Polecam każdemu opiekunowi psa."] },
    { kto: "Monika i Kiwi", tekst: ["Bardzo polecam konsultacje i spacery socjalizacyjne z Julką! Zgłosiłam się do niej z Kiwi chwilę po adopcji. Kiwi bardzo bała się nowego miejsca, w trakcie spacerów wpadała w panikę i próbowała uciekać.", "Podczas konsultacji Julka przekazała nam wiele cennych wskazówek i pokazała ćwiczenia, które pomogły Kiwi oswoić się z nowym miejscem. Dzięki temu Kiwi polubiła spacery, a wszystko dookoła przestało być takie straszne.", "Julka ma ogromną wiedzę, pozwoliła mi lepiej zrozumieć Kiwi i jej potrzeby. Podczas konsultacji podchodziła do nas bardzo indywidualnie i zawsze skupiała się na komforcie Kiwi. Bardzo polecam!"] },
    { kto: "Paulina i Nika", tekst: ["Bardzo polecam Julię! Zgłosiłam się z moim lękliwym psem na konsultacje i już po pierwszej wizycie miałyśmy spory progres. Julia przekazała mi bardzo dużo praktycznych tipów, jak pracować z Niką, które wcielałam stopniowo na każdym spacerze i naprawdę widzę ogromną różnicę.", "Dodatkowo chodzimy od czasu do czasu na spacery socjalizacyjne, które też mogę polecić – małe grupki, super atmosfera, a Nika jest po nich spokojniejsza. Bardzo polecam!"] },
    { kto: "Maja", tekst: ["Bardzo polecam Julkę! W ciągu 2,5 tygodnia zauważyliśmy znaczną poprawę zachowania psa, a co więcej, nauczyliśmy się pięknie współpracować. Piesek zrobił ogromny progres. Cieszę się, że trafiliśmy na Julkę na tak wczesnym etapie i na pewno będziemy kontynuować współpracę."] },
    { kto: "Joanna", tekst: ["Umówiliśmy się z Julią na spacer z naszym psiakiem, aby doedukować się, jak rozumieć się z psem, który jest trochę lękliwy, bardzo energiczny, podekscytowany i ciekawski. Obawialiśmy się puszczania ze smyczy, bo gdy poczuł wolność, to niekoniecznie reagował na przywołania. Jesteśmy bardzo zadowoleni z konsultacji.", "Julia poobserwowała zachowanie pieska w trakcie spaceru, gdzie swobodnie rozmawialiśmy, pytaliśmy i super nam wszystko wytłumaczyła, na bieżąco pokazując, co konkretne zachowanie psiaka oznacza. Niektórych zachowań wcześniej nie zauważaliśmy, bo wydawały nam się niczym szczególnym, jak np. otrzepywanie.", "Julia poświęciła nam tyle czasu, ile potrzebowaliśmy, aby wszystko omówić, a nawet przećwiczyć! Wróciliśmy ze spaceru z chęcią do działania i nową wiedzą. Polecam Julkę."] },
    { kto: "Dagmara", tekst: ["Bardzo duża pomoc ze strony Julki, widać zaangażowanie i obycie z psem, ciekawe pomysły na rozwiązywanie psich problemów, które przynoszą efekty. Polecamy spotkanie i spacer z Julką i Jackie."] },
  ] },
  { id: "szczeniaki", nazwa: "Szczeniaki i pierwszy pies", usluga: "szczeniak-na-chacie", lista: [
    { kto: "Martyna i Loki", tekst: ["Z całego serca polecam Julkę jako behawiorystkę i trenerkę psów! Zgłosiliśmy się do niej, kiedy nasz Loki miał zaledwie 3 miesiące. Jako że to nasz pierwszy pies, chcieliśmy nauczyć się, jak najlepiej go wychowywać, a jednocześnie jak odpowiednio się z nim obchodzić. Już od pierwszego spotkania było widać, że Julka to osoba z ogromną wiedzą i pasją.", "Jej wskazówki okazały się nieocenione – wszystko, co nam doradziła, działa w praktyce i pozwala nam na życie z psem bez frustracji czy nieporozumień. Dzięki niej lepiej rozumiemy potrzeby Lokiego, co przełożyło się na fantastyczną relację między nami a naszym pupilem.", "Jesteśmy wdzięczni za jej zaangażowanie i cierpliwość w pracy z nami i Lokim. Każdemu, kto szuka profesjonalnego wsparcia w wychowaniu psa, z całego serca polecamy!"] },
    { kto: "Aleksandra", tekst: ["Z całego serduszka polecam Julkę! Pracowałam z nią, odkąd tylko pojawił się u mnie mój szczeniak. Zaczęłyśmy od podstaw posłuszeństwa i komend, a jak przyszedł okres nastoletni, to przepracowywałyśmy na bieżąco problemy.", "Julka ma ogromną cierpliwość, co idealnie sprawdza się przy pracy z psami, ale i też z ludźmi. Niejednokrotnie mnie motywowała i wspierała w trudnych chwilach wychowania szczeniaka. Zawsze mogłam liczyć na jej wsparcie […]"] },
    { kto: "Dominik B.", tekst: ["Profesjonalna behawiorystka, która pomaga mi zarówno z 3-miesięcznym szczeniakiem, jak i 10-letnim psem, i u obu widać poprawę! Istotną rzeczą, w której Pani Julia pomaga, jest nie tylko samo zachowanie psa, ale i zrozumienie jego potrzeb przez opiekuna, co pozytywnie wpływa na relacje pies–opiekun. Polecam!"] },
  ] },
  { id: "spacery", nazwa: "Spacery i kurs posłuszeństwa", usluga: "spacery-grupowe", lista: [
    { kto: "Wiktoria i Zoltan", tekst: ["Zajęcia z Julką to najlepsze, co mnie spotkało pod kątem wychowania Zoltanka. Spacery socjalizacyjne odbywające się co niedzielę to zawsze bardzo wyczekiwany przeze mnie czas. Podczas nich bardzo odpoczywa mi głowa, a Zoltan też zawsze ma wtedy ogromną frajdę, a potem śpi godzinami.", "Po poznaniu Julki odkryłam, jak przyjemna może być praca z psem, a moja relacja z Zoltanem weszła na wyższy level. Rozumiem bardziej jego potrzeby […]"] },
    { kto: "Emilia i Nala", tekst: ["Najlepsza pogromczyni Goldenów (i nie tylko). Bez Julki nie udałoby się nam osiągnąć tak wspaniałych efektów i nawiązać tak silnej i bliskiej więzi z naszym psem. Indywidualne podejście i wnikanie w głąb problemów pomaga w ich skutecznym rozwiązywaniu i eliminowaniu.", "Dla Nali ciocia Julka to najlepsza ciocia, a dla nas największe wsparcie. Spacery socjalizacyjne to najlepszy sposób na spędzanie weekendów według nas! Z całego serca polecamy!!!"] },
    { kto: "Julia M.", tekst: ["Bardzo polecam spacer z Julią! Na początku Julia zebrała szczegółowy wywiad o problemach z moim psem, następnie poszłyśmy na długi spacer, gdzie obserwowała zachowania mojego psa oraz dała cenne rady.", "Kolejny spacer odbył się na innym terenie wraz z moim oraz jej pieskiem, który był wsparciem podczas spaceru. Do tej pory stosujemy rady, które dostaliśmy od Julii! Polecam."] },
    { kto: "Dominik i Tokio", tekst: ["Bardzo polecam współpracę z PSYjaciółką Julką. Zarówno ja, jak i Tokio, mój prawie 2-letni Golden Retriever, mieliśmy przyjemność ukończyć kurs z posłuszeństwa i cały czas bywamy na spacerach socjalizacyjnych. OGROMNA polecajka, mocne 12/10!"] },
    { kto: "Julia R.", tekst: ["Bardzo polecam! Świetne zajęcia, cudowna atmosfera i ogrom wiedzy przekazanej w przystępny sposób. Widać zaangażowanie, cierpliwość i serce do pracy z psami. Dziękujemy!"] },
  ] },
];
export const OPINIE_GLOWNA = { przyCenach: "paulina-krotko", duza: "kuba", male: ["monika", "maja", "martyna", "emilia"] };

export const CERTYFIKATY = [
  { plik: "trenerka-szkolenia-psow", w: 971, h: 1300, t: "Trenerka szkolenia psów", o: "WOJTKÓW Szkolenia, 2025. Egzamin praktyczny z oceną doskonałą.", glowny: true },
  { plik: "konferencja-behawioryzmu", w: 1287, h: 910, t: "Neurobehawioralne powiązania bólu, emocji i ruchu u psa", o: "Ogólnopolska Konferencja Behawioryzmu Psów, 2026" },
  { plik: "cialo-psa", w: 1300, h: 919, t: "Ciało psa w czasie rzeczywistym. Jak czytać napięcia, emocje i reakcje", o: "Warsztat pokonferencyjny, 2026" },
  { plik: "sound-sensitive-dogs", w: 919, h: 1300, t: "Healing Sound Sensitive Dogs", o: "WOJTKÓW, 2026" },
  { plik: "pies-reaktywny", w: 1287, h: 910, t: "Pies reaktywny. Zrozum, rozpoznaj, działaj!", o: "Akademia Behawioryzmu, 2026" },
  { plik: "psia-samotnosc", w: 357, h: 501, t: "Oswój psią samotność. Zaburzenia separacyjne", o: "Psynergia, 2025" },
  { plik: "zabawa-to-podstawa", w: 1285, h: 910, t: "Zabawa to podstawa… i wszystko jasne!", o: "Paula Gumińska, 2025" },
  { plik: "lek-separacyjny", w: 910, h: 1287, t: "Lęk separacyjny z Maleną DeMartini", o: "WOJTKÓW, 2025" },
  { plik: "pies-wysoko-wrazliwy", w: 1287, h: 910, t: "Pies wysoko wrażliwy na bodźce", o: "Strefa Psiego Fitnessu, 2024" },
  { plik: "pewnosc-siebie", w: 1300, h: 919, t: "Budowanie pewności siebie u psa", o: "Akademia Behawioryzmu, 2024" },
  { plik: "agresja-u-psow", w: 919, h: 1300, t: "Agresja u psów. Zrozum emocje, zmień reakcje", o: "WOJTKÓW Szkolenia, 2023" },
  { plik: "pies-lekliwy", w: 919, h: 1300, t: "Pies lękliwy i nieśmiały", o: "WOJTKÓW Szkolenia, 2023" },
  { plik: "wychowanie-psa", w: 910, h: 1287, t: "Wychowanie psa", o: "Kurs z Michałem Dąbrowskim, 2023" },
];

/* Pytania na stronie głównej (ogólne) i na /oferta (zapisy, ceny). Pytania o konkretną usługę są przy usłudze. */
export const FAQ_GLOWNA = [
  { p: "Behawiorystka czy trenerka: od czego zacząć?", o: "Jeśli pies się boi, reaguje agresją, niszczy albo nie potrafi zostać sam, zacznij od konsultacji behawioralnej: szukamy przyczyny i układamy plan. Jeśli chcesz nauczyć go przywołania, luźnej smyczy czy skupienia, wybierz trening indywidualny albo kurs grupowy." },
  { p: "Ile kosztuje pomoc behawiorystki psów w Warszawie?", o: "Pierwsza konsultacja w domu kosztuje 350 zł, z dojazdem na terenie Warszawy. Konsultacja online to 200 zł. Trening indywidualny zaczyna się od 100 zł, psie przedszkole kosztuje 750 zł, a spacer grupowy 75 zł w pakiecie 4 spotkań. Wszystkie ceny znajdziesz w [ofercie](/oferta)." },
  { p: "Gdzie odbywają się zajęcia?", o: "Konsultacje behawioralne w Waszym domu, w Warszawie i okolicach. Treningi i kurs posłuszeństwa w parku na Mokotowie, a spacery grupowe na Wale Zawadowskim. Z każdego miejsca możesz umówić konsultację online." },
  { p: "Jakimi metodami pracujesz?", o: "Stawiam na edukację i pozytywną interakcję. Nie używam siły ani straszenia. Pracuję przyczynowo, biorąc pod uwagę emocje psa, jego potrzeby, otoczenie i relacje w domu." },
  { p: "Kiedy zacząć pracę ze szczeniakiem?", o: "Od pierwszych wspólnych tygodni, bo to kluczowy etap rozwoju psa. Jeszcze przed jego przyjazdem możesz umówić konsultację online, a potem wybrać kurs indywidualny albo psie przedszkole. Oba są dla szczeniąt, które nie skończyły 5. miesiąca życia." },
];

export const FAQ = [
  { p: "Dlaczego pierwsza konsultacja odbywa się w domu psa?", o: "Bo tam najlepiej widać, jak pies naprawdę funkcjonuje na co dzień: układ przestrzeni, rutynę, relacje z domownikami i sytuacje, w których pojawia się napięcie. W gabinecie wielu z tych rzeczy po prostu nie zobaczę." },
  { p: "Czy dojazd jest w cenie pierwszej konsultacji?", o: "Tak, na terenie Warszawy. Poza Warszawą dojazd jest dodatkowo płatny: 2 zł za kilometr." },
  { p: "Jak przygotować się do konsultacji?", o: "Zanotuj, kiedy pojawia się trudne zachowanie i jak często. Jeśli możesz, nagraj problematyczne sytuacje telefonem. To bardzo pomaga, szczególnie przy konsultacji online. Przyda się też informacja o zdrowiu psa i ostatnich wizytach u weterynarza." },
  { p: "Mój pies reaguje agresją albo lękiem. Od czego zacząć?", o: "Od konsultacji behawioralnej. Trening, kursy i spacery grupowe służą nauce współpracy i nie są miejscem na pracę z silną agresją czy lękiem. Kiedy poznamy przyczynę, wspólnie wybierzemy dalszą formę pracy." },
  { p: "Mój szczeniak skończył już 5 miesięcy. Co wybrać?", o: "Kursy dla szczeniąt są dla psów, które w chwili zapisu nie skończyły 5. miesiąca życia. Ze starszym psem zapraszam na posłuszeństwo podstawowe albo trening indywidualny." },
  { p: "Mieszkam daleko od Warszawy. Czy mogę skorzystać z pomocy?", o: "Tak. Konsultacja online przez Google Meet trwa ok. 1,5 godziny. Możemy pracować razem, gdziekolwiek mieszkasz." },
  { p: "Kiedy dostanę potwierdzenie terminu?", o: "Po wybraniu terminu konsultacji lub treningu odpisuję w ciągu 24 godzin, a po zapisie na spacer grupowy w ciągu 48 godzin. Sprawdź też folder ze spamem." },
];

export const SYGNALY = [
  { t: "Otrzepywanie się", w: "Pies otrzepuje się jak po kąpieli, choć jest zupełnie suchy. W ten sposób rozładowuje napięcie, często tuż po trudnej sytuacji, np. po spotkaniu z innym psem.", d: "Daj mu chwilę przerwy i trochę przestrzeni. To dobry moment, żeby zakończyć interakcję albo odejść kawałek dalej." },
  { t: "Oblizywanie pyska", w: "Szybkie oblizanie nosa lub warg, choć w pobliżu nie ma jedzenia. To sygnał lekkiego dyskomfortu i niepewności.", d: "Zmniejsz presję: nie pochylaj się nad psem, odsuń się o krok, mów spokojniej i wolniej." },
  { t: "Spięte ciało", w: "Sztywne mięśnie, zamknięty pysk, zastygnięcie w bezruchu. Pies intensywnie analizuje sytuację, a to może poprzedzać reakcję obronną.", d: "Zwiększ dystans od tego, co go niepokoi. Nie popędzaj psa i nie zmuszaj go do kontaktu." },
  { t: "Niska postawa", w: "Obniżony tułów, ogon nisko lub pod brzuchem, położone uszy. Pies czuje się niepewnie i próbuje „zrobić się mniejszy”.", d: "Pozwól mu się wycofać w bezpieczne miejsce. Nigdy nie wyciągaj psa na siłę z kryjówki." },
  { t: "Odwracanie pyska i wzroku", w: "Pies odwraca głowę albo unika kontaktu wzrokowego. To uprzejmy komunikat: „nie szukam konfliktu, zwolnij”.", d: "Uszanuj ten sygnał i odpowiedz tym samym: odwróć wzrok, stań bokiem, daj psu czas." },
  { t: "Wysokie pobudzenie", w: "Nadmiar emocji: skakanie, szarpanie, brak reakcji na opiekuna. Zwłaszcza w małych przestrzeniach psy nie potrafią dać tym emocjom ujścia.", d: "Przenieś spotkanie na otwartą, neutralną przestrzeń i obniż tempo. Tam psy mogą regulować emocje i poznać się na niskim pobudzeniu." },
];

export const PORADY = [
  { id: "7532877178879364374", tag: "Zapoznawanie", t: "Jak prawidłowo zapoznać psy i wprowadzić drugiego psa do domu?", o: "Neutralna, otwarta przestrzeń pozwala psom regulować emocje i spotkać się na niskim pobudzeniu." },
  { id: "7464602452554255638", tag: "Zabawa", t: "Elementy zabawy u psów, które każdy opiekun powinien znać", o: "Przerwy w zabawie, zamiana ról, rozluźnione ciało i delikatne chwyty. Po tym poznasz dobrą zabawę." },
  { id: "7457121850028526870", tag: "Bezpieczeństwo", t: "Jak rozdzielić walczące psy?", o: "Szybka reakcja i odpowiednia technika są kluczowe. Nie używaj siły i nie wkładaj rąk między psy." },
  { id: "7498066044951530774", tag: "Zdrowie", t: "Atak padaczki u psa: co zrobić krok po kroku?", o: "Pojawia się nagle i bez ostrzeżenia. Twoje szybkie, spokojne działanie może uratować życie czworonoga." },
  { id: "7473922114844724502", tag: "Zachowanie", t: "Dlaczego pies tarza się w padlinie i odchodach?", o: "Maskowanie zapachu i inne powody zachowania, które opiekunów doprowadza do rozpaczy." },
  { id: "7467235728456420610", tag: "Sztuczki", t: "Naucz psa sztuczki „AKUKU!”", o: "Krótki trening, dużo frajdy i budowanie relacji. Sztuczki to świetna praca umysłowa dla psa." },
];

/* Dobór usługi: pies → potrzeba → rekomendacja. Pierwszy id to główna propozycja, drugi to alternatywa. */
export const DOBOR = {
  potrzeby: [
    { id: "problem", t: "Martwi mnie zachowanie psa (lęk, agresja, niszczenie, szczekanie)" },
    { id: "szczeniak", t: "Mam szczeniaka, który nie skończył 5 miesięcy" },
    { id: "nauka", t: "Chcę nauczyć psa współpracy i przywołania" },
    { id: "towarzystwo", t: "Szukam spokojnego towarzystwa innych psów" },
  ],
  miejsca: [
    { id: "sam", t: "Tylko ja i mój pies" },
    { id: "grupa", t: "W małej grupie" },
    { id: "online", t: "Zdalnie, mieszkam daleko" },
  ],
  wynik: {
    "problem-sam": ["konsultacja-behawioralna", "Trudne zachowania najlepiej zrozumieć tam, gdzie się pojawiają. Przyjadę do Was i zobaczę rutynę, przestrzeń i relacje w domu."],
    "problem-grupa": ["konsultacja-behawioralna", "Zanim pies trafi do grupy, poznajmy przyczynę. Zaczynamy od spotkania w domu, a potem wspólnie zdecydujemy, czy grupa będzie dla niego dobra."],
    "problem-online": ["konsultacja-online", "Przygotuj nagrania sytuacji, w których pojawia się problem. Razem przeanalizujemy je na wideorozmowie."],
    "szczeniak-sam": ["szczeniak-na-chacie", "Program tylko dla Was: w domu i na spacerach. Do tego spotkania z moim dorosłym psem i treningi z innymi szczeniakami."],
    "szczeniak-grupa": ["psie-przedszkole", "Grupa do 3 szczeniąt, w której maluch uczy się skupienia i spokojnej obecności innych psów."],
    "szczeniak-online": ["konsultacja-online", "Omówimy pierwsze tygodnie malucha albo przygotowanie domu, zanim się pojawi."],
    "nauka-sam": ["trening-indywidualny", "Zacznij od 30-minutowego spotkania zapoznawczego. Plan dobieram do Waszych potrzeb."],
    "nauka-grupa": ["posluszenstwo-podstawowe", "Siedem spotkań w grupie 2–4 psów, dla psów od 5. miesiąca życia."],
    "nauka-online": ["konsultacja-online", "Ustalimy cele i sposób pracy, który wdrożysz u siebie na co dzień."],
    "towarzystwo-sam": ["trening-indywidualny", "Najpierw popracujemy we dwoje nad skupieniem wśród rozproszeń. To dobre przygotowanie do spacerów grupowych."],
    "towarzystwo-grupa": ["spacery-grupowe", "Niedzielny spacer w grupie 3–6 psów. Pierwszy krok to spotkanie zapoznawcze."],
    "towarzystwo-online": ["konsultacja-online", "Porozmawiamy o tym, jak bezpiecznie organizować psie znajomości w Twojej okolicy."],
  },
};
