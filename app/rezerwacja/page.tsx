import BookingPicker from '../../components/BookingPicker';
import {Crumbs, Json} from '../../components/Site';
import {Icon} from '../../components/icons/Icon';
import {config, consultationRate} from '../../lib/config';
import {webPage} from '../../lib/entities';
import {calendarPath, meta, paths} from '../../lib/site';

const title = 'Umów konsultację psychologiczną – wolne terminy | Plebaniak';
const description = `Wolne terminy konsultacji psychologicznej we Wrocławiu lub online (${consultationRate.price} zł, ${consultationRate.duration}) i bezpłatnej 15-minutowej rozmowy telefonicznej. Rezerwacja od razu.`;
export const metadata = meta(calendarPath, title, description);

export default function ReservationPage() {
  return <main id="tresc" className="shell section reservation-page">
    <Crumbs path={calendarPath} title="Umów konsultację"/>
    <Json data={webPage(calendarPath, title, description, 'Konsultacja psychologiczna', consultationRate)}/>
    <div className="reservation-layout">
      <div className="reservation-intro">
        <h1>Umów termin</h1>
        <p className="page-lead">Wybierz rodzaj spotkania. Otworzy się kalendarz z wolnymi terminami.</p>
        <ul className="reservation-points" role="list">
          <li>Bez zakładania konta</li>
          <li>Wystarczą imię, e-mail i telefon</li>
          <li>Konsultacja w <a href={paths.office}>gabinecie we Wrocławiu</a> lub online</li>
        </ul>
        <div className="reservation-alt">
          <h2>Inny sposób</h2>
          <ul role="list">
            <li><a href={`tel:${config.phoneInternational}`}><Icon name="phone" size={18}/>{config.phone}</a></li>
            <li><a href={config.twojPsychologUrl} rel="noreferrer"><Icon name="arrow-up-right" size={18}/>TwojPsycholog</a></li>
            <li><a href={paths.contact}><Icon name="mail" size={18}/>Wiadomość</a></li>
          </ul>
        </div>
      </div>
      <BookingPicker />
    </div>
  </main>;
}
