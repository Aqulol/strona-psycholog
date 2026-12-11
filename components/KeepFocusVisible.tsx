'use client';

import {useEffect} from 'react';

// Przyklejony nagłówek u góry i panel prywatności u dołu nie mogą zasłaniać elementu z fokusem klawiatury (WCAG 2.4.11).
// Przeglądarka przewija tylko elementy spoza ekranu, więc element „pod” nagłówkiem albo panelem dosuwamy sami.
export default function KeepFocusVisible() {
  useEffect(() => {
    const reveal = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      if (!(target instanceof HTMLElement) || !target.matches(':focus-visible') || target.closest('.site-header, .privacy-preferences')) return;
      const box = target.getBoundingClientRect();
      const header = document.querySelector('.site-header')?.getBoundingClientRect();
      const panel = document.querySelector('.privacy-preferences')?.getBoundingClientRect();
      const gap = 16;
      if (header && box.top < header.bottom + gap) window.scrollBy({top: box.top - header.bottom - gap, behavior: 'instant'});
      else if (panel && panel.height > 0 && box.bottom > panel.top - gap) window.scrollBy({top: box.bottom - panel.top + gap, behavior: 'instant'});
    };
    document.addEventListener('focusin', reveal);
    return () => document.removeEventListener('focusin', reveal);
  }, []);
  return null;
}
