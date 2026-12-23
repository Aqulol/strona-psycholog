// Zapis i porównanie stanu SEO wszystkich podstron (ochrona SEO przy przebudowie).
// Użycie (po `npm run build`):
//   node scripts/seo-baseline.mjs --write docs/seo-baseline.json   zapisuje stan
//   node scripts/seo-baseline.mjs --compare docs/seo-baseline.json porównuje out/ ze stanem; kod 1 przy regresji
import {readFileSync, readdirSync, statSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {parse} from 'parse5';

const [mode, file = 'docs/seo-baseline.json', folder = 'out'] = process.argv.slice(2);
if (!['--write', '--compare'].includes(mode)) {
  console.error('Użycie: node scripts/seo-baseline.mjs --write|--compare [plik.json] [out]');
  process.exit(2);
}

const walk = dir => readdirSync(dir).flatMap(name => {
  const full = join(dir, name);
  return statSync(full).isDirectory() ? walk(full) : name === 'index.html' ? [full] : [];
});
const all = node => [node, ...(node.childNodes ?? []).flatMap(all)];
const attr = (node, key) => node.attrs?.find(a => a.name === key)?.value;
const text = node => all(node).filter(n => n.nodeName === '#text').map(n => n.value).join('').replace(/\s+/g, ' ').trim();
function* types(value) {
  if (!value || typeof value !== 'object') return;
  if (value['@type']) yield* [value['@type']].flat();
  for (const child of Object.values(value)) yield* types(child);
}

function snapshot() {
  const pages = {};
  for (const path of walk(folder).sort()) {
    const url = '/' + path.slice(folder.length + 1).replaceAll('\\', '/').replace(/index\.html$/, '');
    const tree = all(parse(readFileSync(path, 'utf8')));
    const meta = name => tree.find(n => n.tagName === 'meta' && attr(n, 'name') === name);
    const robots = attr(meta('robots') ?? {}, 'content') ?? '';
    const schemas = new Set();
    for (const node of tree.filter(n => n.tagName === 'script' && attr(n, 'type') === 'application/ld+json')) {
      try { for (const t of types(JSON.parse(text(node)))) schemas.add(t); } catch { schemas.add('INVALID_JSON'); }
    }
    const links = new Set(tree.filter(n => n.tagName === 'a').map(n => attr(n, 'href') ?? '')
      .filter(h => h.startsWith('/') || h.startsWith('https://psychologplebaniak.pl/'))
      .map(h => h.replace('https://psychologplebaniak.pl', '').split('#')[0]));
    pages[url] = {
      title: text(tree.find(n => n.tagName === 'title') ?? {}),
      description: attr(meta('description') ?? {}, 'content') ?? '',
      canonical: attr(tree.find(n => n.tagName === 'link' && attr(n, 'rel') === 'canonical') ?? {}, 'href') ?? '',
      noindex: /noindex/i.test(robots),
      h1: tree.filter(n => n.tagName === 'h1').map(text),
      schemas: [...schemas].sort(),
      internalLinks: links.size,
    };
  }
  return pages;
}

const now = snapshot();
if (mode === '--write') {
  writeFileSync(file, JSON.stringify(now, null, 1) + '\n');
  console.log(`Zapisano stan SEO ${Object.keys(now).length} podstron do ${file}`);
  process.exit(0);
}

const before = JSON.parse(readFileSync(file, 'utf8'));
const errors = [], changes = [];
for (const [url, old] of Object.entries(before)) {
  const cur = now[url];
  if (!cur) { errors.push(`${url}: podstrona zniknęła (potrzebne przekierowanie 301 w firebase.json)`); continue; }
  if (!old.noindex && cur.noindex) errors.push(`${url}: nowy noindex`);
  if (old.canonical !== cur.canonical) errors.push(`${url}: canonical ${old.canonical} -> ${cur.canonical}`);
  if (cur.h1.length !== 1 && old.h1.length === 1) errors.push(`${url}: liczba H1 = ${cur.h1.length}`);
  // ProfilePage to w schema.org podtyp WebPage, więc zamiana na niego nie jest utratą danych.
  for (const s of old.schemas) if (!cur.schemas.includes(s) && !(s === 'WebPage' && cur.schemas.includes('ProfilePage'))) errors.push(`${url}: brak danych strukturalnych ${s}`);
  if (cur.internalLinks < old.internalLinks * 0.7) errors.push(`${url}: linki wewnętrzne ${old.internalLinks} -> ${cur.internalLinks}`);
  for (const key of ['title', 'description']) if (old[key] !== cur[key]) changes.push(`${url}: ${key} „${old[key]}” -> „${cur[key]}”`);
  if (old.h1.join() !== cur.h1.join()) changes.push(`${url}: h1 „${old.h1.join()}” -> „${cur.h1.join()}”`);
}
const added = Object.keys(now).filter(url => !before[url]);
console.log(`Podstron: przed ${Object.keys(before).length}, teraz ${Object.keys(now).length}, nowe: ${added.length}`);
for (const url of added) console.log(`  + ${url}`);
if (changes.length) console.log(`\nZmiany do świadomej akceptacji (${changes.length}):\n  ` + changes.join('\n  '));
if (errors.length) {
  console.error(`\nREGRESJE SEO (${errors.length}):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log('\nBrak regresji SEO.');
