// Czyste funkcje widoku panelu kalendarza (components/calendar-admin/*). Bez Firebase i Reacta.
import { matchesWeekInterval } from './model.mjs';
import { isPlannedBlockedDate } from './planned-blocks.mjs';

/** @typedef {{ id: string; start: string; end: string; status: 'available' | 'booked' | 'blocked'; virtual?: boolean }} AdminSlot */

export const dateFormatter = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Warsaw' });
export const fullDateFormatter = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'full', timeZone: 'Europe/Warsaw' });
export const TIME_OPTIONS = Array.from({ length: 24 }, (_, hour) => `${String(hour).padStart(2, '0')}:00`);
export const WEEKDAYS = ['PN', 'WT', 'ŚR', 'CZ', 'PT', 'SO', 'ND'];
const dateKeyFormatter = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Europe/Warsaw' });
const timeKeyFormatter = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/Warsaw' });

/** @param {string} value */
export const dateKey = value => dateKeyFormatter.format(new Date(value));
/** @param {string} value */
export const timeKey = value => timeKeyFormatter.format(new Date(value));

/** @param {Date} date */
export function localDateValue(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

/** @param {Date} date */
export function monthValue(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

/** @param {string} value */
export function monthTitle(value) {
  return new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric' }).format(new Date(`${value}-01T12:00:00`));
}

/** @param {string} value @param {number} delta */
export function shiftMonth(value, delta) {
  const date = new Date(`${value}-01T12:00:00`);
  date.setMonth(date.getMonth() + delta);
  return monthValue(date);
}

/** Dni miesiąca z pustymi polami na początku (tydzień od poniedziałku). @param {string} value @returns {string[]} */
export function monthGridDays(value) {
  const [year, month] = value.split('-').map(Number);
  const first = new Date(year, month - 1, 1, 12);
  const leading = (first.getDay() + 6) % 7;
  const count = new Date(year, month, 0).getDate();
  return [
    ...Array.from({ length: leading }, () => ''),
    ...Array.from({ length: count }, (_, index) => `${value}-${String(index + 1).padStart(2, '0')}`),
  ];
}

/** @param {number} days */
export function futureDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return localDateValue(date);
}

/** 0 = poniedziałek … 6 = niedziela. @param {string} value */
export function dayOfWeek(value) {
  return (new Date(`${value}T12:00:00`).getDay() + 6) % 7;
}

/** @param {string} [value] */
export function yearKey(value) {
  if (!value) return 'Bez daty';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Bez daty' : new Intl.DateTimeFormat('pl-PL', { year: 'numeric', timeZone: 'Europe/Warsaw' }).format(date);
}

/**
 * Lata malejąco („Bez daty” na końcu), wpisy w roku rosnąco po dacie.
 * @template T
 * @param {T[]} items
 * @param {(item: T) => string | undefined} getDate
 * @returns {{ year: string; items: T[] }[]}
 */
export function groupByYear(items, getDate) {
  /** @type {Map<string, T[]>} */
  const grouped = new Map();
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

/**
 * Terminy z danego miesiąca (YYYY-MM) pogrupowane po dniu (YYYY-MM-DD, czas warszawski).
 * @template {AdminSlot} S
 * @param {S[]} slots
 * @param {string} month
 * @returns {Map<string, S[]>}
 */
export function slotsByDayInMonth(slots, month) {
  /** @type {Map<string, S[]>} */
  const grouped = new Map();
  slots.filter(slot => dateKey(slot.start).slice(0, 7) === month).forEach(slot => {
    const key = dateKey(slot.start);
    grouped.set(key, [...(grouped.get(key) ?? []), slot]);
  });
  return grouped;
}

/**
 * @template {AdminSlot} S
 * @param {S[]} slots
 * @returns {{ slot: S; date: string; time: string; weekday: number }[]}
 */
export function slotMetadata(slots) {
  return slots.map(slot => ({ slot, date: dateKey(slot.start), time: timeKey(slot.start), weekday: dayOfWeek(dateKey(slot.start)) }));
}

/**
 * Wolne terminy pasujące do formularza masowej blokady.
 * @template {AdminSlot} S
 * @param {{ slot: S; date: string; time: string; weekday: number }[]} metadata
 * @param {{ blockFrom: string; blockTo: string; blockStart: string; blockEnd: string; weekdays: number[]; blockInterval: number }} range
 * @returns {S[]}
 */
export function blockCandidates(metadata, { blockFrom, blockTo, blockStart, blockEnd, weekdays, blockInterval }) {
  return metadata.filter(item => item.slot.status === 'available'
    && item.date >= blockFrom
    && item.date <= blockTo
    && matchesWeekInterval(item.date, blockFrom, blockInterval)
    && weekdays.includes(item.weekday)
    && item.time >= blockStart
    && item.time < blockEnd).map(item => item.slot);
}

/** @template {AdminSlot} S @param {S[]} slots @returns {S[]} */
export function plannedWeekendCandidates(slots) {
  return slots.filter(slot => slot.status === 'available' && isPlannedBlockedDate(dateKey(slot.start)));
}

/**
 * Komunikat błędu formularza masowej blokady albo '' gdy można blokować.
 * @param {{ blockFrom: string; blockTo: string; blockStart: string; blockEnd: string; weekdays: number[]; candidateCount: number }} form
 */
export function blockRangeError({ blockFrom, blockTo, blockStart, blockEnd, weekdays, candidateCount }) {
  if (blockFrom > blockTo) return 'Data końcowa musi być późniejsza niż początkowa.';
  if (blockStart >= blockEnd) return 'Godzina końcowa musi być późniejsza niż początkowa.';
  if (!weekdays.length) return 'Wybierz przynajmniej jeden dzień tygodnia.';
  if (!candidateCount) return 'Nie znaleziono wolnych terminów w wybranym zakresie.';
  return '';
}

/** @param {'available' | 'booked' | 'blocked'} status */
export function slotStatusLabel(status) {
  return status === 'available' ? 'Wolny' : status === 'booked' ? 'Zajęty' : 'Zablokowany';
}
