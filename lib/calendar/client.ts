'use client';

import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';
import {
  browserPopupRedirectResolver, initializeAuth, inMemoryPersistence,
  onAuthStateChanged, signInAnonymously, signInWithPopup, signOut,
  GoogleAuthProvider, type Auth, type User,
} from 'firebase/auth';
import {
  collection, deleteDoc, doc, getDoc, getDocs, getDocsFromServer, getFirestore, limit, onSnapshot, orderBy, query,
  runTransaction, serverTimestamp, setDoc, Timestamp, where, writeBatch, type Firestore,
} from 'firebase/firestore';
import { calendarAdminEmail, calendarConfigured, firebaseConfig } from './config';
import { isBookableWithLead } from './model.mjs';
import { isOpenSlot, isWeekendSlot, SCHEDULE_VERSION, scheduleSlotInputs, WEEKEND_SCHEDULE_ID } from './schedule.mjs';
import { reservationMessage } from './notification.mjs';
import type { BookingPlace, BookingService } from './services';
import { adminAuthFlow } from './auth.mjs';
import { contactEndpoint } from '../contact-endpoint.mjs';
import { validBookingContact } from '../booking-contact.mjs';
import { BULK_BLOCK_CHUNK_SIZE, retryWithBackoff, uniqueAvailableSlots } from './bulk.mjs';
import { horizonAfter, missingPublicRange } from './sync.mjs';

export type SlotStatus = 'available' | 'booked' | 'blocked';

export type CalendarSlot = {
  id: string;
  start: string;
  end: string;
  status: SlotStatus;
  virtual?: boolean;
};

export type CalendarAvailabilityRule = {
  id: string;
  type: 'daily';
  startHour: number;
  endHour: number;
};

export type BookingDetails = {
  name: string;
  email: string;
  phone: string;
  /** Tylko konsultacja; bezpłatna rozmowa jest zawsze telefoniczna. */
  place?: BookingPlace;
};

export type CalendarBooking = BookingDetails & {
  slotId: string;
  service?: BookingService;
  createdAt?: string;
};

let app: FirebaseApp | undefined;
let auth: Auth | undefined;
let db: Firestore | undefined;

function services() {
  if (!calendarConfigured) throw new Error('Kalendarz nie jest jeszcze skonfigurowany.');
  if (!app) {
    const existing = getApps()[0];
    app = existing ?? initializeApp(firebaseConfig);
    // App Check (reCAPTCHA v3) chroni Firestore/Auth przed skryptami. Bez klucza strona działa jak dotąd.
    // Skrypt reCAPTCHA ładuje się dopiero tutaj, czyli tylko na stronach z kalendarzem.
    // Tylko przy nowej aplikacji: po przeładowaniu modułu (HMR) App Check już działa.
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    if (siteKey && !existing) initializeAppCheck(app, { provider: new ReCaptchaV3Provider(siteKey), isTokenAutoRefreshEnabled: true });
  }
  // Bez popupRedirectResolver: inaczej każdy pacjent oglądający terminy pobiera skrypty logowania Google.
  // Resolver jest podawany tylko w funkcjach logowania admina.
  auth ??= initializeAuth(app, { persistence: inMemoryPersistence });
  db ??= getFirestore(app);
  return { auth, db };
}

function asSlot(id: string, value: Record<string, unknown>): CalendarSlot {
  if (typeof value.start !== 'string' || typeof value.end !== 'string' ||
      !['available', 'booked', 'blocked'].includes(String(value.status))) {
    throw new Error('Nieprawidłowy termin w bazie.');
  }
  return { id, start: value.start, end: value.end, status: value.status as SlotStatus };
}

