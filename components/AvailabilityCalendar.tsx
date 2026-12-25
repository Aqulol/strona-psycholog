'use client';

import { Icon } from './icons/Icon';
import { useEffect, useMemo, useRef, useState } from 'react';
import { isBookableWithLead } from '../lib/calendar/model.mjs';
import { reserveSlot, watchPublicSlots, type BookingDetails, type CalendarSlot } from '../lib/calendar/client';
import { measure } from '../lib/analytics';
import CalendarBookingForm from './CalendarBookingForm';
import { config } from '../lib/config';
import { bookingServices, type BookingService } from '../lib/calendar/services';

const dayFormatter = new Intl.DateTimeFormat('pl-PL', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Warsaw' });
const monthFormatter = new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric', timeZone: 'Europe/Warsaw' });
const timeFormatter = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' });
const weekdayLabels = ['PN', 'WT', 'ŚR', 'CZ', 'PT', 'SO', 'ND'];
const dateKeyFormatter = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Europe/Warsaw' });
const monthKeyFormatter = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', timeZone: 'Europe/Warsaw' });
const dateKey = (value: string) => dateKeyFormatter.format(new Date(value));
const monthKey = (value: string) => value.slice(0, 7);

// Daty bez strefy liczymy w UTC, żeby strefa czasowa przeglądarki nie przesuwała dnia.
function formatDay(value: string) { return dayFormatter.format(new Date(`${value}T12:00:00Z`)); }
function monthLabel(value: string) { return monthFormatter.format(new Date(`${value}-01T12:00:00Z`)); }
function changeMonth(value: string, delta: number) {
  const [year, month] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1 + delta, 1, 12));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}
function monthDays(value: string) {
  const [year, month] = value.split('-').map(Number);
  const first = new Date(year, month - 1, 1, 12);
  const leading = (first.getDay() + 6) % 7;
  const count = new Date(year, month, 0).getDate();
  return [...Array.from({ length: leading }, () => ''), ...Array.from({ length: count }, (_, index) => `${value}-${String(index + 1).padStart(2, '0')}`)];
}

