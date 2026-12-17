// Jednorazowo: node scripts/build-liquid-monogram-texture.mjs 384 public/brand/monogram-liquid.png 6 (wymaga Playwright, nie jest zależnością projektu).
// Grubsza kreska (5) i kwadratowe końcówki tylko w teksturze: kształt na stronie przycina maska SVG 3, więc metal wypełnia całą kreskę.
// Generates the bevel texture (Poisson solve) for the GP monogram, same algorithm as paper-design/liquid-logo parse-logo-image.ts
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
const S = +process.argv[2] || 384, out = process.argv[3], SW = process.argv[4] || 3;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 48 48" fill="none" stroke="#000" stroke-linecap="square" stroke-width="${SW}"><path d="M29.22 10.5A14 14 0 1 0 18.5 33.5H36a7.5 7.5 0 0 0 0-15H18"/><path d="M26.5 18.5V46"/></svg>`;
const b = await chromium.launch(); const p = await b.newPage();
const dataUrl = await p.evaluate(async ({svg,S}) => {
  const img = new Image(); img.src = 'data:image/svg+xml;base64,' + btoa(svg); await img.decode();
  const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.drawImage(img,0,0,S,S);
  const d = x.getImageData(0,0,S,S).data, W=S,H=S, mask = new Uint8Array(W*H);
  for (let i=0;i<W*H;i++) mask[i] = d[i*4+3] > 127 ? 1 : 0;
  const ins=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&mask[y*W+x];
  const bnd = new Uint8Array(W*H);
  for (let y=0;y<H;y++) for (let x=0;x<W;x++){ if(!mask[y*W+x]) continue; let e=false; for(let ny=y-1;ny<=y+1&&!e;ny++) for(let nx=x-1;nx<=x+1&&!e;nx++) if(!ins(nx,ny)) e=true; bnd[y*W+x]=e?1:0; }
  let u = new Float32Array(W*H), n = new Float32Array(W*H);
  const g=(x,y,a)=>(x<0||y<0||x>=W||y>=H||!mask[y*W+x])?0:a[y*W+x];
  for (let it=0; it<300; it++){ for (let y=0;y<H;y++) for (let x=0;x<W;x++){ const i=y*W+x; if(!mask[i]||bnd[i]){n[i]=0;continue;} n[i]=(0.01+g(x+1,y,u)+g(x-1,y,u)+g(x,y+1,u)+g(x,y-1,u))/4; } [u,n]=[n,u]; }
  let m=0; for (const v of u) if (v>m) m=v;
  const o = x.createImageData(W,H);
  for (let i=0;i<W*H;i++){ const v = mask[i] ? 255*(1-Math.pow(u[i]/m,2)) : 255; o.data[i*4]=o.data[i*4+1]=o.data[i*4+2]=v; o.data[i*4+3]=255; }
  x.putImageData(o,0,0); return c.toDataURL('image/png');
}, {svg,S});
fs.writeFileSync(out, Buffer.from(dataUrl.split(',')[1], 'base64')); await b.close();
