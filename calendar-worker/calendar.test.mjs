import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dailySlotInputs, isBookableWithLead, matchesWeekInterval, MIN_BOOKING_LEAD_MINUTES, normalizeSlotInput, slotIdFor, SLOT_STATUSES, weeklySlotInputs } from '../lib/calendar/model.mjs';
import { reservationMessage } from '../lib/calendar/notification.mjs';
import { adminAuthFlow } from '../lib/calendar/auth.mjs';
import { publicCalendarSlots } from '../lib/calendar/public.mjs';
import { BULK_BLOCK_CHUNK_SIZE, retryWithBackoff, uniqueAvailableSlots } from '../lib/calendar/bulk.mjs';
import { isPlannedBlockedDate, PLANNED_BLOCKED_DATES_2026_2027, PLANNED_BLOCKED_WEEKENDS_2026_2027 } from '../lib/calendar/planned-blocks.mjs';

const now = '2026-12-01T10:00:00.000Z';

test('normalizes a future slot and creates a stable UTC id', () => {
  const slot = normalizeSlotInput({
    start: '2026-12-02T09:00:00+01:00',
    end: '2026-12-02T09:50:00+01:00',
    status: 'available',
  }, now);

  assert.deepEqual(slot, {
    id: 'slot-2026-12-02T08-00',
    start: '2026-12-02T08:00:00.000Z',
    end: '2026-12-02T08:50:00.000Z',
    status: 'available',
  });
  assert.equal(slotIdFor(slot.start), slot.id);
});

test('rejects malformed, past and unknown-status slots', () => {
  assert.throws(() => normalizeSlotInput({ start: 'not-a-date', end: '2026-12-02T08:50:00Z', status: 'available' }, now), /Wybierz datę/);
  assert.throws(() => normalizeSlotInput({ start: '2026-11-30T08:00:00Z', end: '2026-11-30T08:50:00Z', status: 'available' }, now), /w przyszłości/);
  assert.throws(() => normalizeSlotInput({ start: '2026-12-02T08:00:00Z', end: '2026-12-02T08:50:00Z', status: 'free' }, now), /Nieprawidłowy termin/);
  assert.throws(() => normalizeSlotInput({ start: '2026-12-02T08:50:00Z', end: '2026-12-02T08:00:00Z', status: 'available' }, now), /później niż początek/);
});

test('rejects an excessively long slot with an actionable message', () => {
  assert.throws(() => normalizeSlotInput({
    start: '2026-12-02T08:00:00Z',
    end: '2026-12-02T13:01:00Z',
    status: 'available',
  }, now), /dłużej niż 4 godziny/);
});

test('accepts only full-hour starts with an exact 50-minute session', () => {
  const slot = normalizeSlotInput({
    start: '2026-12-02T09:00:00Z',
    end: '2026-12-02T09:50:00Z',
    status: 'available',
  }, now);
  assert.equal(slot.start, '2026-12-02T09:00:00.000Z');
  assert.throws(() => normalizeSlotInput({
    start: '2026-12-02T09:15:00Z',
    end: '2026-12-02T10:05:00Z',
    status: 'available',
  }, now), /pełnej godzinie/);
  assert.throws(() => normalizeSlotInput({
    start: '2026-12-02T09:00:00Z',
    end: '2026-12-02T10:00:00Z',
    status: 'available',
  }, now), /50 minut/);
});

test('requires at least two hours before a patient booking', () => {
  assert.equal(MIN_BOOKING_LEAD_MINUTES, 120);
  const now = new Date('2026-12-01T10:00:00Z');
  assert.equal(isBookableWithLead('2026-12-01T12:00:00Z', now), true);
  assert.equal(isBookableWithLead('2026-12-01T11:59:00Z', now), false);
});

test('public slot filter keeps only bookable free slots for mixed and full days', () => {
  const now = new Date('2026-12-01T10:00:00Z');
  const mixed = [
    { id: 'free', start: '2026-12-02T12:00:00Z', end: '2026-12-02T12:50:00Z', status: 'available' },
    { id: 'booked', start: '2026-12-02T13:00:00Z', end: '2026-12-02T13:50:00Z', status: 'booked' },
    { id: 'blocked', start: '2026-12-02T14:00:00Z', end: '2026-12-02T14:50:00Z', status: 'blocked' },
  ];
  assert.deepEqual(publicCalendarSlots(mixed, now).map(slot => slot.id), ['free']);
  assert.deepEqual(publicCalendarSlots(mixed.slice(1), now), []);
});

