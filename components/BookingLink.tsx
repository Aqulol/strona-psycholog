import {CalendarDays} from 'lucide-react';
import {config, consultationRate} from '../lib/config';

export default function BookingLink({label = 'Sprawdź dostępne terminy'}: {label?: string} = {}) {
  return <div className="practice-booking">
    <p><CalendarDays size={22} aria-hidden="true"/> Terminy standardowej konsultacji można sprawdzić w TwojPsycholog.</p>
    <p><strong>{consultationRate.price} zł / {consultationRate.duration}</strong></p>
    <a className="booking" href={config.twojPsychologUrl} rel="noreferrer"><img className="booking-brand" src="/images/profiles/twojpsycholog.ico" alt="" width="18" height="18" loading="lazy" decoding="async"/>{label}</a>
  </div>;
}
