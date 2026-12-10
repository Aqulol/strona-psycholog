import {Icon} from './icons/Icon';
import {config, consultationRate} from '../lib/config';
import {calendarPath} from '../lib/site';

export default function BookingLink({label = 'Sprawdź dostępne terminy'}: {label?: string} = {}) {
  return <div className="practice-booking">
    <p><Icon name="calendar" size={20}/> Wolny termin konsultacji można wybrać w kalendarzu gabinetu.</p>
    <p><strong>{consultationRate.price} zł / {consultationRate.duration}</strong></p>
    <a className="booking" href={calendarPath}>{label}</a>
    <p className="booking-alternative">Terminy są też w <a href={config.twojPsychologUrl} rel="noreferrer"><img className="booking-brand" src="/images/profiles/twojpsycholog.ico" alt="" width="16" height="16" loading="lazy" decoding="async"/>TwojPsycholog</a>.</p>
  </div>;
}
