'use client';

import { useEffect } from 'react';

// Delikatne pojawianie się sekcji strony głównej i kart w listach.
// Treść jest widoczna bez JavaScriptu; ukrywane są tylko elementy poniżej pierwszego ekranu,
// zanim użytkownik do nich przewinie, więc nic nie miga i nie przesuwa układu.
const targets = [
  '.editorial-home > section',
  '.journey-chapters > .chapter:not(:first-child) > :not(h2,.pin-inner)',
  '.journey-chapters .pin-inner > :not(h2)',
  '.help-card-grid > .help-category',
  '.offer-cards > .service-directory-card',
  '.knowledge-grid > .editorial-card',
  '.site-footer > .shell',
  'main.reading > section',
].join(',');

export default function MotionReveal() {
  // Nagłówek chowa się przy przewijaniu w dół i wraca przy przewijaniu w górę (jak w czasopiśmie online).
  // Zostaje widoczny, gdy ma fokus albo otwarte menu.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('.site-header');
    if (!header) return;
    let last = scrollY, frame = 0;
    const update = () => {
      frame = 0;
      const y = scrollY, busy = header.matches(':focus-within') || !!header.querySelector('details[open],.nav-submenu:not([hidden])');
      header.classList.toggle('is-hidden', !busy && y > 160 && y > last);
      header.classList.toggle('is-scrolled', y > 8);
      last = y;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    addEventListener('scroll', onScroll, { passive: true });
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fold = window.innerHeight;
    // Gdy przeglądarka steruje rozdziałami strony głównej przewijaniem (CSS view()), nie dokładamy drugiego pojawiania się.
    const scrubbed = CSS.supports('animation-timeline: view()');
    const pending = [...document.querySelectorAll<HTMLElement>(targets)]
      .filter(el => el.getBoundingClientRect().top > fold)
      .filter(el => !(scrubbed && el.closest('.journey-chapters, .editorial-home > .home-office')));
    if (!pending.length) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.remove('reveal-pending');
        el.classList.add('reveal-in');
        observer.unobserve(el);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    for (const el of pending) {
      const index = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      // Rozdziały strony głównej: kolejne elementy co 90 ms po tytule (jak na Mirze); karty i kroki po trzy.
      const chapter = el.parentElement?.matches('.chapter,.pin-inner');
      const delay = chapter ? 250 + Math.min(index, 6) * 90 : (index % 3) * 70;
      el.style.setProperty('--reveal-delay', `${delay}ms`);
      el.classList.add('reveal-pending');
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  // Tytuły rozdziałów: słowa wysuwają się spod linii, jedno po drugim (60 ms), gdy tytuł wejdzie w kadr.
  // Tekst zostaje w DOM bez zmian (słowa w <span>), bez JS i przy ograniczonym ruchu tytuł stoi od razu.
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fold = window.innerHeight;
    const headings = [...document.querySelectorAll<HTMLElement>('.editorial-home :is(.chapter,.pin-inner,.home-band) h2')].filter(h => h.getBoundingClientRect().top > fold);
    const split = (node: Node) => [...node.childNodes].forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        for (const part of parts) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(' '); continue; }
          const outer = document.createElement('span'), inner = document.createElement('span');
          outer.className = 'w'; inner.textContent = part; outer.append(inner); frag.append(outer);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && !(child as Element).matches('a,button')) split(child);
    });
    for (const h of headings) {
      split(h);
      h.querySelectorAll<HTMLElement>('.w').forEach((w, i) => w.style.setProperty('--i', String(i)));
      h.classList.add('words-pending');
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove('words-pending');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -12% 0px' });
    headings.forEach(h => observer.observe(h));
    return () => observer.disconnect();
  }, []);
  // „W czym mogę pomóc?”: sekcja zatrzymuje się na ekranie, a przewijanie po kolei podświetla tematy
  // (kolor z wyciszonego na kremowy i linia rysowana pod tematem). Pozycja = pozycja przewijania, w obie strony.
  useEffect(() => {
    const section = document.querySelector<HTMLElement>('.chapter-pinned');
    if (!section) return;
    const items = [...section.querySelectorAll<HTMLElement>('.concerns > li')];
    const allowed = matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = section.getBoundingClientRect(), run = box.height - innerHeight;
      const progress = run > 0 ? Math.min(1, Math.max(0, -box.top / run)) : 1;
      const n = items.length;
      items.forEach((li, i) => li.style.setProperty('--on', Math.min(1, Math.max(0, progress * (n + .6) - i)).toFixed(3)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const sync = () => {
      const on = allowed.matches;
      section.classList.toggle('is-scrubbing', on);
      section.style.setProperty('--steps', String(items.length));
      removeEventListener('scroll', onScroll);
      if (on) { addEventListener('scroll', onScroll, { passive: true }); update(); }
      else items.forEach(li => li.style.removeProperty('--on'));
    };
    sync();
    allowed.addEventListener('change', sync);
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); allowed.removeEventListener('change', sync); cancelAnimationFrame(frame); };
  }, []);
  // Główne przyciski lekko podążają za kursorem (maks. 4 px). Tylko mysz, bez ograniczenia ruchu.
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const max = 4;
    const move = (event: PointerEvent) => {
      const el = event.currentTarget as HTMLElement, box = el.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - .5, y = (event.clientY - box.top) / box.height - .5;
      el.style.translate = `${(x * 2 * max).toFixed(1)}px ${(y * max).toFixed(1)}px`;
    };
    const leave = (event: PointerEvent) => { (event.currentTarget as HTMLElement).style.translate = ''; };
    const buttons = [...document.querySelectorAll<HTMLElement>('main a.booking')];
    for (const el of buttons) { el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave); }
    return () => { for (const el of buttons) { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); } };
  }, []);
  return null;
}
