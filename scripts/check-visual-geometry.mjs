import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from '../.audit-tools/node_modules/playwright-core/index.mjs';
const out = resolve('out');
const sitemap = await readFile(resolve(out, 'sitemap.xml'), 'utf8');
const routes = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map(m => m[1] || '/');
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage();
const issues = [];
for (const width of [390, 1440]) {
  await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
  for (const route of routes) {
    const file = `file:///C:/Users/Grzegorz/Documents/ChatGPT/Strona/strona-psycholog-main/out${route.endsWith('/') ? route : `${route}/`}index.html`;
    await page.goto(file, { waitUntil: 'domcontentloaded', timeout: 10000 });
    const result = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      h1: document.querySelectorAll('h1').length,
      title: document.title,
      bodyHeight: document.body.scrollHeight,
    }));
    if (result.overflow || result.h1 !== 1 || !result.bodyHeight) issues.push({ width, route, ...result });
  }
}
await browser.close();
console.log(JSON.stringify({ pages: routes.length, viewports: 2, issues }, null, 2));
