// Pytania i odpowiedzi dla usług warszawskich i strony głównej. Lokalne są w src/data/lokalne.ts.
// Zasada: tylko fakty z oferty firmy albo ogólna wiedza o sprzęcie. Bez obietnic, których klient nie potwierdził.
import type { Pytanie } from './firma';

const dostawa = 'W Warszawie i okolicach dowozimy sprzęt w 3 godziny od zgłoszenia, wnosimy go i pokazujemy, jak z niego korzystać. Dostawa jest bezpłatna przy zamówieniach powyżej 500 zł. Przy mniejszych podamy jej koszt przez telefon.';
const kaucja = 'Nie. Tani Wynajem nie pobiera kaucji za wynajmowany sprzęt.';

export const faqOsuszacze: Pytanie[] = [
  ['Ile kosztuje wynajem osuszacza powietrza w Warszawie?', 'Osuszacz Trotec TTK 170 S kosztuje 300 zł za 7 dni, czyli w przeliczeniu ok. 43 zł za dobę. Ceny pozostałych modeli i zestawów podajemy przez telefon. Przy dłuższym wynajmie cenę można negocjować.'],
  ['Jaki osuszacz wybrać po zalaniu mieszkania?', 'Po zalaniu mieszkania sprawdzają się Trotec TTK 165 ECO (50 l na dobę), Master DH752 (48 l na dobę) i Trotec Qube+. Na budowę i duże powierzchnie lepsze są modele TTK 350 S (70 l na dobę) i TTK 380 ECO (80 l na dobę). Wybór zależy od metrażu, temperatury i tego, co zostało zalane.'],
  ['Ile trwa osuszanie po zalaniu?', 'Zwykle od kilku dni do kilku tygodni. Najdłużej schną wylewki, grube ściany i warstwy pod posadzką. O zakończeniu osuszania powinien decydować pomiar wilgotności, a nie to, że ściana wydaje się sucha w dotyku.'],
  ['Czym różni się osuszacz kondensacyjny od adsorpcyjnego?', 'Osuszacz kondensacyjny skrapla wilgoć na zimnym wymienniku i najlepiej działa w ogrzewanych pomieszczeniach. Osuszacz adsorpcyjny pochłania wilgoć specjalnym materiałem, dlatego radzi sobie także w niskiej temperaturze i przy osuszaniu warstw podłogi.'],
  ['Czy podczas osuszania otwierać okna?', 'Nie, okna i drzwi powinny być zamknięte. Inaczej osuszacz zbiera wilgoć napływającą z zewnątrz, a nie tę ze ścian i podłogi. Pomaga stała, dodatnia temperatura i wentylator, który porusza powietrze przy mokrej powierzchni.'],
  ['Czy ubezpieczyciel zwróci koszt wynajmu osuszacza?', 'To zależy od polisy. Zrób zdjęcia szkody, zgłoś ją jak najszybciej i zachowaj dokumenty z wynajmu. Podpowiemy, jak wygląda procedura rozliczenia z ubezpieczycielem po zalaniu.'],
  ['Jak szybko dowozicie osuszacz?', dostawa],
  ['Czy trzeba wpłacić kaucję?', kaucja]
];

export const faqKlimatyzatory: Pytanie[] = [
  ['Ile kosztuje wynajem klimatyzatora przenośnego w Warszawie?', 'Klimatyzator Trotec PAC 3500 S kosztuje 300 zł za 7 dni, czyli w przeliczeniu ok. 43 zł za dobę. Ceny pozostałych modeli podajemy przez telefon. Przy dłuższym wynajmie cenę można negocjować.'],
  ['Jaki klimatyzator wybrać do mieszkania?', 'Do pomieszczeń do 26 m² wystarczy Trotec PAC 2100 X (7000 BTU). Do większych, do 46 m², polecamy Trotec PAC 3500 S lub PAC 3500 E (12 000 BTU). Przy dużych przeszkleniach i na poddaszu warto wybrać mocniejszy model.'],
  ['Czy klimatyzator przenośny wymaga montażu?', 'Nie wymaga stałego montażu ani wiercenia. Klimatyzator z rurą odprowadza ciepłe powietrze na zewnątrz, najczęściej przez uchylone okno, dlatego powinien stać blisko okna lub drzwi balkonowych.'],
  ['Czym różni się klimatyzator przenośny od ewaporacyjnego?', 'Klimatyzator przenośny schładza powietrze sprężarką i usuwa ciepło rurą na zewnątrz. Ewaporacyjny chłodzi przez odparowanie wody, nie potrzebuje rury, ale wymaga dopływu świeżego powietrza. Lepiej pasuje do hal, magazynów i namiotów niż do zamkniętych pokoi.'],
  ['Jak ustawić klimatyzator, żeby dobrze chłodził?', 'Zamknij okna i drzwi, zasłoń szyby od słońca, uszczelnij miejsce wyprowadzenia rury i nie wydłużaj jej bez potrzeby. Włącz urządzenie, zanim pomieszczenie mocno się nagrzeje.'],
  ['Jak szybko dowozicie klimatyzator?', dostawa],
  ['Czy trzeba wpłacić kaucję?', kaucja]
];

