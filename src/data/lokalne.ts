// Strony lokalne pod adresami ze starego WordPressa (adresów nie zmieniać: znają je Google i klienci).
// Każda strona ma własny opis i pytania. Nie kopiuj ich między miastami, bo Google traktuje takie strony jak duplikaty.
import type { Pytanie } from './firma';

type Usluga = 'osuszacze' | 'klimatyzatory';
interface Lokalnie { heading: string; akapity: string[]; pytania: Pytanie[] }
interface Miejsce { slug: string; nazwa: string; miasta: string[]; w: string; powiat: string; powiecie: string; powiatu: string; towns: string[]; osuszacze: Lokalnie; klimatyzatory: Lokalnie }

const miejsca: Miejsce[] = [
  { slug: 'legionowo', nazwa: 'Legionowo', miasta: ['Legionowo'], w: 'w Legionowie', powiat: 'powiat legionowski', powiecie: 'powiecie legionowskim', powiatu: 'powiatu legionowskiego',
    towns: ['Serock', 'Jabłonna', 'Wieliszew', 'Nieporęt', 'Łajski', 'Michałów-Reginów', 'Wola Aleksandra', 'Józefów', 'Chotomów', 'Stanisławów Pierwszy', 'Stanisławów Drugi', 'Aleksandrów', 'Bagno', 'Rajszew', 'Dąbrowa', 'Kąty Węgierskie'],
    osuszacze: {
      heading: 'Osuszanie w blokach, domach i nad Zalewem Zegrzyńskim.',
      akapity: [
        'W legionowskich blokach typowe przyczyny zalania to pęknięty wężyk, awaria pionu albo woda od sąsiada z góry. W takiej sytuacji zwykle wystarcza osuszacz do wnętrz, na przykład Trotec TTK 165 ECO lub Master DH752, ustawiony na środku zalanego pokoju przy zamkniętych oknach.',
        'W Nieporęcie, Serocku i Wieliszewie jest wiele domów i budynków letniskowych blisko wody. Część z nich zimą stoi nieogrzewana. W niskiej temperaturze osuszacz kondensacyjny traci wydajność, dlatego dobieramy wtedy osuszacz adsorpcyjny albo dokładamy nagrzewnicę.'
      ],
      pytania: [
        ['Jaki osuszacz do domku letniskowego nad Zalewem Zegrzyńskim?', 'Do nieogrzewanego domku lepszy jest osuszacz adsorpcyjny, bo pracuje także w niskiej temperaturze. Jeśli budynek można ogrzać, wystarczy osuszacz kondensacyjny z nagrzewnicą. Podaj nam metraż i temperaturę w środku, a dobierzemy zestaw.'],
        ['Zalał mnie sąsiad w bloku w Legionowie. Od czego zacząć?', 'Zrób zdjęcia, spisz oświadczenie z sąsiadem, zgłoś szkodę administracji i ubezpieczycielowi, a potem jak najszybciej zacznij osuszanie. Dowieziemy osuszacz, wniesiemy go do mieszkania i pokażemy, jak go ustawić.']
      ] },
    klimatyzatory: {
      heading: 'Chłodzenie mieszkań, lokali i domków nad wodą.',
      akapity: [
        'W mieszkaniach na wyższych piętrach legionowskich bloków temperatura potrafi utrzymywać się wysoko także w nocy. Klimatyzator przenośny nie wymaga zgody spółdzielni na jednostkę zewnętrzną ani wiercenia w elewacji. Potrzebne jest gniazdko 230 V i okno, przez które wyprowadzisz rurę.',
        'Latem dowozimy klimatyzatory także do domków, lokali gastronomicznych i na imprezy w rejonie Nieporętu, Zegrza i Serocka. Do namiotów i półotwartych przestrzeni proponujemy klimatyzatory ewaporacyjne, które nie potrzebują rury.'
      ],
      pytania: [
        ['Czy na klimatyzator przenośny w bloku potrzebna jest zgoda spółdzielni?', 'Zwykle nie, bo urządzenie stoi w mieszkaniu i nie ingeruje w elewację. Zgody wymaga najczęściej dopiero montaż jednostki zewnętrznej klimatyzacji stałej. W razie wątpliwości sprawdź regulamin budynku.'],
        ['Czym schłodzić namiot lub ogródek gastronomiczny nad Zalewem Zegrzyńskim?', 'W półotwartej przestrzeni sprawdza się klimatyzator ewaporacyjny, który chłodzi przez odparowanie wody i lubi dopływ świeżego powietrza. Zwykły klimatyzator z rurą jest skuteczny w zamkniętych pomieszczeniach.']
      ] } },
  { slug: 'piaseczno', nazwa: 'Piaseczno', miasta: ['Piaseczno'], w: 'w Piasecznie', powiat: 'powiat piaseczyński', powiecie: 'powiecie piaseczyńskim', powiatu: 'powiatu piaseczyńskiego',
    towns: ['Julianów', 'Józefosław', 'Chyliczki', 'Chylice', 'Jastrzębie', 'Żabieniec', 'Konstancin-Jeziorna', 'Prażmów', 'Lesznowola', 'Góra Kalwaria', 'Tarczyn', 'Stara Iwiczna', 'Łoziska', 'Nowa Iwiczna', 'Borowiec', 'Kamionka', 'Gołków', 'Słomczyn', 'Kąty', 'Wilcza Wólka', 'Baszkówka', 'Nowe Wągrodno', 'Jeżewice'],
    osuszacze: {
      heading: 'Nowe osiedla, domy jednorodzinne i stare wille.',
      akapity: [
        'W Józefosławiu, Julianowie i Lesznowoli przeważa nowsza zabudowa: szeregowce, domy i mieszkania od dewelopera. Tu osuszacz przyda się przede wszystkim do przyspieszenia schnięcia wylewek i tynków przed układaniem podłogi. Do takich prac polecamy budowlane modele Trotec TTK 170 S, TTK 350 S i TTK 380 ECO.',
        'W Konstancinie-Jeziornie i starszej części Piaseczna trafiają się budynki z grubymi murami i piwnicami, w których wilgoć zbiera się latami. Zanim ustawimy sprzęt, warto wykonać pomiar wilgotności i sprawdzić, czy nie ma czynnego wycieku. Bez usunięcia przyczyny wilgoć wróci.'
      ],
      pytania: [
        ['Czy osuszacz przyspieszy schnięcie wylewki w nowym domu?', 'Tak, ale nie należy włączać go od razu po wylaniu. Beton i jastrych potrzebują najpierw czasu na wiązanie, zgodnie z zaleceniami producenta lub wykonawcy. Przed ułożeniem parkietu lub paneli trzeba zmierzyć wilgotność podkładu.'],
        ['Mam wilgotną piwnicę w starej willi. Czy osuszacz wystarczy?', 'Osuszacz obniży wilgotność, ale nie usunie przyczyny. Najpierw sprawdź, skąd bierze się woda: z nieszczelnej instalacji, rynien czy z gruntu. Wykonujemy pomiary wilgotności i lokalizację wycieków także w Piasecznie i Konstancinie-Jeziornie.']
      ] },
    klimatyzatory: {
      heading: 'Chłód na poddaszu, w biurze i w lokalu.',
      akapity: [
        'W szeregowcach i domach w Józefosławiu, Nowej Iwicznej czy Chylicach najszybciej nagrzewa się poddasze. Do sypialni do 26 m² wystarczy Trotec PAC 2100 X, a do większego, mocno nasłonecznionego pokoju lepszy będzie PAC 3500 S lub PAC 3500 E.',
        'Klimatyzatory wynajmujemy także do biur i lokali usługowych w Piasecznie, Lesznowoli i Górze Kalwarii: na czas awarii klimatyzacji stałej, remontu albo kilku najgorętszych tygodni w roku. Przy większej powierzchni dobieramy kilka urządzeń zamiast jednego.'
      ],
      pytania: [
        ['Jaki klimatyzator na poddasze w domu pod Piasecznem?', 'Poddasze nagrzewa się mocniej niż parter, więc warto wziąć model z zapasem mocy. Przy pokoju o powierzchni 25–30 m² z oknami dachowymi lepszy będzie Trotec PAC 3500 S (12 000 BTU) niż PAC 2100 X (7000 BTU).'],
        ['Zepsuła się klimatyzacja w biurze. Czy można wynająć klimatyzator na kilka dni?', 'Tak, wynajem klimatyzatora przenośnego to dobre rozwiązanie na czas naprawy. Cena 300 zł za Trotec PAC 3500 S obejmuje 7 dni. Zadzwoń, podaj metraż i liczbę pomieszczeń, a sprawdzimy dostępność.']
      ] } },
  { slug: 'pruszkow', nazwa: 'Pruszków', miasta: ['Pruszków'], w: 'w Pruszkowie', powiat: 'powiat pruszkowski', powiecie: 'powiecie pruszkowskim', powiatu: 'powiatu pruszkowskiego',
    towns: ['Piastów', 'Michałowice', 'Brwinów', 'Raszyn', 'Nadarzyn', 'Czubin'],
    osuszacze: {
      heading: 'Od mieszkania w kamienicy po halę magazynową.',
      akapity: [
        'W Pruszkowie i Piastowie obok bloków stoją starsze kamienice, a w nich drewniane stropy i grube ściany z cegły. Takie materiały oddają wodę powoli, dlatego lepiej osuszać je równomiernie i dłużej, a postęp sprawdzać miernikiem. Pomaga wentylator skierowany wzdłuż mokrej ściany.',
        'Wokół Pruszkowa, Raszyna i Nadarzyna działa wiele magazynów, hal i firm. Na duże powierzchnie wynajmujemy wydajne osuszacze Trotec TTK 350 S i TTK 380 ECO, o wydajności 70 i 80 l na dobę, w razie potrzeby kilka naraz razem z wentylatorami.'
      ],
      pytania: [
        ['Jak osuszyć zalaną halę lub magazyn pod Pruszkowem?', 'Najpierw trzeba usunąć stojącą wodę i zabezpieczyć towar. Potem ustawia się kilka wydajnych osuszaczy i wentylatory, które wymuszają obieg powietrza. Podaj nam powierzchnię, wysokość hali i dostępne zasilanie, a przygotujemy zestaw i wycenę.'],
        ['Jak osuszać drewniany strop w starej kamienicy?', 'Równomiernie i bez gwałtownego podgrzewania, bo drewno przesuszone zbyt szybko może pękać. Zwykle łączymy osuszacz z wentylatorem i regularnie mierzymy wilgotność. Przy dużym zalaniu warto poprosić o ocenę stropu osobę z uprawnieniami budowlanymi.']
      ] },
    klimatyzatory: {
      heading: 'Klimatyzatory do biur, magazynów i mieszkań.',
      akapity: [
        'W halach i magazynach w okolicach Pruszkowa, Nadarzyna i Raszyna schłodzenie całej kubatury jednym urządzeniem przenośnym nie ma sensu. Lepiej chłodzić konkretne strefy: stanowiska pakowania, biuro w hali, punkt obsługi. Do otwartych przestrzeni proponujemy klimatyzatory ewaporacyjne i duże wentylatory.',
        'Do mieszkań i małych biur w Pruszkowie, Piastowie i Brwinowie dowozimy klimatyzatory z rurą, które działają od razu po ustawieniu. Trotec PAC 3500 S i PAC 3500 E wystarczają do pomieszczeń do 46 m².'
      ],
      pytania: [
        ['Czym schłodzić stanowiska pracy w hali?', 'W dużej hali najlepiej chłodzić strefy, a nie całą kubaturę. Sprawdza się klimatyzator ewaporacyjny ustawiony przy stanowiskach albo wentylator o dużym przepływie, na przykład Trotec TTW 35000 S (32 400 m³/h). Zamknięte biuro w hali schłodzi klimatyzator przenośny z rurą.'],
        ['Czy wynajmujecie klimatyzatory na targi i eventy w Nadarzynie?', 'Tak, wynajmujemy klimatyzatory na wydarzenia, także do sal i namiotów. Zadzwoń z wyprzedzeniem, podaj termin, metraż i dostępne zasilanie, a przygotujemy odpowiednią liczbę urządzeń.']
      ] } },
  { slug: 'wolomin-zabki', nazwa: 'Wołomin, Ząbki', miasta: ['Wołomin', 'Ząbki'], w: 'w Wołominie i Ząbkach', powiat: 'powiat wołomiński', powiecie: 'powiecie wołomińskim', powiatu: 'powiatu wołomińskiego',
    towns: ['Zielonka', 'Kobyłka', 'Marki', 'Tłuszcz', 'Radzymin', 'Poświętne', 'Dąbrówka', 'Strachówka', 'Jadów', 'Zagościniec', 'Karolew', 'Jasienica', 'Klembów', 'Zawady'],
    osuszacze: {
      heading: 'Gęsta zabudowa Ząbek i domy pod Wołominem.',
      akapity: [
        'Ząbki i Marki to przede wszystkim nowsze bloki. Woda z pękniętego wężyka szybko dostaje się tam pod panele i do warstwy izolacji pod wylewką, a z góry podłoga wygląda na suchą. Dlatego po większym zalaniu warto zmierzyć wilgotność posadzki, zanim odłożysz sprawę na później.',
        'W Wołominie, Kobyłce, Zielonce i Radzyminie jest dużo domów jednorodzinnych, w których osuszacz przydaje się w piwnicy, garażu i na budowie. Przy świeżych tynkach i wylewkach dobrze sprawdza się Trotec TTK 170 S, a w większych domach dwa urządzenia na różnych kondygnacjach.'
      ],
      pytania: [
        ['Woda dostała się pod panele w mieszkaniu w Ząbkach. Co robić?', 'Zdejmij listwy i kilka paneli w najbardziej mokrym miejscu, żeby wilgoć mogła odparować, a potem włącz osuszacz przy zamkniętych oknach. Jeśli woda weszła w izolację pod wylewką, samo osuszanie powietrza może nie wystarczyć. Wtedy najpierw zmierzymy wilgotność warstw podłogi.'],
        ['Ile osuszaczy potrzeba do domu jednorodzinnego?', 'Na jednej otwartej kondygnacji często wystarcza jeden wydajny osuszacz. Przy piętrowym domu lepiej ustawić po jednym na każdym poziomie. Model TTK 170 S jest zalecany do powierzchni ok. 90 m².']
      ] },
    klimatyzatory: {
      heading: 'Chłodzenie mieszkań w Ząbkach i lokali w Wołominie.',
      akapity: [
        'W nowych blokach w Ząbkach i Markach duże przeszklenia od południa i zachodu szybko nagrzewają salon. Klimatyzator przenośny najlepiej postawić przy drzwiach balkonowych, a szczelinę wokół rury warto uszczelnić, bo inaczej ciepłe powietrze wraca do środka.',
        'Do sklepów, punktów usługowych i lokali gastronomicznych w Wołominie, Kobyłce i Radzyminie dobieramy model do metrażu i liczby osób. W kuchni i przy dużym ruchu warto założyć zapas mocy, bo ciepło oddają też ludzie i urządzenia.'
      ],
      pytania: [
        ['Jaki klimatyzator do salonu z dużymi oknami w Ząbkach?', 'Do salonu z aneksem i dużymi oknami od południa lub zachodu lepiej wybrać Trotec PAC 3500 S lub PAC 3500 E (12 000 BTU, do 46 m²). Zasłonięcie szyb w ciągu dnia wyraźnie poprawia efekt chłodzenia.'],
        ['Czy klimatyzator przenośny schłodzi mały lokal gastronomiczny w Wołominie?', 'Tak, jeśli salę można zamknąć, a rurę wyprowadzić na zewnątrz. Do kuchni lub przy dużej liczbie gości mogą być potrzebne dwa urządzenia. Podaj metraż, a doradzimy przez telefon.']
      ] } }
];

