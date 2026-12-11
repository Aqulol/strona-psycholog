import BookingPicker from '../../components/BookingPicker';
import {Crumbs, Json} from '../../components/Site';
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
        <p className="page-lead">Można od razu zarezerwować konsultację wstępną w <a href={paths.office}>gabinecie we Wrocławiu</a> lub online albo bezpłatną 15-minutową rozmowę telefoniczną. Po wyborze rodzaju spotkania otworzy się kalendarz z wolnymi terminami. Do rezerwacji wystarczą imię, e-mail i numer telefonu.</p>
        <div className="reservation-alt">
          <h2>Inny sposób</h2>
          <ul>
            <li><a href={`tel:${config.phoneInternational}`}>{config.phone}</a></li>
            <li><a href={config.twojPsychologUrl} rel="noreferrer">Terminy w TwojPsycholog</a></li>
            <li><a href={paths.contact}>Wiadomość przez formularz</a></li>
          </ul>
          <p><a href={paths.consult}>Jak wygląda pierwsze spotkanie</a></p>
        </div>
      </div>
      <BookingPicker />
    </div>
  </main>;
}