test('bulk helpers deduplicate only available slots and use bounded chunks', () => {
  const slots = [
    { id: 'a', start: '2026-12-02T12:00:00Z', end: '2026-12-02T12:50:00Z', status: 'available' },
    { id: 'a', start: '2026-12-02T12:00:00Z', end: '2026-12-02T12:50:00Z', status: 'available' },
    { id: 'b', start: '2026-12-02T13:00:00Z', end: '2026-12-02T13:50:00Z', status: 'booked' },
  ];
  assert.deepEqual(uniqueAvailableSlots(slots).map(slot => slot.id), ['a']);
  assert.equal(BULK_BLOCK_CHUNK_SIZE, 200);
});

test('bulk retry backs off transient quota errors and stops after success', async () => {
  let attempts = 0;
  const waits = [];
  const result = await retryWithBackoff(async () => {
    attempts += 1;
    if (attempts < 3) throw Object.assign(new Error('quota'), { code: 'resource-exhausted' });
    return 'ok';
  }, { sleep: async delay => waits.push(delay), baseDelayMs: 10 });
  assert.equal(result, 'ok');
  assert.equal(attempts, 3);
  assert.deepEqual(waits, [10, 20]);
});

test('creates the requested number of weekly slots at the same local time', () => {
  const slots = weeklySlotInputs(
    '2027-03-21T10:00:00+01:00',
    '2027-03-21T10:50:00+01:00',
    10,
    'available',
    new Date('2027-03-01T10:00:00+01:00'),
  );

  assert.equal(slots.length, 10);
  assert.equal(slots[0].start, '2027-03-21T09:00:00.000Z');
  assert.equal(slots[1].start, '2027-03-28T08:00:00.000Z');
  assert.equal(slots[9].start, '2027-05-23T08:00:00.000Z');
  assert.ok(slots.every(slot => slot.status === 'available'));
});

test('generates daily availability from 10:00 through 19:00 with 50-minute sessions', () => {
  const slots = dailySlotInputs(new Date('2027-01-04T00:00:00+01:00'), 2, 10, 20, 'available', new Date('2026-12-01T10:00:00+01:00'));
  assert.equal(slots.length, 20);
  assert.equal(slots[0].start, '2027-01-04T09:00:00.000Z');
  assert.equal(slots[9].end, '2027-01-04T18:50:00.000Z');
  assert.equal(slots[10].start, '2027-01-05T09:00:00.000Z');
  assert.ok(slots.every(slot => slot.status === 'available'));
});

test('limits weekly series to 52 occurrences and rejects invalid counts', () => {
  const slots = weeklySlotInputs('2027-01-04T10:00:00Z', '2027-01-04T10:50:00Z', 52, 'blocked', new Date('2026-12-01T10:00:00Z'));
  assert.equal(slots.length, 52);
  assert.ok(slots.every(slot => slot.status === 'blocked'));
  assert.throws(() => weeklySlotInputs('2027-01-04T10:00:00Z', '2027-01-04T10:50:00Z', 53, 'available', new Date('2026-12-01T10:00:00Z')), /maksymalnie 52/);
  assert.throws(() => weeklySlotInputs('2027-01-04T10:00:00Z', '2027-01-04T10:50:00Z', 0, 'available', new Date('2026-12-01T10:00:00Z')), /co najmniej 1/);
});

test('matches blocking weeks against the selected anchor for weekly, biweekly and triweekly rhythms', () => {
  assert.equal(matchesWeekInterval('2026-12-12', '2026-12-12', 1), true);
  assert.equal(matchesWeekInterval('2026-12-19', '2026-12-12', 2), false);
  assert.equal(matchesWeekInterval('2026-12-26', '2026-12-12', 2), true);
  assert.equal(matchesWeekInterval('2027-01-02', '2026-12-12', 3), true);
  assert.equal(matchesWeekInterval('2027-01-09', '2026-12-12', 3), false);
  assert.equal(matchesWeekInterval('2027-01-02', '2026-12-12', 2), false);
  assert.equal(matchesWeekInterval('2026-12-05', '2026-12-12', 2), false);
  assert.throws(() => matchesWeekInterval('2026-12-12', '2026-12-12', 4), /1, 2 lub 3/);
});

