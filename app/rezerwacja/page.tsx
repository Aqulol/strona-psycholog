import LazyAvailabilityCalendar from '../../components/LazyAvailabilityCalendar';
import {Crumbs, Json} from '../../components/Site';
import {config, consultationRate} from '../../lib/config';
import {webPage} from '../../lib/entities';
import {calendarPath, meta, paths} from '../../lib/site';

const title = 'Umów konsultację psychologiczną – wolne terminy | Plebaniak';
const description = `Wybierz wolny termin konsultacji psychologicznej we Wrocławiu lub online i zarezerwuj ją od razu. ${consultationRate.price} zł za ${consultationRate.duration}.`;
export const metadata = meta(calendarPath, title, description);

export default function ReservationPage() {
  return <main id="tresc" className="container section max-w-3xl reservation-page">
    <Crumbs path={calendarPath} title="Umów konsultację"/>
    <Json data={webPage(calendarPath, title, description, 'Konsultacja psychologiczna', consultationRate)}/>
    <h1 className="mt-4">Umów termin konsultacji</h1>
    <p className="page-lead mt-6 max-w-2xl text-lg leading-8 text-ink/80">Konsultacja wstępna trwa {consultationRate.duration} i kosztuje {consultationRate.price} zł. Spotykamy się w <a href={paths.office}>gabinecie we Wrocławiu</a> lub online. Wybierz dzień i godzinę, a potem podaj imię, e-mail i numer telefonu.</p>
    <LazyAvailabilityCalendar />
    <p className="mt-6">Nie widzisz odpowiedniego terminu? Sprawdź <a href={config.twojPsychologUrl} rel="noreferrer">terminy w TwojPsycholog</a>, zadzwoń pod <a href={`tel:${config.phoneInternational}`}>{config.phone}</a> albo napisz przez stronę <a href={paths.contact}>kontakt</a>. Przebieg pierwszego spotkania opisuję na stronie <a href={paths.consult}>konsultacji psychologicznych</a>.</p>
    <p className="intro-call-note mt-4">Gabinet nie udziela pomocy w nagłych sytuacjach. W zagrożeniu życia zadzwoń pod <a href="tel:112">112</a>. <a href="/pomoc-w-kryzysie/">Gdzie szukać pilnej pomocy</a>.</p>
  </main>;
}