export function watchAdminSlots(onChange: (slots: CalendarSlot[]) => void, onError: (error: Error) => void, shouldEmit: () => boolean = () => true) {
  const { db } = services();
  let concrete: CalendarSlot[] = [];
  let rule: CalendarAvailabilityRule | null = null;
  let concreteReady = false;
  let ruleReady = false;
  let virtualSlots: CalendarSlot[] = [];
  let virtualKey = '';
  const emit = () => {
    if (!concreteReady || !ruleReady || !shouldEmit()) return;
    try {
      const nextVirtualKey = rule ? `${rule.startHour}-${rule.endHour}` : 'none';
      if (nextVirtualKey !== virtualKey) {
        virtualSlots = rule ? scheduleSlotInputs(new Date(), 730, rule.startHour, rule.endHour).map(slot => ({ ...slot, virtual: true })) : [];
        virtualKey = nextVirtualKey;
      }
      const merged = new Map<string, CalendarSlot>(virtualSlots.map(slot => [slot.id, slot]));
      concrete.forEach(slot => merged.set(slot.id, slot));
      onChange([...merged.values()].sort((left, right) => left.start.localeCompare(right.start)));
    } catch (error) { onError(error instanceof Error ? error : new Error('Nieprawidłowa reguła dostępności.')); }
  };
  const unsubscribeSlots = onSnapshot(query(collection(db, 'calendarSlots'), orderBy('start')), snapshot => {
    try { concrete = snapshot.docs.map(item => asSlot(item.id, item.data())); concreteReady = true; emit(); }
    catch (error) { onError(error instanceof Error ? error : new Error('Nieprawidłowe dane kalendarza.')); }
  }, error => onError(error));
  const unsubscribeRules = onSnapshot(collection(db, 'calendarAvailabilityRules'), snapshot => {
    const item = snapshot.docs.find(candidate => candidate.id === 'daily-default');
    if (!item) rule = null;
    else {
      const value = item.data();
      rule = { id: item.id, type: 'daily', startHour: Number(value.startHour), endHour: Number(value.endHour) };
    }
    ruleReady = true;
    emit();
  }, error => onError(error));
  return () => { unsubscribeSlots(); unsubscribeRules(); };
}

function monthBounds(month: string) {
  const [year, monthNumber] = month.split('-').map(Number);
  const start = new Date(Date.UTC(year, monthNumber - 1, 1));
  const end = new Date(Date.UTC(year, monthNumber, 1));
  return { start: start.toISOString(), end: end.toISOString() };
}

// Musi być <= limitu `list` dla calendarPublicSlots w firestore.rules (miesiąc to ok. 31 × 10 = 310 terminów).
export const PUBLIC_SLOTS_QUERY_LIMIT = 500;

export function watchPublicSlots(month: string, onChange: (slots: CalendarSlot[]) => void, onError: (error: Error) => void) {
  const { db } = services();
  const bounds = monthBounds(month);
  const publicQuery = query(
    collection(db, 'calendarPublicSlots'),
    where('status', '==', 'available'),
    where('start', '>=', bounds.start),
    where('start', '<', bounds.end),
    orderBy('start'),
    limit(PUBLIC_SLOTS_QUERY_LIMIT),
  );
  let cancelled = false;
  // Z serwera: przy braku połączenia getDocs() oddaje pustą listę, czyli fałszywe „brak terminów”.
  void getDocsFromServer(publicQuery).then(snapshot => {
    if (cancelled) return;
    try { onChange(snapshot.docs.map(item => asSlot(item.id, item.data())).sort((left, right) => left.start.localeCompare(right.start))); }
    catch (error) { onError(error instanceof Error ? error : new Error('Nieprawidłowe dane dostępności.')); }
  }).catch(() => {
    if (!cancelled) onError(new Error('Nie udało się pobrać terminów. Proszę odświeżyć stronę albo skontaktować się z gabinetem.'));
  });
  return () => { cancelled = true; };
}

// Reguły pozwalają na jedną rezerwację w jednej sesji (jedno wejście na stronę).
const SESSION_LIMIT_MESSAGE = 'W jednej wizycie na stronie można zarezerwować jeden termin. Kolejny termin proszę umówić telefonicznie lub e-mailem.';
// Dane rezerwacji usuwa purgeExpiredBookings() ok. 12 miesięcy po spotkaniu (patrz polityka prywatności).
const BOOKING_RETENTION_DAYS = 365;
const CONNECTION_MESSAGE = 'Nie udało się połączyć z kalendarzem i potwierdzić rezerwacji. Proszę spróbować ponownie albo skontaktować się z gabinetem.';
let bookedThisSession = false;