const uslugi = {
  osuszacze: {
    adres: 'wynajem-osuszaczy-powietrza', nazwa: 'Wynajem osuszaczy powietrza', czego: 'osuszaczy powietrza', co: 'osuszacze powietrza', jeden: 'osuszacza', model: 'Trotec TTK 170 S',
    intro: (w: string, powiatu: string) => `Wypożyczamy osuszacze powietrza ${w} i na terenie ${powiatu}: do mieszkań, po zalaniu, na budowę i do dużych powierzchni.`,
    overview: 'Osuszacze zmniejszają wilgotność ścian, wylewek i innych materiałów. Mamy urządzenia o różnej wydajności, od 48 do 80 litrów na dobę, więc dobierzemy sprzęt zarówno do małego mieszkania, jak i dużej budowy. Dowozimy go, wnosimy i pokazujemy, jak go obsługiwać.',
    guide: { heading: 'Jaki osuszacz wybrać?', items: [
      ['Osuszacz kondensacyjny', 'Skrapla wilgoć z powietrza. Najlepiej działa w ogrzewanych mieszkaniach, domach i na budowach w cieplejszych miesiącach.'],
      ['Osuszacz adsorpcyjny', 'Radzi sobie także w niskiej temperaturze. Sprawdza się w nieogrzewanych budynkach i przy osuszaniu po zalaniu.'],
      ['Osuszacz na dużą powierzchnię', 'Do hal, magazynów i budynków w trakcie prac dobieramy modele o większej wydajności lub zestaw kilku urządzeń.'],
      ['Elektryczny pochłaniacz wilgoci', 'Tak często nazywa się mały osuszacz. Typ, rozmiar i moc dopasujemy do Twoich potrzeb po krótkiej rozmowie.']
    ] as Array<[string, string]> }
  },
  klimatyzatory: {
    adres: 'wynajem-klimatyzatorow', nazwa: 'Wynajem klimatyzatorów', czego: 'klimatyzatorów', co: 'klimatyzatory przenośne', jeden: 'klimatyzatora', model: 'Trotec PAC 3500 S',
    intro: (w: string, powiatu: string) => `Wypożyczamy klimatyzatory przenośne ${w} i na terenie ${powiatu}: do mieszkań, biur, lokali, magazynów i na imprezy.`,
    overview: 'Klimatyzator przenośny pozwala szybko schłodzić pomieszczenie bez stałego montażu. Pomożemy dobrać urządzenie do wielkości wnętrza, a przy dużych kubaturach zaproponujemy klimatyzatory ewaporacyjne.',
    guide: { heading: 'Dlaczego warto wynająć klimatyzator przenośny?', items: [
      ['Szybkie ustawienie', 'Ustawienie zajmuje chwilę i nie wymaga specjalistycznej wiedzy.'],
      ['Łatwe przenoszenie', 'Jedno urządzenie może pracować w kilku pomieszczeniach, tam gdzie akurat jest potrzebne.'],
      ['Bez zakupu i przechowywania', 'Płacisz tylko za czas, w którym naprawdę potrzebujesz chłodu, a po upałach odbieramy sprzęt.'],
      ['Komfort w upały', 'Przyjemny chłód w domu, biurze, lokalu gastronomicznym, sali weselnej lub namiocie imprezowym.']
    ] as Array<[string, string]> }
  }
};

