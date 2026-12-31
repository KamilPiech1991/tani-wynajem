// Mapa strony. Nowe strony w src/pages trafiają do niej same; poza nią są tylko strony techniczne.
import { firma, url } from '../data/firma';
import { stronyLokalne } from '../data/lokalne';

const pominiete = ['404', 'dziekujemy', '[lokalna]'];

export function GET() {
  const strony = Object.keys(import.meta.glob('./*.astro')).map(p => p.slice(2, -6)).filter(p => !pominiete.includes(p));
  const adresy = ['/', ...[...strony.filter(p => p !== 'index'), ...stronyLokalne.map(s => s.adres)].sort().map(p => `/${p}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${adresy.map(a => `  <url><loc>${url(a)}</loc><lastmod>${firma.aktualizacja}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
