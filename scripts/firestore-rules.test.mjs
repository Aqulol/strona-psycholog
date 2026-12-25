// Testy reguł Firestore dla publicznej rezerwacji. Uruchamianie: npm run test:rules
// (startuje emulator Firestore przez firebase-tools; potrzebna Java).
import { after, before, beforeEach, describe, test } from 'node:test';
import { readFileSync } from 'node:fs';
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { collection, deleteDoc, doc, getDoc, getDocs, limit, orderBy, query, serverTimestamp, setDoc, Timestamp, where, writeBatch } from 'firebase/firestore';

const ADMIN_EMAIL = 'gpplebaniak@gmail.com';
const DAY = 24 * 60 * 60 * 1000;
let env;
let counter = 0;

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-strona-psycholog',
    firestore: { rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8'), host: '127.0.0.1', port: 8080 },
  });
});
after(async () => { await env?.cleanup(); });
beforeEach(async () => { await env.clearFirestore(); });

const anonymous = uid => env.authenticatedContext(uid, { firebase: { sign_in_provider: 'anonymous' } }).firestore();
const admin = () => env.authenticatedContext('admin', { email: ADMIN_EMAIL, email_verified: true, firebase: { sign_in_provider: 'google.com' } }).firestore();

// Wolny termin za `hours` godzin, opublikowany przez admina (z pominięciem reguł).
async function publicSlot(hours = 48) {
  const id = `slot-${++counter}`;
  const startMs = Math.floor((Date.now() + hours * 60 * 60 * 1000) / 60_000) * 60_000;
  const slot = { id, start: new Date(startMs).toISOString(), end: new Date(startMs + 50 * 60_000).toISOString(), status: 'available' };
  await env.withSecurityRulesDisabled(async context => { await setDoc(doc(context.firestore(), 'calendarPublicSlots', id), slot); });
  return slot;
}

// Ten sam zapis co reserveSlot() w lib/calendar/client.ts; `change` pozwala zepsuć jedno pole.
function book(db, uid, slot, change = {}) {
  const expireAt = Timestamp.fromMillis(new Date(slot.start).getTime() + 365 * DAY);
  const booking = { slotId: slot.id, ownerUid: uid, name: 'Jan', email: 'jan@example.pl', phone: '600 600 600', createdAt: serverTimestamp(), expireAt, ...change.booking };
  const batch = writeBatch(db);
  batch.delete(doc(db, 'calendarPublicSlots', slot.id));
  batch.set(doc(db, 'calendarSlots', slot.id), { id: slot.id, start: slot.start, end: slot.end, status: 'booked', bookedAt: serverTimestamp(), ...change.slot });
  batch.set(doc(db, 'calendarBookings', slot.id), booking);
  batch.set(doc(db, 'calendarBookers', uid), { slotId: slot.id, createdAt: serverTimestamp(), expireAt: booking.expireAt, ...change.booker });
  return batch.commit();
}