export const faqNagrzewnice: Pytanie[] = [
  ['Ile kosztuje wynajem nagrzewnicy w Warszawie?', 'Nagrzewnica elektryczna Trotec TDS 50 R o mocy 9 kW kosztuje 300 zł za 7 dni, czyli w przeliczeniu ok. 43 zł za dobę. Ceny pozostałych modeli podajemy przez telefon. Przy dłuższym wynajmie cenę można negocjować.'],
  ['Jaka nagrzewnica działa na zwykłe gniazdko 230 V?', 'Trotec TDS 20 R o mocy 3 kW i promiennik Master HALL 1500 o mocy 1,5 kW. Mocniejsze modele, TDS 50 R (9 kW) i TDS 75 (15 kW), wymagają zasilania 400 V, czyli tak zwanej siły.'],
  ['Nagrzewnica elektryczna czy olejowa?', 'Elektryczna nie wytwarza spalin, dlatego nadaje się do wnętrz, mieszkań i prac wykończeniowych. Olejowa przydaje się tam, gdzie brakuje mocy elektrycznej, ale wymaga dobrej wentylacji lub odprowadzenia spalin.'],
  ['Czy sama nagrzewnica wystarczy do osuszenia ścian?', 'Zwykle nie. Ciepło przyspiesza parowanie, ale wilgoć zostaje w powietrzu, jeśli nic jej nie usuwa. Najlepszy efekt daje połączenie nagrzewnicy z osuszaczem i wentylatorem.'],
  ['Jak dobrać moc nagrzewnicy?', 'Liczy się kubatura, ocieplenie budynku i różnica temperatur. Podaj nam metraż, wysokość pomieszczenia, temperaturę, jaką chcesz uzyskać, i dostępne zasilanie, a dobierzemy model.'],
  ['Jak szybko dowozicie nagrzewnicę?', dostawa],
  ['Czy trzeba wpłacić kaucję?', kaucja]
];

export const faqWentylatory: Pytanie[] = [
  ['Ile kosztuje wynajem wentylatora przemysłowego w Warszawie?', 'Wentylator turbinowy Trotec TFV 30 S kosztuje 300 zł za 7 dni, czyli w przeliczeniu ok. 43 zł za dobę. Ceny pozostałych modeli podajemy przez telefon. Przy dłuższym wynajmie cenę można negocjować.'],
  ['Czy wentylator przyspiesza osuszanie po zalaniu?', 'Tak. Wentylator porusza powietrze przy mokrej powierzchni i przyspiesza parowanie. Wilgoć musi jednak usunąć osuszacz lub wymiana powietrza, dlatego po zalaniu te urządzenia najlepiej pracują razem.'],
  ['Jaki wentylator wybrać do suszenia podłogi, a jaki do hali?', 'Do podłóg, wykładzin i dywanów pasują Trotec TFV 20 (1185 m³/h) i TFV 30 S (2250 m³/h), które kierują strumień nisko przy ziemi. Do hal i dużych przestrzeni lepszy jest Trotec TTW 35000 S o przepływie 32 400 m³/h.'],
  ['Czy można wynająć wentylator z rękawem?', 'Tak. Zapytaj o wentylator z dopasowanym rękawem powietrznym. Taki zestaw doprowadza powietrze w wybrane miejsce albo odciąga je z pomieszczenia.'],
  ['Jak szybko dowozicie wentylator?', dostawa],
  ['Czy trzeba wpłacić kaucję?', kaucja]
];

export const faqOzonatory: Pytanie[] = [
  ['Ile kosztuje wynajem ozonatora w Warszawie?', 'Ozonator Trotec Airozon 28 ECO kosztuje 300 zł za 7 dni, czyli w przeliczeniu ok. 43 zł za dobę. Cenę modelu Airozon 10000 podajemy przez telefon. Przy dłuższym wynajmie cenę można negocjować.'],
  ['Czy podczas ozonowania można być w pomieszczeniu?', 'Nie. Ozon w wysokim stężeniu jest szkodliwy, dlatego w czasie pracy urządzenia nie może być w środku ludzi, zwierząt ani roślin. Po zakończeniu trzeba dokładnie wywietrzyć pomieszczenie zgodnie z instrukcją urządzenia.'],
  ['Jakie zapachy usuwa ozonowanie?', 'Ozonowanie pomaga przy zapachu dymu papierosowego, spalenizny, stęchlizny, zwierząt i po zalaniu. Najpierw trzeba usunąć źródło zapachu, na przykład wilgoć lub zabrudzenia. W przeciwnym razie zapach wróci.'],
  ['Jaki ozonator wybrać do mieszkania lub samochodu?', 'Do pomieszczeń do 30 m² polecamy Trotec Airozon 28 ECO. Mieszkanie ozonuje się pokój po pokoju. Do samochodu wystarcza krótki czas pracy, który dobierzemy razem z Tobą przy odbiorze sprzętu.'],
  ['Jak szybko dowozicie ozonator?', dostawa],
  ['Czy trzeba wpłacić kaucję?', kaucja]
];

