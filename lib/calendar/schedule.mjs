// Stały grafik gabinetu (decyzja właściciela, 23.12.2026). Terminy poza grafikiem są domyślnie zablokowane;
// w panelu można je pojedynczo udostępnić. Czas lokalny, jak w dailySlotInputs.
import { dailySlotInputs } from './model.mjs';

const WORKDAY_HOURS = [10, 11, 12, 13, 16, 17, 18, 19]; // wtorek–czwartek, 10:00–14:00 i 16:00–20:00
const CLOSED_DAYS = ['12-24', '12-25', '12-26', '12-31', '01-06'];

export const SCHEDULE_RESET_ID = 'schedule-reset-2026-12-23';
// Moment zgody właściciela na usunięcie rezerwacji; późniejsze rezerwacje pacjentów zostają.
export const SCHEDULE_RESET_CUTOFF = '2026-12-23T10:18:48.000Z';

const isClosedDay = date => CLOSED_DAYS.includes(`${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`);
const isWeekend = date => date.getDay() === 0 || date.getDay() === 6;

export function isOpenSlot(start) {
  const date = new Date(start);
  const hour = date.getHours();
  if (isClosedDay(date)) return false;
  // Od marca 2027 weekendy tylko 10:00–16:00, jak w kalendarzu przed zmianą grafiku.
  if (isWeekend(date)) return date < new Date(2027, 2, 1) || (hour >= 10 && hour < 16);
  return date.getDay() >= 2 && date.getDay() <= 4 && WORKDAY_HOURS.includes(hour);
}

/** @returns {{ id: string; start: string; end: string; status: 'available' | 'blocked' }[]} */
export function scheduleSlotInputs(startDate, days, startHour, endHour, now = new Date()) {
  return dailySlotInputs(startDate, days, startHour, endHour, 'available', now)
    .map(slot => ({ ...slot, status: isOpenSlot(slot.start) ? 'available' : 'blocked' }));
}

/** Czy przy resecie usunąć zapisany termin. Zostają nowe rezerwacje i przyszłe blokady weekendowe. */
export function shouldResetSlot(slot, keptBookingIds, now = new Date()) {
  if (slot.status === 'booked') return !keptBookingIds.has(slot.id);
  const date = new Date(slot.start);
  return !(slot.status === 'blocked' && isWeekend(date) && !isClosedDay(date) && date > now);
}
