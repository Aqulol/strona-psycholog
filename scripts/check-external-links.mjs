import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../out/', import.meta.url));
const files = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith('.html')) files.push(path);
  }
}

await walk(root);
const links = new Map();
const re = /href=["'](https?:\/\/[^"'#?]+(?:[^"']*)?)["']/gi;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(re)) {
    const href = match[1].replace(/&amp;/g, '&');
    if (!href.startsWith('https://psychologplebaniak.pl') && !href.startsWith('http://psychologplebaniak.pl')) {
      const sources = links.get(href) ?? [];
      sources.push(relative(root, file));
      links.set(href, sources);
    }
  }
}

const urls = [...links.keys()].sort();
const results = [];
for (let i = 0; i < urls.length; i += 4) {
  const chunk = urls.slice(i, i + 4);
  const checked = await Promise.all(chunk.map(async (url) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      let response = await fetch(url, { method: 'HEAD', redirect: 'manual', signal: controller.signal, headers: { 'user-agent': 'psychologplebaniak-audit/1.0' } });
      if (response.status === 405 || response.status === 403) {
        response = await fetch(url, { method: 'GET', redirect: 'manual', signal: controller.signal, headers: { 'user-agent': 'psychologplebaniak-audit/1.0', range: 'bytes=0-512' } });
      }
      return { url, status: response.status, location: response.headers.get('location'), sourceCount: links.get(url).length };
    } catch (error) {
      return { url, error: error.name === 'AbortError' ? 'timeout' : error.message, sourceCount: links.get(url).length };
    } finally {
      clearTimeout(timer);
    }
  }));
  results.push(...checked);
}

console.log(JSON.stringify({ files: files.length, externalUrls: urls.length, results }, null, 2));
