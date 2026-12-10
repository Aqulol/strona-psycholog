export const PLANNED_BLOCKED_WEEKENDS_2026_2027 = Object.freeze([
  ['2026-12-12', '2026-12-13'],
  ['2027-01-09', '2027-01-10'],
  ['2027-02-06', '2027-02-07'],
  ['2027-03-06', '2027-03-07'],
  ['2027-04-03', '2027-04-04'],
  ['2027-05-08', '2027-05-09'],
  ['2027-06-05', '2027-06-06'],
]);

export const PLANNED_BLOCKED_DATES_2026_2027 = Object.freeze(PLANNED_BLOCKED_WEEKENDS_2026_2027.flat());

export function isPlannedBlockedDate(dateValue) {
  return PLANNED_BLOCKED_DATES_2026_2027.includes(dateValue);
}
