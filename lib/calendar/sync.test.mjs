import test from 'node:test';
import assert from 'node:assert/strict';
import { horizonAfter, missingPublicRange, PUBLIC_WINDOW_DAYS } from './sync.mjs';
import { warsawTime } from './warsaw.mjs';

const now = warsawTime('2028-12-01', 15); // 1.12.2028, czas warszawski

test('okno publiczne to 730 dni', () => { assert.equal(PUBLIC_WINDOW_DAYS, 730); });

test('horizonAfter: dzień startu + N dni jako YYYY-MM-DD (koniec wyłączny)', () => {
  assert.equal(horizonAfter(warsawTime('2026-12-10', 18), 730), '2028-12-09');
  assert.equal(horizonAfter(now, 1), '2028-12-02');
});

test('horyzont pełny: brak brakujących dni', () => {
  assert.equal(missingPublicRange(now, horizonAfter(now, 730)), null);
  assert.equal(missingPublicRange(now, '2031-01-01'), null);
});

test('horyzont krótszy: zwraca tylko brakujące dni od starego horyzontu', () => {
  const range = missingPublicRange(now, '2030-11-21');
  assert.deepEqual({ start: range.start.getTime(), days: range.days }, { start: warsawTime('2030-11-21').getTime(), days: 10 });
  assert.equal(range.horizon, '2030-12-01');
});

test('pierwsza publikacja 10.12.2026 + 730 dni, wejście po roku: dopisuje ok. 1 rok', () => {
  const later = warsawTime('2027-12-10', 9);
  const range = missingPublicRange(later, horizonAfter(warsawTime('2026-12-10'), 730));
  assert.equal(range.days, 365);
  assert.equal(range.horizon, horizonAfter(later, 730));
});

test('horyzont w przeszłości: zaczyna od dziś, maksymalnie okno', () => {
  const range = missingPublicRange(now, '2020-01-01');
  assert.equal(range.start.getTime(), warsawTime('2028-12-01').getTime());
  assert.equal(range.days, 730);
});

test('zmiana czasu (DST) nie gubi ani nie dubluje dnia', () => {
  // Brakujące dni 20.03–13.04.2029 obejmują zmianę czasu 25.03.2029 (w strefie z DST).
  const range = missingPublicRange(warsawTime('2027-04-15', 12), '2029-03-20', 730);
  assert.equal(range.days, 25);
  assert.equal(range.horizon, '2029-04-14');
});

test('brak lub nieprawidłowy horyzont: błąd zamiast publikacji całego okna', () => {
  assert.throws(() => missingPublicRange(now, undefined));
  assert.throws(() => missingPublicRange(now, '2028-13-40'));
});

test('granice dnia i zmiana czasu w Warszawie nie zależą od strefy komputera', () => {
  assert.equal(warsawTime('2027-01-04', 16).toISOString(), '2027-01-04T15:00:00.000Z');
  assert.equal(warsawTime('2027-07-06', 16).toISOString(), '2027-07-06T14:00:00.000Z');
  assert.equal(warsawTime('2027-03-28', 16).toISOString(), '2027-03-28T14:00:00.000Z');
  assert.equal(warsawTime('2027-10-31', 16).toISOString(), '2027-10-31T15:00:00.000Z');
  assert.equal(horizonAfter(new Date('2027-01-04T23:30:00Z'), 1), '2027-01-06');
});
