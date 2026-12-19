import test from 'node:test';
import assert from 'node:assert/strict';
import { blockCandidates, blockRangeError, dateKey, dayOfWeek, groupByYear, monthGridDays, plannedWeekendCandidates, shiftMonth, slotMetadata, slotStatusLabel, slotsByDayInMonth, timeKey } from './admin-view.mjs';

const slot = (start, status = 'available') => ({ id: `slot-${start}`, start, end: start, status });

test('dateKey i timeKey liczą datę i godzinę w czasie warszawskim', () => {
  assert.equal(dateKey('2026-12-31T23:30:00Z'), '2027-01-01');
  assert.equal(timeKey('2026-12-31T23:30:00Z'), '00:30');
  assert.equal(timeKey('2027-07-01T08:00:00Z'), '10:00');
});

test('monthGridDays: puste pola do poniedziałku i wszystkie dni miesiąca', () => {
  const days = monthGridDays('2027-02'); // 1.02.2027 to poniedziałek
  assert.equal(days.length, 28);
  assert.equal(days[0], '2027-02-01');
  const march = monthGridDays('2026-03'); // 1.03.2026 to niedziela
  assert.deepEqual(march.slice(0, 7), ['', '', '', '', '', '', '2026-03-01']);
  assert.equal(march.at(-1), '2026-03-31');
});

test('shiftMonth przechodzi przez granicę roku, dayOfWeek liczy od poniedziałku', () => {
  assert.equal(shiftMonth('2026-12', 1), '2027-01');
  assert.equal(shiftMonth('2027-01', -1), '2026-12');
  assert.equal(dayOfWeek('2027-02-01'), 0);
  assert.equal(dayOfWeek('2026-03-01'), 6);
});

test('groupByYear: lata malejąco, "Bez daty" na końcu, wpisy rosnąco', () => {
  const groups = groupByYear(['2027-03-01T10:00:00Z', undefined, '2026-12-01T10:00:00Z', '2027-01-01T10:00:00Z'], value => value);
  assert.deepEqual(groups.map(group => group.year), ['2027', '2026', 'Bez daty']);
  assert.deepEqual(groups[0].items, ['2027-01-01T10:00:00Z', '2027-03-01T10:00:00Z']);
});

test('slotsByDayInMonth zostawia tylko dni wybranego miesiąca', () => {
  const grouped = slotsByDayInMonth([slot('2027-01-04T09:00:00Z'), slot('2027-01-04T10:00:00Z'), slot('2027-02-01T09:00:00Z')], '2027-01');
  assert.deepEqual([...grouped.keys()], ['2027-01-04']);
  assert.equal(grouped.get('2027-01-04').length, 2);
});

test('blockCandidates filtruje po statusie, zakresie, rytmie, dniach tygodnia i godzinach', () => {
  const slots = [
    slot('2027-01-04T09:00:00Z'), // pn 10:00 — pasuje
    slot('2027-01-04T14:00:00Z'), // pn 15:00 — poza godzinami (koniec wyłączny)
    slot('2027-01-05T09:00:00Z'), // wt — dzień niewybrany
    slot('2027-01-11T09:00:00Z'), // pn, drugi tydzień — odpada przy rytmie co 2 tygodnie
    slot('2027-01-18T09:00:00Z'), // pn, trzeci tydzień — pasuje
    slot('2027-01-18T10:00:00Z', 'booked'),
    slot('2027-02-01T09:00:00Z'), // poza zakresem dat
  ];
  const range = { blockFrom: '2027-01-04', blockTo: '2027-01-31', blockStart: '10:00', blockEnd: '15:00', weekdays: [0], blockInterval: 2 };
  assert.deepEqual(blockCandidates(slotMetadata(slots), range).map(item => item.start), ['2027-01-04T09:00:00Z', '2027-01-18T09:00:00Z']);
});

test('plannedWeekendCandidates bierze tylko wolne terminy z zaplanowanych weekendów', () => {
  const slots = [slot('2027-01-09T09:00:00Z'), slot('2027-01-10T09:00:00Z', 'blocked'), slot('2027-01-11T09:00:00Z')];
  assert.deepEqual(plannedWeekendCandidates(slots).map(item => item.start), ['2027-01-09T09:00:00Z']);
});

test('blockRangeError zwraca pierwszy błąd formularza w tej samej kolejności co panel', () => {
  const form = { blockFrom: '2027-01-01', blockTo: '2027-01-31', blockStart: '10:00', blockEnd: '15:00', weekdays: [0], candidateCount: 3 };
  assert.equal(blockRangeError(form), '');
  assert.match(blockRangeError({ ...form, blockFrom: '2027-02-01', blockStart: '16:00' }), /Data końcowa/);
  assert.match(blockRangeError({ ...form, blockStart: '15:00' }), /Godzina końcowa/);
  assert.match(blockRangeError({ ...form, weekdays: [] }), /dzień tygodnia/);
  assert.match(blockRangeError({ ...form, candidateCount: 0 }), /Nie znaleziono/);
});

test('slotStatusLabel', () => {
  assert.deepEqual(['available', 'booked', 'blocked'].map(slotStatusLabel), ['Wolny', 'Zajęty', 'Zablokowany']);
});
