// Zrzuty kluczowych podstron w 3 szerokościach (telefon, tablet, komputer) z out/.
// Użycie: najpierw `npm run build` i `npm run preview` (port 3010), potem:
//   node scripts/screenshots.mjs [folder-docelowy]   (domyślnie zrzuty/<data-godzina>)
// Ruch wyłączony (reduced motion), żeby sekcje pokazywane przy przewijaniu były widoczne na całej stronie.
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const {chromium} = createRequire(import.meta.url)('playwright'); // brak? npm i -D playwright && npx playwright install chromium
const base = process.env.PREVIEW_URL ?? 'http://localhost:3010';
const dir = process.argv[2] ?? join('zrzuty', new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-'));
const pages = ['/', '/o-mnie/', '/oferta/', '/psychoterapia-indywidualna-wroclaw/', '/konsultacje-psychologiczne-wroclaw/',
  '/diagnoza-adhd-wroclaw/', '/psychoedukacja/', '/baza-wiedzy/', '/blog/', '/blog/jak-wybrac-psychoterapeute/',
  '/cennik/', '/rezerwacja/', '/kontakt/', '/faq/'];
const sizes = {telefon: [390, 844], tablet: [820, 1180], komputer: [1440, 900]};
mkdirSync(dir, {recursive: true});
const browser = await chromium.launch();
const errors = [];
for (const [label, [width, height]] of Object.entries(sizes)) {
  const page = await browser.newPage({viewport: {width, height}, reducedMotion: 'reduce'});
  page.on('pageerror', e => errors.push(`${label} ${page.url()}: ${e.message}`));
  page.on('console', m => m.type() === 'error' && !m.text().startsWith('Failed to load resource') && errors.push(`${label} ${page.url()}: ${m.text()}`));
  page.on('requestfailed', r => r.url().startsWith(base) && errors.push(`${label} ${page.url()}: nie wczytano ${r.url()}`));
  for (const path of pages) {
    const response = await page.goto(base + path, {waitUntil: 'networkidle'});
    if (!response?.ok()) errors.push(`${path}: HTTP ${response?.status()}`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    if (overflow) errors.push(`${label} ${path}: poziome przewijanie`);
    const name = (path.replace(/\//g, '_').replace(/^_|_$/g, '') || 'strona-glowna') + `-${label}.png`;
    await page.screenshot({path: join(dir, name), fullPage: true});
  }
  await page.close();
}
await browser.close();
console.log(`Zrzuty: ${dir} (${pages.length * 3} plików)`);
if (errors.length) { console.error('Problemy:\n  ' + errors.join('\n  ')); process.exit(1); }