describe('publiczna rezerwacja', () => {
  test('poprawna konsultacja przechodzi', async () => { await assertSucceeds(book(anonymous('u1'), 'u1', await publicSlot())); });
  test('bezpłatna rozmowa (service=rozmowa) przechodzi', async () => { await assertSucceeds(book(anonymous('u1'), 'u1', await publicSlot(), { booking: { service: 'rozmowa' } })); });
  test('inna wartość service jest odrzucana', async () => { await assertFails(book(anonymous('u1'), 'u1', await publicSlot(), { booking: { service: 'inne' } })); });
  test('miejsce: tylko gabinet albo online', async () => {
    await assertSucceeds(book(anonymous('u1'), 'u1', await publicSlot(), { booking: { place: 'online' } }));
    await assertSucceeds(book(anonymous('u2'), 'u2', await publicSlot(), { booking: { place: 'gabinet' } }));
    await assertFails(book(anonymous('u3'), 'u3', await publicSlot(), { booking: { place: 'inne' } }));
  });
  test('odwołanie: admin usuwa rezerwację i zwalnia termin, pacjent nie może', async () => {
    const slot = await publicSlot();
    await assertSucceeds(book(anonymous('u1'), 'u1', slot));
    const cancel = db => {
      const batch = writeBatch(db);
      batch.delete(doc(db, 'calendarSlots', slot.id));
      batch.delete(doc(db, 'calendarBookings', slot.id));
      batch.set(doc(db, 'calendarPublicSlots', slot.id), slot);
      return batch.commit();
    };
    await assertFails(cancel(anonymous('u1')));
    await assertSucceeds(cancel(admin()));
    await assertSucceeds(book(anonymous('u2'), 'u2', slot));
  });
  test('druga rezerwacja w tej samej sesji jest odrzucana', async () => {
    const db = anonymous('u1');
    await assertSucceeds(book(db, 'u1', await publicSlot(48)));
    await assertFails(book(db, 'u1', await publicSlot(72)));
  });
  test('zmienione godziny terminu są odrzucane', async () => {
    const slot = await publicSlot();
    await assertFails(book(anonymous('u1'), 'u1', { ...slot, start: new Date(Date.now() + 5 * DAY).toISOString() }));
  });
  test('termin bez wolnego slotu jest odrzucany', async () => {
    await assertFails(book(anonymous('u1'), 'u1', { id: 'brak', start: new Date(Date.now() + 2 * DAY).toISOString(), end: new Date(Date.now() + 3 * DAY).toISOString() }));
  });
  test('termin za mniej niż 2 godziny jest odrzucany', async () => { await assertFails(book(anonymous('u1'), 'u1', await publicSlot(1))); });
  test('termin z przeszłości jest odrzucany', async () => { await assertFails(book(anonymous('u1'), 'u1', await publicSlot(-24))); });
  test('createdAt musi być czasem serwera', async () => { await assertFails(book(anonymous('u1'), 'u1', await publicSlot(), { booking: { createdAt: Timestamp.fromDate(new Date('2000-01-01')) } })); });
  test('bookedAt musi być czasem serwera', async () => { await assertFails(book(anonymous('u1'), 'u1', await publicSlot(), { slot: { bookedAt: Timestamp.fromDate(new Date('2000-01-01')) } })); });
  test('expireAt poza ok. 12 miesiącami od spotkania jest odrzucany', async () => {
    const slot = await publicSlot();
    await assertFails(book(anonymous('u1'), 'u1', slot, { booking: { expireAt: Timestamp.fromMillis(Date.now() + 3650 * DAY) } }));
  });
  test('imię ze znakami sterującymi jest odrzucane', async () => { await assertFails(book(anonymous('u1'), 'u1', await publicSlot(), { booking: { name: 'Jan\u0007' } })); });
  // Te same przypadki co contact-worker/booking-contract.test.mjs: reguły nie mogą przyjąć tego, co Worker odrzuci.
  for (const [label, booking] of [['telefon 6 cyfr', { phone: '600600' }], ['telefon 16 cyfr', { phone: '1234567890123456' }], ['e-mail z polską literą', { email: 'łukasz@example.pl' }], ['e-mail z podwójną kropką', { email: 'jan..test@example.pl' }]]) {
    test(`${label} jest odrzucany`, async () => { await assertFails(book(anonymous('u1'), 'u1', await publicSlot(), { booking })); });
  }
  test('telefon +48 z nawiasami i e-mail z plusem przechodzą', async () => { await assertSucceeds(book(anonymous('u1'), 'u1', await publicSlot(), { booking: { phone: '+48 (71) 600-60-60', email: 'jan+wizyta@example.pl' } })); });
  test('rezerwacja na cudzy uid jest odrzucana', async () => { await assertFails(book(anonymous('u1'), 'u2', await publicSlot())); });
  test('logowanie inne niż anonimowe nie rezerwuje', async () => {
    const db = env.authenticatedContext('u1', { firebase: { sign_in_provider: 'password' } }).firestore();
    await assertFails(book(db, 'u1', await publicSlot()));
  });
});

