'use client';

import {useEffect, useState, useSyncExternalStore} from 'react';

import {readConversionChoice, subscribeConversionChoice, saveConversionChoice} from '../lib/conversions';
import {measurementEnabled} from '../lib/analytics';

// Jeden wybór dla statystyk. Panel pokazuje się przy pierwszej wizycie i po kliknięciu w stopce.
// Na serwerze stan jest nieznany, więc panel pojawia się dopiero w przeglądarce (bez mignięcia dla osób, które już wybrały).
export default function PrivacyPreferences() {
  const choice = useSyncExternalStore(subscribeConversionChoice, readConversionChoice, () => 'pending' as const);
  const [open, setOpen] = useState(false);
  useEffect(() => { if (choice !== null && choice !== 'pending') setOpen(false); }, [choice]);
  if (!measurementEnabled) return null;
  const visible = choice === null || open;
  return <>
    <button type="button" className="privacy-preferences-trigger" aria-expanded={visible} onClick={() => setOpen(!open)}>Ustawienia prywatności</button>
    {visible && <section className="privacy-preferences" aria-labelledby="privacy-preferences-title">
      <h2 id="privacy-preferences-title">Statystyki odwiedzin</h2>
      <p>Za zgodą strona korzysta z Google Analytics, żeby sprawdzić, które podstrony i przyciski są przydatne. Bez reklam i bez danych z formularzy. Decyzję można zmienić w stopce. <a href="/polityka-prywatnosci/#statystyki">Szczegóły</a></p>
      <div className="privacy-preferences-actions">
        <button type="button" className="button-secondary" aria-pressed={choice === 'granted'} onClick={() => saveConversionChoice('granted')}>Akceptuję</button>
        <button type="button" className="button-secondary" aria-pressed={choice === 'denied'} onClick={() => saveConversionChoice('denied')}>Odrzucam</button>
      </div>
    </section>}
  </>;
}