export async function reserveSlot(slot: CalendarSlot, details: BookingDetails, service: BookingService = 'konsultacja') {
  const { auth, db } = services();
  if (!isBookableWithLead(slot.start)) throw new Error('Rezerwacji można dokonać najpóźniej 2 godziny przed sesją.');
  if (bookedThisSession) throw new Error(SESSION_LIMIT_MESSAGE);
  const user = auth.currentUser ?? (await signInAnonymously(auth).catch(() => { throw new Error(CONNECTION_MESSAGE); })).user;
  const bookerRef = doc(db, 'calendarBookers', user.uid);
  const expireAt = Timestamp.fromMillis(new Date(slot.start).getTime() + BOOKING_RETENTION_DAYS * 24 * 60 * 60 * 1000);
  const slotRef = doc(db, 'calendarSlots', slot.id);
  const publicRef = doc(db, 'calendarPublicSlots', slot.id);
  const bookingRef = doc(db, 'calendarBookings', slot.id);
  const clean = { name: details.name.trim(), email: details.email.trim(), phone: details.phone.trim() };
  if (service === 'konsultacja' && !details.place) throw new Error('Proszę wybrać spotkanie w gabinecie albo online.');
  if (!validBookingContact(clean)) throw new Error('Proszę podać imię, poprawny e-mail i numer telefonu.');
  await runTransaction(db, async transaction => {
    const current = await transaction.get(publicRef);
    if (!current.exists() || current.data().status !== 'available') throw new Error('Ten termin został właśnie zajęty. Proszę wybrać inny.');
    transaction.delete(publicRef);
    transaction.set(slotRef, { id: slot.id, start: slot.start, end: slot.end, status: 'booked', bookedAt: serverTimestamp() }, { merge: true });
    // Rozmowa ma pole service, konsultacja pole place (gabinet albo online).
    transaction.set(bookingRef, { slotId: slot.id, ownerUid: user.uid, ...clean, ...(service === 'rozmowa' ? { service } : { place: details.place }), createdAt: serverTimestamp(), expireAt });
    transaction.set(bookerRef, { slotId: slot.id, createdAt: serverTimestamp(), expireAt });
  }).catch(error => {
    // Odrzucenie przez reguły (np. termin za mniej niż 2 h według zegara serwera) zamiast surowego błędu Firebase.
    const code = (error as { code?: string })?.code;
    if (code === 'permission-denied') throw new Error('Nie udało się zapisać tego terminu. Proszę wybrać termin co najmniej 2 godziny od teraz albo skontaktować się z gabinetem.');
    if (code) throw new Error(CONNECTION_MESSAGE);
    throw error;
  });
  bookedThisSession = true;
  let notified = false;
  const endpoint = contactEndpoint(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT);
  if (endpoint) {
    try {
      // Rezerwacja jest już zapisana; powiadomienie nie może zawiesić przycisku, więc ma limit czasu.
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        name: clean.name, email: clean.email, phone: clean.phone, subject: service === 'rozmowa' ? 'Bezpłatna rozmowa z kalendarza' : 'Rezerwacja terminu z kalendarza', website: '', message: reservationMessage(slot, { ...clean, place: details.place }, service),
      }), signal: AbortSignal.timeout(18_000), credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', cache: 'no-store' });
      notified = response.ok;
    } catch { notified = false; }
  }
  return { notified };
}

export function watchAuth(onChange: (user: User | null) => void, onError?: (error: Error) => void) {
  const { auth } = services();
  const notify = (user: User | null) => {
    if (user && !isAdmin(user)) {
      void signOut(auth);
      onError?.(new Error('To konto nie ma uprawnień do panelu.'));
      onChange(null);
      return;
    }
    onChange(user);
  };
  return onAuthStateChanged(auth, notify);
}

export async function signInAdmin() {
  const { auth } = services();
  const provider = new GoogleAuthProvider();
  if (adminAuthFlow === 'popup') {
    await signInWithPopup(auth, provider, browserPopupRedirectResolver);
    return;
  }
  throw new Error('Nieobsługiwany tryb logowania.');
}

export function isAdmin(user: User | null) {
  return user?.email === calendarAdminEmail;
}

export async function logOut() {
  const { auth } = services();
  await signOut(auth);
}

export async function setDailyAvailability(enabled = true) {
  const { db } = services();
  const ruleRef = doc(db, 'calendarAvailabilityRules', 'daily-default');
  if (!enabled) {
    await deleteDoc(ruleRef);
    return;
  }
  await setDoc(ruleRef, { type: 'daily', startHour: 10, endHour: 20, sessionMinutes: 50 });
}

const PUBLIC_SYNC_CHUNK_SIZE = 450;
export type PublicSyncProgress = { completed: number; total: number; written: number; deleted: number };

