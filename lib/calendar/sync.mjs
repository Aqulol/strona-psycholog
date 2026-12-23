// Horyzont publicznych terminów (calendarPublicSlots): data YYYY-MM-DD (czas lokalny),
// pierwszy dzień, który NIE jest jeszcze opublikowany. Czysta logika, `now` wstrzykiwane.
export const PUBLIC_WINDOW_DAYS = 730;
const DAY_MS = 24 * 60 * 60 * 1000;

function startOfDay(date) {
  const day = new Date(date);
  day.setHours(0, 0, 0, 0);
  return day;
}

export function dayKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function parseDayKey(value) {
  const match = typeof value === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(value) : null;
  const date = match ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])) : null;
  if (!date || dayKey(date) !== value) throw new Error('Nieprawidłowy horyzont publicznych terminów.');
  return date;
}

export function horizonAfter(start, days = PUBLIC_WINDOW_DAYS) {
  const day = startOfDay(start);
  day.setDate(day.getDate() + days);
  return dayKey(day);
}

// Zwraca { start, days, horizon } brakujących dni między zapisanym horyzontem a now + okno, albo null.
export function missingPublicRange(now, horizon, windowDays = PUBLIC_WINDOW_DAYS) {
  const stored = parseDayKey(horizon);
  const today = startOfDay(now);
  const target = parseDayKey(horizonAfter(today, windowDays));
  const start = stored > today ? stored : today;
  const days = Math.round((target.getTime() - start.getTime()) / DAY_MS);
  return days > 0 ? { start, days, horizon: dayKey(target) } : null;
}
