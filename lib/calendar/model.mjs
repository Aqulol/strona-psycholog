export const SLOT_STATUSES = Object.freeze(['available', 'booked', 'blocked']);
export const MAX_WEEKLY_OCCURRENCES = 52;
export const SESSION_MINUTES = 50;
export const MIN_BOOKING_LEAD_MINUTES = 120;

export function matchesWeekInterval(dateValue, anchorValue, interval = 1) {
  if (![1, 2, 3].includes(interval)) throw new Error('Rytm może wynosić tylko 1, 2 lub 3 tygodnie.');
  const date = new Date(`${dateValue}T12:00:00Z`);
  const anchor = new Date(`${anchorValue}T12:00:00Z`);
  if (Number.isNaN(date.getTime()) || Number.isNaN(anchor.getTime())) return false;
  const days = Math.floor((date.getTime() - anchor.getTime()) / (24 * 60 * 60 * 1000));
  return days >= 0 && Math.floor(days / 7) % interval === 0;
}

function toDate(value) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) throw new Error('Wybierz datę i godzinę początku oraz końca.');
  return date;
}

export function isBookableWithLead(start, now = new Date()) {
  return toDate(start).getTime() - toDate(now).getTime() >= MIN_BOOKING_LEAD_MINUTES * 60 * 1000;
}

export function slotIdFor(start) {
  const date = toDate(start);
  return `slot-${date.toISOString().slice(0, 16).replace(/[:-]/g, '-')}`;
}

export function normalizeSlotInput(input, now = new Date()) {
  if (!input || typeof input !== 'object' || !SLOT_STATUSES.includes(input.status)) {
    throw new Error('Nieprawidłowy termin');
  }
  const start = toDate(input.start);
  const end = toDate(input.end);
  const current = toDate(now);
  if (start <= current) throw new Error('Początek terminu musi być w przyszłości.');
  if (end <= start) throw new Error('Koniec terminu musi być później niż początek.');
  if (start.getMinutes() !== 0 || start.getSeconds() !== 0 || start.getMilliseconds() !== 0) {
    throw new Error('Terminy można rozpoczynać tylko o pełnej godzinie.');
  }
  if (end.getTime() - start.getTime() > 4 * 60 * 60 * 1000) throw new Error('Termin nie może trwać dłużej niż 4 godziny.');
  if (end.getTime() - start.getTime() !== SESSION_MINUTES * 60 * 1000) {
    throw new Error(`Sesja trwa dokładnie ${SESSION_MINUTES} minut.`);
  }
  return { id: slotIdFor(start), start: start.toISOString(), end: end.toISOString(), status: input.status };
}

export function weeklySlotInputs(start, end, count, status = 'available', now = new Date()) {
  if (!Number.isInteger(count) || count < 1) throw new Error('Seria musi obejmować co najmniej 1 termin.');
  if (count > MAX_WEEKLY_OCCURRENCES) throw new Error(`Seria może obejmować maksymalnie ${MAX_WEEKLY_OCCURRENCES} terminów.`);

  const firstStart = toDate(start);
  const firstEnd = toDate(end);
  return Array.from({ length: count }, (_, index) => {
    const occurrenceStart = new Date(firstStart);
    const occurrenceEnd = new Date(firstEnd);
    occurrenceStart.setDate(occurrenceStart.getDate() + index * 7);
    occurrenceEnd.setDate(occurrenceEnd.getDate() + index * 7);
    return normalizeSlotInput({
      start: occurrenceStart.toISOString(),
      end: occurrenceEnd.toISOString(),
      status,
    }, now);
  });
}

export function dailySlotInputs(startDate, days, startHour = 10, endHour = 20, status = 'available', now = new Date()) {
  if (!Number.isInteger(days) || days < 1) throw new Error('Dostępność musi obejmować co najmniej 1 dzień.');
  if (days > 730) throw new Error('Dostępność może obejmować maksymalnie 730 dni podglądu.');
  if (!Number.isInteger(startHour) || !Number.isInteger(endHour) || startHour < 0 || endHour > 24 || endHour <= startHour) {
    throw new Error('Nieprawidłowe godziny dostępności.');
  }
  const firstDay = toDate(startDate);
  const current = toDate(now);
  firstDay.setHours(0, 0, 0, 0);
  const slots = [];
  for (let day = 0; day < days; day += 1) {
    const date = new Date(firstDay);
    date.setDate(date.getDate() + day);
    for (let hour = startHour; hour < endHour; hour += 1) {
      const start = new Date(date);
      start.setHours(hour, 0, 0, 0);
      if (start <= current) continue;
      const end = new Date(start.getTime() + SESSION_MINUTES * 60 * 1000);
      slots.push(normalizeSlotInput({ start: start.toISOString(), end: end.toISOString(), status }, current));
    }
  }
  return slots;
}