export async function syncPublicAvailability(onProgress?: (progress: PublicSyncProgress) => void, force = false) {
  const { db } = services();
  const metaRef = doc(db, 'calendarPublicSync', 'daily-default');
  const meta = await getDoc(metaRef);
  if (!force && meta.exists() && meta.data().schedule === SCHEDULE_VERSION) return extendPublicAvailability(db, metaRef, meta.data(), onProgress);
  const horizon = horizonAfter(new Date());

  const [ruleSnapshot, concreteSnapshot, publicSnapshot] = await Promise.all([
    getDoc(doc(db, 'calendarAvailabilityRules', 'daily-default')),
    getDocs(query(collection(db, 'calendarSlots'), orderBy('start'))),
    getDocs(collection(db, 'calendarPublicSlots')),
  ]);
  const ruleValue = ruleSnapshot.exists() ? ruleSnapshot.data() : null;
  const virtual = ruleValue ? scheduleSlotInputs(new Date(), 730, Number(ruleValue.startHour), Number(ruleValue.endHour)) : [];
  const merged = new Map<string, CalendarSlot>(virtual.map(slot => [slot.id, slot]));
  concreteSnapshot.docs.forEach(item => merged.set(item.id, asSlot(item.id, item.data())));
  const desired = [...merged.values()].filter(slot => slot.status === 'available');
  const desiredIds = new Set(desired.map(slot => slot.id));
  const operations: PublicOperation[] = [];
  // Już opublikowanych nie zapisujemy ponownie: mniej zapisów i brak wskrzeszania terminu zarezerwowanego w trakcie.
  const publicIds = new Set(publicSnapshot.docs.map(item => item.id));
  desired.filter(slot => !publicIds.has(slot.id)).forEach(slot => operations.push({ kind: 'set', slot, ref: doc(db, 'calendarPublicSlots', slot.id) }));
  publicSnapshot.docs.forEach(item => { if (!desiredIds.has(item.id)) operations.push({ kind: 'delete', ref: doc(db, 'calendarPublicSlots', item.id) }); });

  const { written, deleted } = await commitPublicOperations(db, operations, onProgress);
  await setDoc(metaRef, { version: 1, schedule: SCHEDULE_VERSION, syncedAt: serverTimestamp(), horizon, written, deleted });
  return { skipped: false, written, deleted };
}

type PublicOperation = { kind: 'set' | 'delete'; slot?: CalendarSlot; ref: ReturnType<typeof doc> };

async function commitPublicOperations(db: Firestore, operations: PublicOperation[], onProgress?: (progress: PublicSyncProgress) => void) {
  let written = 0;
  let deleted = 0;
  onProgress?.({ completed: 0, total: operations.length, written, deleted });
  for (let index = 0; index < operations.length; index += PUBLIC_SYNC_CHUNK_SIZE) {
    const chunk = operations.slice(index, index + PUBLIC_SYNC_CHUNK_SIZE);
    await retryWithBackoff(async () => {
      const batch = writeBatch(db);
      chunk.forEach(operation => {
        if (operation.kind === 'set' && operation.slot) batch.set(operation.ref, { id: operation.slot.id, start: operation.slot.start, end: operation.slot.end, status: 'available' });
        else batch.delete(operation.ref);
      });
      await batch.commit();
    });
    written += chunk.filter(operation => operation.kind === 'set').length;
    deleted += chunk.filter(operation => operation.kind === 'delete').length;
    onProgress?.({ completed: Math.min(index + chunk.length, operations.length), total: operations.length, written, deleted });
  }
  return { written, deleted };
}

// Dopisuje tylko dni między zapisanym horyzontem a dziś + 730 dni (bez pełnej resynchronizacji).
async function extendPublicAvailability(db: Firestore, metaRef: ReturnType<typeof doc>, meta: Record<string, unknown>, onProgress?: (progress: PublicSyncProgress) => void) {
  const skipped = { skipped: true, written: 0, deleted: 0 };
  const syncedAt = meta.syncedAt instanceof Timestamp ? meta.syncedAt.toDate() : null;
  // Znacznik sprzed pola horizon: pierwsza synchronizacja publikowała syncedAt + 730 dni.
  const horizon = typeof meta.horizon === 'string' ? meta.horizon : syncedAt ? horizonAfter(syncedAt) : null;
  if (!horizon) return skipped;
  const range = missingPublicRange(new Date(), horizon);
  if (!range) return skipped;
  const ruleSnapshot = await getDoc(doc(db, 'calendarAvailabilityRules', 'daily-default'));
  // Bez reguły nie przesuwamy horyzontu, żeby po jej włączeniu dopisać pominięte dni.
  if (!ruleSnapshot.exists()) return skipped;
  const ruleValue = ruleSnapshot.data();
  const virtual = scheduleSlotInputs(range.start, range.days, Number(ruleValue.startHour), Number(ruleValue.endHour));
  const merged = new Map<string, CalendarSlot>(virtual.map(slot => [slot.id, slot]));
  if (virtual.length) {
    // Zajęte i zablokowane terminy z tego zakresu nie trafiają do publicznej listy (jak w pełnej synchronizacji).
    const concrete = await getDocs(query(collection(db, 'calendarSlots'), where('start', '>=', virtual[0].start), where('start', '<=', virtual[virtual.length - 1].start), orderBy('start')));
    concrete.docs.forEach(item => merged.set(item.id, asSlot(item.id, item.data())));
  }
  const operations: PublicOperation[] = [...merged.values()].filter(slot => slot.status === 'available')
    .map(slot => ({ kind: 'set', slot, ref: doc(db, 'calendarPublicSlots', slot.id) }));
  const { written } = await commitPublicOperations(db, operations, onProgress);
  await setDoc(metaRef, { horizon: range.horizon, extendedAt: serverTimestamp() }, { merge: true });
  return { skipped: false, written, deleted: 0 };
}

