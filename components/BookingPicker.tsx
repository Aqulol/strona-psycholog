'use client';

import { useEffect, useState, type ComponentType } from 'react';
import { bookingServices, type BookingService } from '../lib/calendar/services';
import { Icon } from './icons/Icon';

type CalendarProps = { service: BookingService };
let calendarModule: Promise<{ default: ComponentType<CalendarProps> }> | undefined;
// Kalendarz (Firebase) pobiera się dopiero po wyborze rodzaju spotkania; najechanie tylko go uprzedza.
const loadCalendar = () => (calendarModule ??= import('./AvailabilityCalendar').catch(error => { calendarModule = undefined; throw error; }));
const order: BookingService[] = ['konsultacja', 'rozmowa'];

export default function BookingPicker() {
  const [service, setService] = useState<BookingService | null>(null);
  const [Calendar, setCalendar] = useState<ComponentType<CalendarProps> | null>(null);
  const [failed, setFailed] = useState(false);

  function choose(next: BookingService) {
    setService(next);
    setFailed(false);
    loadCalendar().then(module => setCalendar(() => module.default)).catch(() => setFailed(true));
  }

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

  return <div className={service ? 'booking-picker is-compact' : 'booking-picker'}>
    <div className="booking-choices" role="group" aria-label="Rodzaj spotkania">
      {order.map(key => { const item = bookingServices[key]; return <button key={key} id={key === 'rozmowa' ? 'bezplatna-rozmowa' : 'konsultacja'} type="button" className="booking-choice" aria-pressed={service === key} onPointerEnter={() => void loadCalendar().catch(() => undefined)} onClick={() => choose(key)}>
        <strong><Icon name={key === 'rozmowa' ? 'phone' : 'calendar'} size={18} className="booking-choice-icon"/>{item.label}</strong>
        <span className="booking-choice-meta">{item.duration} · {item.price}</span>
        <span>{item.place}</span>
        <span className="booking-choice-action" aria-hidden="true"><Icon name="calendar" size={18}/><Icon name="chevron-down" size={18}/></span>
      </button>; })}
    </div>
    {!service && <p className="booking-picker-note">Kalendarz z wolnymi terminami otworzy się po wybraniu rodzaju spotkania.</p>}
    {service && failed && <p className="calendar-message" role="alert">Nie udało się wczytać kalendarza. Proszę odświeżyć stronę lub zadzwonić.</p>}
    {service && !failed && (Calendar ? <Calendar service={service}/> : <p className="booking-picker-note" role="status">Ładowanie kalendarza…</p>)}
  </div>;
}
