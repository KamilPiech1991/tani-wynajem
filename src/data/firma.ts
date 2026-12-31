// Dane firmy w jednym miejscu: korzystają z nich dane strukturalne (JSON-LD), llms.txt i strony.
export const firma = {
  nazwa: 'Tani Wynajem',
  adresWww: 'https://tani-wynajem.com.pl',
  telefon: '+48 505 370 405',
  tel: '+48505370405',
  mail: 'kontakt@tani-wynajem.com.pl',
  // Ten sam profil Google, do którego linkowała poprzednia strona.
  mapa: 'https://www.google.com/maps?cid=2308138700158643587',
  opis: 'Wypożyczalnia osuszaczy powietrza, nagrzewnic, wentylatorów, ozonatorów i klimatyzatorów przenośnych. Warszawa i okolice, z dostawą, wniesieniem i instruktażem.',
  aktualizacja: '2026-12-31'
};

export const url = (sciezka: string) => new URL(sciezka, firma.adresWww).toString();

const idFirmy = `${firma.adresWww}/#firma`;

const obszar = [
  { '@type': 'City', name: 'Warszawa' },
  ...['legionowski', 'piaseczyński', 'pruszkowski', 'wołomiński'].map(p => ({ '@type': 'AdministrativeArea', name: `powiat ${p}` }))
];

export const schemaFirmy = [
  {
    '@type': 'LocalBusiness', '@id': idFirmy, name: firma.nazwa, url: `${firma.adresWww}/`, description: firma.opis,
    telephone: firma.tel, email: firma.mail, image: url('/og/osuszanie.jpg'), logo: url('/logo-mark.svg'), priceRange: '300 zł / 7 dni',
    currenciesAccepted: 'PLN', hasMap: firma.mapa, sameAs: [firma.mapa],
    address: { '@type': 'PostalAddress', addressRegion: 'mazowieckie', addressCountry: 'PL' },
    areaServed: obszar,
    contactPoint: { '@type': 'ContactPoint', telephone: firma.tel, email: firma.mail, contactType: 'customer service', availableLanguage: 'pl' }
  },
  { '@type': 'WebSite', '@id': `${firma.adresWww}/#strona`, name: firma.nazwa, url: `${firma.adresWww}/`, inLanguage: 'pl-PL', publisher: { '@id': idFirmy } }
];

export type Pytanie = [pytanie: string, odpowiedz: string];

export const schemaFaq = (pytania: Pytanie[], strona: string) => ({
  '@type': 'FAQPage', '@id': `${strona}#pytania`, inLanguage: 'pl-PL',
  mainEntity: pytania.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } }))
});

interface Usluga { nazwa: string; rodzaj: string; opis: string; strona: string; miejsca?: object[]; obraz?: string; oferta?: { model: string; cena: number } }

export const schemaUslugi = ({ nazwa, rodzaj, opis, strona, miejsca, obraz, oferta }: Usluga) => ({
  '@type': 'Service', '@id': `${strona}#usluga`, name: nazwa, serviceType: rodzaj, description: opis, url: strona,
  provider: { '@id': idFirmy }, areaServed: miejsca ?? obszar,
  ...(obraz && { image: url(obraz) }),
  ...(oferta && {
    offers: {
      '@type': 'Offer', name: `Wynajem ${oferta.model} na 7 dni`, price: oferta.cena, priceCurrency: 'PLN', url: strona,
      businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
      priceSpecification: { '@type': 'UnitPriceSpecification', price: oferta.cena, priceCurrency: 'PLN', referenceQuantity: { '@type': 'QuantitativeValue', value: 7, unitCode: 'DAY' } }
    }
  })
});

export const schemaOkruszkow = (pozycje: Array<[nazwa: string, sciezka: string]>, strona: string) => ({
  '@type': 'BreadcrumbList', '@id': `${strona}#okruszki`,
  itemListElement: pozycje.map(([name, sciezka], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(sciezka) }))
});
