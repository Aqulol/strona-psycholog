'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import { bookingServices, type BookingService } from '../lib/calendar/services';
import { Icon } from './icons/Icon';

type CalendarProps = { service: BookingService };
type Phase = 'closed' | 'opening' | 'open';
let calendarModule: Promise<{ default: ComponentType<CalendarProps> }> | undefined;
// Kalendarz (Firebase) pobiera się dopiero po wyborze rodzaju spotkania; najechanie tylko go uprzedza.
const loadCalendar = () => (calendarModule ??= import('./AvailabilityCalendar').catch(error => { calendarModule = undefined; throw error; }));
const preload = () => void loadCalendar().catch(() => undefined);
const order: BookingService[] = ['konsultacja', 'rozmowa'];
const icon = (key: BookingService) => key === 'rozmowa' ? 'phone' : 'calendar';
const anchor = (key: BookingService) => key === 'rozmowa' ? 'bezplatna-rozmowa' : 'konsultacja';
// Czas wygaszania kafelków wyboru (musi zgadzać się z animacją w app/motion.css).
const DOOR_MS = 140;

export default function BookingPicker() {
  const [service, setService] = useState<BookingService | null>(null);
  const [phase, setPhase] = useState<Phase>('closed');
  const [Calendar, setCalendar] = useState<ComponentType<CalendarProps> | null>(null);
  const [failed, setFailed] = useState(false);
  const switchRefs = useRef<Partial<Record<BookingService, HTMLButtonElement | null>>>({});

  function choose(next: BookingService, animate = false) {
    setService(next);
    setFailed(false);
    loadCalendar().then(module => setCalendar(() => module.default)).catch(() => setFailed(true));
    setPhase(current => {
      if (current !== 'closed') return current;
      const still = !animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (still) return 'open';
      window.setTimeout(() => setPhase('open'), DOOR_MS);
      return 'opening';
    });
  }

  useEffect(() => {
    // Po zniknięciu kafelków fokus przechodzi na wybrany przełącznik (kafelki znikają z DOM).
    if (phase === 'open' && service && document.activeElement === document.body) switchRefs.current[service]?.focus({ preventScroll: true });
  }, [phase, service]);

  useEffect(() => {
    // Link #bezplatna-rozmowa lub #konsultacja (z tej lub innej strony) od razu otwiera właściwy kalendarz.
    const fromHash = () => {
      const next = ({ '#bezplatna-rozmowa': 'rozmowa', '#konsultacja': 'konsultacja' } as Record<string, BookingService>)[window.location.hash];
      if (next) choose(next);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div className="booking-picker" data-phase={phase}>
    <div className="booking-choices" role="group" aria-label="Rodzaj spotkania" aria-hidden={phase === 'closed' || undefined}>
      {order.map(key => { const item = bookingServices[key]; return <button key={key} ref={node => { switchRefs.current[key] = node; }} id={anchor(key)} type="button" className="booking-choice" tabIndex={phase === 'closed' ? -1 : undefined} aria-pressed={service === key} onClick={() => choose(key)}>
        <Icon name={icon(key)} size={22} className="booking-choice-icon"/>
        <span className="booking-choice-text"><strong>{item.label}</strong><small>{item.duration} · {item.price}</small></span>
      </button>; })}
    </div>
    <div className="booking-stage">
      {service && failed && <p className="calendar-message" role="alert">Nie udało się wczytać kalendarza. Proszę odświeżyć stronę lub zadzwonić.</p>}
      {service && !failed && (Calendar ? <Calendar service={service}/> : <p className="booking-picker-note" role="status">Ładowanie kalendarza…</p>)}
    </div>
    {phase !== 'open' && <div className="booking-doors" role="group" aria-label="Wybierz rodzaj spotkania">
      {order.map((key, index) => { const item = bookingServices[key]; return <button key={key} type="button" className={`booking-door booking-door-${index ? 'right' : 'left'}`} disabled={phase === 'opening'} onPointerEnter={preload} onFocus={preload} onClick={() => choose(key, true)}>
        <Icon name={icon(key)} size={44} className="booking-door-icon"/>
        <strong>{item.label}</strong>
        <span className="booking-door-meta">{item.duration} · {item.price}</span>
        <span className="booking-door-place">{item.place}</span>
        <span className="booking-door-action">Pokaż wolne terminy</span>
      </button>; })}
    </div>}
  </div>;
}
