import test from 'node:test';
import assert from 'node:assert/strict';
import { scheduleSlotInputs } from './schedule.mjs';
import { warsawHour, warsawTime } from './warsaw.mjs';

const now = warsawTime('2026-12-23', 12);
const openHours = (year, month, day) => scheduleSlotInputs(warsawTime(`${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`), 1, 10, 20, now)
  .filter(slot => slot.status === 'available').map(slot => warsawHour(slot.start));

test('wtorek–czwartek: tylko 16–20; poniedziałek i piątek zamknięte', () => {
  for (const day of [12, 13, 14]) assert.deepEqual(openHours(2027, 1, day), [16, 17, 18, 19]);
  for (const day of [11, 15]) assert.deepEqual(openHours(2027, 1, day), []);
  assert.deepEqual(openHours(2027, 7, 6), [16, 17, 18, 19]); // czas letni
});

test('święta zamknięte, także w weekend i w dzień roboczy', () => {
  for (const [y, m, d] of [[2026, 12, 24], [2026, 12, 25], [2026, 12, 26], [2026, 12, 31], [2027, 1, 6], [2027, 3, 28]]) assert.deepEqual(openHours(y, m, d), []);
});

test('weekendy: 18:00 zawsze, 19:00 co drugą sobotę i co trzecią niedzielę', () => {
  const saturdays = [[1, 2], [1, 16], [1, 23], [1, 30], [2, 13], [2, 20], [3, 27], [4, 10]].map(([m, d]) => openHours(2027, m, d).length);
  assert.deepEqual(saturdays, [2, 2, 1, 2, 2, 1, 2, 2]);
  const sundays = [[1, 3], [1, 17], [1, 24], [1, 31], [2, 14], [2, 21], [4, 18]].map(([m, d]) => openHours(2027, m, d).length);
  assert.deepEqual(sundays, [2, 1, 2, 1, 2, 1, 2]);
  assert.deepEqual(openHours(2026, 12, 27), [18]);
  assert.deepEqual(openHours(2027, 1, 24), [18, 19]);
});

test('weekendy wyjazdowe zamknięte', () => {
  for (const [m, d] of [[1, 9], [1, 10], [3, 6], [3, 7], [5, 8]]) assert.deepEqual(openHours(2027, m, d), []);
});
