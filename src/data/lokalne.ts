// Strony lokalne przeniesione ze starego WordPressa. Adresy i tytuły zostały bez zmian ze względu na Google.
type Usluga = 'osuszacze' | 'klimatyzatory';

const miejsca = [
  { slug: 'legionowo', nazwa: 'Legionowo', w: 'w Legionowie', teren: 'Legionowa', powiat: 'powiat legionowski', powiatu: 'powiatu legionowskiego',
    towns: ['Serock', 'Jabłonna', 'Wieliszew', 'Nieporęt', 'Łajski', 'Michałów-Reginów', 'Wola Aleksandra', 'Józefów', 'Chotomów', 'Stanisławów Pierwszy', 'Stanisławów Drugi', 'Aleksandrów', 'Bagno', 'Rajszew', 'Dąbrowa', 'Kąty Węgierskie'] },
  { slug: 'piaseczno', nazwa: 'Piaseczno', w: 'w Piasecznie', teren: 'Piaseczna', powiat: 'powiat piaseczyński', powiatu: 'powiatu piaseczyńskiego',
    towns: ['Julianów', 'Józefosław', 'Chyliczki', 'Chylice', 'Jastrzębie', 'Żabieniec', 'Konstancin-Jeziorna', 'Prażmów', 'Lesznowola', 'Góra Kalwaria', 'Tarczyn', 'Stara Iwiczna', 'Łoziska', 'Nowa Iwiczna', 'Borowiec', 'Kamionka', 'Gołków', 'Słomczyn', 'Kąty', 'Wilcza Wólka', 'Baszkówka', 'Nowe Wągrodno', 'Jeżewice'] },
  { slug: 'pruszkow', nazwa: 'Pruszków', w: 'w Pruszkowie', teren: 'Pruszkowa', powiat: 'powiat pruszkowski', powiatu: 'powiatu pruszkowskiego',
    towns: ['Piastów', 'Michałowice', 'Brwinów', 'Raszyn', 'Nadarzyn', 'Czubin'] },
  { slug: 'wolomin-zabki', nazwa: 'Wołomin, Ząbki', w: 'w Wołominie i Ząbkach', teren: 'Wołomina, Ząbek', powiat: 'powiat wołomiński', powiatu: 'powiatu wołomińskiego',
    towns: ['Zielonka', 'Kobyłka', 'Marki', 'Tłuszcz', 'Radzymin', 'Poświętne', 'Dąbrówka', 'Strachówka', 'Jadów', 'Zagościniec', 'Karolew', 'Jasienica', 'Klembów', 'Zawady'] }
];

const uslugi = {
  osuszacze: {
    adres: 'wynajem-osuszaczy-powietrza', nazwa: 'Wynajem osuszaczy powietrza', czego: 'osuszaczy powietrza', co: 'osuszacze powietrza',
    intro: (w: string, powiatu: string) => `Wypożyczamy osuszacze powietrza ${w} i na terenie ${powiatu}: do mieszkań, po zalaniu, na budowę i do dużych powierzchni.`,
    overview: 'Osuszacze skutecznie zmniejszają wilgotność ścian, wylewek i innych materiałów. Mamy urządzenia o różnej wydajności i różnych metodach osuszania, więc dobierzemy sprzęt zarówno do małego mieszkania, jak i dużej budowy. Dowozimy go, wnosimy i pokazujemy, jak go obsługiwać.',
    guide: { heading: 'Jaki osuszacz wybrać?', items: [
      ['Osuszacz kondensacyjny', 'Niezawodny i wszechstronny. Skutecznie walczy z wilgocią i pomaga utrzymać dobre warunki powietrza w budynku.'],
      ['Osuszacz adsorpcyjny', 'Mobilne urządzenie do osuszania powierzchni budowlanych, zastosowań przemysłowych i prac po zalaniu.'],
      ['Osuszacz na dużą powierzchnię', 'Do hal, magazynów i budynków w trakcie prac dobieramy modele o większej wydajności lub zestaw kilku urządzeń.'],
      ['Elektryczny pochłaniacz wilgoci', 'Typ, rozmiar i moc urządzenia dopasowujemy do Twoich potrzeb. Nie wiesz, co wybrać? Opowiedz nam o problemie, a dobierzemy rozwiązanie.']
    ] as Array<[string, string]> }
  },
  klimatyzatory: {
    adres: 'wynajem-klimatyzatorow', nazwa: 'Wynajem klimatyzatorów', czego: 'klimatyzatorów', co: 'klimatyzatory przenośne',
    intro: (w: string, powiatu: string) => `Wypożyczamy klimatyzatory przenośne ${w} i na terenie ${powiatu}: do mieszkań, biur, lokali, magazynów i na imprezy.`,
    overview: 'Klimatyzator przenośny pozwala szybko schłodzić pomieszczenie bez stałego montażu. Wynajmujemy je od wielu lat. Pomożemy dobrać urządzenie do wielkości wnętrza, a przy dużych kubaturach zaproponujemy klimatyzatory ewaporacyjne.',
    guide: { heading: 'Dlaczego warto wynająć klimatyzator przenośny?', items: [
      ['Szybki montaż', 'Ustawienie zajmuje chwilę i nie wymaga specjalistycznej wiedzy.'],
      ['Łatwe przenoszenie', 'Jedno urządzenie może pracować w kilku pomieszczeniach, tam gdzie akurat jest potrzebne.'],
      ['Chłód od razu', 'Zaczyna chłodzić zaraz po uruchomieniu, bez wcześniejszych przygotowań.'],
      ['Komfort w upały', 'Przyjemny chłód w domu, biurze, lokalu gastronomicznym, sali weselnej lub namiocie imprezowym.']
    ] as Array<[string, string]> }
  }
};

export const linkiLokalne = (usluga: Usluga, bez?: string) => miejsca
  .filter(m => m.slug !== bez)
  .map(m => ({ name: `${uslugi[usluga].nazwa} ${m.nazwa}`, href: `/${uslugi[usluga].adres}-${m.slug}/` }));

export const stronyLokalne = (Object.keys(uslugi) as Usluga[]).flatMap(usluga => miejsca.map(m => {
  const u = uslugi[usluga];
  return {
    adres: `${u.adres}-${m.slug}`,
    usluga,
    tresc: {
      title: `${u.nazwa} ${m.nazwa}`,
      label: `${u.nazwa} ${m.nazwa}`,
      metaTitle: `${u.nazwa} ${m.nazwa}, Cena, Tanio`,
      metaDescription: `Wynajem ${u.czego} na terenie ${m.teren} i całego ${m.powiatu}. Atrakcyjne ceny, dostawa i wniesienie sprzętu. Zadzwoń: 505 370 405.`,
      eyebrow: `${m.nazwa} · ${m.powiat}`,
      intro: u.intro(m.w, m.powiatu),
      overview: u.overview,
      guide: u.guide,
      area: {
        heading: `Wynajem ${m.w} i okolicy.`,
        text: `Od wielu lat wynajmujemy ${u.co} ${m.w} i na terenie całego ${m.powiatu}, między innymi w tych miejscowościach.`,
        towns: m.towns
      },
      nearby: [{ name: `${u.nazwa} Warszawa`, href: `/${u.adres}-warszawa/` }, ...linkiLokalne(usluga, m.slug)]
    }
  };
}));
