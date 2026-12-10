import {config, consultationRate, therapyRate} from '../lib/config';
import {services} from '../lib/services';
import {calendarPath, paths} from '../lib/site';

export default function VisitDetails({therapy = false}: {therapy?: boolean}) {
  return <section className="visit-details" aria-labelledby="visit-details-heading">
    <h2 id="visit-details-heading">Informacje przed wizytą</h2>
    <dl>
      <div><dt>Dla kogo</dt><dd>{services.consult.audience}</dd></div>
      <div><dt>Gdzie</dt><dd><a href={paths.office}>Gabinet we Wrocławiu</a> lub online</dd></div>
      <div><dt>{therapy ? 'Konsultacja wstępna' : 'Konsultacja psychologiczna'}</dt><dd>{consultationRate.price} zł · {consultationRate.duration}</dd></div>
      {therapy && <div><dt>Sesja psychoterapii</dt><dd>{therapyRate.price} zł · {therapyRate.duration}</dd></div>}
    </dl>
    {therapy && <p>Psychoterapię poprzedzają zwykle cztery konsultacje. Pierwsze spotkanie nie zobowiązuje do rozpoczęcia terapii.</p>}
    <div className="visit-details-actions">
      <a className="booking" href={calendarPath}>Umów konsultację wstępną</a>
      <a href={config.twojPsychologUrl} rel="noreferrer">Terminy w TwojPsycholog</a>
      <a href="/cennik/">Zobacz cennik</a>
    </div>
  </section>;
}
