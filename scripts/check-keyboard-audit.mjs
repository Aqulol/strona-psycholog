import { chromium } from '../.audit-tools/node_modules/playwright-core/index.mjs';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto('file:///C:/Users/Grzegorz/Documents/ChatGPT/Strona/strona-psycholog-main/out/index.html', { waitUntil: 'domcontentloaded', timeout: 10000 });
const focused = [];
for (let i = 0; i < 20; i++) {
  await page.keyboard.press('Tab');
  focused.push(await page.evaluate(() => {
    const element = document.activeElement;
    return { tag: element?.tagName, id: element?.id ?? '', text: (element?.textContent ?? '').trim().slice(0, 40), visible: Boolean(element?.getBoundingClientRect().width && element?.getBoundingClientRect().height) };
  }));
}
const inputs = await page.locator('input,textarea').count();
let typed = false;
if (inputs) {
  const field = page.locator('input,textarea').first();
  await field.fill('test');
  typed = (await field.inputValue()) === 'test';
}
console.log(JSON.stringify({ focused, inputs, typed }, null, 2));
await browser.close();