export default function AvailabilityCalendar({ service = 'konsultacja' }: { service?: BookingService }) {
  const serviceInfo = bookingServices[service];
  const isCall = service === 'rozmowa';
  const [slots, setSlots] = useState<CalendarSlot[]>([]);
  const [month, setMonth] = useState(() => monthKeyFormatter.format(new Date()));
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedSlot, setSelectedSlot] = useState<CalendarSlot | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [bookingError, setBookingError] = useState('');
  const messageRef = useRef<HTMLParagraphElement>(null);
  const firstLoad = useRef(true);
  // Lista terminów nie odświeża się sama, więc zajęty termin usuwamy z niej od razu.
  const removeSlot = (id: string) => setSlots(current => current.filter(slot => slot.id !== id));

  // Formularz znika po rezerwacji: fokus i ekran przechodzą na potwierdzenie.
  useEffect(() => { if (message) messageRef.current?.focus(); }, [message]);

  useEffect(() => {
    setLoading(true);
    try {
      return watchPublicSlots(month, value => {
        const first = firstLoad.current;
        firstLoad.current = false;
        // Pod koniec miesiąca może nie być już nic wolnego: od razu pokazujemy następny.
        if (first && !value.some(slot => isBookableWithLead(slot.start))) { setMonth(changeMonth(month, 1)); return; }
        setSlots(value); setLoading(false); setError('');
      }, problem => { setLoading(false); setError(problem.message || 'Kalendarz jest chwilowo niedostępny.'); });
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
    setSending(true); setBookingError(''); setMessage('');
    try {
      const result = await reserveSlot(selectedSlot, details, service);
      measure(isCall ? 'intro_call_submit' : 'booking_submit',{method:'kalendarz'});
      const when = `${formatDay(dateKey(selectedSlot.start))}, ${timeFormatter.format(new Date(selectedSlot.start))}`;
      const unnotified = result.notified ? '' : ' Powiadomienie do gabinetu nie zostało wysłane, dlatego proszę dodatkowo zadzwonić lub napisać.';
      setMessage((isCall
        ? `Bezpłatna rozmowa zapisana: ${when}. Zadzwonię pod podany numer z numeru ${config.phone}.`
        : `Termin zarezerwowany: ${when}, ${details.place === 'online' ? 'online' : `w gabinecie (${config.address})`}, ${serviceInfo.price}. Strona nie wysyła potwierdzenia e-mailem, więc warto zapisać datę. ${details.place === 'online' ? 'Szczegóły połączenia przekażę przed spotkaniem. ' : ''}Zmiana terminu: ${config.phone}.`) + unnotified);
      removeSlot(selectedSlot.id);
      setSelectedSlot(null);
    } catch (problem) {
      // Formularz zostaje z wpisanymi danymi; zamykamy go tylko, gdy termin zajęła inna osoba.
      const text = problem instanceof Error ? problem.message : 'Nie udało się zarezerwować terminu.';
      if (text.includes('zajęty')) { removeSlot(selectedSlot.id); setSelectedSlot(null); }
      setBookingError(text);
    } finally { setSending(false); }
  }

  const grid = monthDays(month);

  return <section className="availability-calendar" aria-labelledby="calendar-heading">
    <div className="calendar-heading-block"><p className="calendar-kicker">{serviceInfo.label}</p><h2 id="calendar-heading">Wybierz termin</h2><p>{serviceInfo.label} · {serviceInfo.duration}</p></div>
    <div className="calendar-toolbar"><button type="button" className="calendar-month-button" onClick={() => { setMonth(changeMonth(month, -1)); setSelectedSlot(null); }} disabled={month <= monthKeyFormatter.format(new Date())} aria-label="Poprzedni miesiąc"><Icon name="chevron-left" size={20}/></button><h3>{monthLabel(month)}</h3><button type="button" className="calendar-month-button" onClick={() => { setMonth(changeMonth(month, 1)); setSelectedSlot(null); }} aria-label="Następny miesiąc"><Icon name="chevron-right" size={20}/></button></div>
    <div className="calendar-month-grid" role="group" aria-label={`Kalendarz, ${monthLabel(month)}`}>
      {weekdayLabels.map(label => <span className="calendar-weekday" key={label}>{label}</span>)}
      {grid.map((day, index) => { const canBook = day ? availableDays.has(day) : false; const dayNumber = day ? Number(day.slice(-2)) : ''; return day ? <button key={day} type="button" disabled={!canBook} aria-label={`${dayNumber}${canBook ? ', wolne terminy' : ', brak wolnych terminów'}`} className={`calendar-date-cell${selectedOrFirstDay === day ? ' is-selected' : ''}${canBook ? ' has-availability' : ''}`} onClick={() => { setSelectedDay(day); setSelectedSlot(null); }}><strong>{dayNumber}</strong></button> : <span className="calendar-date-cell is-empty" aria-hidden="true" key={`empty-${index}`} />; })}
    </div>
    {!loading && error && <div className="calendar-message" role="alert"><strong>Kalendarz jest chwilowo niedostępny.</strong><p>Termin można umówić przez <a href={config.twojPsychologUrl} rel="noreferrer">TwojPsycholog</a> lub skontaktować się z gabinetem.</p></div>}
    {loading && <p role="status">Ładowanie terminów…</p>}
    {!loading && !error && !availableDays.size && <div className="calendar-message"><strong>Brak wolnych terminów w tym miesiącu.</strong><p>Terminy mogą być w następnym miesiącu. Można też skontaktować się z gabinetem, żeby ustalić termin.</p></div>}
    {!loading && !error && !!selectedOrFirstDay && <>
      <div className="calendar-selected-day"><span>Wybrany dzień</span><strong>{formatDay(selectedOrFirstDay)}</strong></div>
      <div className="calendar-slots" role="group" aria-label="Godziny">
        {daySlots.map(slot => <button key={slot.id} type="button" className="calendar-slot calendar-slot-available" aria-label={`${timeFormatter.format(new Date(slot.start))}, ${serviceInfo.label.toLowerCase()} ${serviceInfo.duration}`} onClick={() => { setSelectedSlot(slot); setMessage(''); setBookingError(''); }}>{timeFormatter.format(new Date(slot.start))}</button>)}
      </div>
    </>}
    {message && <p className="calendar-success" role="status" ref={messageRef} tabIndex={-1}>{message}</p>}
    {selectedSlot && <CalendarBookingForm key={selectedSlot.id} slot={selectedSlot} title={serviceInfo.label} askPlace={!isCall} sending={sending} onSubmit={submit} onCancel={() => setSelectedSlot(null)} />}
    {bookingError && <p className="calendar-message" role="alert">{bookingError}</p>}
  </section>;
}
