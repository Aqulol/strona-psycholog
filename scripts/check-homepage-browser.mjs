import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const {chromium} = await import(process.env.PLAYWRIGHT_MODULE
  ? pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href : 'playwright');
const [base, output, phase = 'po'] = process.argv.slice(2);
assert.ok(base && output && ['przed','po'].includes(phase), 'URL, output directory, [przed|po]');
const before = phase === 'przed';
await mkdir(output,{recursive:true});
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
const measurements = {};
try {
  for (const width of [320,375,390,430,768,1024,1152,1440,1920]) {
    const context = await browser.newContext({viewport:{width,height:width<500?844:900},hasTouch:width<768,reducedMotion:'reduce'});
    const page = await context.newPage();
    const errors = [], external = [];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('request',r=>{if(new URL(r.url()).origin!==new URL(base).origin) external.push(r.url());});
    await page.goto(base+'/',{waitUntil:'networkidle'});
    await page.evaluate(()=>document.fonts.ready);
    measurements[width] = await page.evaluate(()=>({
      height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth,
      portraitTop:Math.round(document.querySelector('main img').getBoundingClientRect().top),
      ctaBottom:Math.round(document.querySelector('main .booking').getBoundingClientRect().bottom),
    }));
    const visible = [390,1440].includes(width);
    const prefix = `${output}/${phase}-${width}`;
    if (visible) {
      await page.screenshot({path:prefix+'-hero.jpg',quality:86});
      await page.screenshot({path:prefix+'-full.jpg',quality:78,fullPage:true});
    }
    if (!before) {
      const fit = async()=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
      await fit();
      const mast = page.locator('.site-menu > summary');
      const mobile = await mast.isVisible();
      if(mobile) await mast.press('Enter');
      const toggle = page.getByRole('button',{name:'Podmenu: Oferta',exact:true});
      await toggle.press('Enter');
      assert.equal(await toggle.getAttribute('aria-expanded'),'true');
      const menu = toggle.locator('xpath=../..');
      const category = menu.locator('summary').filter({hasText:'Diagnostyka'});
      if(mobile) await category.press('Enter');
      const adhd=menu.getByRole('link',{name:'Diagnoza ADHD',exact:true});
      await adhd.waitFor();
      await fit();
      if(visible) await page.screenshot({path:prefix+'-menu.jpg',quality:85});
      await adhd.focus();
      await page.keyboard.press('Escape');
      assert.equal(await toggle.getAttribute('aria-expanded'),'false');
      assert.ok(await toggle.evaluate(e=>e===document.activeElement));
      await toggle.press('Enter');
      await page.mouse.click(2, 2);
      if(!mobile) assert.equal(await toggle.getAttribute('aria-expanded'),'false');
      if(mobile) await page.locator('.site-menu:not([open]) > summary[aria-expanded="false"]').waitFor();
      const search=page.getByRole('button',{name:'Szukaj w witrynie'});
      await search.press('Enter');
      await page.locator('#search-query').fill('diagnoza adhd');
      await page.locator('dialog a[href="/diagnoza-adhd-wroclaw/"]').first().waitFor();
      await page.keyboard.press('Escape');
      await fit();
      assert.deepEqual(external,[]);
      if(width===1440) for(const [label,path] of [['usluga','/psychoterapia-psychodynamiczna-wroclaw/'],['artykul','/blog/samotnosc/']]) {
        await page.goto(base+path,{waitUntil:'networkidle'});
        await fit();
        await page.screenshot({path:`${output}/${label}.jpg`,quality:85});
      }
      assert.deepEqual(errors,[]);
    }
    await context.close();
  }
  await writeFile(`${output}/${phase}.json`,JSON.stringify(measurements,null,2)+'\n');
} finally {await browser.close();}
