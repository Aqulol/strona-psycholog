'use client';

import { useEffect } from 'react';

// Drobne zachowania interfejsu: nagłówek przy przewijaniu i lekkie przyciąganie głównych przycisków do kursora.
// Bez pojawiania się treści przy przewijaniu (decyzja 18.12.2026): strona stoi statycznie.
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
