'use client';

import { useState, type FormEvent } from 'react';
import type { BookingDetails, CalendarSlot } from '../lib/calendar/client';

const timeFormatter = new Intl.DateTimeFormat('pl-PL', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Warsaw',
});

const emptyDetails: BookingDetails = { name: '', email: '', phone: '' };

type Props = {
  slot: CalendarSlot;
  title?: string;
  sending: boolean;
  onSubmit: (details: BookingDetails) => void | Promise<void>;
  onCancel: () => void;
};

export default function CalendarBookingForm({ slot, title = 'Rezerwacja', sending, onSubmit, onCancel }: Props) {
  const [details, setDetails] = useState<BookingDetails>(emptyDetails);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void onSubmit(details);
  }

  return <form className="calendar-booking-form" onSubmit={submit}>
    <h3>{title}: {timeFormatter.format(new Date(slot.start))}</h3>
    <p>Do rezerwacji potrzebne są dane kontaktowe.</p>
    <label>Imię<input required autoComplete="given-name" maxLength={80} value={details.name} onChange={event => setDetails(current => ({ ...current, name: event.target.value }))} /></label>
    <label>E-mail<input required type="email" autoComplete="email" maxLength={160} value={details.email} onChange={event => setDetails(current => ({ ...current, email: event.target.value }))} /></label>
    <label>Telefon<input name="phone" required type="tel" autoComplete="tel" maxLength={24} value={details.phone} onChange={event => setDetails(current => ({ ...current, phone: event.target.value }))} /></label>
    <p className="contact-form-privacy">Dane służą wyłącznie do obsługi rezerwacji. Proszę nie wpisywać informacji o zdrowiu. Więcej w <a href="/polityka-prywatnosci/#rezerwacja" target="_blank" rel="noopener">polityce prywatności</a>.</p>
    <div className="calendar-form-actions"><button className="booking" type="submit" disabled={sending}>{sending ? 'Rezerwowanie…' : 'Zarezerwuj termin'}</button><button type="button" className="button-secondary" onClick={onCancel}>Anuluj</button></div>
  </form>;
}