const BLOCK_CHUNK_SIZE = BULK_BLOCK_CHUNK_SIZE;
const BLOCK_CONCURRENCY = 2;
export type BlockProgress = { completed: number; total: number; blocked: number; skipped: number };

async function blockChunk(db: Firestore, chunk: CalendarSlot[]) {
  try {
    await retryWithBackoff(async () => {
      const batch = writeBatch(db);
      chunk.forEach(slot => {
        batch.set(doc(db, 'calendarSlots', slot.id), { id: slot.id, start: slot.start, end: slot.end, status: 'blocked' }, { merge: true });
        batch.delete(doc(db, 'calendarPublicSlots', slot.id));
      });
      await batch.commit();
    });
    return { blocked: chunk.length, skipped: 0 };
  } catch (error) {
    const code = error && typeof error === 'object' && 'code' in error ? String(error.code) : '';
    if (code !== 'permission-denied') throw error;
    const result = await retryWithBackoff(() => runTransaction(db, async transaction => {
      const reads = [];
      for (const slot of chunk) reads.push({ slot, snapshot: await transaction.get(doc(db, 'calendarSlots', slot.id)) });
      let chunkBlocked = 0;
      let chunkSkipped = 0;
      for (const { slot, snapshot } of reads) {
        if (snapshot.exists() && snapshot.data().status === 'booked') { chunkSkipped += 1; continue; }
        transaction.set(doc(db, 'calendarSlots', slot.id), { id: slot.id, start: slot.start, end: slot.end, status: 'blocked' }, { merge: true });
        transaction.delete(doc(db, 'calendarPublicSlots', slot.id));
        chunkBlocked += 1;
      }
      return { blocked: chunkBlocked, skipped: chunkSkipped };
    }));
    return result;
  }
}

export async function blockSlots(slots: CalendarSlot[], onProgress?: (progress: BlockProgress) => void) {
  const { db } = services();
  const unique = uniqueAvailableSlots(slots);
  let blocked = 0;
  let skipped = 0;
  let completed = 0;
  onProgress?.({ completed: 0, total: unique.length, blocked, skipped });
  for (let index = 0; index < unique.length; index += BLOCK_CHUNK_SIZE * BLOCK_CONCURRENCY) {
    const chunks = Array.from({ length: BLOCK_CONCURRENCY }, (_, worker) => unique.slice(index + worker * BLOCK_CHUNK_SIZE, index + (worker + 1) * BLOCK_CHUNK_SIZE)).filter(chunk => chunk.length);
    const results = await Promise.all(chunks.map(chunk => blockChunk(db, chunk)));
    results.forEach(result => { blocked += result.blocked; skipped += result.skipped; });
    completed += chunks.reduce((total, chunk) => total + chunk.length, 0);
    onProgress?.({ completed, total: unique.length, blocked, skipped });
  }
  return { blocked, skipped };
}

export async function setSlotStatus(slot: Pick<CalendarSlot, 'id' | 'start' | 'end' | 'virtual'>, status: SlotStatus) {
  const { db } = services();
  const slotRef = doc(db, 'calendarSlots', slot.id);
  const publicRef = doc(db, 'calendarPublicSlots', slot.id);
  const batch = writeBatch(db);
  if (slot.virtual && status === 'available' && isOpenSlot(slot.start)) batch.delete(slotRef);
  else batch.set(slotRef, { id: slot.id, start: slot.start, end: slot.end, status }, { merge: true });
  if (status === 'available') {
    batch.set(publicRef, { id: slot.id, start: slot.start, end: slot.end, status: 'available' });
    batch.delete(doc(db, 'calendarBookings', slot.id));
  } else batch.delete(publicRef);
  await batch.commit();
}

