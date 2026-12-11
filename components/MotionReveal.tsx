'use client';

import { useEffect } from 'react';

// Delikatne pojawianie się sekcji strony głównej i kart w listach.
// Treść jest widoczna bez JavaScriptu; ukrywane są tylko elementy poniżej pierwszego ekranu,
// zanim użytkownik do nich przewinie, więc nic nie miga i nie przesuwa układu.
const targets = [
  '.editorial-home > section:not(:first-child)',
  '.help-card-grid > .help-category',
  '.offer-cards > .service-directory-card',
  '.knowledge-grid > .editorial-card',
  '.site-footer .footer-closing',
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
    const pending = [...document.querySelectorAll<HTMLElement>(targets)].filter(el => el.getBoundingClientRect().top > fold);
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
      const index = el.parentElement ? [...el.parentElement.children].indexOf(el) % 3 : 0;
      el.style.setProperty('--reveal-delay', `${index * 70}ms`);
      el.classList.add('reveal-pending');
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return null;
}
