// Zgłasza adresy z out/sitemap.xml do IndexNow (Bing, Copilot, Yandex, Seznam). Google nie korzysta z IndexNow.
// Uruchamiać PO firebase deploy: npm run indexnow  (opcjonalnie: npm run indexnow -- /cennik/ /blog/nowy-wpis/)
import {readFileSync} from 'node:fs';
const host='psychologplebaniak.pl';
const key='a13bae0ea1c221329979085298339375';
const args=process.argv.slice(2);
const urls=args.length?args.map(p=>new URL(p,`https://${host}`).href):[...readFileSync('out/sitemap.xml','utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
if(!urls.length) throw new Error('Brak adresów: najpierw npm run build albo podaj ścieżki.');
const res=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'content-type':'application/json; charset=utf-8'},body:JSON.stringify({host,key,keyLocation:`https://${host}/${key}.txt`,urlList:urls.slice(0,10000)})});
console.log(`IndexNow: ${res.status} ${res.statusText}, ${urls.length} adresów`);
if(res.status>=400) process.exit(1);
