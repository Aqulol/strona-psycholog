'use client';

import { useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { plural } from '../../lib/plural';
import { applyWeekendSchedule, blockSlots, cancelBooking, isAdmin, purgeExpiredBookings, setDailyAvailability, setSlotStatus, signInAdmin, syncPublicAvailability, watchAdminSlots, watchAuth, watchBookings, type BlockProgress, type CalendarBooking, type CalendarSlot, type PublicSyncProgress, type SlotStatus } from '../../lib/calendar/client';

type BlockResult = Awaited<ReturnType<typeof blockSlots>>;

const termCount = (count: number) => plural(count, ['termin', 'terminy', 'terminów']);

/** Logowanie, subskrypcje Firestore, start-up sync i akcje zmieniające terminy panelu. */
export function useCalendarAdminData() {
  const [user, setUser] = useState<User | null>(null);
  const [slots, setSlots] = useState<CalendarSlot[]>([]);
  const [bookings, setBookings] = useState<CalendarBooking[]>([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const [blocking, setBlocking] = useState(false);
  const [plannedBlocking, setPlannedBlocking] = useState(false);
  const [blockProgress, setBlockProgress] = useState<BlockProgress | null>(null);
  const [publicSyncing, setPublicSyncing] = useState(false);
  const [publicSyncProgress, setPublicSyncProgress] = useState<PublicSyncProgress | null>(null);
  const [slotsRefresh, setSlotsRefresh] = useState(0);
  const dailyRuleInitialized = useRef(false);
  const blockingRef = useRef(false);

  useEffect(() => {
    try {
      const unsubscribeAuth = watchAuth(next => { setUser(next); setLoading(false); }, problem => { setLoading(false); setError(problem.message); });
      return () => unsubscribeAuth();
    } catch (problem) {
      setLoading(false); setError(problem instanceof Error ? problem.message : 'Panel jest chwilowo niedostępny.');
      return undefined;
    }
  }, []);

  // Podczas blokowania listener nie nadpisuje listy; po zakończeniu slotsRefresh otwiera go od nowa.
  useEffect(() => {
    if (!isAdmin(user)) return undefined;
    try {
      return watchAdminSlots(next => { if (!blockingRef.current) setSlots(next); }, problem => setError(problem.message), () => !blockingRef.current);
    }
    catch (problem) { setError(problem instanceof Error ? problem.message : 'Nie udało się pobrać terminów.'); return undefined; }
  }, [user, slotsRefresh]);

  useEffect(() => {
    if (!isAdmin(user)) return undefined;
    try { return watchBookings(setBookings, problem => setError(problem.message)); }
    catch (problem) { setError(problem instanceof Error ? problem.message : 'Nie udało się pobrać rezerwacji.'); return undefined; }
  }, [user]);

  // Retencja rezerwacji działa tylko przy wejściu do panelu (patrz polityka prywatności).
  useEffect(() => {
    if (!isAdmin(user)) return;
    void purgeExpiredBookings().catch(problem => setError(problem instanceof Error ? `Nie udało się usunąć starych rezerwacji: ${problem.message}` : 'Nie udało się usunąć starych rezerwacji.'));
  }, [user]);

  // Raz na sesję: zapis reguły dziennej i dopisanie brakujących wolnych terminów dla pacjentów.
  useEffect(() => {
    if (!isAdmin(user) || dailyRuleInitialized.current) return;
    dailyRuleInitialized.current = true;
    setPublicSyncing(true);
    void setDailyAvailability(true)
      .then(() => applyWeekendSchedule(progress => setPublicSyncProgress(progress)))
      .then(async applied => ({ applied, ...await syncPublicAvailability(progress => setPublicSyncProgress(progress)) }))
      .then(result => setNotice(result.applied ? 'Nowe godziny weekendowe są ustawione.' : result.skipped ? 'Publiczna dostępność jest aktualna.' : `Zsynchronizowano wolne terminy dla pacjentów (${result.written}).`))
      .catch(problem => setError(problem instanceof Error ? problem.message : 'Nie udało się zsynchronizować dostępności.'))
      .finally(() => setPublicSyncing(false));
  }, [user]);

  async function login() {
    setError('');
    try { await signInAdmin(); setNotice('Zalogowano.'); }
    catch (problem) { setError(problem instanceof Error ? problem.message : 'Logowanie nie powiodło się.'); }
  }

  async function runBlock(candidates: CalendarSlot[], setBusy: (value: boolean) => void, successMessage: (result: BlockResult) => string, failureMessage: string) {
    blockingRef.current = true;
    setBusy(true);
    setBlockProgress({ completed: 0, total: candidates.length, blocked: 0, skipped: 0 });
    try {
      const result = await blockSlots(candidates, setBlockProgress);
      setNotice(successMessage(result));
    } catch (problem) { setError(problem instanceof Error ? problem.message : failureMessage); }
    finally { blockingRef.current = false; setBusy(false); setSlotsRefresh(value => value + 1); }
  }

  /** validationError: wynik blockRangeError dla formularza; '' gdy formularz jest poprawny. */
  async function blockRange(candidates: CalendarSlot[], validationError: string) {
    setError(''); setNotice('');
    if (blockingRef.current) return;
    if (validationError) { setError(validationError); return; }
    await runBlock(candidates, setBlocking, result => `Zablokowano ${result.blocked} ${termCount(result.blocked)}${result.skipped ? `; pominięto ${result.skipped} już zajętych` : ''}.`, 'Nie udało się zablokować terminów.');
  }

  async function blockPlannedWeekends(candidates: CalendarSlot[]) {
    setError(''); setNotice('');
    if (blockingRef.current) return;
    if (!candidates.length) { setNotice('Wskazane weekendy są już zablokowane albo nie mają wolnych terminów.'); return; }
    await runBlock(candidates, setPlannedBlocking, result => `Zablokowano wskazane weekendy: ${result.blocked} ${termCount(result.blocked)}${result.skipped ? `; pominięto ${result.skipped} już zajętych` : ''}.`, 'Nie udało się zablokować wskazanych weekendów.');
  }

  async function changeStatus(slot: CalendarSlot, status: SlotStatus) {
    setError(''); setNotice('');
    try { await setSlotStatus(slot, status); setNotice(status === 'blocked' ? 'Termin został zablokowany.' : 'Termin jest ponownie dostępny.'); }
    catch (problem) { setError(problem instanceof Error ? problem.message : 'Nie udało się zmienić statusu.'); }
  }

  async function cancel(slot: CalendarSlot) {
    if (!window.confirm('Odwołać rezerwację? Dane pacjenta zostaną usunięte z kalendarza. Strona nie zawiadamia pacjenta.')) return;
    setError(''); setNotice('');
    try { await cancelBooking(slot); setNotice('Rezerwacja została odwołana, a termin wrócił do stałego grafiku.'); }
    catch (problem) { setError(problem instanceof Error ? problem.message : 'Nie udało się odwołać rezerwacji.'); }
  }

  return {
    user, slots, bookings, error, notice, loading,
    blocking, plannedBlocking, blockProgress, publicSyncing, publicSyncProgress,
    login, blockRange, blockPlannedWeekends, changeStatus, cancel,
  };
}
