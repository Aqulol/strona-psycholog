'use client';

import {useEffect, useRef, useState, useSyncExternalStore} from 'react';

import {readConversionChoice, subscribeConversionChoice, saveConversionChoice} from '../lib/conversions';
import {measurementEnabled} from '../lib/analytics';

// Jeden wybór dla statystyk. Panel pokazuje się przy pierwszej wizycie i po kliknięciu w stopce.
// Na serwerze stan jest nieznany ('pending'): panel jest w HTML ukryty, a skrypt w app/layout.tsx odsłania go od razu osobom bez
// zapisanego wyboru. Nie czeka więc na React (opóźniał LCP), a kto już wybrał, nie widzi mignięcia.
export default function PrivacyPreferences() {
  const choice = useSyncExternalStore(subscribeConversionChoice, readConversionChoice, () => 'pending' as const);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const visible = measurementEnabled && (choice === 'pending' || choice === null || open);
  // Panel jest przyklejony do dołu ekranu: rezerwujemy pod stroną miejsce, żeby dało się przewinąć stopkę nad panel.
  // Dosuwanie elementu z fokusem robi KeepFocusVisible.
  useEffect(() => {
    const element = panel.current;
    if (!visible || !element) return;
    const body = document.body;
    const previous = body.style.paddingBottom;
    const reserve = () => { body.style.paddingBottom = `${element.offsetHeight + 32}px`; };
    reserve();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(reserve);
    observer?.observe(element);
    return () => { observer?.disconnect(); body.style.paddingBottom = previous; };
  }, [visible]);
  if (!measurementEnabled) return null;
  return <>
    <button type="button" className="privacy-preferences-trigger" aria-expanded={visible && choice !== 'pending'} onClick={() => setOpen(!open)}>Ustawienia prywatności</button>
    {visible && <section ref={panel} data-pending={choice === 'pending' || undefined} data-nosnippet="" className="privacy-preferences" aria-labelledby="privacy-preferences-title">
      <h2 id="privacy-preferences-title">Statystyki odwiedzin</h2>
      <p>Za zgodą strona korzysta z Google Analytics, żeby sprawdzić, które podstrony i przyciski są przydatne. Bez reklam i bez danych z formularzy. Decyzję można zmienić w stopce. <a href="/polityka-prywatnosci/#statystyki">Szczegóły</a></p>
      <div className="privacy-preferences-actions">
        <button type="button" className="button-secondary" aria-pressed={choice === 'granted'} onClick={() => { saveConversionChoice('granted'); setOpen(false); }}>Akceptuję</button>
        <button type="button" className="button-secondary" aria-pressed={choice === 'denied'} onClick={() => { saveConversionChoice('denied'); setOpen(false); }}>Odrzucam</button>
      </div>
    </section>}
  </>;
}
