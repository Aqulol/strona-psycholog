import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(`out/${path}/index.html`, 'utf8');
const reservation = read('rezerwacja');
const admin = read('admin/kalendarz');
const homepage = readFileSync('out/index.html', 'utf8');

assert.match(reservation, /<h1[^>]*>Umów termin<\/h1>/);
assert.match(reservation, /Wybierz rodzaj spotkania/);
assert.doesNotMatch(reservation, /Zajęty|Niedostępny|Zablokowany/);
assert.match(admin, /Panel kalendarza/);
// Login button renders client-side after auth check; the static export holds the loading state.
assert.match(admin, /Ładowanie panelu/);
assert.match(admin, /name="robots" content="noindex/);
assert.match(homepage, /<a class="booking" href="\/rezerwacja\/">Umów konsultację<\/a>/);

const sitemap = readFileSync('out/sitemap.xml', 'utf8');
assert.match(sitemap, /<loc>https:\/\/psychologplebaniak\.pl\/rezerwacja\/<\/loc>/);
assert.doesNotMatch(sitemap, /<loc>https:\/\/psychologplebaniak\.pl\/admin\/kalendarz\/?<\/loc>/);
console.log('Calendar export: public calendar is indexed, admin route is noindex and excluded from sitemap.');