export const faqPomiary: Pytanie[] = [
  ['Po co mierzyć wilgotność po zalaniu?', 'Pomiar pokazuje, czy ściany i podłoga są już na tyle suche, żeby zacząć remont. Powierzchnia może być sucha w dotyku, a wilgoć nadal pozostawać w głębi tynku lub pod posadzką.'],
  ['Co można zbadać podczas pomiaru wilgotności?', 'Sprawdzamy wilgotność powietrza, ścian, tynków, betonu i drewna oraz warstw posadzkowych. Podłogę możemy zbadać także bezinwazyjnie, w dostępnej dylatacji lub otworze technologicznym.'],
  ['Czy wyniki pomiarów przydadzą się przy szkodzie z ubezpieczenia?', 'Tak, pomiary początkowe, kontrolne i końcowe porządkują dokumentację osuszania i mogą wesprzeć rozliczenie szkody. O wypłacie decydują jednak warunki polisy i ubezpieczyciel.'],
  ['Ile kosztuje pomiar wilgotności w Warszawie?', 'Cena zależy od miejsca, metrażu i zakresu badania. Zadzwoń pod +48 505 370 405 i opisz sytuację, a podamy koszt przed przyjazdem.'],
  ['Czy po pomiarze można od razu wynająć osuszacz?', 'Tak. Wypożyczamy osuszacze, wentylatory i nagrzewnice, więc po pomiarze możemy od razu dobrać zestaw do skali zawilgocenia.']
];

export const faqWycieki: Pytanie[] = [
  ['Jak znaleźć wyciek wody bez kucia ścian?', 'Stosujemy metody, które zawężają miejsce nieszczelności przed rozkuciem: próby ciśnieniowe, termowizję, pomiary wilgotności i gaz znacznikowy. Metodę dobieramy do rodzaju instalacji i konstrukcji budynku.'],
  ['Jakie są objawy ukrytego wycieku?', 'Najczęstsze to plamy na ścianie lub suficie, odchodząca farba, mokre fugi, zapach stęchlizny, wilgoć u sąsiada poniżej, spadek ciśnienia w ogrzewaniu i licznik wody, który obraca się przy zakręconych kranach.'],
  ['Co zrobić od razu po zauważeniu wycieku?', 'Zamknij główny zawór wody, wyłącz prąd w zalanym pomieszczeniu, jeśli możesz to zrobić bezpiecznie, i zrób zdjęcia szkody. Potem zadzwoń do nas i zgłoś sprawę administracji oraz ubezpieczycielowi.'],
  ['Ile kosztuje lokalizacja wycieku w Warszawie?', 'Cena zależy od rodzaju instalacji, wielkości obiektu i potrzebnej metody. Zadzwoń pod +48 505 370 405, a po krótkiej rozmowie podamy koszt.'],
  ['Co dalej po znalezieniu wycieku?', 'Najpierw trzeba usunąć nieszczelność, a dopiero potem osuszać. Możemy zmierzyć wilgotność i wynająć osuszacze, żeby przygotować miejsce do remontu.']
];

export const faqGlowna: Pytanie[] = [
  ['Ile kosztuje wynajem sprzętu w Tani Wynajem?', 'Najczęściej wybierane urządzenia kosztują 300 zł za 7 dni: osuszacz TTK 170 S, nagrzewnica TDS 50 R, klimatyzator PAC 3500 S, ozonator Airozon 28 ECO i wentylator TFV 30 S. To w przeliczeniu ok. 43 zł za dobę. Przy dłuższym wynajmie cenę można negocjować.'],
  ['Gdzie działa wypożyczalnia Tani Wynajem?', 'W Warszawie i okolicach, między innymi w Legionowie, Piasecznie, Pruszkowie, Wołominie, Ząbkach i pobliskich miejscowościach.'],
  ['Jak szybko mogę dostać sprzęt?', dostawa],
  ['Czy trzeba wpłacić kaucję?', kaucja],
  ['Co zrobić zaraz po zalaniu mieszkania?', 'Zatrzymaj dopływ wody, wyłącz prąd w zalanym pomieszczeniu, jeśli możesz to zrobić bezpiecznie, i zrób zdjęcia szkody. Zbierz stojącą wodę, zgłoś szkodę ubezpieczycielowi i jak najszybciej zacznij osuszanie. Im dłużej woda zostaje w ścianach i podłodze, tym większe ryzyko pleśni.'],
  ['Czy można zgłosić się w nocy?', 'Tak. Wyślij zgłoszenie przez formularz na stronie, a oddzwonimy do 9:00 rano.']
];
