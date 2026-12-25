'use client';

import { useMemo, useState } from 'react';
import type { CalendarBooking, CalendarSlot, SlotStatus } from '../../lib/calendar/client';
import { dateFormatter, groupByYear, slotStatusLabel } from '../../lib/calendar/admin-view.mjs';
import { plural } from '../../lib/plural';

type Props = {
  slots: CalendarSlot[];
  bookings: CalendarBooking[];
  changeStatus: (slot: CalendarSlot, status: SlotStatus) => Promise<void>;
  cancel: (slot: CalendarSlot) => Promise<void>;
};

/** Zwijane listy wyjątków i rezerwacji pogrupowane po roku; treść renderuje się dopiero po otwarciu. */
export function AdminRecords({ slots, bookings, changeStatus, cancel }: Props) {
  const [exceptionsOpen, setExceptionsOpen] = useState(false);
  const [bookingsOpen, setBookingsOpen] = useState(false);
  const exceptionSlots = useMemo(() => slots.filter(slot => !slot.virtual), [slots]);
  const slotsById = useMemo(() => new Map(slots.map(slot => [slot.id, slot])), [slots]);
  const exceptionGroups = useMemo(() => groupByYear(exceptionSlots, slot => slot.start), [exceptionSlots]);
  const bookingGroups = useMemo(() => groupByYear(bookings, booking => slotsById.get(booking.slotId)?.start ?? booking.createdAt), [bookings, slotsById]);

  return <section className="calendar-admin-records" aria-label="Wyjątki i rezerwacje">
    <details className="calendar-admin-records-list calendar-admin-exceptions" onToggle={event => setExceptionsOpen((event.currentTarget as HTMLDetailsElement).open)}>
      <summary><span>Wyjątki</span><small>{exceptionSlots.length}</small></summary>
      {exceptionsOpen && <div className="calendar-admin-year-list">
        {exceptionGroups.length ? exceptionGroups.map(group => <details className="calendar-admin-year" key={`exception-${group.year}`}>
          <summary><span>{group.year}</span><small>{group.items.length} {plural(group.items.length, ['termin', 'terminy', 'terminów'])}</small></summary>
          <div className="calendar-admin-list">
            {group.items.map(slot => <article className={`calendar-admin-item calendar-admin-item-${slot.status}`} key={slot.id}>
              <div>
                <strong>{dateFormatter.format(new Date(slot.start))}–{dateFormatter.format(new Date(slot.end))}</strong>
                <span>{slotStatusLabel(slot.status)}</span>
              </div>
              <div className="calendar-admin-actions">
                {slot.status === 'blocked' && <button type="button" onClick={() => void changeStatus(slot, 'available')}>Udostępnij</button>}
                {slot.status === 'available' && <button type="button" onClick={() => void changeStatus(slot, 'blocked')}>Zablokuj</button>}
                {slot.status === 'booked' && <span className="calendar-admin-booked-note">Rezerwacja</span>}
              </div>
            </article>)}
          </div>
        </details>) : <p>Nie ma jeszcze wyjątków. Dostępność wynika ze stałego grafiku.</p>}
      </div>}
    </details>
    <details className="calendar-admin-records-list calendar-admin-bookings" onToggle={event => setBookingsOpen((event.currentTarget as HTMLDetailsElement).open)}>
      <summary><span>Rezerwacje</span><small>{bookings.length}</small></summary>
      {bookingsOpen && <div className="calendar-admin-year-list">
        {bookingGroups.length ? bookingGroups.map(group => <details className="calendar-admin-year" key={`booking-${group.year}`}>
          <summary><span>{group.year}</span><small>{group.items.length} {plural(group.items.length, ['rezerwacja', 'rezerwacje', 'rezerwacji'])}</small></summary>
          <div className="calendar-admin-list">
            {group.items.map(booking => {
              const appointment = slotsById.get(booking.slotId);
              return <article className="calendar-admin-item" key={booking.slotId}>
                <div>
                  <strong>{appointment ? dateFormatter.format(new Date(appointment.start)) : 'Termin: data niedostępna'}</strong>
                  <span>{booking.service === 'rozmowa' ? `Bezpłatna rozmowa (15 min) · ${booking.name}` : `${booking.name} · ${booking.place === 'online' ? 'online' : booking.place === 'gabinet' ? 'w gabinecie' : 'miejsce nieustalone'}`}</span>
                  <span>{booking.email}{booking.phone ? ` · ${booking.phone}` : ''}</span>
                  <small>{booking.createdAt ? `Zgłoszenie: ${dateFormatter.format(new Date(booking.createdAt))}` : 'Zgłoszenie: przed chwilą'}</small>
                </div>
                {appointment && new Date(appointment.start) > new Date() && <div className="calendar-admin-actions"><button type="button" onClick={() => void cancel(appointment)}>Odwołaj rezerwację</button></div>}
              </article>;
            })}
          </div>
        </details>) : <p>Nie ma jeszcze rezerwacji.</p>}
      </div>}
    </details>
  </section>;
}
