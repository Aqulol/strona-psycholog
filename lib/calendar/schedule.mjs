// Stały grafik gabinetu (decyzje właściciela, 23.12.2026). Terminy poza grafikiem są domyślnie zablokowane;
// w panelu można je pojedynczo udostępnić. Czas warszawski, jak w dailySlotInputs.
import { dailySlotInputs, matchesWeekInterval } from './model.mjs';
import { isPlannedBlockedDate } from './planned-blocks.mjs';
import { warsawDay, warsawHour } from './warsaw.mjs';

// Po każdej zmianie grafiku podnieś wersję: panel przy najbliższym logowaniu opublikuje terminy od nowa.
export const SCHEDULE_VERSION = 2;
// Wtorek–czwartek, na razie tylko 16:00–20:00. Powrót przedpołudni: dopisz 10, 11, 12, 13.
const WORKDAY_HOURS = [16, 17, 18, 19];
const CLOSED_DAYS = ['12-24', '12-25', '12-26', '12-31', '01-06'];
const CLOSED_DATES = ['2027-03-28']; // święta ruchome: Wielkanoc
// Weekendy: zawsze 18:00; 19:00 co drugą sobotę i co trzecią niedzielę, licząc od tych dat.
const SATURDAY_19_FROM = '2027-01-02';
const SUNDAY_19_FROM = '2027-01-03';

export const WEEKEND_SCHEDULE_ID = 'weekend-schedule-2026-12-23';

const weekdayOf = day => new Date(`${day}T00:00:00Z`).getUTCDay();

export function isWeekendSlot(start) {
  return [0, 6].includes(weekdayOf(warsawDay(start)));
}

export function isOpenSlot(start) {
  const day = warsawDay(start);
  const weekday = weekdayOf(day);
  const hour = warsawHour(start);
  if (CLOSED_DAYS.includes(day.slice(5)) || CLOSED_DATES.includes(day) || isPlannedBlockedDate(day)) return false;
  if (weekday === 6) return hour === 18 || (hour === 19 && matchesWeekInterval(day, SATURDAY_19_FROM, 2));
  if (weekday === 0) return hour === 18 || (hour === 19 && matchesWeekInterval(day, SUNDAY_19_FROM, 3));
  return weekday >= 2 && weekday <= 4 && WORKDAY_HOURS.includes(hour);
}

/** @returns {{ id: string; start: string; end: string; status: 'available' | 'blocked' }[]} */
export function scheduleSlotInputs(startDate, days, startHour, endHour, now = new Date()) {
  return dailySlotInputs(startDate, days, startHour, endHour, 'available', now)
    .map(slot => ({ ...slot, status: isOpenSlot(slot.start) ? 'available' : 'blocked' }));
}
