// Zwięzły opis firmy dla modeli językowych (llmstxt.org).
import { firma, url } from '../data/firma';
import { faqGlowna } from '../data/faq';
import { stronyLokalne } from '../data/lokalne';
import { osuszacze, klimatyzatory } from '../data/uslugi';

const link = (nazwa: string, adres: string, opis: string) => `- [${nazwa}](${url(adres)}): ${opis}`;

export function GET() {
  const tekst = `# ${firma.nazwa}

> ${firma.opis} Najczęściej wybierane urządzenia kosztują 300 zł za 7 dni, bez kaucji.

- Telefon: ${firma.telefon}
- E-mail: ${firma.mail}
- Obszar: Warszawa oraz powiaty legionowski, piaseczyński, pruszkowski i wołomiński
- Dostawa: w Warszawie i okolicach w 3 godziny od zgłoszenia, bezpłatna przy zamówieniach powyżej 500 zł
- Kaucja: brak

## Usługi w Warszawie

${link('Wynajem osuszaczy powietrza', '/wynajem-osuszaczy-powietrza-warszawa/', `Modele: ${osuszacze.models.map(m => m.name).join(', ')}. ${osuszacze.model}: ${osuszacze.price}.`)}
${link('Wynajem nagrzewnic', '/wynajem-nagrzewnic-warszawa/', 'Nagrzewnice elektryczne od 1,5 do 15 kW oraz olejowe. TDS 50 R (9 kW): 300 zł / 7 dni.')}
${link('Wynajem wentylatorów', '/wynajem-wentylatorow-warszawa/', 'Wentylatory i dmuchawy przemysłowe. TFV 30 S (2250 m³/h): 300 zł / 7 dni.')}
${link('Wynajem ozonatorów', '/wynajem-ozonatorow-powietrza-warszawa/', 'Usuwanie zapachów. Airozon 28 ECO: 300 zł / 7 dni.')}
${link('Wynajem klimatyzatorów', '/wynajem-klimatyzatorow-warszawa/', `Modele: ${klimatyzatory.models.map(m => m.name).join(', ')}. ${klimatyzatory.model}: ${klimatyzatory.price}.`)}
${link('Pomiary wilgotności i ekspertyzy', '/pomiary-wilgotnosci-i-ekspertyzy/', 'Pomiary powietrza, ścian i warstw podłogi z dokumentacją.')}
${link('Lokalizacja wycieków i zalań', '/lokalizacja-wyciekow-i-zalan/', 'Próby ciśnieniowe, termowizja, gaz znacznikowy.')}

## Strony lokalne

${stronyLokalne.map(s => link(s.tresc.title, `/${s.adres}/`, s.tresc.intro)).join('\n')}

## Pytania i odpowiedzi

${faqGlowna.map(([p, o]) => `### ${p}\n\n${o}`).join('\n\n')}
`;
  return new Response(tekst, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
