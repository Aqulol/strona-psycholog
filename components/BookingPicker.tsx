'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import { bookingServices, type BookingService } from '../lib/calendar/services';
import { Icon } from './icons/Icon';

type CalendarProps = { service: BookingService };
type Phase = 'closed' | 'opening' | 'open';
let calendarModule: Promise<{ default: ComponentType<CalendarProps> }> | undefined;
// Kalendarz (Firebase) pobiera się dopiero po wyborze rodzaju spotkania; najechanie tylko go uprzedza.
const loadCalendar = () => (calendarModule ??= import('./AvailabilityCalendar').catch(error => { calendarModule = undefined; throw error; }));
const order: BookingService[] = ['konsultacja', 'rozmowa'];
const doorMs = 750;
const icons = { konsultacja: 'calendar', rozmowa: 'phone' } as const;
const ids = { konsultacja: 'konsultacja', rozmowa: 'bezplatna-rozmowa' } as const;

export default function BookingPicker() {
  const [service, setService] = useState<BookingService | null>(null);
  const [phase, setPhase] = useState<Phase>('closed');
  const [Calendar, setCalendar] = useState<ComponentType<CalendarProps> | null>(null);
  const [failed, setFailed] = useState(false);
  const tabs = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  function choose(next: BookingService, animate = false) {
    setService(next);
    setFailed(false);
    loadCalendar().then(module => setCalendar(() => module.default)).catch(() => setFailed(true));
    setPhase(current => {
      if (current !== 'closed') return current;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!animate || reduced) return 'open';
      // Drzwi otwierają się na kalendarz; potem z góry wjeżdżają dwa przełączniki.
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        setPhase('open');
        requestAnimationFrame(() => tabs.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({ preventScroll: true }));
      }, doorMs);
      return 'opening';
    });
  }

  useEffect(() => {
    // Link #bezplatna-rozmowa lub #konsultacja (z tej lub innej strony) od razu otwiera właściwy kalendarz.
    const fromHash = () => {
      const next = ({ '#bezplatna-rozmowa': 'rozmowa', '#konsultacja': 'konsultacja' } as Record<string, BookingService>)[window.location.hash];
      if (next) choose(next);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => { window.removeEventListener('hashchange', fromHash); window.clearTimeout(timer.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div className="booking-picker" data-phase={phase}>
    {phase !== 'closed' && <div ref={tabs} className="booking-choices" role="group" aria-label="Rodzaj spotkania">
      {order.map(key => { const item = bookingServices[key]; return <button key={key} id={phase === 'open' ? ids[key] : undefined} type="button" className="booking-choice" aria-pressed={service === key} tabIndex={phase === 'open' ? undefined : -1} onClick={() => choose(key)}>
        <Icon name={icons[key]} size={22} className="booking-choice-icon"/>
        <span className="booking-choice-text"><strong>{item.label}</strong><small>{item.duration} · {item.price}</small></span>
      </button>; })}
    </div>}

    {phase !== 'open' && <div className="booking-doors" role="group" aria-label="Rodzaj spotkania">
      {order.map(key => { const item = bookingServices[key]; return <button key={key} id={phase === 'closed' ? ids[key] : undefined} type="button" className={`booking-door booking-door-${key}`} aria-pressed={service === key} disabled={phase === 'opening'} onPointerEnter={() => void loadCalendar().catch(() => undefined)} onClick={() => choose(key, true)}>
        <span className="booking-door-badge"><Icon name={icons[key]} size={34}/></span>
        <strong>{item.label}</strong>
        <span className="booking-door-meta">{item.duration} · {item.price}</span>
        <span className="booking-door-place">{item.place}</span>
        <span className="booking-door-open" aria-hidden="true"><Icon name="calendar" size={18}/><Icon name="arrow-right" size={18}/></span>
        <span className="booking-door-handle" aria-hidden="true"/>
      </button>; })}
    </div>}

    {service && failed && <p className="calendar-message" role="alert">Nie udało się wczytać kalendarza. Proszę odświeżyć stronę lub zadzwonić.</p>}
    {service && !failed && (Calendar ? <Calendar service={service}/> : <p className="booking-picker-note" role="status">Ładowanie kalendarza…</p>)}
  </div>;
}
