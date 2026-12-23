'use client';

import { isAdmin, logOut } from '../lib/calendar/client';
import { BulkBlockForm, PlannedWeekendsBlock } from './calendar-admin/AdminBulkBlock';
import { AdminMonthBrowser } from './calendar-admin/AdminMonthBrowser';
import { AdminRecords } from './calendar-admin/AdminRecords';
import { useCalendarAdminData } from './calendar-admin/useCalendarAdminData';

export default function CalendarAdmin() {
  const admin = useCalendarAdminData();
  const { user, slots, bookings, error, notice, publicSyncing, publicSyncProgress, changeStatus } = admin;

  if (admin.loading) return <p role="status">Ładowanie panelu…</p>;
  if (!user || !isAdmin(user)) return <div className="calendar-admin-login">
    <p>Zarządzanie terminami jest dostępne tylko dla właściciela gabinetu.</p>
    <button className="booking" type="button" onClick={admin.login}>Zaloguj się kontem Google</button>
    {error && <p role="alert">{error}</p>}
  </div>;

  return <div className="calendar-admin">
    <div className="calendar-admin-head">
      <p>Zalogowano jako {user.email}</p>
      <button type="button" className="button-secondary" onClick={() => void logOut()}>Wyloguj</button>
    </div>
    {publicSyncing && publicSyncProgress && <div className="calendar-admin-progress calendar-admin-public-sync" role="status" aria-live="polite">
      <div className="calendar-admin-progress-head">
        <strong>Synchronizuję wolne terminy dla pacjentów…</strong>
        <span>{publicSyncProgress.total ? Math.round(publicSyncProgress.completed / publicSyncProgress.total * 100) : 0}%</span>
      </div>
      <progress max={publicSyncProgress.total || 1} value={publicSyncProgress.completed} aria-label="Postęp synchronizacji wolnych terminów" />
      <p>Przetworzono {publicSyncProgress.completed} z {publicSyncProgress.total} wpisów.</p>
    </div>}
    {admin.resetPending && <section className="calendar-admin-planned-block" aria-labelledby="schedule-reset-heading">
      <p className="calendar-admin-kicker">Jednorazowa zmiana</p>
      <h2 id="schedule-reset-heading">Ustaw nowy grafik</h2>
      <p className="calendar-admin-hint">Wtorek–czwartek 10:00–14:00 i 16:00–20:00, weekendy bez zmian, święta zamknięte. Usuwa bezpowrotnie rezerwacje złożone do 23 grudnia 2026, godz. 11:18 oraz blokady w dni robocze.</p>
      <button className="booking calendar-admin-submit" type="button" onClick={() => void admin.resetSchedule()} disabled={admin.blocking || publicSyncing}>Usuń rezerwacje i ustaw nowy grafik</button>
    </section>}
    <AdminMonthBrowser slots={slots} changeStatus={changeStatus} />
    <BulkBlockForm slots={slots} blocking={admin.blocking} blockProgress={admin.blockProgress} blockRange={admin.blockRange} />
    <PlannedWeekendsBlock slots={slots} blocking={admin.blocking} plannedBlocking={admin.plannedBlocking} blockPlannedWeekends={admin.blockPlannedWeekends} />
    {notice && <p className="calendar-success" role="status">{notice}</p>}
    {error && <p className="calendar-message" role="alert">{error}</p>}
    <AdminRecords slots={slots} bookings={bookings} changeStatus={changeStatus} />
  </div>;
}
