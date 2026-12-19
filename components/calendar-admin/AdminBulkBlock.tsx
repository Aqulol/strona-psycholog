'use client';

import { useMemo, useState } from 'react';
import { Icon } from '../icons/Icon';
import type { BlockProgress, CalendarSlot } from '../../lib/calendar/client';
import { TIME_OPTIONS, WEEKDAYS, blockCandidates, blockRangeError, futureDate, localDateValue, monthGridDays, monthTitle, monthValue, plannedWeekendCandidates, shiftMonth, slotMetadata } from '../../lib/calendar/admin-view.mjs';

type BulkBlockFormProps = {
  slots: CalendarSlot[];
  blocking: boolean;
  blockProgress: BlockProgress | null;
  blockRange: (candidates: CalendarSlot[], validationError: string) => Promise<void>;
};

/** Formularz masowej blokady: zakres dat, rytm, godziny i dni tygodnia. */
export function BulkBlockForm({ slots, blocking, blockProgress, blockRange }: BulkBlockFormProps) {
  const [blockFrom, setBlockFrom] = useState(() => localDateValue(new Date()));
  const [blockTo, setBlockTo] = useState(() => futureDate(364));
  const [blockStart, setBlockStart] = useState('10:00');
  const [blockEnd, setBlockEnd] = useState('15:00');
  const [weekdays, setWeekdays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [blockInterval, setBlockInterval] = useState(1);
  const [blockPicking, setBlockPicking] = useState<'from' | 'to'>('from');
  const [blockPickerMonth, setBlockPickerMonth] = useState(() => monthValue(new Date()));

  const minimumDate = localDateValue(new Date());
  const metadata = useMemo(() => slotMetadata(slots), [slots]);
  const candidates = useMemo(() => blockCandidates(metadata, { blockFrom, blockTo, blockStart, blockEnd, weekdays, blockInterval }), [metadata, blockFrom, blockTo, blockStart, blockEnd, weekdays, blockInterval]);
  const blockPickerDays = monthGridDays(blockPickerMonth);

  function selectBlockDate(day: string) {
    if (day < minimumDate) return;
    if (blockPicking === 'from') {
      setBlockFrom(day);
      if (blockTo < day) setBlockTo(day);
      setBlockPicking('to');
      return;
    }
    if (day < blockFrom) {
      setBlockTo(blockFrom);
      setBlockFrom(day);
    } else setBlockTo(day);
    setBlockPicking('from');
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void blockRange(candidates, blockRangeError({ blockFrom, blockTo, blockStart, blockEnd, weekdays, candidateCount: candidates.length }));
  }

  return <form className="calendar-admin-block-form" onSubmit={submit}>
    <div className="calendar-admin-form-title">
      <p className="calendar-admin-kicker">Masowa blokada</p>
      <h2>Zablokuj wiele terminów</h2>
      <p className="calendar-admin-hint">Wybierz zakres dat, godziny, rytm i dni tygodnia. Wszystkie pasujące sesje zostaną zablokowane jednocześnie.</p>
    </div>
    <div className="calendar-admin-range-picker" role="group" aria-label="Wybór zakresu dat">
      <div className="calendar-admin-range-picker-head">
        <strong>Zakres dat</strong>
        <span>Najpierw wybierz {blockPicking === 'from' ? 'początek' : 'koniec'}</span>
      </div>
      <div className="calendar-admin-range-summary">
        <button type="button" className={blockPicking === 'from' ? 'is-active' : ''} onClick={() => setBlockPicking('from')}><span>Początek</span><strong>{blockFrom}</strong></button>
        <button type="button" className={blockPicking === 'to' ? 'is-active' : ''} onClick={() => setBlockPicking('to')}><span>Koniec</span><strong>{blockTo}</strong></button>
      </div>
      <div className="calendar-admin-calendar-toolbar">
        <button type="button" className="calendar-month-button" onClick={() => setBlockPickerMonth(shiftMonth(blockPickerMonth, -1))} aria-label="Poprzedni miesiąc zakresu"><Icon name="chevron-left" size={20}/></button>
        <h3>{monthTitle(blockPickerMonth)}</h3>
        <button type="button" className="calendar-month-button" onClick={() => setBlockPickerMonth(shiftMonth(blockPickerMonth, 1))} aria-label="Następny miesiąc zakresu"><Icon name="chevron-right" size={20}/></button>
      </div>
      <div className="calendar-admin-range-grid" role="group" aria-label={`Wybór zakresu — ${monthTitle(blockPickerMonth)}`}>
        {WEEKDAYS.map(label => <span className="calendar-weekday" key={`range-${label}`}>{label}</span>)}
        {blockPickerDays.map((day, index) => {
          if (!day) return <span className="calendar-admin-range-day is-empty" aria-hidden="true" key={`range-empty-${index}`} />;
          const inRange = day >= blockFrom && day <= blockTo;
          const isStart = day === blockFrom;
          const isEnd = day === blockTo;
          return <button
            type="button"
            key={day}
            disabled={day < minimumDate}
            aria-label={`Dzień ${Number(day.slice(-2))}${isStart ? ', początek zakresu' : isEnd ? ', koniec zakresu' : ''}`}
            aria-pressed={isStart || isEnd}
            className={`calendar-admin-range-day${inRange ? ' is-in-range' : ''}${isStart ? ' is-start' : ''}${isEnd ? ' is-end' : ''}`}
            onClick={() => selectBlockDate(day)}
          >
            <strong>{Number(day.slice(-2))}</strong>
          </button>;
        })}
      </div>
    </div>
    <div className="calendar-admin-range-fields">
      <label>Wpisz początek<input type="date" min={minimumDate} value={blockFrom} onChange={event => { setBlockFrom(event.target.value); setBlockPicking('to'); }} /></label>
      <label>Wpisz koniec<input type="date" min={blockFrom || minimumDate} value={blockTo} onChange={event => { setBlockTo(event.target.value); setBlockPicking('from'); }} /></label>
    </div>
    <div className="calendar-admin-range-fields">
      <label>Powtarzaj co<select value={blockInterval} onChange={event => setBlockInterval(Number(event.target.value))}>
        <option value={1}>Co tydzień</option>
        <option value={2}>Co 2 tygodnie</option>
        <option value={3}>Co 3 tygodnie</option>
      </select></label>
      <span className="calendar-admin-field-note">Rytm liczy się od tygodnia daty początkowej.</span>
    </div>
    <div className="calendar-admin-range-fields">
      <label>Od godziny<select value={blockStart} onChange={event => setBlockStart(event.target.value)}>{TIME_OPTIONS.slice(0, 20).map(option => <option key={option}>{option}</option>)}</select></label>
      <label>Do godziny<select value={blockEnd} onChange={event => setBlockEnd(event.target.value)}>{TIME_OPTIONS.slice(1).map(option => <option key={option}>{option}</option>)}</select></label>
    </div>
    <fieldset className="calendar-choice-group">
      <legend>Wybierz dni tygodnia</legend>
      <div className="calendar-weekday-choice-grid">
        {WEEKDAYS.map((label, index) => <button
          type="button"
          key={label}
          aria-pressed={weekdays.includes(index)}
          className={`calendar-weekday-choice${weekdays.includes(index) ? ' is-selected' : ''}`}
          onClick={() => setWeekdays(current => current.includes(index) ? current.filter(day => day !== index) : [...current, index])}
        >{label}</button>)}
      </div>
    </fieldset>
    <p className="calendar-admin-preview">Do zablokowania: <strong>{candidates.length}</strong> terminów</p>
    {blockProgress && <div className="calendar-admin-progress" role="status" aria-live="polite">
      <div className="calendar-admin-progress-head">
        <strong>{blocking ? 'Blokowanie terminów…' : 'Blokowanie zakończone'}</strong>
        <span>{blockProgress.total ? Math.round(blockProgress.completed / blockProgress.total * 100) : 0}%</span>
      </div>
      <progress max={blockProgress.total || 1} value={blockProgress.completed} aria-label="Postęp blokowania terminów" />
      <p>Przetworzono {blockProgress.completed} z {blockProgress.total}. Zablokowano {blockProgress.blocked}{blockProgress.skipped ? `, pominięto ${blockProgress.skipped} już zajętych` : ''}.</p>
    </div>}
    <button className="booking calendar-admin-submit" type="submit" disabled={blocking} aria-busy={blocking}>{blocking ? 'Blokowanie terminów…' : 'Zablokuj wybrane terminy'}</button>
  </form>;
}

type PlannedWeekendsBlockProps = {
  slots: CalendarSlot[];
  blocking: boolean;
  plannedBlocking: boolean;
  blockPlannedWeekends: (candidates: CalendarSlot[]) => Promise<void>;
};

/** Jednorazowa blokada weekendów z lib/calendar/planned-blocks.mjs (isPlannedBlockedDate). */
export function PlannedWeekendsBlock({ slots, blocking, plannedBlocking, blockPlannedWeekends }: PlannedWeekendsBlockProps) {
  const candidates = useMemo(() => plannedWeekendCandidates(slots), [slots]);
  return <section className="calendar-admin-planned-block" aria-labelledby="planned-weekends-heading">
    <p className="calendar-admin-kicker">Jednorazowa blokada</p>
    <h2 id="planned-weekends-heading">Weekendowe wyjazdy 2026/2027</h2>
    <p className="calendar-admin-hint">Kod obejmuje 7 wskazanych weekendów (14 dni). Operacja jest bezpieczna do ponowienia — pomija terminy już zajęte lub wcześniej zablokowane.</p>
    <p className="calendar-admin-preview">Wolne terminy na liście: <strong>{candidates.length}</strong>.</p>
    <button className="button-secondary calendar-admin-submit" type="button" onClick={() => void blockPlannedWeekends(candidates)} disabled={plannedBlocking || blocking} aria-busy={plannedBlocking}>{plannedBlocking ? 'Blokowanie zaplanowanych weekendów…' : 'Zablokuj zaplanowane weekendy'}</button>
  </section>;
}
