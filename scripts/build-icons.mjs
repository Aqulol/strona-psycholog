// Generates components/icons/icon-paths.ts: the site's single line-art icon set.
// Grid 24×24, strokes only (no fills), round caps. Circles and long lines get a slight,
// deterministic irregularity (radius drift, a pen overlap, a faint bow) so the set reads
// as drawn by one hand rather than assembled from a library. Run: node scripts/build-icons.mjs
import {writeFileSync} from 'node:fs';

const f = n => +n.toFixed(2);
// Small deterministic PRNG so every build produces identical paths.
function rng(seed) { let s = seed * 9301 + 49297; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); }

/** Hand-drawn circle: four cubic arcs, radius drifts ±3%, the stroke overlaps its start slightly. */
function circle(cx, cy, r, seed = 1) {
  const rand = rng(seed); const k = 0.5523; const start = rand() * Math.PI * 2;
  const pts = [0, 1, 2, 3, 4].map(i => {
    const a = start + i * Math.PI / 2 + (i === 4 ? 0.12 : 0);
    const rr = r * (i === 4 ? 0.985 : 1 + (rand() - .5) * 0.06);
    return {a, rr};
  });
  let d = `M${f(cx + pts[0].rr * Math.cos(pts[0].a))} ${f(cy + pts[0].rr * Math.sin(pts[0].a))}`;
  for (let i = 0; i < 4; i++) {
    const p = pts[i], q = pts[i + 1];
    const c1 = {x: cx + p.rr * Math.cos(p.a) - k * p.rr * Math.sin(p.a), y: cy + p.rr * Math.sin(p.a) + k * p.rr * Math.cos(p.a)};
    const c2 = {x: cx + q.rr * Math.cos(q.a) + k * q.rr * Math.sin(q.a), y: cy + q.rr * Math.sin(q.a) - k * q.rr * Math.cos(q.a)};
    d += `C${f(c1.x)} ${f(c1.y)} ${f(c2.x)} ${f(c2.y)} ${f(cx + q.rr * Math.cos(q.a))} ${f(cy + q.rr * Math.sin(q.a))}`;
  }
  return d;
}
/** Partial circle from angle a0 to a1 (degrees, clockwise from 3 o'clock). */
function arc(cx, cy, r, a0, a1) {
  const rad = d => d * Math.PI / 180; const large = Math.abs(a1 - a0) > 180 ? 1 : 0; const sweep = a1 > a0 ? 1 : 0;
  return `M${f(cx + r * Math.cos(rad(a0)))} ${f(cy + r * Math.sin(rad(a0)))}A${r} ${r} 0 ${large} ${sweep} ${f(cx + r * Math.cos(rad(a1)))} ${f(cy + r * Math.sin(rad(a1)))}`;
}
/** Line with a faint bow (perpendicular offset of the midpoint). */
function line(x1, y1, x2, y2, bow = 0.18) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
  return `M${f(x1)} ${f(y1)}Q${f(mx + nx * bow)} ${f(my + ny * bow)} ${f(x2)} ${f(y2)}`;
}
const straight = (x1, y1, x2, y2) => `M${x1} ${y1}L${x2} ${y2}`;
const dot = (x, y) => `M${x} ${y}h.01`;

/* ---------- Interface: functional glyphs, geometric and quiet ---------- */
const ui = {
  'arrow-right': [straight(4.5, 12, 19, 12), 'M13.5 6.5 19 12l-5.5 5.5'],
  'arrow-up-right': [straight(7, 17, 17, 7), 'M9 7h8v8'],
  'chevron-down': ['M6.5 9.5 12 15l5.5-5.5'],
  'chevron-right': ['M9.5 6.5 15 12l-5.5 5.5'],
  'chevron-left': ['M14.5 6.5 9 12l5.5 5.5'],
  menu: [straight(4, 8.5, 20, 8.5), straight(4, 15.5, 15, 15.5)],
  close: [straight(6, 6, 18, 18), straight(18, 6, 6, 18)],
  search: [circle(10.5, 10.5, 6, 3), straight(15, 15, 20, 20)],
  phone: ['M8.2 3.8 5.6 4.6c-.9.3-1.5 1.2-1.3 2.2 1.3 6.6 6.3 11.6 12.9 12.9 1 .2 1.9-.4 2.2-1.3l.8-2.6-4-2.1-1.9 1.7c-2.3-1-4.1-2.8-5.1-5.1l1.7-1.9z'],
  mail: ['M3.75 6.5h16.5v11H3.75z', 'M4 7l8 6.2L20 7'],
  pin: ['M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z', circle(12, 10, 2.2, 5)],
  clock: [circle(12, 12, 8.25, 7), 'M12 7.5V12l3 2'],
  calendar: ['M4 6h16v14H4z', straight(4, 10, 20, 10), straight(8.5, 3.5, 8.5, 7.5), straight(15.5, 3.5, 15.5, 7.5)],
  screen: ['M3.5 5h17v11h-17z', straight(9, 20, 15, 20), straight(12, 16, 12, 20)],
  document: ['M6 3.5h8.5L18 7v13.5H6z', 'M14 3.5V7.5h4', straight(9, 12, 15, 12), straight(9, 15.5, 13.5, 15.5)],
  book: ['M12 6.5C9.8 5 7 4.6 3.75 5v13c3.2-.4 6 0 8.25 1.5 2.2-1.5 5-1.9 8.25-1.5V5C17 4.6 14.2 5 12 6.5z', straight(12, 6.5, 12, 19.5)],
};

