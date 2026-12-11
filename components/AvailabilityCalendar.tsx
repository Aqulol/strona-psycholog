'use client';

import { Icon } from './icons/Icon';
import { useEffect, useMemo, useState } from 'react';
import { isBookableWithLead } from '../lib/calendar/model.mjs';
import { reserveSlot, watchPublicSlots, type BookingDetails, type CalendarSlot } from '../lib/calendar/client';
import { measure } from '../lib/analytics';
import CalendarBookingForm from './CalendarBookingForm';

const dayFormatter = new Intl.DateTimeFormat('pl-PL', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Warsaw' });
const monthFormatter = new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric', timeZone: 'Europe/Warsaw' });
const timeFormatter = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' });
const weekdayLabels = ['PN', 'WT', 'ŚR', 'CZ', 'PT', 'SO', 'ND'];
const pluralRules = new Intl.PluralRules('pl-PL');
/** 1 wolny, 2–4 wolne, 5+ wolnych (polska odmiana). */
function freeLabel(count: number) { const form = pluralRules.select(count); return `${count} ${form === 'one' ? 'wolny' : form === 'few' ? 'wolne' : 'wolnych'}`; }
const dateKeyFormatter = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Europe/Warsaw' });
const monthKeyFormatter = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', timeZone: 'Europe/Warsaw' });
const dateKey = (value: string) => dateKeyFormatter.format(new Date(value));
const monthKey = (value: string) => value.slice(0, 7);

function formatDay(value: string) { return dayFormatter.format(new Date(`${value}T12:00:00`)); }
function monthLabel(value: string) { return monthFormatter.format(new Date(`${value}-01T12:00:00`)); }
function changeMonth(value: string, delta: number) {
  const date = new Date(`${value}-01T12:00:00`);
  date.setMonth(date.getMonth() + delta);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}
function monthDays(value: string) {
  const [year, month] = value.split('-').map(Number);
  const first = new Date(year, month - 1, 1, 12);
  const leading = (first.getDay() + 6) % 7;
  const count = new Date(year, month, 0).getDate();
  return [...Array.from({ length: leading }, () => ''), ...Array.from({ length: count }, (_, index) => `${value}-${String(index + 1).padStart(2, '0')}`)];
}

export default function AvailabilityCalendar() {
  const [slots, setSlots] = useState<CalendarSlot[]>([]);
  const [month, setMonth] = useState(() => monthKeyFormatter.format(new Date()));
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedSlot, setSelectedSlot] = useState<CalendarSlot | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    try {
      return watchPublicSlots(month, value => { setSlots(value); setLoading(false); setError(''); }, problem => { setLoading(false); setError(problem.message); });
    } catch (problem) {
      setLoading(false);
      setError(problem instanceof Error ? problem.message : 'Kalendarz jest chwilowo niedostępny.');
      return undefined;
    }
  }, [month]);

  const monthSlots = useMemo(() => slots.filter(slot => monthKey(dateKey(slot.start)) === month), [slots, month]);
  const slotsByDay = useMemo(() => {
    const grouped = new Map<string, CalendarSlot[]>();
    monthSlots.forEach(slot => {
      const day = dateKey(slot.start);
      const daySlots = grouped.get(day);
      if (daySlots) daySlots.push(slot);
      else grouped.set(day, [slot]);
    });
    grouped.forEach(daySlots => daySlots.sort((left, right) => left.start.localeCompare(right.start)));
    return grouped;
  }, [monthSlots]);
  const availableDays = useMemo(() => new Set([...slotsByDay.entries()]
    .filter(([, daySlots]) => daySlots.some(slot => slot.status === 'available' && isBookableWithLead(slot.start)))
    .map(([day]) => day)), [slotsByDay]);
  const selectedOrFirstDay = selectedDay && availableDays.has(selectedDay) ? selectedDay : [...availableDays][0] ?? '';
  const daySlots = (slotsByDay.get(selectedOrFirstDay) ?? []).filter(slot => slot.status === 'available' && isBookableWithLead(slot.start));

  useEffect(() => {
    if (selectedOrFirstDay && selectedOrFirstDay !== selectedDay) setSelectedDay(selectedOrFirstDay);
  }, [selectedDay, selectedOrFirstDay]);

  async function submit(details: BookingDetails) {
    if (!selectedSlot) return;
    setSending(true); setError(''); setMessage('');
    try {
      const result = await reserveSlot(selectedSlot, details);
      measure('booking_submit',{method:'kalendarz'});
      setMessage(result.notified ? 'Termin został zapisany. Gabinet otrzymał zgłoszenie i potwierdzi szczegóły kontaktu.' : 'Termin został zapisany w kalendarzu. Skontaktuj się z gabinetem, jeśli nie otrzymasz potwierdzenia.');
      setSelectedSlot(null);
    } catch (problem) {
      setSelectedSlot(null);
      setError(problem instanceof Error ? problem.message : 'Nie udało się zarezerwować terminu.');
    } finally { setSending(false); }
  }

  const grid = monthDays(month);

  return <section className="availability-calendar" aria-labelledby="calendar-heading">
    <div className="calendar-heading-block"><p className="calendar-kicker">Umów konsultację</p><h2 id="calendar-heading">Wybierz termin</h2><p>Konsultacja psychologiczna · 50 minut</p></div>
    <div className="calendar-toolbar"><button type="button" className="calendar-month-button" onClick={() => { setMonth(changeMonth(month, -1)); setSelectedSlot(null); }} aria-label="Poprzedni miesiąc"><Icon name="chevron-left" size={20}/></button><h3>{monthLabel(month)}</h3><button type="button" className="calendar-month-button" onClick={() => { setMonth(changeMonth(month, 1)); setSelectedSlot(null); }} aria-label="Następny miesiąc"><Icon name="chevron-right" size={20}/></button></div>
    <div className="calendar-month-grid" aria-label={`Kalendarz — ${monthLabel(month)}`}>
      {weekdayLabels.map(label => <span className="calendar-weekday" key={label}>{label}</span>)}
      {grid.map((day, index) => { const daySlotsForCell = day ? slotsByDay.get(day) ?? [] : []; const canBook = day ? availableDays.has(day) : false; const dayNumber = day ? Number(day.slice(-2)) : ''; const availableCount = daySlotsForCell.filter(slot => slot.status === 'available' && isBookableWithLead(slot.start)).length; return day ? <button key={day} type="button" disabled={!canBook} aria-label={`${dayNumber}${canBook ? `, ${freeLabel(availableCount)}` : ', brak dostępnych terminów'}`} className={`calendar-date-cell${selectedOrFirstDay === day ? ' is-selected' : ''}${canBook ? ' has-availability' : ''}`} onClick={() => { setSelectedDay(day); setSelectedSlot(null); }}><strong>{dayNumber}</strong><small>{canBook ? freeLabel(availableCount) : '—'}</small></button> : <span className="calendar-date-cell is-empty" aria-hidden="true" key={`empty-${index}`} />; })}
    </div>
    {!loading && error && <div className="calendar-message" role="alert"><strong>Kalendarz nie jest jeszcze aktywny.</strong><p>{error} Konsultację można umówić przez <a href="https://twojpsycholog.pl/profil-psychologa/grzegorz-plebaniak-11609" rel="noreferrer">TwojPsycholog</a> lub skontaktować się z gabinetem.</p></div>}
    {loading && <p role="status">Ładowanie terminów…</p>}
    {!loading && !error && !availableDays.size && <div className="calendar-message"><strong>Brak wolnych terminów w tym miesiącu.</strong><p>Terminy mogą być w następnym miesiącu. Można też skontaktować się z gabinetem, żeby ustalić termin.</p></div>}
    {!loading && !error && !!selectedOrFirstDay && <>
      <div className="calendar-selected-day"><span>Wybrany dzień</span><strong>{formatDay(selectedOrFirstDay)}</strong></div>
      <div className="calendar-slots" aria-label="Godziny">
        {daySlots.map(slot => <button key={slot.id} type="button" className="calendar-slot calendar-slot-available" onClick={() => { setSelectedSlot(slot); setMessage(''); }}><span>{timeFormatter.format(new Date(slot.start))}–{timeFormatter.format(new Date(slot.end))}</span><small>Wolny termin</small></button>)}
      </div>
    </>}
    {message && <p className="calendar-success" role="status">{message}</p>}
    {selectedSlot && <CalendarBookingForm key={selectedSlot.id} slot={selectedSlot} sending={sending} onSubmit={submit} onCancel={() => setSelectedSlot(null)} />}
  </section>;
}