test('keeps the requested seven 2026/2027 weekends as exact, idempotent blocking dates', () => {
  assert.equal(PLANNED_BLOCKED_WEEKENDS_2026_2027.length, 7);
  assert.equal(PLANNED_BLOCKED_DATES_2026_2027.length, 14);
  assert.equal(isPlannedBlockedDate('2026-12-12'), true);
  assert.equal(isPlannedBlockedDate('2027-05-09'), true);
  assert.equal(isPlannedBlockedDate('2027-06-07'), false);
});

test('exposes only the three supported statuses', () => {
  assert.deepEqual(SLOT_STATUSES, ['available', 'booked', 'blocked']);
});

test('Firestore rules keep booking data private and admin writes protected', () => {
  const rules = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
  assert.match(rules, /request\.auth\.token\.email == 'gpplebaniak@gmail\.com'/);
  assert.match(rules, /match \/calendarBookings\/{slotId}/);
  assert.match(rules, /allow read, update, delete: if admin\(\);/);
  assert.match(rules, /getAfter\([^\n]+calendarSlots/);
  assert.match(rules, /calendarAvailabilityRules/);
  assert.match(rules, /allow create: if anonymous\(\)/);
  assert.match(rules, /resource\.data\.status == 'booked'/);
  assert.match(rules, /match \/calendarPublicSlots\/{slotId}/);
  assert.match(rules, /resource\.data\.status == 'available'/);
  assert.match(rules, /allow read: if admin\(\);/);
});

test('reservation notification contains only scheduling and contact details', () => {
  const message = reservationMessage({ start: '2026-12-02T08:00:00.000Z', end: '2026-12-02T08:50:00.000Z' }, { name: 'Jan', email: 'jan@example.com', phone: '' });
  assert.match(message, /Termin: 2026-12-02T08:00:00\.000Z/);
  assert.match(message, /jan@example\.com/);
  assert.doesNotMatch(message, /opis trudności|diagnoz|objaw/i);
});

test('uses a Google popup for administrator authentication', () => {
  assert.equal(adminAuthFlow, 'popup');
});

test('uses in-memory Firebase Auth persistence for privacy-restricted browsers', () => {
  const client = readFileSync(new URL('../lib/calendar/client.ts', import.meta.url), 'utf8');
  assert.match(client, /initializeAuth/);
  assert.match(client, /inMemoryPersistence/);
  assert.match(client, /browserPopupRedirectResolver/);
});

test('allows Firebase Google API loader in the Hosting CSP', () => {
  const hosting = readFileSync(new URL('../firebase.json', import.meta.url), 'utf8');
  assert.match(hosting, /script-src[^\n]*https:\/\/apis\.google\.com/);
  assert.match(hosting, /script-src[^\n]*https:\/\/twojpsycholog\.pl/);
  assert.match(hosting, /style-src[^\n]*https:\/\/twojpsycholog\.pl/);
  assert.match(hosting, /connect-src[^\n]*https:\/\/twojpsycholog\.pl/);
});

test('creates single and recurring slots transactionally without overwriting conflicts', () => {
  const client = readFileSync(new URL('../lib/calendar/client.ts', import.meta.url), 'utf8');
  assert.match(client, /createRecurringSlots/);
  assert.match(client, /blockSlots/);
  assert.match(client, /onProgress/);
  assert.match(client, /BLOCK_CHUNK_SIZE/);
  assert.match(client, /BLOCK_CONCURRENCY/);
  assert.match(client, /writeBatch/);
  assert.match(client, /retryWithBackoff/);
  assert.match(client, /permission-denied/);
  assert.match(client, /runTransaction/);
  assert.match(client, /transaction\.get/);
  assert.match(client, /Termin już istnieje/);
  assert.match(client, /calendarAvailabilityRules/);
  assert.match(client, /virtual/);
});

test('admin form exposes status and weekly recurrence choices', () => {
  const admin = readFileSync(new URL('../components/CalendarAdmin.tsx', import.meta.url), 'utf8');
  const client = readFileSync(new URL('../lib/calendar/client.ts', import.meta.url), 'utf8');
  assert.match(admin, /Zablokuj wiele terminów/);
  assert.match(admin, /Wybierz dni tygodnia/);
  assert.match(admin, /blockSlots/);
  assert.match(admin, /Powtarzaj co/);
  assert.match(admin, /Co 2 tygodnie/);
  assert.match(admin, /Co 3 tygodnie/);
  assert.match(admin, /Zablokuj zaplanowane weekendy/);
  assert.match(admin, /PLANNED_BLOCKED_DATES_2026_2027/);
  assert.doesNotMatch(admin, /type="datetime-local"/);
  assert.match(admin, /calendar-admin-month-grid/);
  assert.match(admin, /calendar-admin-day/);
  assert.match(admin, /calendar-admin-hour/);
  assert.match(admin, /Zablokuj wybrany termin/);
  assert.match(admin, /calendar-admin-exceptions/);
  assert.match(admin, /calendar-admin-bookings/);
  assert.match(admin, /calendar-admin-year/);
  assert.match(admin, /groupByYear/);
  assert.match(admin, /<details/);
  assert.match(admin, /selectedSlot\.status === 'available' && <button/);
  assert.match(admin, /slot\.status === 'available' && <button/);
  assert.match(admin, /blockProgress/);
  assert.match(admin, /Blokowanie terminów/);
  assert.match(admin, /calendar-admin-range-picker/);
  assert.match(admin, /blockPicking/);
  assert.match(admin, /Początek/);
  assert.match(admin, /Koniec/);
  assert.match(admin, /Wpisz początek/);
  assert.match(admin, /Wpisz koniec/);
  assert.match(admin, /exceptionsOpen/);
  assert.match(admin, /bookingsOpen/);
  assert.match(admin, /const dateKeyFormatter/);
  assert.match(admin, /const timeKeyFormatter/);
  assert.match(admin, /slotMetadata/);
  assert.match(admin, /monthSlotsByDay/);
  assert.match(client, /shouldEmit/);
  assert.match(admin, /<progress/);
});

test('public booking requires a phone and homepage embeds the calendar', () => {
  const booking = readFileSync(new URL('../components/AvailabilityCalendar.tsx', import.meta.url), 'utf8');
  const bookingForm = readFileSync(new URL('../components/CalendarBookingForm.tsx', import.meta.url), 'utf8');
  const client = readFileSync(new URL('../lib/calendar/client.ts', import.meta.url), 'utf8');
  const rules = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
  const homepage = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8');
  assert.match(bookingForm, /name="phone"|id="phone"/);
  assert.match(bookingForm, /type="tel"/);
  assert.match(bookingForm, /name="phone" required/);
  assert.match(client, /validBookingContact\(clean\)/);
  assert.match(rules, /request\.resource\.data\.phone\.size\(\) >= 6/);
  assert.match(homepage, /BookingPicker/);
  assert.match(readFileSync(new URL('../components/BookingPicker.tsx', import.meta.url), 'utf8'), /import\('.\/AvailabilityCalendar'\)/);
  assert.match(client, /isBookableWithLead/);
  assert.match(booking, /calendar-month-grid/);
  assert.doesNotMatch(booking, /Niedostępny/);
  assert.doesNotMatch(booking, /'Zajęty'/);
  assert.doesNotMatch(booking, /Rezerwacja jest możliwa najpóźniej 2 godziny/);
  assert.doesNotMatch(booking, /Nie wpisuj w formularzu/);
  assert.doesNotMatch(homepage, /Nie wpisuj w formularzu/);
  assert.doesNotMatch(booking, /Zajęte godziny są oznaczone na szaro/);
  assert.doesNotMatch(homepage, /Zajęte godziny są oznaczone na szaro/);
  assert.doesNotMatch(booking, /Rezerwacja min\. 2 h/);
  assert.match(booking, /dateKeyFormatter/);
  assert.match(booking, /slotsByDay/);
  assert.match(booking, /CalendarBookingForm/);
  assert.match(booking, /slot\.status === 'available' && isBookableWithLead/);
  assert.match(booking, /catch \(problem\)[\s\S]*setSelectedSlot\(null\)/);
});

test('calendar controls use valid native semantics and matching accessible names', () => {
  const booking = readFileSync(new URL('../components/AvailabilityCalendar.tsx', import.meta.url), 'utf8');
  const admin = readFileSync(new URL('../components/CalendarAdmin.tsx', import.meta.url), 'utf8');
  assert.doesNotMatch(booking, /role="grid(cell|columnheader)?"/);
  assert.doesNotMatch(admin, /role="grid(cell|columnheader)?"/);
  assert.match(booking, /aria-label=\{`\$\{dayNumber\}[\s\S]*availableCount[\s\S]*wolne/);
});

test('public calendar reads only materialized free slots while admin keeps the private watcher', () => {
  const client = readFileSync(new URL('../lib/calendar/client.ts', import.meta.url), 'utf8');
  const booking = readFileSync(new URL('../components/AvailabilityCalendar.tsx', import.meta.url), 'utf8');
  const admin = readFileSync(new URL('../components/CalendarAdmin.tsx', import.meta.url), 'utf8');
  assert.match(client, /watchPublicSlots/);
  assert.match(client, /calendarPublicSlots/);
  assert.match(client, /where\('status', '==', 'available'\)/);
  assert.match(client, /syncPublicAvailability/);
  assert.match(client, /transaction\.delete\(publicRef\)/);
  assert.match(booking, /watchPublicSlots/);
  assert.match(admin, /watchAdminSlots/);
});

test('public calendar uses a one-shot month read instead of a persistent Firestore listener', () => {
  const client = readFileSync(new URL('../lib/calendar/client.ts', import.meta.url), 'utf8');
  const publicFunction = client.match(/export function watchPublicSlots[\s\S]*?\n}\n\nexport function watchSlots/)[0];
  assert.match(publicFunction, /getDocs\(publicQuery\)/);
  assert.doesNotMatch(publicFunction, /onSnapshot\(/);
});

test('privacy policy explains calendar booking data', () => {
  const privacy = readFileSync(new URL('../app/polityka-prywatnosci/page.tsx', import.meta.url), 'utf8');
  assert.match(privacy, /rezerwacj/);
  assert.match(privacy, /imię.*e-mail.*telefon|e-mail.*telefon.*imię/s);
  assert.match(privacy, /danych medycznych|informacji medycznych/);
});

test('contact booking includes the TwójPsycholog widget and keeps a fallback link', () => {
  const bookingContact = readFileSync(new URL('../components/BookingAndContact.tsx', import.meta.url), 'utf8');
  const widget = readFileSync(new URL('../components/TwojPsychologWidget.tsx', import.meta.url), 'utf8');
  assert.match(bookingContact, /TwojPsychologWidget/);
  assert.match(widget, /data-twoj-psycholog-therapist-id="11609"/);
  assert.match(widget, /data-twoj-psycholog-variant="simple"/);
  assert.match(widget, /twoj-psycholog-widget\.js/);
  assert.match(widget, /config\.twojPsychologUrl/);
});

test('professional profiles include the Zaufany Psycholog logo and profile', () => {
  const profiles = readFileSync(new URL('../lib/professional-profiles.ts', import.meta.url), 'utf8');
  const links = readFileSync(new URL('../components/ProfileLinks.tsx', import.meta.url), 'utf8');
  const hosting = readFileSync(new URL('../firebase.json', import.meta.url), 'utf8');
  assert.match(profiles, /Zaufany Psycholog/);
  assert.match(profiles, /zaufany-psycholog\.pl\/specjalista\/grzegorz-plebaniak/);
  assert.match(profiles, /zaufany-psycholog-logo\.webp/);
  assert.match(links, /icon\.startsWith\('http'\)/);
  assert.match(hosting, /img-src[^\n]*https:\/\/www\.zaufany-psycholog\.pl/);
});

test('robots explicitly allow Google crawlers while keeping AI bot policy unchanged', () => {
  const robots = readFileSync(new URL('../app/robots.ts', import.meta.url), 'utf8');
  assert.match(robots, /Googlebot/);
  assert.match(robots, /Google-InspectionTool/);
  assert.match(robots, /GoogleOther/);
  assert.match(robots, /GPTBot.*ClaudeBot/);
});