/* ---------- Services: abstract marks, one idea each ---------- */
const service = {
  // Rozmowa: two open arcs facing each other, leaving the space between them.
  dialogue: [arc(7.75, 12, 4.75, 45, 315), arc(16.25, 12, 4.75, 225, 495)],
  // Kierunek: a circle and one line crossing it off-centre.
  compass: [circle(12, 12, 7.5, 11), line(9, 16.5, 15, 7.5, .3), dot(12, 12)],
  // Diagnoza: a sheet and a lens resting on it.
  fileSearch: ['M5.5 3.5h9l3 3V11', 'M5.5 3.5v17h6', circle(16, 16, 3.25, 13), straight(18.4, 18.4, 20.5, 20.5)],
  analysis: ['M5.5 3.5h13v17h-13z', straight(9, 16, 9, 13), straight(12, 16, 12, 10), straight(15, 16, 15, 8)],
  // Osobowość: nested, slightly irregular contours.
  profile: [circle(12, 12, 8, 17), circle(12.4, 11.7, 5, 19), circle(12.1, 12.2, 2, 23)],
  // Uwaga (ADHD): a centre point and a broken orbit.
  brainSearch: [arc(12, 12, 7.5, -70, 160), arc(12, 12, 7.5, 200, 260), circle(12, 12, 2.25, 29)],
  book: ui.book,
  brainBook: [...ui.book, dot(16.5, 10)],
  // Wsparcie: a small form held inside an open arc.
  support: [arc(12, 11, 7.5, 20, 160), circle(12, 9.5, 2.5, 31)],
  // Rodzice i nastolatek: a larger and a smaller form, joined by one line.
  parents: [circle(8.5, 9, 3.5, 37), circle(16.5, 14.5, 2.5, 41), line(11.2, 11.3, 14.5, 13.4, .2)],
  // Relacje: two overlapping circles.
  relationships: [circle(9.5, 12, 5.5, 43), circle(14.5, 12, 5.5, 47)],
  // Wybór: one path that divides.
  choice: [line(12, 21, 12, 13, .1), 'M12 13C12 9 8.5 7.5 6.5 4', 'M12 13c0-4 3.5-5.5 5.5-9'],
  // Rozwój (młodzież): a line rising, with a single leaf.
  growth: [line(12, 21, 12, 9, .25), 'M12 13.5c0-4 2.6-7 7-7 0 4.2-2.8 7-7 7z', 'M12 17.5c-.4-2.6-2.4-4.3-5.2-4.3.2 2.7 2.2 4.3 5.2 4.3z'],
  // Psychoterapia psychodynamiczna: layers below the surface.
  brain: [line(3.5, 8, 20.5, 8, .2), 'M5 12.5c2.3-1.2 4.5-1.2 7 0s4.7 1.2 7 0', 'M7 17c1.7-.9 3.3-.9 5 0s3.3.9 5 0'],
  // Współpraca: three points held together.
  network: [circle(12, 5.5, 1.75, 53), circle(5.5, 17.5, 1.75, 59), circle(18.5, 17.5, 1.75, 61), line(11.1, 7.1, 6.4, 15.9, .2), line(12.9, 7.1, 17.6, 15.9, -.2), line(7.3, 17.5, 16.7, 17.5, .2)],
  monitor: ui.screen,
  video: [...ui.screen, circle(12, 10.5, 2.25, 67)],
};

/* ---------- Areas of help: symbolic marks for the topic catalogue ---------- */
const area = {
  // Nastrój: the sun low on the horizon.
  mood: [arc(12, 15, 5.5, 180, 360), line(3.5, 15, 20.5, 15, .15), line(7, 19, 17, 19, .15)],
  // Lęk: a tight line that settles into a calm one.
  anxiety: ['M3.5 12l1.6-3 1.6 6 1.6-6 1.6 6 1.4-3', 'M11.3 12c1.6-1.6 3-1.6 4.6 0s3 1.6 4.6 0'],
  // Samoocena: a form and its reflection.
  self: [circle(12, 8, 4, 71), line(4, 14, 20, 14, .15), arc(12, 17, 2.75, 20, 160)],
  // Relacje z innymi: two forms at a distance, joined.
  others: [circle(6.5, 12, 3, 73), circle(17.5, 12, 3, 79), line(9.8, 12, 14.2, 12, .25)],
  // Bliskość: two overlapping circles.
  closeness: service.relationships,
  // Osobowość: nested contours.
  identity: service.profile,
  // Kryzys: a line that breaks and continues on a new level.
  crisis: [line(3.5, 9, 10.5, 9, .25), line(13.5, 15, 20.5, 15, .25), dot(12, 12)],
  // Ciało: a simplified standing figure.
  body: [circle(12, 5.75, 2.25, 83), 'M7.5 20.5c0-6 2-10 4.5-10s4.5 4 4.5 10'],
  // Rodzicielstwo: a large form sheltering a small one.
  parenthood: [arc(12, 13, 8, 150, 390), circle(12, 15, 2.75, 89)],
  // Dorastanie.
  youth: service.growth,
  // Współpraca z innymi specjalistami.
  scope: service.network,
};

const groups = {ui, service, area};
const out = [];
for (const [group, icons] of Object.entries(groups)) {
  out.push(`export const ${group}Icons = {`);
  for (const [name, paths] of Object.entries(icons)) out.push(`  ${JSON.stringify(name)}: ${JSON.stringify(paths)},`);
  out.push('} as const;');
}
writeFileSync(new URL('../components/icons/icon-paths.ts', import.meta.url),
  `// Generated by scripts/build-icons.mjs. Do not edit by hand.\n${out.join('\n')}\n`);
console.log('icons:', Object.values(groups).reduce((n, g) => n + Object.keys(g).length, 0));
