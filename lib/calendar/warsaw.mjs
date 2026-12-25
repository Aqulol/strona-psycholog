// Grafik gabinetu jest zawsze w czasie warszawskim, niezależnie od strefy komputera.
const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' });

function parts(date) {
  return Object.fromEntries(formatter.formatToParts(new Date(date)).map(part => [part.type, part.value]));
}

/** Data YYYY-MM-DD w Warszawie. */
export function warsawDay(date) {
  const { year, month, day } = parts(date);
  return `${year}-${month}-${day}`;
}

/** Godzina 0–23 w Warszawie. */
export const warsawHour = date => Number(parts(date).hour);

/** Chwila, w której w Warszawie jest podany dzień i pełna godzina (czas zimowy UTC+1, letni UTC+2). */
export function warsawTime(day, hour = 0) {
  const utc = Date.parse(`${day}T00:00:00Z`) + hour * 3_600_000;
  const summer = new Date(utc - 2 * 3_600_000);
  return warsawHour(summer) === hour ? summer : new Date(utc - 3_600_000);
}

export function addDays(day, days) {
  return new Date(Date.parse(`${day}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
}