describe('dostęp do danych', () => {
  test('anonim nie czyta, nie zmienia i nie usuwa rezerwacji', async () => {
    const slot = await publicSlot();
    await assertSucceeds(book(anonymous('u1'), 'u1', slot));
    const db = anonymous('u1');
    await assertFails(getDoc(doc(db, 'calendarBookings', slot.id)));
    await assertFails(setDoc(doc(db, 'calendarBookings', slot.id), { name: 'X' }));
    await assertFails(deleteDoc(doc(db, 'calendarSlots', slot.id)));
    await assertFails(getDoc(doc(db, 'calendarBookers', 'u1')));
  });
  test('wolne terminy są publiczne, zajęte nie', async () => {
    const slot = await publicSlot();
    const db = env.unauthenticatedContext().firestore();
    await assertSucceeds(getDoc(doc(db, 'calendarPublicSlots', slot.id)));
    await assertFails(getDoc(doc(db, 'calendarSlots', slot.id)));
  });
  // Lista bez limitu zużyłaby dzienny limit odczytów; limit jak PUBLIC_SLOTS_QUERY_LIMIT w lib/calendar/client.ts.
  test('wolne terminy: lista tylko z limitem do 500, admin bez limitu', async () => {
    await publicSlot();
    const db = env.unauthenticatedContext().firestore();
    const slots = collection(db, 'calendarPublicSlots');
    await assertFails(getDocs(slots));
    await assertFails(getDocs(query(slots, where('status', '==', 'available'), limit(501))));
    await assertSucceeds(getDocs(query(slots, where('status', '==', 'available'), where('start', '>=', '2027-01-01T00:00:00.000Z'), orderBy('start'), limit(500))));
    await assertSucceeds(getDocs(collection(admin(), 'calendarPublicSlots')));
  });
  test('admin czyta rezerwacje i publikuje terminy', async () => {
    await assertSucceeds(getDoc(doc(admin(), 'calendarBookings', 'x')));
    await assertSucceeds(setDoc(doc(admin(), 'calendarPublicSlots', 'p1'), { id: 'p1', start: 'a', end: 'b', status: 'available' }));
  });
  test('admin zapisuje horyzont publicznych terminów, anonim nie', async () => {
    await assertSucceeds(setDoc(doc(admin(), 'calendarPublicSync', 'daily-default'), { version: 1, syncedAt: serverTimestamp(), horizon: '2028-12-09', written: 0, deleted: 0 }));
    await assertSucceeds(setDoc(doc(admin(), 'calendarPublicSync', 'daily-default'), { horizon: '2029-01-01', extendedAt: serverTimestamp() }, { merge: true }));
    await assertFails(setDoc(doc(anonymous('u1'), 'calendarPublicSync', 'daily-default'), { horizon: '2099-01-01' }, { merge: true }));
    await assertFails(getDoc(doc(anonymous('u1'), 'calendarPublicSync', 'daily-default')));
  });
  test('admin wyszukuje i usuwa przeterminowane rezerwacje i znaczniki', async () => {
    const db = admin();
    const now = Timestamp.now();
    await assertSucceeds(getDocs(query(collection(db, 'calendarBookings'), where('expireAt', '<', now))));
    await assertSucceeds(getDocs(query(collection(db, 'calendarBookers'), where('expireAt', '<', now))));
    await assertSucceeds(deleteDoc(doc(db, 'calendarBookings', 'x')));
    await assertSucceeds(deleteDoc(doc(db, 'calendarBookers', 'x')));
  });
  test('anonim nie wyszukuje znaczników sesji', async () => {
    await assertFails(getDocs(query(collection(anonymous('u1'), 'calendarBookers'), where('expireAt', '<', Timestamp.now()))));
  });
  test('ten sam e-mail bez weryfikacji lub przez hasło nie jest adminem', async () => {
    const fake = env.authenticatedContext('x', { email: ADMIN_EMAIL, email_verified: false, firebase: { sign_in_provider: 'password' } }).firestore();
    await assertFails(getDoc(doc(fake, 'calendarBookings', 'x')));
  });
  test('inne kolekcje są zamknięte', async () => { await assertFails(setDoc(doc(anonymous('u1'), 'messages', 'x'), { a: 1 })); });
});
