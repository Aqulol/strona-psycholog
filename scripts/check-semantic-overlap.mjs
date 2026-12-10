import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../out/', import.meta.url));
const pages = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.name === 'index.html') {
      const html = await readFile(file, 'utf8');
      const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
      const description = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)/i)?.[1] ?? '';
      const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1].replace(/<[^>]+>/g, ' ') ?? '';
      const path = '/' + file.slice(root.length).replaceAll('\\', '/').replace(/index\.html$/, '');
      const text = `${title} ${description} ${h1}`.toLowerCase().replace(/&[^;]+;/g, ' ').replace(/[^a-ząćęłńóśźż0-9 ]/gi, ' ');
      const tokens = new Set(text.split(/\s+/).filter(token => token.length >= 5));
      pages.push({ path: path || '/', title: title.trim(), h1: h1.trim(), tokens });
    }
  }
}
await walk(root);
const pairs = [];
for (let i = 0; i < pages.length; i++) for (let j = i + 1; j < pages.length; j++) {
  const a = pages[i], b = pages[j];
  const intersection = [...a.tokens].filter(token => b.tokens.has(token)).length;
  const union = new Set([...a.tokens, ...b.tokens]).size;
  const score = union ? intersection / union : 0;
  if (score >= 0.32) pairs.push({ score: Number(score.toFixed(3)), a: a.path, b: b.path, titleA: a.title, titleB: b.title });
}
pairs.sort((a, b) => b.score - a.score);
console.log(JSON.stringify({ pages: pages.length, candidatePairs: pairs.slice(0, 30) }, null, 2));
