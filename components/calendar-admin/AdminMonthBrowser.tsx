'use client';

import { useMemo, useState } from 'react';
import { Icon } from '../icons/Icon';
import type { CalendarSlot, SlotStatus } from '../../lib/calendar/client';
import { WEEKDAYS, dateKey, fullDateFormatter, localDateValue, monthGridDays, monthTitle, monthValue, shiftMonth, slotStatusLabel, slotsByDayInMonth, timeKey } from '../../lib/calendar/admin-view.mjs';

type Props = {
  slots: CalendarSlot[];
  changeStatus: (slot: CalendarSlot, status: SlotStatus) => Promise<void>;
};

/** Kalendarz miesięczny z godzinami wybranego dnia i blokowaniem pojedynczego terminu. */
export function AdminMonthBrowser({ slots, changeStatus }: Props) {
  const [month, setMonth] = useState(() => monthValue(new Date()));
  const [date, setDate] = useState(() => localDateValue(new Date()));
  const [time, setTime] = useState('10:00');

  const monthSlotsByDay = useMemo(() => slotsByDayInMonth(slots, month), [slots, month]);
  const selectedDaySlots = useMemo(() => slots.filter(slot => dateKey(slot.start) === date).sort((left, right) => left.start.localeCompare(right.start)), [slots, date]);
  const selectedSlot = selectedDaySlots.find(slot => timeKey(slot.start) === time);
  const gridDays = monthGridDays(month);

  return <section className="calendar-admin-browser" aria-labelledby="admin-calendar-heading">
    <div className="calendar-admin-calendar-toolbar">
      <button type="button" className="calendar-month-button" onClick={() => setMonth(shiftMonth(month, -1))} aria-label="Poprzedni miesiąc"><Icon name="chevron-left" size={20}/></button>
      <h2 id="admin-calendar-heading">{monthTitle(month)}</h2>
      <button type="button" className="calendar-month-button" onClick={() => setMonth(shiftMonth(month, 1))} aria-label="Następny miesiąc"><Icon name="chevron-right" size={20}/></button>
    </div>
    <div className="calendar-admin-month-grid" role="group" aria-label={`Terminy — ${monthTitle(month)}`}>
      {WEEKDAYS.map(label => <span className="calendar-weekday" key={label}>{label}</span>)}
      {gridDays.map((day, index) => {
        if (!day) return <span className="calendar-admin-day is-empty" aria-hidden="true" key={`admin-empty-${index}`} />;
        const daySlots = monthSlotsByDay.get(day) ?? [];
        const count = daySlots.filter(slot => slot.status === 'available').length;
        return <button
          type="button"
          key={day}
          aria-label={`Dzień ${Number(day.slice(-2))}${count ? `, ${count} wolnych` : daySlots.length ? ', wyjątek' : ', brak terminów'}`}
          className={`calendar-admin-day${date === day ? ' is-selected' : ''}${count ? ' has-availability' : ''}`}
          onClick={() => { setDate(day); setTime(daySlots[0] ? timeKey(daySlots[0].start) : '10:00'); }}
        >
          <strong>{Number(day.slice(-2))}</strong>
          <small>{count ? `${count} wolnych` : daySlots.length ? 'wyjątek' : '—'}</small>
        </button>;
      })}
    </div>
    <div className="calendar-admin-day-panel">
      <p className="calendar-admin-kicker">Wybrany dzień</p>
      <h3>{fullDateFormatter.format(new Date(`${date}T12:00:00`))}</h3>
      <div className="calendar-admin-hour-grid" role="group" aria-label="Godziny wybranego dnia">
        {selectedDaySlots.length ? selectedDaySlots.map(slot => {
          const slotTime = timeKey(slot.start);
          return <button type="button" key={slot.id} className={`calendar-admin-hour calendar-admin-hour-${slot.status}${time === slotTime ? ' is-selected' : ''}`} onClick={() => setTime(slotTime)}>
            <strong>{slotTime}</strong>
            <small>{slotStatusLabel(slot.status)}</small>
          </button>;
        }) : <p>Brak terminów w tym dniu.</p>}
      </div>
      {selectedSlot && <div className="calendar-admin-direct-actions">
        <span>Wybrano {time}.</span>
        {selectedSlot.status === 'available' && <button type="button" onClick={() => void changeStatus(selectedSlot, 'blocked')}>Zablokuj wybrany termin</button>}
        {selectedSlot.status === 'blocked' && <button type="button" onClick={() => void changeStatus(selectedSlot, 'available')}>Udostępnij wybrany termin</button>}
        {selectedSlot.status === 'booked' && <span className="calendar-admin-booked-note">Odwołać rezerwację można niżej, na liście „Rezerwacje”.</span>}
      </div>}
    </div>
  </section>;
}