/** Odwołanie: usuwa dane pacjenta, a termin wraca do stałego grafiku. Reguły nie pozwalają zmienić `booked` inaczej niż przez usunięcie. */
export async function cancelBooking(slot: Pick<CalendarSlot, 'id' | 'start' | 'end'>) {
  const { db } = services();
  const batch = writeBatch(db);
  batch.delete(doc(db, 'calendarSlots', slot.id));
  batch.delete(doc(db, 'calendarBookings', slot.id));
  if (isOpenSlot(slot.start)) batch.set(doc(db, 'calendarPublicSlots', slot.id), { id: slot.id, start: slot.start, end: slot.end, status: 'available' });
  await batch.commit();
}

/** Jednorazowo: usuwa stare blokady weekendowe i publikuje weekendy według grafiku. Rezerwacje i dni robocze bez zmian. */
export async function applyWeekendSchedule(onProgress?: (progress: PublicSyncProgress) => void) {
  const { db } = services();
  const markerRef = doc(db, 'calendarPublicSync', WEEKEND_SCHEDULE_ID);
  if ((await getDoc(markerRef)).exists()) return false;
  const slots = await getDocs(query(collection(db, 'calendarSlots'), where('start', '>=', new Date().toISOString()), orderBy('start')));
  const old = slots.docs.filter(item => item.data().status !== 'booked' && isWeekendSlot(item.data().start));
  await commitPublicOperations(db, old.map(item => ({ kind: 'delete', ref: item.ref })), onProgress);
  await syncPublicAvailability(onProgress, true);
  await setDoc(markerRef, { doneAt: serverTimestamp(), slots: old.length });
  return true;
}

export function watchBookings(onChange: (bookings: CalendarBooking[]) => void, onError: (error: Error) => void) {
  const { db } = services();
  return onSnapshot(query(collection(db, 'calendarBookings'), orderBy('createdAt', 'desc')), snapshot => {
    onChange(snapshot.docs.map(item => {
      const value = item.data();
      const createdAt = value.createdAt && typeof value.createdAt.toDate === 'function' ? value.createdAt.toDate().toISOString() : undefined;
      return { slotId: item.id, name: String(value.name ?? ''), email: String(value.email ?? ''), phone: String(value.phone ?? ''), service: value.service === 'rozmowa' ? 'rozmowa' : 'konsultacja', place: value.place === 'gabinet' || value.place === 'online' ? value.place : undefined, createdAt };
    }));
  }, error => onError(error));
}

const LEGACY_RETENTION_MS = 400 * 24 * 60 * 60 * 1000;

// Usuwa rezerwacje po okresie przechowywania (expireAt, ok. 12 miesięcy po terminie).
// Zastępuje politykę TTL, która wymaga planu Blaze. Uruchamiane przy każdym wejściu do panelu.
export async function purgeExpiredBookings() {
  const { db } = services();
  const now = Timestamp.now();
  const legacyCutoff = Timestamp.fromMillis(now.toMillis() - LEGACY_RETENTION_MS);
  const [bookings, bookers, legacy] = await Promise.all([
    getDocs(query(collection(db, 'calendarBookings'), where('expireAt', '<', now))),
    getDocs(query(collection(db, 'calendarBookers'), where('expireAt', '<', now))),
    // Rezerwacje sprzed wprowadzenia expireAt: usuwane ok. 13 miesięcy po utworzeniu.
    getDocs(query(collection(db, 'calendarBookings'), where('createdAt', '<', legacyCutoff))),
  ]);
  const refs = new Map<string, ReturnType<typeof doc>>();
  bookings.docs.forEach(item => refs.set(item.ref.path, item.ref));
  bookers.docs.forEach(item => refs.set(item.ref.path, item.ref));
  legacy.docs.filter(item => item.data().expireAt === undefined).forEach(item => refs.set(item.ref.path, item.ref));
  const all = [...refs.values()];
  for (let index = 0; index < all.length; index += 400) {
    const batch = writeBatch(db);
    all.slice(index, index + 400).forEach(ref => batch.delete(ref));
    await batch.commit();
  }
  return all.length;
}
