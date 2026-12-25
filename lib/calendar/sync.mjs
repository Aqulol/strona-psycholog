import { addDays, warsawDay, warsawTime } from './warsaw.mjs';

// Horyzont publicznych terminów (calendarPublicSlots): data YYYY-MM-DD (czas warszawski),
// pierwszy dzień, który NIE jest jeszcze opublikowany. Czysta logika, `now` wstrzykiwane.
export const PUBLIC_WINDOW_DAYS = 730;
const DAY_MS = 24 * 60 * 60 * 1000;

function checkDay(value) {
  const time = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? Date.parse(`${value}T00:00:00Z`) : NaN;
  if (Number.isNaN(time) || addDays(value, 0) !== value) throw new Error('Nieprawidłowy horyzont publicznych terminów.');
  return value;
}

export function horizonAfter(start, days = PUBLIC_WINDOW_DAYS) {
  return addDays(warsawDay(start), days);
}

// Zwraca { start, days, horizon } brakujących dni między zapisanym horyzontem a now + okno, albo null.
export function missingPublicRange(now, horizon, windowDays = PUBLIC_WINDOW_DAYS) {
  const stored = checkDay(horizon);
  const today = warsawDay(now);
  const target = addDays(today, windowDays);
  const start = stored > today ? stored : today;
  const days = (Date.parse(target) - Date.parse(start)) / DAY_MS;
  return days > 0 ? { start: warsawTime(start), days, horizon: target } : null;
}
