'use client';

import { useEffect, useRef } from 'react';
import type { StageView } from '../lib/home-stage';

// Scena zdjęć sterowana przewijaniem (wzorowana na mechanizmie Miry, odtworzonym z obserwacji jej kodu).
// Kolumna ze zdjęciami stoi w miejscu (position: sticky), a rozdziały tekstu przewijają się obok.
// Każdy rozdział ([data-view]) wskazuje kadr. Pozycja przewijania wyznacza ciągły indeks kadru:
//   rozdział trzyma swój kadr, a między rozdziałami następny kadr przenika poprzedni na odcinku pół ekranu.
// Indeks dąży do celu z lekką bezwładnością (wygładzenie na klatkę), więc szybkie i wolne przewijanie
// wygląda tak samo, a zatrzymanie w połowie zostawia oba kadry częściowo widoczne. W górę działa symetrycznie.
// Ruch: tylko opacity i transform (warstwa kompozytora). Pętla rAF działa tylko, gdy obraz się zmienia.
// Telefon i tablet (< 64rem): bez sceny przewijania, pierwszy kadr stoi nad tytułem.
// prefers-reduced-motion: bez przybliżania i przesuwania, kadry przechodzą bez bezwładności.

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function ScrollStage({ views, priority = true }: { views: StageView[]; priority?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = root.current;
    const scope = stage?.closest<HTMLElement>('[data-stage-scope]');
    if (!stage || !scope || views.length < 2) return;
    const wide = matchMedia('(min-width: 64rem)');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const layers = [...stage.querySelectorAll<HTMLElement>('.stage-layer')];
    const chapters = [...scope.querySelectorAll<HTMLElement>('[data-view]')];
    let anchors: [number, number][] = [];
    let cur = 0, target = 0, frame = 0, last = 0, running = false;

    const build = () => {
      const vh = innerHeight, top = scrollY;
      anchors = [];
      for (const chapter of chapters) {
        const view = Number(chapter.dataset.view);
        const box = chapter.getBoundingClientRect();
        const start = box.top + top - vh * .35;            // rozdział wszedł do 65% wysokości ekranu
        const end = Math.max(start, box.bottom + top - vh * .85); // koniec rozdziału mija 85% ekranu
        anchors.push([start, view], [end, view]);
      }
      anchors.sort((a, b) => a[0] - b[0]);
    };
    const at = (y: number) => {
      if (!anchors.length || y <= anchors[0][0]) return anchors[0]?.[1] ?? 0;
      for (let i = 1; i < anchors.length; i++) {
        const [y1, v1] = anchors[i], [y0, v0] = anchors[i - 1];
        if (y <= y1) return v0 + (v1 - v0) * clamp((y - y0) / Math.max(1, y1 - y0));
      }
      return anchors[anchors.length - 1][1];
    };
    const paint = () => {
      const n = layers.length, base = Math.floor(clamp(cur, 0, n - 1.0001)), t = cur - base;
      const calm = still.matches;
      layers.forEach((layer, i) => {
        const visible = i === base || i === base + 1;
        layer.style.visibility = visible ? 'visible' : 'hidden';
        if (!visible) return;
        layer.style.opacity = String(i === base ? 1 : ease(t));
        if (calm) { layer.style.transform = ''; return; }
        const d = clamp(cur - i, -1, 1); // -1 nadchodzi, 0 na środku, 1 odchodzi
        const [px, py] = views[i].pan;
        layer.style.transform = `translate3d(${(px * d * 1.5).toFixed(3)}%, ${(py * d * 1.5).toFixed(3)}%, 0) scale(${(1.04 + .05 * (d + 1) / 2).toFixed(4)})`;
      });
      stage.dataset.active = String(Math.round(cur));
    };
    const tick = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16.7;
      last = now;
      const k = still.matches ? 1 : 1 - Math.pow(1 - .11, dt / 16.7);
      cur += (target - cur) * k;
      if (Math.abs(target - cur) < .0005) cur = target;
      paint();
      if (cur !== target) frame = requestAnimationFrame(tick);
      else { running = false; last = 0; }
    };
    const kick = () => {
      target = at(scrollY);
      if (!running && target !== cur) { running = true; frame = requestAnimationFrame(tick); }
    };
    const reset = () => {
      for (const layer of layers) { layer.style.cssText = ''; }
      delete stage.dataset.active;
    };
    const enable = () => {
      build();
      cur = target = at(scrollY);
      paint();
      stage.classList.add('is-live');
      addEventListener('scroll', kick, { passive: true });
    };
    const disable = () => {
      removeEventListener('scroll', kick);
      cancelAnimationFrame(frame); running = false;
      stage.classList.remove('is-live');
      reset();
    };
    const sync = () => { disable(); if (wide.matches) enable(); };
    const relayout = () => { if (wide.matches) { build(); kick(); } };

    // Kolejne kadry pobierają się po pierwszym wyświetleniu strony, zanim użytkownik do nich dojdzie.
    const warm = () => stage.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach(img => { img.loading = 'eager'; });
    const warmTimer = window.setTimeout(warm, 1200);
    const observer = new ResizeObserver(relayout);
    observer.observe(scope);

    sync();
    wide.addEventListener('change', sync);
    still.addEventListener('change', sync);
    addEventListener('resize', relayout);
    return () => {
      disable();
      window.clearTimeout(warmTimer);
      observer.disconnect();
      wide.removeEventListener('change', sync);
      still.removeEventListener('change', sync);
      removeEventListener('resize', relayout);
    };
  }, [views]);

  if (!views.length) return null;
  return <div ref={root} className="stage" data-active="0">
    {views.map((view, i) => <figure key={view.src} className="stage-layer" aria-hidden={i > 0 ? true : undefined}>
      <img src={view.src} srcSet={view.srcSet} sizes="(min-width: 64rem) 46vw, 100vw" width={view.width} height={view.height}
        alt={i === 0 ? view.alt : ''} style={{ objectPosition: view.focus }}
        loading={i === 0 ? undefined : 'lazy'} fetchPriority={i === 0 && priority ? 'high' : undefined} decoding={i === 0 ? undefined : 'async'}/>
      <figcaption>{view.caption}</figcaption>
    </figure>)}
  </div>;
}
