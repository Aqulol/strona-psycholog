import ContactForm from '../../components/ContactForm';
import {Crumbs, Json} from '../../components/Site';
import {Icon} from '../../components/icons/Icon';
import {config} from '../../lib/config';
import {webPage} from '../../lib/entities';
import {pages} from '../../lib/pages';
import {calendarPath, meta, paths} from '../../lib/site';

const page = pages.contact;
export const metadata = meta(paths.contact, page.title, page.description);

export default function ContactPage() {
  return <main id="tresc" className="shell contact-page">
    <Json data={webPage(paths.contact, page.h1, page.description)}/>
    <Crumbs path={paths.contact} title={page.h1}/>
    <header className="contact-head">
      <h1>{page.h1}</h1>
      <p className="page-lead">Najprościej przez kalendarz. Można też zadzwonić albo napisać.</p>
    </header>

    <ul className="contact-tiles" role="list">
      <li>
        <Icon name="phone" size={20}/>
        <p className="contact-tile-label">Telefon</p>
        <a className="contact-tile-value" href={`tel:${config.phoneInternational}`}>{config.phone}</a>
      </li>
      <li>
        <Icon name="mail" size={20}/>
        <p className="contact-tile-label">E-mail</p>
        <a className="contact-tile-value" href={`mailto:${config.email}`}>{config.email}</a>
      </li>
      <li>
        <Icon name="pin" size={20}/>
        <p className="contact-tile-label">Gabinet</p>
        <p className="contact-tile-value">{config.address.replace(/(\d{2})-(\d{3})/, "$1\u2011$2")}</p>
        <a className="contact-tile-link" href={paths.office}>Jak dojechać</a>
      </li>
    </ul>
    <p className="contact-hours"><Icon name="clock" size={18}/>Godziny przyjęć: {config.openingHoursText}</p>

    <div className="contact-pair">
      <section aria-labelledby="contact-booking">
        <h2 id="contact-booking">Umów termin</h2>
        <p>Konsultacja albo bezpłatna rozmowa telefoniczna, 15 min. Bez zakładania konta.</p>
        <p><a className="booking" href={calendarPath}>Wybierz termin</a></p>
        <p className="contact-aside">Terminy są też w <a href={config.twojPsychologUrl} rel="noreferrer">profilu TwojPsycholog</a>.</p>
      </section>
      <section aria-labelledby="contact-message">
        <h2 id="contact-message">Napisz wiadomość</h2>
        <ContactForm/>
      </section>
    </div>
  </main>;
}
