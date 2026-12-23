import test from 'node:test';
import assert from 'node:assert/strict';
import { isOpenSlot, scheduleSlotInputs, shouldResetSlot } from './schedule.mjs';

const at = (year, month, day, hour) => new Date(year, month - 1, day, hour).toISOString();
const now = new Date(2026, 11, 23, 12);
const openHours = (year, month, day) => scheduleSlotInputs(new Date(year, month - 1, day), 1, 10, 20, now)
  .filter(slot => slot.status === 'available').map(slot => new Date(slot.start).getHours());

test('wtorek–czwartek: 10–14 i 16–20; poniedziałek i piątek zamknięte', () => {
  for (const day of [12, 13, 14]) assert.deepEqual(openHours(2027, 1, day), [10, 11, 12, 13, 16, 17, 18, 19]);
  for (const day of [11, 15]) assert.deepEqual(openHours(2027, 1, day), []);
  assert.deepEqual(openHours(2027, 7, 6), [10, 11, 12, 13, 16, 17, 18, 19]); // czas letni
});

test('święta zamknięte, także w weekend i w dzień roboczy', () => {
  for (const [y, m, d] of [[2026, 12, 24], [2026, 12, 25], [2026, 12, 26], [2026, 12, 31], [2027, 1, 6]]) assert.deepEqual(openHours(y, m, d), []);
});

test('weekendy: od marca 2027 godziny 10–16, wcześniej decydują zapisane blokady', () => {
  assert.deepEqual(openHours(2027, 3, 13), [10, 11, 12, 13, 14, 15]);
  assert.equal(isOpenSlot(at(2027, 1, 16, 18)), true);
});

test('reset: zostają nowe rezerwacje i przyszłe blokady weekendowe, reszta znika', () => {
  const kept = new Set(['new']);
  const slot = (id, status, start) => ({ id, status, start });
  assert.equal(shouldResetSlot(slot('new', 'booked', at(2027, 1, 12, 10)), kept, now), false);
  assert.equal(shouldResetSlot(slot('old', 'booked', at(2027, 1, 16, 10)), kept, now), true);
  assert.equal(shouldResetSlot(slot('a', 'blocked', at(2027, 1, 12, 12)), kept, now), true);
  assert.equal(shouldResetSlot(slot('b', 'blocked', at(2027, 1, 9, 12)), kept, now), false);
  assert.equal(shouldResetSlot(slot('c', 'blocked', at(2026, 12, 26, 12)), kept, now), true);
  assert.equal(shouldResetSlot(slot('d', 'blocked', at(2026, 12, 12, 12)), kept, now), true);
});
