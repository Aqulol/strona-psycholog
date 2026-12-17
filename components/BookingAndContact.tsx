import { config } from '../lib/config';
import { calendarPath } from '../lib/site';
import ContactForm from './ContactForm';

export default function BookingAndContact() {
  return <div className="home-pair booking-contact-layout mt-6">
    <section className="editorial-card">
      <h3>Umów termin</h3>
      <p>W kalendarzu można wybrać konsultację albo bezpłatną rozmowę telefoniczną, 15 min. Bez zakładania konta.</p>
      <p><a className="booking" href={calendarPath}>Wybierz termin</a></p>
      <p>Terminy są też w <a href={config.twojPsychologUrl} rel="noreferrer">profilu TwojPsycholog</a>.</p>
    </section>
    <section className="editorial-card">
      <h3>Formularz kontaktowy</h3>
      <ContactForm/>
      <p><a href={`mailto:${config.email}`}>{config.email}</a> · <a href={`tel:${config.phoneInternational}`}>{config.phone}</a></p>
    </section>
  </div>;
}
