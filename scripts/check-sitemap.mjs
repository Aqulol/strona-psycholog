import assert from 'node:assert/strict';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { auditLinks, out, parseSitemap, readExport, serialize } from './sitemap-lib.mjs';

const filename = `${out}/sitemap.xml`;
const write = process.argv.includes('--write');
if (!write) assert.ok(existsSync(filename), `Brak ${filename}. Uruchom npm run build (sam next build nie generuje mapy).`);
const { pages, excluded, redirects } = readExport();
const duplicateErrorPages = ['404/index.html', '_not-found/index.html'];
if (write) {
  // Next duplicates the error template at /404/ (and, since Next 16, at
  // /_not-found/), which Hosting would serve with status 200. Keep only the
  // custom fallback at out/404.html.
  for (const dup of duplicateErrorPages) if (excluded.get(dup) === 'error') {
    rmSync(`${out}/${dup}`);
    excluded.delete(dup);
  }
  writeFileSync(filename, serialize(pages), 'utf8');
} else {
  for (const dup of duplicateErrorPages) assert.ok(!excluded.has(dup), `Duplicate error template would expose /${dup.replace('index.html', '')} as HTTP 200; run npm run build`);
}
const entries = parseSitemap(readFileSync(filename, 'utf8'));
const missing = [...pages.keys()].filter(path => !entries.has(path));
const unexpected = [...entries.keys()].filter(path => !pages.has(path));
assert.ok(!missing.length && !unexpected.length, `Sitemap/export mismatch:\nMissing: ${missing.join(', ')}\nUnexpected: ${unexpected.join(', ')}`);
for (const [path, date] of entries) assert.equal(date, pages.get(path).lastmod, `${path}: lastmod differs from verified content dates`);
const links = auditLinks(pages, redirects);
console.log(`Sitemap: ${entries.size} indexable pages, ${excluded.size} excluded HTML files, ${[...entries.values()].filter(Boolean).length} sourced lastmod dates.`);
console.log(`Internal links: ${links.orphaned.length} orphaned, ${links.unreachable.length} unreachable, maximum depth ${links.maxDepth}.`);
for (const kind of ['broken', 'legacy', 'orphaned', 'unreachable']) if (links[kind].length) console.warn(`${kind}:\n${links[kind].join('\n')}`);

assert.ok(!links.broken.length && !links.legacy.length && !links.orphaned.length && !links.unreachable.length, 'Internal link audit failed');
