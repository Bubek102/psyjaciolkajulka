/* Poradniki pod adresem /psia-wiedza/<id>.
   Każdy ma „szkic: true”, dopóki Julka nie przeczyta i nie zatwierdzi treści: strona jest wtedy ukryta przed Google
   i podpisana jako szkic. Po zatwierdzeniu usuń pole „szkic” i zbuduj stronę od nowa.
   Pola „nie: true” przy liście oznaczają rzeczy, których należy unikać. */
import { KONTAKT } from "./dane.mjs";

export const PORADNIKI = [
  {
    id: "behawiorysta-czy-trener", szkic: true, data: "2026-12-30", tag: "Wybór specjalisty",
    tytul: "Behawiorysta czy trener psów: kogo wybrać?",
    seoTytul: "Behawiorysta czy trener psów: kogo wybrać",
    opisSeo: "Trener uczy psa umiejętności, behawiorysta szuka przyczyny trudnego zachowania. Sprawdź, od kogo zacząć, kiedy najpierw do weterynarza i o co pytać.",
    skrot: "Kto uczy przywołania, kto pomaga przy lęku i kiedy zacząć od weterynarza.",
    krotko: "Trener uczy psa i opiekuna konkretnych umiejętności, np. przywołania albo chodzenia na luźnej smyczy. Behawiorysta szuka przyczyny zachowania, za którym stoją emocje: lęku, agresji, niszczenia, kłopotu z zostawaniem w domu. Jeśli pies zmienił się nagle, zacznij od weterynarza.",
    bloki: [
      { tytul: "Czym różni się ich praca", tabela: { kolumny: ["Trener", "Behawiorysta"], wiersze: [
          ["Cel", "nauka umiejętności", "zmiana zachowania, za którym stoją emocje"],
          ["Typowe sprawy", "przywołanie, luźna smycz, skupienie, podstawowe komendy", "lęk, agresja, niszczenie, szczekanie, kłopot z zostawaniem w domu"],
          ["Pierwsze spotkanie", "ćwiczenia i plan treningów", "rozmowa o zdrowiu, historii i codzienności psa, potem plan"],
        ] },
        po: "Jedna osoba może zajmować się jednym i drugim. Plan pracy nad zachowaniem zwykle zawiera też trening." },
      { tytul: "Od kogo zacząć", lista: [
          "Pies ciągnie na smyczy, nie wraca na wołanie, łatwo się rozprasza: [trening indywidualny](/oferta/trening-indywidualny) albo [kurs w grupie](/oferta/posluszenstwo-podstawowe).",
          "Pies boi się, warczy, niszczy, długo szczeka albo nie zostaje sam: [konsultacja behawioralna](/oferta/konsultacja-behawioralna).",
          "Masz szczeniaka i chcesz dobrze zacząć: [kurs indywidualny](/oferta/szczeniak-na-chacie) albo [psie przedszkole](/oferta/psie-przedszkole).",
          "Pies kogoś ugryzł albo boisz się, że to zrobi: konsultacja behawioralna. Do tego czasu omijaj sytuacje, w których robi się niebezpiecznie.",
        ] },
      { tytul: "Kiedy najpierw weterynarz", akapity: ["Ból i choroba potrafią zmienić zachowanie psa. Umów wizytę u weterynarza przed treningiem, jeśli:"], lista: [
          "zmiana pojawiła się nagle,",
          "pies zaczął warczeć przy dotyku lub podnoszeniu,",
          "załatwia się w domu, choć wcześniej czekał na spacer,",
          "gorzej je, źle śpi albo stał się apatyczny.",
        ], po: "Leki może przepisać tylko lekarz weterynarii. Behawiorysta i weterynarz często pomagają jednemu psu razem." },
      { tytul: "O co zapytać, zanim się umówisz", lista: [
          "Jakie szkoły i kursy ukończyła ta osoba i czy nadal się uczy?",
          "Jakimi metodami pracuje i co robi, gdy pies popełni błąd?",
          "Czy możesz zobaczyć zajęcia, zanim się zapiszesz?",
          "Co dostaniesz po spotkaniu: plan, podsumowanie, kontakt?",
        ], po: "Zrezygnuj, jeśli ktoś proponuje kolczatkę, obrożę elektryczną, szarpanie smyczą albo „zdominowanie” psa. AVSAB, amerykańskie towarzystwo lekarzy weterynarii zajmujących się zachowaniem zwierząt, zaleca wyłącznie metody oparte na nagradzaniu, także przy problemach z zachowaniem." },
    ],
    pytania: [
      { p: "Czy behawiorysta uczy też komend?", o: "Tak, jeśli pomagają w planie. Pies, który boi się innych psów, może np. uczyć się spoglądać na opiekuna, gdy zobaczy je w oddali." },
      { p: "Czy wystarczy konsultacja online?", o: "Często tak. Potrzebne są nagrania sytuacji, w których pojawia się problem. Zobacz, jak wygląda [konsultacja online](/oferta/konsultacja-online)." },
      { p: "Ile trwa praca nad zachowaniem psa?", o: "To zależy od psa, przyczyny i tego, jak często ćwiczycie. Dobry plan mówi, po czym poznacie postęp. Na obietnicę, że problem zniknie po jednym spotkaniu, lepiej uważać." },
    ],
    uslugi: ["konsultacja-behawioralna", "trening-indywidualny"],
    zrodla: [
      ["VCA Animal Hospitals: Do I Need a Trainer, a Behaviorist, or a Veterinary Behaviorist?", "https://vcahospitals.com/know-your-pet/do-i-need-a-trainer-or-a-behaviorist"],
      ["AVSAB: Humane Dog Training Position Statement", "https://avsab.org/resources/position-statements/"],
    ],
  },
  {
    id: "szczeniak-gryzie", szkic: true, data: "2026-12-30", tag: "Szczeniak",
    tytul: "Szczeniak gryzie ręce i nogawki: co robić?",
    seoTytul: "Szczeniak gryzie ręce i nogawki: co robić",
    opisSeo: "Podgryzanie to u szczeniąt norma i zwykle słabnie ok. 5.–6. miesiąca. Zobacz, co robić, gdy maluch łapie za ręce, i czego unikać.",
    skrot: "Co zrobić, gdy zęby są na ręce, i kiedy podgryzanie samo minie.",
    krotko: "Zatrzymaj rękę i podsuń szczeniakowi zabawkę. Gdy ją złapie, baw się z nim dalej. Jeśli nadal gryzie, zrób krótką przerwę bez złości. Podgryzanie to u szczeniąt norma: tak poznają świat, bawią się i radzą sobie z ząbkowaniem. Zwykle słabnie ok. 5.–6. miesiąca życia.",
    bloki: [
      { tytul: "Skąd się bierze podgryzanie", lista: [
          "Ciekawość: szczeniak poznaje świat pyskiem.",
          "Zabawa: tak bawił się z rodzeństwem i tego samego próbuje z Tobą.",
          "Ząbkowanie: stałe zęby zaczynają się wyrzynać ok. 16. tygodnia życia.",
          "Nadmiar emocji: jest rozbawiony, sfrustrowany albo przemęczony.",
          "Niewygoda: chce, żeby przestać go trzymać, czesać albo ubierać w szelki.",
        ] },
      { tytul: "Co zrobić, gdy zęby są na ręce", kroki: [
          { t: "Zatrzymaj rękę", o: "Nie wyrywaj jej i nie krzycz. Uciekająca ręka i głośny dźwięk tylko nakręcają zabawę. Jeśli szczeniak łapie za nogawkę, stań w miejscu." },
          { t: "Podsuń zabawkę", o: "Najlepiej długą i miękką, żeby zęby były daleko od palców. Porusz nią, niech będzie ciekawsza niż ręka." },
          { t: "Pochwal dobry wybór", o: "Gdy złapie zabawkę, baw się z nim dalej. Uczy się, że z zabawką w pysku zabawa trwa." },
          { t: "Gryzie dalej? Zrób przerwę", o: "Wyjdź na chwilę albo spokojnie zaprowadź szczeniaka za bramkę. Wróć, gdy się wyciszy." },
        ] },
      { tytul: "Jak ograniczyć gryzienie na co dzień", lista: [
          "Zapisuj przez kilka dni, kiedy gryzie. Zwykle widać wzór: zmęczenie, głód, dzika zabawa, powrót domowników.",
          "Pilnuj snu. Przemęczony szczeniak łatwiej się nakręca i częściej gryzie.",
          "Miej zabawkę lub gryzak pod ręką w każdym pokoju.",
          "Rób krótkie przerwy w zabawie, zanim emocji będzie za dużo.",
          "Ustalcie w domu jedną zasadę i trzymajcie się jej wszyscy.",
        ] },
      { tytul: "Czego nie robić", nie: true, lista: [
          "Nie bij, nie pstrykaj w nos i nie potrząsaj za kark. Szczeniak może gryźć mocniej i zacząć się Ciebie bać.",
          "Nie piszcz i nie odskakuj. Wiele szczeniąt jeszcze bardziej to pobudza.",
          "Nie baw się z nim dłońmi ani stopami, nawet gdy jest malutki.",
          "Nie zostawiaj szczeniaka samego z dziećmi. Bieganie i piski zachęcają go do łapania zębami.",
        ] },
      { tytul: "Kiedy poprosić o pomoc", lista: [
          "Szczeniak sztywnieje, warczy i gryzie, gdy go dotykasz, podnosisz albo podchodzisz do miski.",
          "Gryzienie z tygodnia na tydzień się nasila.",
          "Pies ma ponad pół roku i nadal mocno łapie zębami.",
          "Ktoś w domu zaczyna się go bać.",
        ] },
    ],
    pytania: [
      { p: "Do kiedy szczeniak gryzie?", o: "Większość zaczyna z tego wyrastać ok. 5.–6. miesiąca życia. U niektórych psów, zwłaszcza dużych, trwa to dłużej, nawet ponad rok. Ważne, żeby stopniowo było coraz lepiej." },
      { p: "Czy podgryzanie to agresja?", o: "Najczęściej nie. W zabawie ciało szczeniaka jest rozluźnione. Jeśli sztywnieje, nieruchomieje i warczy, przerwij to, co robisz, i daj mu przestrzeń." },
      { p: "Czy zabawa z innymi psami pomaga?", o: "Tak. Gdy szczeniak ugryzie kolegę za mocno, zabawa się urywa i maluch uczy się delikatności. Dobrym miejscem są zajęcia w małej grupie, np. [psie przedszkole](/oferta/psie-przedszkole)." },
    ],
    uslugi: ["szczeniak-na-chacie", "psie-przedszkole"],
    zrodla: [
      ["Battersea: How to stop a puppy mouthing or biting", "https://www.battersea.org.uk/pet-advice/dog-advice/how-stop-my-puppy-mouthing"],
      ["Blue Cross: Puppy biting and mouthing", "https://www.bluecross.org.uk/advice/dog/behaviour-and-training/puppy-biting-and-mouthing"],
      ["ASPCA: Mouthing, Nipping and Biting in Puppies", "https://www.aspca.org/pet-care/dog-care/common-dog-behavior-issues/mouthing-nipping-and-biting-puppies"],
    ],
  },
  {
    id: "pies-nie-zostaje-sam-w-domu", szkic: true, data: "2026-12-30", tag: "Lęk i emocje",
    tytul: "Pies nie zostaje sam w domu: od czego zacząć?",
    seoTytul: "Pies nie zostaje sam w domu: co robić",
    opisSeo: "Wycie, podrapane drzwi, kałuża na podłodze. Zobacz, skąd bierze się lęk psa przed samotnością, jak ćwiczyć wyjścia i kiedy szukać pomocy.",
    skrot: "Jak ćwiczyć wyjścia krok po kroku, żeby pies nie wył i nie niszczył.",
    krotko: "Nagraj psa, gdy wychodzisz, i sprawdź, kiedy zaczyna się niepokój. Potem ćwicz wyjścia tak krótkie, żeby pies cały czas był spokojny, nawet kilkusekundowe. Wydłużaj je powoli i wracaj, zanim pojawi się stres. Nie karz za zniszczenia ani kałuże, bo to objawy stresu.",
    bloki: [
      { tytul: "Po czym poznać, że pies źle znosi samotność", lista: [
          "szczeka, wyje lub piszczy, gdy wyjdziesz,",
          "krąży po domu, dyszy, ślini się,",
          "drapie i gryzie drzwi, okna albo rzeczy w pobliżu wyjścia,",
          "załatwia się w domu, choć zwykle czeka na spacer,",
          "nie rusza zostawionych smakołyków.",
        ], po: "Podobnie może zachowywać się pies, który się nudzi, albo szczeniak, który nie umie jeszcze czekać na spacer. Dlatego zacznij od nagrania." },
      { tytul: "Skąd się to bierze", akapity: [
          "Psy są zwierzętami społecznymi i samotności muszą się nauczyć. Trudniej mają te, które nigdy nie zostawały same, trafiły do schroniska albo zmieniły dom. Czasem wystarczy nowa praca opiekuna, przeprowadzka lub remont u sąsiadów.",
          "Jeśli pies dotąd zostawał spokojnie i nagle przestał, umów najpierw wizytę u weterynarza. Przyczyną może być ból albo choroba.",
        ] },
      { tytul: "Jak ćwiczyć", kroki: [
          { t: "Przygotuj miejsce odpoczynku", o: "Mata lub legowisko, gdzie pies dostaje smakołyki i odpoczywa także wtedy, gdy jesteś w domu. Klatka pomaga tylko psom, które ją lubią. U innych zamknięcie nasila stres." },
          { t: "Znikaj na chwilę w domu", o: "Wyjdź do drugiego pokoju i wróć, zanim pies się zaniepokoi. Stopniowo zostawaj tam dłużej." },
          { t: "Oswój klucze i buty", o: "Kilka razy dziennie weź klucze albo załóż kurtkę i zostań w domu. Przestaną zapowiadać rozstanie." },
          { t: "Wychodź z mieszkania", o: "Na początek na tyle, ile pies zniesie spokojnie. Patrz na podgląd z kamery i wracaj, zanim zacznie się stres." },
          { t: "Wydłużaj powoli", o: "Mieszaj wyjścia krótsze i dłuższe. Jeśli było za trudno, wróć do czasu, który pies znosił dobrze." },
        ], po: "W czasie nauki nie zostawiaj psa samego na dłużej, niż potrafi. Poproś o pomoc rodzinę, sąsiadów albo opiekuna psów." },
      { tytul: "Czego nie robić", nie: true, lista: [
          "Nie karz po powrocie. Pies nie połączy kary z tym, co zrobił wcześniej, za to zacznie bać się Twojego powrotu.",
          "Nie rób wielkich pożegnań i powitań. Wystarczy krótkie, spokojne „cześć”.",
          "Nie czekaj, aż „się wypłacze”. Pies, który za każdym razem panikuje, nie uczy się spokoju.",
        ] },
      { tytul: "Kiedy poprosić o pomoc", lista: [
          "Pies kaleczy się, próbując wydostać się z domu.",
          "Nie je i nie odpoczywa, gdy zostaje sam.",
          "Mimo ćwiczeń nie widać postępu.",
          "Nie możesz ćwiczyć, bo musisz wychodzić na wiele godzin.",
        ], po: "Przy silnym lęku skontaktuj się też z weterynarzem. Lekarz oceni, czy potrzebne są leki, które ułatwią naukę." },
    ],
    pytania: [
      { p: "Na jak długo można zostawić psa samego?", o: "Blue Cross radzi, żeby dorosły pies nie zostawał sam dłużej niż cztery godziny z rzędu. Wiele zależy od wieku, zdrowia i przyzwyczajenia. Szczeniak i pies, który dopiero się uczy, potrzebują znacznie krótszych wyjść." },
      { p: "Czy radio albo telewizor pomaga?", o: "Może pomóc, bo zagłusza dźwięki z klatki schodowej. Samo radio nie nauczy jednak psa zostawać, dlatego traktuj je jako dodatek do ćwiczeń." },
      { p: "Czy drugi pies rozwiąże problem?", o: "Nie licz na to. Część psów uspokaja towarzystwo, inne tęsknią za konkretną osobą. Najpierw popracuj nad zostawaniem, a potem przeczytaj, [jak zapoznać psy](/psia-wiedza/drugi-pies-w-domu)." },
    ],
    uslugi: ["konsultacja-behawioralna", "konsultacja-online"],
    zrodla: [
      ["VCA Animal Hospitals: Separation-Related Distress in Dogs", "https://vcahospitals.com/know-your-pet/dog-behavior-problems---separation-anxiety-in-dogs---synopsis"],
      ["AAHA: Separation Anxiety in Pets", "https://www.aaha.org/resources/separation-anxiety-in-pets/"],
      ["Blue Cross: Home alone, separation anxiety in dogs", "https://www.bluecross.org.uk/advice/dog/home-alone-separation-anxiety-in-dogs"],
    ],
  },
  {
    id: "pies-rzuca-sie-na-smyczy", szkic: true, data: "2026-12-30", tag: "Spacery",
    tytul: "Pies szczeka i rzuca się na smyczy: dlaczego i co robić?",
    seoTytul: "Pies szczeka i rzuca się na smyczy: co robić",
    opisSeo: "Pies wyrywa się do innych psów i szczeka? Najczęściej stoi za tym strach albo frustracja. Zobacz, co zrobić na najbliższym spacerze.",
    skrot: "Strach czy frustracja? Pięć kroków na najbliższy spacer.",
    krotko: "Odejdź, aż pies znów będzie mógł na Ciebie spojrzeć i zjeść smakołyk. Takie wybuchy najczęściej biorą się ze strachu albo z frustracji, że smycz nie pozwala podejść. Na co dzień pilnuj odległości i nagradzaj spokój. Szarpanie i kary zwykle pogarszają sprawę.",
    bloki: [
      { tytul: "Strach czy frustracja?", tabela: { kolumny: ["Strach", "Frustracja"], wiersze: [
          ["Czego chce pies", "żeby tamten pies odszedł", "podejść i się przywitać"],
          ["Co robi smycz", "nie pozwala uciec", "nie pozwala podbiec"],
          ["Co zwykle widać", "napięte ciało, cofanie się lub chowanie, wybuch, gdy tamten pies jest blisko", "ciągnięcie do przodu, piszczenie, skakanie, a bez smyczy często zgodna zabawa"],
        ] },
        po: "Z zewnątrz oba przypadki wyglądają podobnie. Frustracja, za którą pies dostaje kary, może z czasem zmienić się w strach." },
      { tytul: "Dlaczego to się powtarza", akapity: [
          "Pies szczeka, tamten odchodzi, więc szczekanie działa. Każdy wybuch to kolejne powtórzenie tej lekcji. Dlatego tak dużo daje samo unikanie sytuacji, w których pies nie daje rady.",
          "Znaczenie mają też ból, złe doświadczenia na smyczy i obroże, które sprawiają ból. Jeśli zachowanie pojawiło się niedawno, zacznij od weterynarza.",
        ] },
      { tytul: "Co zrobić na najbliższym spacerze", kroki: [
          { t: "Znajdź bezpieczną odległość", o: "To taka, z której pies widzi innego psa, a mimo to je, węszy i reaguje na Ciebie. Raz będzie to kilka metrów, raz kilkadziesiąt." },
          { t: "Nagradzaj spokojne spojrzenie", o: "Pies zauważa innego psa, Ty podajesz smakołyk. Z czasem widok psa zapowiada coś dobrego." },
          { t: "Odchodź, zanim zrobi się trudno", o: "Skręć, przejdź na drugą stronę ulicy, stań za zaparkowanym autem. Nie czekaj, aż pies znieruchomieje i wbije wzrok." },
          { t: "Wybieraj łatwiejsze trasy", o: "Spokojniejsze godziny i miejsca, w których z daleka widać, kto idzie." },
          { t: "Po wybuchu odpuść", o: "Odejdź i daj psu powęszyć. Po silnym stresie organizm potrzebuje czasu, żeby się uspokoić." },
        ] },
      { tytul: "Czego nie robić", nie: true, lista: [
          "Nie szarp smyczą i nie krzycz. Pies zaczyna łączyć ból i Twoją złość z widokiem innych psów.",
          "Nie używaj kolczatki, dławika ani obroży elektrycznej.",
          "Nie zmuszaj do przywitania, żeby pies „zobaczył, że nic się nie dzieje”.",
          "Nie karć za warczenie. Pies ostrzega, że potrzebuje więcej miejsca.",
        ] },
      { tytul: "Kiedy poprosić o pomoc", lista: [
          "Pies ugryzł albo próbuje gryźć.",
          "W emocjach łapie zębami smycz lub Twoją nogę.",
          "Nie ma odległości, z której jest spokojny.",
          "Spacery stały się dla Ciebie źródłem stresu.",
        ] },
    ],
    pytania: [
      { p: "Czy pies, który rzuca się na smyczy, jest agresywny?", o: "Niekoniecznie. Wiele takich psów chce tylko, żeby drugi pies odszedł, albo bardzo chce się przywitać. Bez pomocy napięcie może jednak rosnąć, więc nie warto czekać." },
      { p: "Czy samo przejdzie z wiekiem?", o: "Raczej nie. Zachowanie, które działa i często się powtarza, zwykle się utrwala." },
      { p: "Czy spacery grupowe pomogą?", o: "Nie na początku. Grupa nie jest miejscem na pracę z silnym lękiem ani agresją. Zacznij od [konsultacji behawioralnej](/oferta/konsultacja-behawioralna), a potem wspólnie zdecydujemy, czy [spacery grupowe](/oferta/spacery-grupowe) będą dla Was dobre." },
    ],
    uslugi: ["konsultacja-behawioralna", "trening-indywidualny"],
    zrodla: [
      ["Preventive Vet: Leash Reactivity in Dogs", "https://www.preventivevet.com/pet-inforx/dog-is-reactive-on-leash"],
      ["American Kennel Club: Reactivity vs Aggression", "https://www.akc.org/expert-advice/training/reactivity-vs-aggression/"],
      ["AVSAB: Humane Dog Training Position Statement", "https://avsab.org/resources/position-statements/"],
    ],
  },
  {
    id: "drugi-pies-w-domu", szkic: true, data: "2026-12-30", tag: "Dwa psy",
    tytul: "Drugi pies w domu: jak zapoznać psy?",
    seoTytul: "Drugi pies w domu: jak zapoznać psy",
    opisSeo: "Pierwsze spotkanie na neutralnym terenie, wspólny spacer, osobne miski. Zobacz, jak krok po kroku wprowadzić drugiego psa do domu.",
    skrot: "Pierwsze spotkanie, wejście do mieszkania i pierwsze tygodnie razem.",
    krotko: "Pierwszy raz spotkajcie się na neutralnym terenie, na luźnych smyczach. Idźcie w tym samym kierunku i zmniejszajcie odległość, dopóki oba psy są spokojne. W domu schowaj miski, gryzaki i zabawki, daj każdemu psu własny kąt i na początku nie zostawiaj ich razem bez nadzoru.",
    bloki: [
      { tytul: "Zanim zapadnie decyzja", lista: [
          "Czy Twój pies lubi towarzystwo? Jeśli unika innych psów, współlokator może odebrać mu spokój.",
          "Czy psy pasują do siebie energią? Rozbrykany szczeniak bywa trudny dla starszego, obolałego psa.",
          "Czy oba są zdrowe, zaszczepione i odrobaczone?",
          "Czy wystarczy Ci czasu na spacery i naukę z każdym osobno?",
        ] },
      { tytul: "Pierwsze spotkanie", kroki: [
          { t: "Wybierz neutralne miejsce", o: "Spokojny park albo łąka, której żaden z psów nie uważa za swoją. Każdego prowadzi inna osoba." },
          { t: "Idźcie w tym samym kierunku", o: "Zacznijcie daleko od siebie i trzymajcie smycze luźno. Zmniejszajcie odległość, gdy oba psy są rozluźnione." },
          { t: "Zamieńcie się trasami", o: "Niech każdy pies przejdzie śladem drugiego i spokojnie go powęszy." },
          { t: "Pozwólcie im podejść", o: "Na krótko, na luźnych smyczach. Nie pchajcie psów do siebie i nie bierzcie ich na ręce." },
          { t: "Wejdźcie do domu po spacerze", o: "Najlepiej po kilku takich spotkaniach. Smycze zostawcie na początku przypięte, żeby w razie napięcia spokojnie rozdzielić psy." },
        ], po: `Jak wygląda takie zapoznanie, pokazuję [w krótkim filmie na TikToku](https://www.tiktok.com/@psyjaciolka_julka/video/7532877178879364374).` },
      { tytul: "Pierwsze tygodnie w domu", lista: [
          "Karm psy w osobnych pokojach.",
          "Kości i gryzaki dawaj tylko wtedy, gdy są rozdzielone.",
          "Ustaw kilka misek z wodą i osobne legowiska.",
          "Zapewnij każdemu miejsce, w którym drugi go nie zaczepia. Pomaga bramka.",
          "Codziennie spędź trochę czasu z każdym psem osobno.",
          "Zostaw je razem bez nadzoru dopiero, gdy wiesz, że dobrze czują się w swoim towarzystwie.",
        ] },
      { tytul: "Po czym poznać, że potrzebna jest przerwa", lista: [
          "jeden pies sztywnieje i wpatruje się w drugiego,",
          "jeden ciągle ucieka albo się chowa, a drugi nie odpuszcza,",
          "w zabawie nie ma przerw ani zamiany ról,",
          "któryś warczy przy misce, legowisku albo przy Tobie.",
        ], po: "Rozdziel je spokojnie, zanim dojdzie do spięcia. Zobacz też [sześć sygnałów stresu u psa](/psia-wiedza). Jeśli konflikty się powtarzają, trzymaj psy osobno i poproś o pomoc." },
    ],
    pytania: [
      { p: "Ile trwa, zanim psy się dogadają?", o: "Nie ma jednej odpowiedzi. Przyjmij, że pierwsze 2–3 tygodnie to czas na oswajanie się, bez gości i dużych zmian. Jedne psy się zaprzyjaźniają, inne po prostu spokojnie żyją obok siebie." },
      { p: "Czy szczeniak to dobry wybór do dorosłego psa?", o: "Nie zawsze. Szczeniak wymaga dużo nauki, a dorosłego psa potrafi zmęczyć. Charakter dorosłego psa ze schroniska lub domu tymczasowego łatwiej poznać i dopasować." },
      { p: "Czy drugi pies pomoże psu, który nie zostaje sam?", o: "Nie licz na to. Najpierw popracuj nad [zostawaniem w domu](/psia-wiedza/pies-nie-zostaje-sam-w-domu), bo część psów tęskni za konkretną osobą i drugi pies nic tu nie zmienia." },
    ],
    uslugi: ["konsultacja-behawioralna", "konsultacja-online"],
    zrodla: [
      ["PDSA: Introducing dogs", "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/puppies-dogs/introducing-dogs"],
      ["Battersea: How to introduce a new dog to your existing dog", "https://www.battersea.org.uk/pet-advice/dog-advice/introducing-new-dog-existing-dog-family"],
      ["RSPCA Australia: How should I introduce my new dog to my existing dog?", "https://kb.rspca.org.au/categories/companion-animals/choosing-a-pet/how-should-i-introduce-my-new-dog-to-my-existing-dog"],
    ],
  },
];
