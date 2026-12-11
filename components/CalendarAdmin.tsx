'use client';

import { Icon } from './icons/Icon';
import { useEffect, useMemo, useRef, useState } from 'react';
import { blockSlots, isAdmin, logOut, purgeExpiredBookings, setDailyAvailability, setSlotStatus, signInAdmin, syncPublicAvailability, watchAdminSlots, watchAuth, watchBookings, type BlockProgress, type CalendarBooking, type CalendarSlot, type PublicSyncProgress, type SlotStatus } from '../lib/calendar/client';
import { matchesWeekInterval } from '../lib/calendar/model.mjs';
import { isPlannedBlockedDate } from '../lib/calendar/planned-blocks.mjs';

const dateFormatter = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Warsaw' });
const fullDateFormatter = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'full', timeZone: 'Europe/Warsaw' });
const TIME_OPTIONS = Array.from({ length: 24 }, (_, hour) => `${String(hour).padStart(2, '0')}:00`);
const WEEKDAYS = ['PN', 'WT', 'ŚR', 'CZ', 'PT', 'SO', 'ND'];
const dateKeyFormatter = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Europe/Warsaw' });
const timeKeyFormatter = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/Warsaw' });
const dateKey = (value: string) => dateKeyFormatter.format(new Date(value));
const timeKey = (value: string) => timeKeyFormatter.format(new Date(value));
function localDateValue(date: Date) { const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000); return local.toISOString().slice(0, 10); }
function monthValue(date: Date) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`; }
function monthTitle(value: string) { return new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric' }).format(new Date(`${value}-01T12:00:00`)); }
function shiftMonth(value: string, delta: number) { const date = new Date(`${value}-01T12:00:00`); date.setMonth(date.getMonth() + delta); return monthValue(date); }
function monthGridDays(value: string) { const [year, month] = value.split('-').map(Number); const first = new Date(year, month - 1, 1, 12); const leading = (first.getDay() + 6) % 7; const count = new Date(year, month, 0).getDate(); return [...Array.from({ length: leading }, () => ''), ...Array.from({ length: count }, (_, index) => `${value}-${String(index + 1).padStart(2, '0')}`)]; }
function futureDate(days: number) { const date = new Date(); date.setDate(date.getDate() + days); return localDateValue(date); }
function dayOfWeek(value: string) { return (new Date(`${value}T12:00:00`).getDay() + 6) % 7; }
function yearKey(value?: string) {
  if (!value) return 'Bez daty';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Bez daty' : new Intl.DateTimeFormat('pl-PL', { year: 'numeric', timeZone: 'Europe/Warsaw' }).format(date);
}
function groupByYear<T>(items: T[], getDate: (item: T) => string | undefined) {
  const grouped = new Map<string, T[]>();
  items.forEach(item => {
    const year = yearKey(getDate(item));
    grouped.set(year, [...(grouped.get(year) ?? []), item]);
  });
  return [...grouped.entries()]
    .sort(([left], [right]) => right === 'Bez daty' ? -1 : left === 'Bez daty' ? 1 : Number(right) - Number(left))
    .map(([year, values]) => ({
      year,
      items: values.sort((left, right) => (getDate(left) ?? '').localeCompare(getDate(right) ?? '')),
    }));
}

export default function CalendarAdmin() {
  const [user, setUser] = useState<import('firebase/auth').User | null>(null);
  const [slots, setSlots] = useState<CalendarSlot[]>([]);
  const [bookings, setBookings] = useState<CalendarBooking[]>([]);
  const [month, setMonth] = useState(() => monthValue(new Date()));
  const [date, setDate] = useState(() => localDateValue(new Date()));
  const [time, setTime] = useState('10:00');
  const [blockFrom, setBlockFrom] = useState(() => localDateValue(new Date()));
  const [blockTo, setBlockTo] = useState(() => futureDate(364));
  const [blockStart, setBlockStart] = useState('10:00');
  const [blockEnd, setBlockEnd] = useState('15:00');
  const [weekdays, setWeekdays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [blockInterval, setBlockInterval] = useState(1);
  const [blockPicking, setBlockPicking] = useState<'from' | 'to'>('from');
  const [blockPickerMonth, setBlockPickerMonth] = useState(() => monthValue(new Date()));
  const [plannedBlocking, setPlannedBlocking] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const [blocking, setBlocking] = useState(false);
  const [blockProgress, setBlockProgress] = useState<BlockProgress | null>(null);
  const [publicSyncing, setPublicSyncing] = useState(false);
  const [publicSyncProgress, setPublicSyncProgress] = useState<PublicSyncProgress | null>(null);
  const [exceptionsOpen, setExceptionsOpen] = useState(false);
  const [bookingsOpen, setBookingsOpen] = useState(false);
  const dailyRuleInitialized = useRef(false);
  const blockingRef = useRef(false);
  const [slotsRefresh, setSlotsRefresh] = useState(0);

  const minimumDate = localDateValue(new Date());

  useEffect(() => {
    try {
      const unsubscribeAuth = watchAuth(next => { setUser(next); setLoading(false); }, problem => { setLoading(false); setError(problem.message); });
      return () => unsubscribeAuth();
    } catch (problem) {
      setLoading(false); setError(problem instanceof Error ? problem.message : 'Panel jest chwilowo niedostępny.');
      return undefined;
    }
  }, []);

  useEffect(() => {
    if (!isAdmin(user)) return undefined;
    try {
      return watchAdminSlots(next => { if (!blockingRef.current) setSlots(next); }, problem => setError(problem.message), () => !blockingRef.current);
    }
    catch (problem) { setError(problem instanceof Error ? problem.message : 'Nie udało się pobrać terminów.'); return undefined; }
  }, [user, slotsRefresh]);

  useEffect(() => {
    if (!isAdmin(user)) return undefined;
    try { return watchBookings(setBookings, problem => setError(problem.message)); }
    catch (problem) { setError(problem instanceof Error ? problem.message : 'Nie udało się pobrać rezerwacji.'); return undefined; }
  }, [user]);

  useEffect(() => {
    if (!isAdmin(user)) return;
    void purgeExpiredBookings().catch(problem => setError(problem instanceof Error ? `Nie udało się usunąć starych rezerwacji: ${problem.message}` : 'Nie udało się usunąć starych rezerwacji.'));
  }, [user]);

  useEffect(() => {
    if (!isAdmin(user) || dailyRuleInitialized.current) return;
    dailyRuleInitialized.current = true;
    setPublicSyncing(true);
    void setDailyAvailability(true)
      .then(() => syncPublicAvailability(progress => setPublicSyncProgress(progress)))
      .then(result => setNotice(result.skipped ? 'Publiczna dostępność jest aktualna.' : `Zsynchronizowano wolne terminy dla pacjentów (${result.written}).`))
      .catch(problem => setError(problem instanceof Error ? problem.message : 'Nie udało się zsynchronizować dostępności.'))
      .finally(() => setPublicSyncing(false));
  }, [user]);

  const monthSlots = useMemo(() => slots.filter(slot => dateKey(slot.start).slice(0, 7) === month), [slots, month]);
  const monthSlotsByDay = useMemo(() => {
    const grouped = new Map<string, CalendarSlot[]>();
    monthSlots.forEach(slot => {
      const key = dateKey(slot.start);
      grouped.set(key, [...(grouped.get(key) ?? []), slot]);
    });
    return grouped;
  }, [monthSlots]);
  const selectedDaySlots = useMemo(() => slots.filter(slot => dateKey(slot.start) === date).sort((left, right) => left.start.localeCompare(right.start)), [slots, date]);
  const selectedSlot = selectedDaySlots.find(slot => timeKey(slot.start) === time);
  const exceptionSlots = useMemo(() => slots.filter(slot => !slot.virtual), [slots]);
  const slotsById = useMemo(() => new Map(slots.map(slot => [slot.id, slot])), [slots]);
  const exceptionGroups = useMemo(() => groupByYear(exceptionSlots, slot => slot.start), [exceptionSlots]);
  const bookingGroups = useMemo(() => groupByYear(bookings, booking => slotsById.get(booking.slotId)?.start ?? booking.createdAt), [bookings, slotsById]);
  const gridDays = monthGridDays(month);
  const slotMetadata = useMemo(() => slots.map(slot => ({ slot, date: dateKey(slot.start), time: timeKey(slot.start), weekday: dayOfWeek(dateKey(slot.start)) })), [slots]);
  const blockCandidates = useMemo(() => slotMetadata.filter(item => item.slot.status === 'available' && item.date >= blockFrom && item.date <= blockTo && matchesWeekInterval(item.date, blockFrom, blockInterval) && weekdays.includes(item.weekday) && item.time >= blockStart && item.time < blockEnd).map(item => item.slot), [slotMetadata, blockFrom, blockTo, blockStart, blockEnd, weekdays, blockInterval]);
  const plannedWeekendCandidates = useMemo(() => slots.filter(slot => slot.status === 'available' && isPlannedBlockedDate(dateKey(slot.start))), [slots]);
  const blockPickerDays = monthGridDays(blockPickerMonth);

  function selectBlockDate(day: string) {
    if (day < minimumDate) return;
    if (blockPicking === 'from') {
      setBlockFrom(day);
      if (blockTo < day) setBlockTo(day);
      setBlockPicking('to');
      return;
    }
    if (day < blockFrom) {
      setBlockTo(blockFrom);
      setBlockFrom(day);
    } else setBlockTo(day);
    setBlockPicking('from');
  }

  async function login() {
    setError('');
    try { await signInAdmin(); setNotice('Zalogowano.'); }
    catch (problem) { setError(problem instanceof Error ? problem.message : 'Logowanie nie powiodło się.'); }
  }

  async function blockRange(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setNotice('');
    if (blockingRef.current) return;
    if (blockFrom > blockTo) { setError('Data końcowa musi być późniejsza niż początkowa.'); return; }
    if (blockStart >= blockEnd) { setError('Godzina końcowa musi być późniejsza niż początkowa.'); return; }
    if (!weekdays.length) { setError('Wybierz przynajmniej jeden dzień tygodnia.'); return; }
    if (!blockCandidates.length) { setError('Nie znaleziono wolnych terminów w wybranym zakresie.'); return; }
    blockingRef.current = true;
    setBlocking(true);
    setBlockProgress({ completed: 0, total: blockCandidates.length, blocked: 0, skipped: 0 });
    try {
      const result = await blockSlots(blockCandidates, setBlockProgress);
      setNotice(`Zablokowano ${result.blocked} terminów${result.skipped ? `; pominięto ${result.skipped} już zajętych` : ''}.`);
    } catch (problem) { setError(problem instanceof Error ? problem.message : 'Nie udało się zablokować terminów.'); }
    finally { blockingRef.current = false; setBlocking(false); setSlotsRefresh(value => value + 1); }
  }

  async function blockPlannedWeekends() {
    setError(''); setNotice('');
    if (blockingRef.current) return;
    if (!plannedWeekendCandidates.length) { setNotice('Wskazane weekendy są już zablokowane albo nie mają wolnych terminów.'); return; }
    blockingRef.current = true;
    setPlannedBlocking(true);
    setBlockProgress({ completed: 0, total: plannedWeekendCandidates.length, blocked: 0, skipped: 0 });
    try {
      const result = await blockSlots(plannedWeekendCandidates, setBlockProgress);
      setNotice(`Zablokowano wskazane weekendy: ${result.blocked} terminów${result.skipped ? `; pominięto ${result.skipped} już zajętych` : ''}.`);
    } catch (problem) { setError(problem instanceof Error ? problem.message : 'Nie udało się zablokować wskazanych weekendów.'); }
    finally { blockingRef.current = false; setPlannedBlocking(false); setSlotsRefresh(value => value + 1); }
  }

  async function changeStatus(slot: CalendarSlot, status: SlotStatus) {
    setError(''); setNotice('');
    try { await setSlotStatus(slot, status); setNotice(status === 'blocked' ? 'Termin został zablokowany.' : 'Termin jest ponownie dostępny.'); }
    catch (problem) { setError(problem instanceof Error ? problem.message : 'Nie udało się zmienić statusu.'); }
  }

  if (loading) return <p role="status">Ładowanie panelu…</p>;
  if (!user || !isAdmin(user)) return <div className="calendar-admin-login"><p>Zarządzanie terminami jest dostępne tylko dla właściciela gabinetu.</p><button className="booking" type="button" onClick={login}>Zaloguj się kontem Google</button>{error && <p role="alert">{error}</p>}</div>;

  return <div className="calendar-admin">
    <div className="calendar-admin-head"><p>Zalogowano jako {user.email}</p><button type="button" className="button-secondary" onClick={() => void logOut()}>Wyloguj</button></div>
    {publicSyncing && publicSyncProgress && <div className="calendar-admin-progress calendar-admin-public-sync" role="status" aria-live="polite"><div className="calendar-admin-progress-head"><strong>Synchronizuję wolne terminy dla pacjentów…</strong><span>{publicSyncProgress.total ? Math.round(publicSyncProgress.completed / publicSyncProgress.total * 100) : 0}%</span></div><progress max={publicSyncProgress.total || 1} value={publicSyncProgress.completed} aria-label="Postęp synchronizacji wolnych terminów" /><p>Przetworzono {publicSyncProgress.completed} z {publicSyncProgress.total} wpisów.</p></div>}
    <section className="calendar-admin-browser" aria-labelledby="admin-calendar-heading">
      <div className="calendar-admin-calendar-toolbar"><button type="button" className="calendar-month-button" onClick={() => setMonth(shiftMonth(month, -1))} aria-label="Poprzedni miesiąc"><Icon name="chevron-left" size={20}/></button><h2 id="admin-calendar-heading">{monthTitle(month)}</h2><button type="button" className="calendar-month-button" onClick={() => setMonth(shiftMonth(month, 1))} aria-label="Następny miesiąc"><Icon name="chevron-right" size={20}/></button></div>
      <div className="calendar-admin-month-grid" role="group" aria-label={`Terminy — ${monthTitle(month)}`}>{WEEKDAYS.map(label => <span className="calendar-weekday" key={label}>{label}</span>)}{gridDays.map((day, index) => { const daySlots = day ? monthSlotsByDay.get(day) ?? [] : []; const count = daySlots.filter(slot => slot.status === 'available').length; return day ? <button type="button" key={day} aria-label={`Dzień ${Number(day.slice(-2))}${count ? `, ${count} wolnych` : daySlots.length ? ', wyjątek' : ', brak terminów'}`} className={`calendar-admin-day${date === day ? ' is-selected' : ''}${count ? ' has-availability' : ''}`} onClick={() => { setDate(day); setTime(daySlots[0] ? timeKey(daySlots[0].start) : '10:00'); }}><strong>{Number(day.slice(-2))}</strong><small>{count ? `${count} wolnych` : daySlots.length ? 'wyjątek' : '—'}</small></button> : <span className="calendar-admin-day is-empty" aria-hidden="true" key={`admin-empty-${index}`} />; })}</div>
      <div className="calendar-admin-day-panel"><p className="calendar-admin-kicker">Wybrany dzień</p><h3>{fullDateFormatter.format(new Date(`${date}T12:00:00`))}</h3><div className="calendar-admin-hour-grid" role="group" aria-label="Godziny wybranego dnia">{selectedDaySlots.length ? selectedDaySlots.map(slot => { const slotTime = timeKey(slot.start); return <button type="button" key={slot.id} className={`calendar-admin-hour calendar-admin-hour-${slot.status}${time === slotTime ? ' is-selected' : ''}`} onClick={() => setTime(slotTime)}><strong>{slotTime}</strong><small>{slot.status === 'available' ? 'Wolny' : slot.status === 'booked' ? 'Zajęty' : 'Zablokowany'}</small></button>; }) : <p>Brak terminów w tym dniu.</p>}</div>{selectedSlot && <div className="calendar-admin-direct-actions"><span>Wybrano {time}.</span>{selectedSlot.status === 'available' && <button type="button" onClick={() => void changeStatus(selectedSlot, 'blocked')}>Zablokuj wybrany termin</button>}{selectedSlot.status === 'blocked' && <button type="button" onClick={() => void changeStatus(selectedSlot, 'available')}>Udostępnij wybrany termin</button>}{selectedSlot.status === 'booked' && <span className="calendar-admin-booked-note">Rezerwacja blokuje ten termin.</span>}</div>}</div>
    </section>
    <form className="calendar-admin-block-form" onSubmit={blockRange}><div className="calendar-admin-form-title"><p className="calendar-admin-kicker">Masowa blokada</p><h2>Zablokuj wiele terminów</h2><p className="calendar-admin-hint">Wybierz zakres dat, godziny, rytm i dni tygodnia. Wszystkie pasujące sesje zostaną zablokowane jednocześnie.</p></div><div className="calendar-admin-range-picker" role="group" aria-label="Wybór zakresu dat"><div className="calendar-admin-range-picker-head"><strong>Zakres dat</strong><span>Najpierw wybierz {blockPicking === 'from' ? 'początek' : 'koniec'}</span></div><div className="calendar-admin-range-summary"><button type="button" className={blockPicking === 'from' ? 'is-active' : ''} onClick={() => setBlockPicking('from')}><span>Początek</span><strong>{blockFrom}</strong></button><button type="button" className={blockPicking === 'to' ? 'is-active' : ''} onClick={() => setBlockPicking('to')}><span>Koniec</span><strong>{blockTo}</strong></button></div><div className="calendar-admin-calendar-toolbar"><button type="button" className="calendar-month-button" onClick={() => setBlockPickerMonth(shiftMonth(blockPickerMonth, -1))} aria-label="Poprzedni miesiąc zakresu"><Icon name="chevron-left" size={20}/></button><h3>{monthTitle(blockPickerMonth)}</h3><button type="button" className="calendar-month-button" onClick={() => setBlockPickerMonth(shiftMonth(blockPickerMonth, 1))} aria-label="Następny miesiąc zakresu"><Icon name="chevron-right" size={20}/></button></div><div className="calendar-admin-range-grid" role="group" aria-label={`Wybór zakresu — ${monthTitle(blockPickerMonth)}`}>{WEEKDAYS.map(label => <span className="calendar-weekday" key={`range-${label}`}>{label}</span>)}{blockPickerDays.map((day, index) => { const disabled = !day || day < minimumDate; const inRange = !!day && day >= blockFrom && day <= blockTo; const isStart = day === blockFrom; const isEnd = day === blockTo; return day ? <button type="button" key={day} disabled={disabled} aria-label={`Dzień ${Number(day.slice(-2))}${isStart ? ', początek zakresu' : isEnd ? ', koniec zakresu' : ''}`} aria-pressed={isStart || isEnd} className={`calendar-admin-range-day${inRange ? ' is-in-range' : ''}${isStart ? ' is-start' : ''}${isEnd ? ' is-end' : ''}`} onClick={() => selectBlockDate(day)}><strong>{Number(day.slice(-2))}</strong></button> : <span className="calendar-admin-range-day is-empty" aria-hidden="true" key={`range-empty-${index}`} />; })}</div></div><div className="calendar-admin-range-fields"><label>Wpisz początek<input type="date" min={minimumDate} value={blockFrom} onChange={event => { setBlockFrom(event.target.value); setBlockPicking('to'); }} /></label><label>Wpisz koniec<input type="date" min={blockFrom || minimumDate} value={blockTo} onChange={event => { setBlockTo(event.target.value); setBlockPicking('from'); }} /></label></div><div className="calendar-admin-range-fields"><label>Powtarzaj co<select value={blockInterval} onChange={event => setBlockInterval(Number(event.target.value))}><option value={1}>Co tydzień</option><option value={2}>Co 2 tygodnie</option><option value={3}>Co 3 tygodnie</option></select></label><span className="calendar-admin-field-note">Rytm liczy się od tygodnia daty początkowej.</span></div><div className="calendar-admin-range-fields"><label>Od godziny<select value={blockStart} onChange={event => setBlockStart(event.target.value)}>{TIME_OPTIONS.slice(0, 20).map(option => <option key={option}>{option}</option>)}</select></label><label>Do godziny<select value={blockEnd} onChange={event => setBlockEnd(event.target.value)}>{TIME_OPTIONS.slice(1).map(option => <option key={option}>{option}</option>)}</select></label></div><fieldset className="calendar-choice-group"><legend>Wybierz dni tygodnia</legend><div className="calendar-weekday-choice-grid">{WEEKDAYS.map((label, index) => <button type="button" key={label} aria-pressed={weekdays.includes(index)} className={`calendar-weekday-choice${weekdays.includes(index) ? ' is-selected' : ''}`} onClick={() => setWeekdays(current => current.includes(index) ? current.filter(day => day !== index) : [...current, index])}>{label}</button>)}</div></fieldset><p className="calendar-admin-preview">Do zablokowania: <strong>{blockCandidates.length}</strong> terminów</p>{blockProgress && <div className="calendar-admin-progress" role="status" aria-live="polite"><div className="calendar-admin-progress-head"><strong>{blocking ? 'Blokowanie terminów…' : 'Blokowanie zakończone'}</strong><span>{blockProgress.total ? Math.round(blockProgress.completed / blockProgress.total * 100) : 0}%</span></div><progress max={blockProgress.total || 1} value={blockProgress.completed} aria-label="Postęp blokowania terminów" /><p>Przetworzono {blockProgress.completed} z {blockProgress.total}. Zablokowano {blockProgress.blocked}{blockProgress.skipped ? `, pominięto ${blockProgress.skipped} już zajętych` : ''}.</p></div>}<button className="booking calendar-admin-submit" type="submit" disabled={blocking} aria-busy={blocking}>{blocking ? 'Blokowanie terminów…' : 'Zablokuj wybrane terminy'}</button></form><section className="calendar-admin-planned-block" aria-labelledby="planned-weekends-heading"><p className="calendar-admin-kicker">Jednorazowa blokada</p><h2 id="planned-weekends-heading">Weekendowe wyjazdy 2026/2027</h2><p className="calendar-admin-hint">Kod obejmuje 7 wskazanych weekendów (14 dni). Operacja jest bezpieczna do ponowienia — pomija terminy już zajęte lub wcześniej zablokowane.</p><p className="calendar-admin-preview">Wolne terminy na liście: <strong>{plannedWeekendCandidates.length}</strong>.</p><button className="button-secondary calendar-admin-submit" type="button" onClick={() => void blockPlannedWeekends()} disabled={plannedBlocking || blocking} aria-busy={plannedBlocking}>{plannedBlocking ? "Blokowanie zaplanowanych weekendów…" : "Zablokuj zaplanowane weekendy"}</button></section>
    {notice && <p className="calendar-success" role="status">{notice}</p>}{error && <p className="calendar-message" role="alert">{error}</p>}
    <section className="calendar-admin-records" aria-label="Wyjątki i rezerwacje">
      <details className="calendar-admin-records-list calendar-admin-exceptions" onToggle={event => setExceptionsOpen((event.currentTarget as HTMLDetailsElement).open)}>
        <summary><span>Wyjątki</span><small>{exceptionSlots.length}</small></summary>
        {exceptionsOpen && <div className="calendar-admin-year-list">{exceptionGroups.length ? exceptionGroups.map(group => <details className="calendar-admin-year" key={`exception-${group.year}`}><summary><span>{group.year}</span><small>{group.items.length} terminów</small></summary><div className="calendar-admin-list">{group.items.map(slot => <article className={`calendar-admin-item calendar-admin-item-${slot.status}`} key={slot.id}><div><strong>{dateFormatter.format(new Date(slot.start))}–{dateFormatter.format(new Date(slot.end))}</strong><span>{slot.status === 'available' ? 'Wolny' : slot.status === 'booked' ? 'Zajęty' : 'Zablokowany'}</span></div><div className="calendar-admin-actions">{slot.status === 'blocked' && <button type="button" onClick={() => void changeStatus(slot, 'available')}>Udostępnij</button>}{slot.status === 'available' && <button type="button" onClick={() => void changeStatus(slot, 'blocked')}>Zablokuj</button>}{slot.status === 'booked' && <span className="calendar-admin-booked-note">Rezerwacja</span>}</div></article>)}</div></details>) : <p>Nie ma jeszcze wyjątków. Dostępność bazowa działa codziennie od 10:00 do 20:00.</p>}</div>}
      </details>
      <details className="calendar-admin-records-list calendar-admin-bookings" onToggle={event => setBookingsOpen((event.currentTarget as HTMLDetailsElement).open)}>
        <summary><span>Rezerwacje</span><small>{bookings.length}</small></summary>
        {bookingsOpen && <div className="calendar-admin-year-list">{bookingGroups.length ? bookingGroups.map(group => <details className="calendar-admin-year" key={`booking-${group.year}`}><summary><span>{group.year}</span><small>{group.items.length} rezerwacji</small></summary><div className="calendar-admin-list">{group.items.map(booking => { const appointment = slotsById.get(booking.slotId); return <article className="calendar-admin-item" key={booking.slotId}><div><strong>{appointment ? dateFormatter.format(new Date(appointment.start)) : 'Termin: data niedostępna'}</strong><span>{booking.service === 'rozmowa' ? `Bezpłatna rozmowa (15 min) · ${booking.name}` : booking.name}</span><span>{booking.email}{booking.phone ? ` · ${booking.phone}` : ''}</span><small>{booking.createdAt ? `Zgłoszenie: ${dateFormatter.format(new Date(booking.createdAt))}` : 'Zgłoszenie: przed chwilą'}</small></div></article>; })}</div></details>) : <p>Nie ma jeszcze rezerwacji.</p>}</div>}
      </details>
    </section>
  </div>;
}
