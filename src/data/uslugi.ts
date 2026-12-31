// Wspólne dane usług: korzystają z nich strony warszawskie i lokalne (src/pages/[lokalna].astro).

type Pary = Array<[string, string]>;

export const osuszacze = {
  heroImage: "/hero/osuszacze.jpg",
  heroImageAlt: "Uśmiechnięty technik przy osuszaczu powietrza w jasnym mieszkaniu",
  heroImageMobilePosition: "72% center",
  ogImage: "/og/osuszacze.jpg",
  title: "Wynajem osuszaczy powietrza Warszawa",
  label: "Wynajem osuszaczy",
  intro: "Profesjonalne osuszacze do mieszkań, po zalaniu, świeżych tynków i dużych powierzchni. Dobierzemy zestaw do skali problemu.",
  overview: "Nadmierna wilgoć nie musi zatrzymać remontu ani codziennego życia. Wypożyczamy wydajne osuszacze i pomagamy dobrać urządzenie do kubatury, temperatury oraz rodzaju zawilgocenia.",
  price: "300 zł / 7 dni",
  model: "TTK 170 S",
  models: [
    { name: 'Trotec TTK 380 ECO', capacity: '80 l / 24 h', airflow: '1000 m³/h', use: 'budowa', image: '/equipment/models/ttk-380-eco.jpg' },
    { name: 'Trotec TTK 350 S', capacity: '70 l / 24 h', airflow: '1000 m³/h', use: 'budowa', image: '/equipment/models/ttk-350-s.jpg' },
    { name: 'Trotec TTK 170 S', capacity: '50 l / 24 h', airflow: '580 m³/h', use: 'budowa', image: '/equipment/models/ttk-170-s.jpg' },
    { name: 'Trotec TTK 165 ECO', capacity: '50 l / 24 h', airflow: '350 m³/h', use: 'zalanie', image: '/equipment/models/ttk-165-eco.jpg' },
    { name: 'Master DH752', capacity: '48 l / 24 h', airflow: '350 m³/h', use: 'zalanie i budowa', image: '/equipment/models/master-dh752.jpg' },
    { name: 'Trotec Qube+', airflow: '180 m³/h', use: 'zalanie', image: '/equipment/models/qube-plus.jpg' }
  ],
  highlights: [["50 l / 24 h", "wydajność osuszania"], ["90 m²", "zalecana powierzchnia"], ["580 m³/h", "przepływ powietrza"]] as Pary,
  applications: [["Po zalaniu", "Pomagają osuszyć ściany, posadzki i wyposażenie po awarii lub zalaniu."], ["Remont i budowa", "Przyspieszają schnięcie tynków, wylewek, farb oraz prac wykończeniowych."], ["Dom i mieszkanie", "Ułatwiają obniżenie wilgotności w piwnicach, łazienkach i innych pomieszczeniach."], ["Duże powierzchnie", "Dobieramy rozwiązania do hal, magazynów i obiektów w trakcie prac."], ["Osuszanie warstw", "W razie potrzeby łączymy urządzenia z odpowiednim nawiewem powietrza."], ["Kontrola efektów", "Podpowiadamy, jak ustawić sprzęt i kiedy sprawdzić postęp osuszania."]] as Pary,
  equipment: ["osuszacze kondensacyjne", "osuszacze adsorpcyjne", "wentylatory wspomagające", "przedłużacze i akcesoria"],
  equipmentImage: "/equipment/models/ttk-170-s.jpg",
  equipmentImageAlt: "Osuszacz powietrza Trotec TTK 170 S",
};

export const klimatyzatory = {
  heroImage: "/hero/klimatyzatory.jpg",
  heroImageAlt: "Uśmiechnięty technik przy przenośnym klimatyzatorze w słonecznym salonie",
  heroImageMobilePosition: "82% center",
  ogImage: "/og/klimatyzatory.jpg",
  title: "Wynajem klimatyzatorów Warszawa",
  label: "Klimatyzatory",
  intro: "Przenośne klimatyzatory do mieszkań, biur, magazynów i przestrzeni tymczasowych — wtedy, gdy potrzebujesz szybkiego chłodu.",
  overview: "Wynajem urządzenia przenośnego pozwala reagować na upał bez stałego montażu. Dobierzemy rozwiązanie do kubatury pomieszczenia, dostępnej wentylacji i terminu, w którym potrzebujesz chłodzenia.",
  price: "300 zł / 7 dni",
  model: "PAC 3500 S",
  models: [
    { name: 'Trotec PAC 2100 X', image: '/equipment/models/pac-2100-x.jpg', specs: [['Wydajność', '7000 BTU'], ['Pomieszczenia', 'do 26 m²'], ['Waga', '22,5 kg']] as Pary },
    { name: 'Trotec PAC 3500 S', image: '/equipment/models/pac-3500-s.jpg', specs: [['Wydajność', '12 000 BTU'], ['Pomieszczenia', 'do 46 m²'], ['Waga', '28 kg']] as Pary },
    { name: 'Trotec PAC 3500 E', image: '/equipment/models/pac-3500-e.jpg', specs: [['Wydajność', '12 000 BTU'], ['Pomieszczenia', 'do 46 m²'], ['Waga', '29,5 kg']] as Pary }
  ],
  highlights: [["3,5 kW", "moc chłodnicza"], ["46 m²", "zalecana powierzchnia"], ["340 m³/h", "maksymalny przepływ"]] as Pary,
  applications: [["Biura", "Komfortowa temperatura dla zespołu i klientów podczas upałów."], ["Mieszkania", "Doraźne chłodzenie tam, gdzie stała klimatyzacja nie jest dostępna."], ["Magazyny", "Wsparcie wentylacji i chłodzenia określonych stref pracy."], ["Lokale", "Rozwiązanie dla gastronomii, sklepów i punktów usługowych."], ["Eventy", "Chłodzenie namiotów, sal i tymczasowego zaplecza wydarzeń."], ["Serwerownie", "Utrzymanie warunków w małych pomieszczeniach technicznych."]] as Pary,
  equipment: ["klimatyzatory przenośne", "klimatyzatory ewaporacyjne", "rury i akcesoria", "przedłużacze elektryczne"],
  equipmentImage: "/equipment/models/pac-3500-s.jpg",
  equipmentImageAlt: "Klimatyzator przenośny Trotec PAC 3500 S",
};