export const przewodnik = (usluga: Usluga) => uslugi[usluga].guide;

export const linkiLokalne = (usluga: Usluga, bez?: string) => miejsca
  .filter(m => m.slug !== bez)
  .map(m => ({ name: `${uslugi[usluga].nazwa} ${m.nazwa}`, href: `/${uslugi[usluga].adres}-${m.slug}/` }));

// Dla strony głównej: miejsce, okoliczne miejscowości i linki do obu usług.
export const obszar = miejsca.map(m => ({
  nazwa: m.nazwa.replace(', ', ' i '), okolica: m.towns.slice(0, 5).join(', '),
  linki: (Object.keys(uslugi) as Usluga[]).map(u => ({ nazwa: u === 'osuszacze' ? 'Osuszacze' : 'Klimatyzatory', opis: `${uslugi[u].nazwa} ${m.nazwa}`, href: `/${uslugi[u].adres}-${m.slug}/` }))
}));

export const stronyLokalne = (Object.keys(uslugi) as Usluga[]).flatMap(usluga => miejsca.map(m => {
  const u = uslugi[usluga];
  const { heading, akapity, pytania } = m[usluga];
  const okolica = `${m.w} i ${m.powiecie}`;
  const druga: Usluga = usluga === 'osuszacze' ? 'klimatyzatory' : 'osuszacze';
  return {
    adres: `${u.adres}-${m.slug}`,
    usluga,
    tresc: {
      title: `${u.nazwa} ${m.nazwa}`,
      label: `${u.nazwa} ${m.nazwa}`,
      metaTitle: `${u.nazwa} ${m.nazwa} – 300 zł / 7 dni`,
      metaDescription: `Wynajem ${u.czego} ${okolica}. ${u.model}: 300 zł za 7 dni, bez kaucji, z dowozem i wniesieniem. Tel. 505 370 405`,
      eyebrow: `${m.nazwa} · ${m.powiat}`,
      intro: u.intro(m.w, m.powiatu),
      overview: u.overview,
      gdzie: okolica,
      guide: u.guide,
      lokalnie: { heading, akapity },
      area: {
        heading: `Wynajem ${m.w} i okolicy.`,
        text: `${u.co[0].toUpperCase()}${u.co.slice(1)} dowozimy ${m.w} i na terenie całego ${m.powiatu}, między innymi do tych miejscowości.`,
        towns: m.towns
      },
      nearby: [
        { name: `${u.nazwa} Warszawa`, href: `/${u.adres}-warszawa/` },
        { name: `${uslugi[druga].nazwa} ${m.nazwa}`, href: `/${uslugi[druga].adres}-${m.slug}/` },
        ...linkiLokalne(usluga, m.slug)
      ],
      miejscaSchema: [...m.miasta.map(name => ({ '@type': 'City', name })), { '@type': 'AdministrativeArea', name: m.powiat }],
      faqHeading: `Wynajem ${u.czego} ${m.w}: najczęstsze pytania`,
      faq: [
        [`Ile kosztuje wynajem ${u.jeden} ${m.w}?`, `${u.model} kosztuje 300 zł za 7 dni, czyli w przeliczeniu ok. 43 zł za dobę. Ceny pozostałych modeli podajemy przez telefon. Przy dłuższym wynajmie cenę można negocjować.`],
        ...pytania,
        [`Czy dowozicie sprzęt ${m.w} i do okolicznych miejscowości?`, `Tak, dowozimy sprzęt ${okolica}, wnosimy go i pokazujemy obsługę. W Warszawie i okolicach dostawa trwa 3 godziny od zgłoszenia, a dokładną godzinę potwierdzamy przez telefon. Dostawa jest bezpłatna przy zamówieniach powyżej 500 zł.`],
        ['Czy trzeba wpłacić kaucję?', 'Nie. Tani Wynajem nie pobiera kaucji za wynajmowany sprzęt.']
      ] as Pytanie[]
    }
  };
}));
