import LazyAvailabilityCalendar from '../../components/LazyAvailabilityCalendar';
import {Crumbs, Json} from '../../components/Site';
import {config, consultationRate} from '../../lib/config';
import {webPage} from '../../lib/entities';
import {calendarPath, meta, paths} from '../../lib/site';

const title = 'Umów konsultację psychologiczną – wolne terminy | Plebaniak';
const description = `Wolne terminy konsultacji psychologicznej we Wrocławiu lub online z rezerwacją od razu. ${consultationRate.price} zł za ${consultationRate.duration}.`;
export const metadata = meta(calendarPath, title, description);

export default function ReservationPage() {
  return <main id="tresc" className="shell section reservation-page">
    <Crumbs path={calendarPath} title="Umów konsultację"/>
    <Json data={webPage(calendarPath, title, description, 'Konsultacja psychologiczna', consultationRate)}/>
    <div className="reservation-layout">
      <div className="reservation-intro">
        <h1>Umów termin konsultacji</h1>
        <p className="page-lead">Konsultacja wstępna trwa {consultationRate.duration} i kosztuje {consultationRate.price} zł. Spotykamy się w <a href={paths.office}>gabinecie we Wrocławiu</a> lub online. Po wyborze dnia i godziny wystarczy podać imię, e-mail i numer telefonu.</p>
        <dl className="reservation-facts">
          <div><dt>Czas</dt><dd>{consultationRate.duration}</dd></div>
          <div><dt>Koszt</dt><dd>{consultationRate.price} zł</dd></div>
          <div><dt>Miejsce</dt><dd>Wrocław lub online</dd></div>
        </dl>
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
      <LazyAvailabilityCalendar />
    </div>
  </main>;
}
