import {Icon, type IconName} from '../components/icons/Icon';
import ContactForm from '../components/ContactForm';
import GlossaryLink from '../components/GlossaryLink';
import {introCallSchema} from '../components/IntroCall';
import BookingPicker from '../components/BookingPicker';
import {Json} from '../components/Site';
import {config, consultationRate} from '../lib/config';
import {contactEndpoint} from '../lib/contact-endpoint.mjs';
import {officeId, webPage} from '../lib/entities';
import ScrollStage from '../components/ScrollStage';
import {HOME_VIEW, stageViews} from '../lib/home-stage';
import {calendarPath, domain, meta, paths} from '../lib/site';

const homeTitle = 'Psycholog Wrocław i online | Grzegorz Plebaniak';
const homeDescription = 'Konsultacje psychologiczne i psychoterapia psychodynamiczna dla dorosłych i młodzieży od 15 lat. Gabinet we Wrocławiu lub online, bez skierowania.';
export const metadata = meta('/', homeTitle, homeDescription);

function More({href, children, icon}: {href: string; children: React.ReactNode; icon?: IconName}) {
  return <a className="personal-link" href={href}>{icon && <Icon name={icon} size={18}/>}{children}</a>;
}

export default function Home() {
  const hasContactForm = Boolean(contactEndpoint(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT));
  return <main id="tresc" className="editorial-home">
    <Json data={webPage('/', homeTitle, homeDescription)}/>
    <Json data={{'@context':'https://schema.org','@graph':[
      {'@type':'Service', '@id':`${domain}/#konsultacja`, name:'Konsultacja psychologiczna', provider:{'@id':officeId}, description:'Konsultacja w gabinecie we Wrocławiu lub online.', url:domain + paths.consult, offers:{'@type':'Offer',price:consultationRate.price,priceCurrency:'PLN',description:consultationRate.duration,url:domain + calendarPath}},
      introCallSchema,
    ]}}/>
    <div className="journey" data-stage-scope>
      <ScrollStage views={stageViews}/>
      <div className="journey-chapters">
        <section className="chapter chapter-hero" data-view={HOME_VIEW.hero} aria-labelledby="home-name">
          <p className="hero-signature">Grzegorz Plebaniak <span>Psycholog, psychoterapeuta</span></p>
          <h1 id="home-name">Psycholog <em>we Wrocławiu</em></h1>
          <p className="hero-lead">Pomagam osobom, które mierzą się z trudnościami w relacjach, lękiem, obniżonym nastrojem lub silnymi emocjami.</p>
          <p className="hero-meta">Dla dorosłych i młodzieży od 15. roku życia. We Wrocławiu i online.</p>
          <div className="hero-actions" role="group" aria-label="Pierwszy kontakt">
            <a className="booking" href="#konsultacja">Umów konsultację</a>
            <a className="button-secondary" href="#bezplatna-rozmowa">Bezpłatna rozmowa, 15 min</a>
          </div>
          <dl id="rozmowa-organizacyjna" className="hero-facts">
            <div><dt>Konsultacja wstępna</dt><dd>{consultationRate.price} zł · {consultationRate.duration}</dd></div>
            <div><dt>Bezpłatna rozmowa</dt><dd>15 minut, telefonicznie</dd></div>
          </dl>
        </section>

        <section className="chapter" data-view={HOME_VIEW.help} aria-labelledby="tematy-konsultacji">
          <h2 id="tematy-konsultacji">W czym mogę <em>pomóc?</em></h2>
          <p>Pomagam osobom, które mierzą się między innymi z:</p>
          <ul className="concerns">
            <li>powtarzającymi się konfliktami lub trudnościami z bliskością,</li>
            <li>lękiem, napięciem i ciągłym zamartwianiem się,</li>
            <li>obniżonym nastrojem i utratą radości z codziennych spraw,</li>
            <li>samotnością lub poczuciem pustki,</li>
            <li>silnymi emocjami i reakcjami, które trudno zrozumieć,</li>
            <li>niskim poczuciem własnej wartości i surową oceną siebie,</li>
            <li>stresem, przeciążeniem lub wypaleniem zawodowym,</li>
            <li>trudnymi zmianami, takimi jak rozstanie lub strata bliskiej osoby.</li>
          </ul>
          <More href={paths.signs}>Kiedy warto rozważyć konsultację</More>
          <h3>Formy pomocy</h3>
          <ul className="help-forms" role="list">
            <li><a href={paths.consult}>Konsultacje psychologiczne</a></li>
            <li><a href="/psychoterapia-indywidualna-wroclaw/">Psychoterapia indywidualna</a></li>
            <li><a href={paths.youth}>Psychoterapia młodzieży od 15 lat</a></li>
            <li><a href="/diagnoza-psychologiczna-wroclaw/">Diagnoza psychologiczna</a></li>
            <li><a href="/diagnoza-adhd-wroclaw/">Diagnoza ADHD</a></li>
            <li><a href={paths.online}>Psychoterapia online</a></li>
          </ul>
        </section>

        <section className="chapter" data-view={HOME_VIEW.consult} aria-labelledby="home-konsultacja">
          <h2 id="home-konsultacja">Jak wygląda konsultacja wstępna?</h2>
          <p>Można się zgłosić, nawet jeśli trudno nazwać problem. Podczas spotkania pomagam uporządkować bieżące trudności. Wspólnie ustalamy, jaka forma pomocy może być odpowiednia i co zrobić dalej.</p>
          <p>Pierwsze spotkanie nie zobowiązuje do rozpoczęcia psychoterapii.</p>
          <dl className="chapter-facts">
            <div><dt>Czas i koszt</dt><dd>{consultationRate.duration} · {consultationRate.price} zł</dd></div>
            <div><dt>Forma</dt><dd>gabinet we Wrocławiu lub online</dd></div>
          </dl>
          <div className="chapter-actions">
            <a className="booking" href="#konsultacja">Umów konsultację wstępną</a>
            <More href={paths.consult}>Więcej o konsultacji</More>
          </div>
        </section>

        <section className="chapter" data-view={HOME_VIEW.method} aria-labelledby="home-method">
          <h2 id="home-method">Jak <em>pracuję?</em></h2>
          <ul className="method-list" role="list">
            <li>
              <h3>Psychoterapia psychodynamiczna</h3>
              <p>W psychoterapii psychodynamicznej punktem wyjścia jest to, co obecnie sprawia trudność. Pomagam lepiej rozumieć własne emocje i reakcje oraz dostrzegać, co powtarza się w relacjach z innymi.</p>
            </li>
            <li>
              <h3>Podejście TFP</h3>
              <p>W <a href={paths.tfp}>podejściu TFP</a> ważne jest to, jak w danej chwili przeżywamy siebie i drugą osobę. Przyglądamy się temu zarówno w codziennych relacjach, jak i w kontakcie ze mną podczas sesji.</p>
            </li>
            <li>
              <h3>Konsultacja psychologiczna</h3>
              <p>Podczas <a href={paths.consult}>konsultacji psychologicznej</a> pomagam uporządkować bieżące trudności i wspólnie ustalić, jaka forma pomocy może być odpowiednia. Można się zgłosić także wtedy, gdy trudno nazwać problem lub zdecydować, czy rozpocząć psychoterapię.</p>
            </li>
          </ul>
          <More href={paths.method}>Więcej o psychoterapii psychodynamicznej</More>
        </section>

        <section id="o-mnie" className="chapter" data-view={HOME_VIEW.about} aria-labelledby="home-about">
          <h2 id="home-about">O mnie</h2>
          <p>Jestem psychologiem, absolwentem Uniwersytetu Wrocławskiego ze specjalnością psychologia kliniczna i zdrowia dorosłych.</p>
          <p>Rozwijam swoje kompetencje w ramach czteroletniego szkolenia w Międzynarodowej Szkole Psychoterapii Psychodynamicznej. Swoją pracę poddaję regularnej <GlossaryLink slug="superwizja">superwizji</GlossaryLink>.</p>
          <More href={paths.about}>Poznaj mnie</More>
        </section>
      </div>
    </div>

    <section className="home-band home-calendar" aria-labelledby="home-calendar-heading">
      <div className="shell home-calendar-grid">
        <div className="home-calendar-intro">
          <h2 id="home-calendar-heading">Wolne terminy</h2>
          <p>W kalendarzu można od razu zarezerwować konsultację wstępną albo bezpłatną 15-minutową rozmowę telefoniczną. Wystarczą imię, adres e-mail i numer telefonu.</p>
          <p>Termin można też wybrać <a href={config.twojPsychologUrl} rel="noreferrer">w TwojPsycholog</a> lub umówić telefonicznie: <a href={`tel:${config.phoneInternational}`}>{config.phone}</a>.</p>
        </div>
        <BookingPicker />
      </div>
    </section>

    <section className="home-band home-office" aria-labelledby="home-contact">
      <div className="shell home-office-grid">
        <div>
          <h2 id="home-contact">Gabinet i kontakt</h2>
          <p>Gabinet mieści się w oficynie Centrum Równowagi.</p>
          <address>
            <span>{config.address}</span>
            <span>Godziny przyjęć: {config.openingHoursText}</span>
            <More href={`tel:${config.phoneInternational}`} icon="phone">{config.phone}</More>
            <More href={`mailto:${config.email}`} icon="mail">{config.email}</More>
          </address>
          <div className="chapter-actions">
            <More href={paths.office} icon="pin">Wskazówki dojazdu</More>
            <a className="personal-link map-route-link" href={config.mapsLink} rel="noreferrer"><img src="/images/profiles/google-maps.svg" alt="" width="16" height="16" loading="lazy" decoding="async"/>Otwórz w Mapach Google</a>
          </div>
        </div>
        {hasContactForm ? <div className="home-form">
          <h3>Formularz kontaktowy</h3>
          <ContactForm compact/>
        </div> : <div className="home-form">
          <h3>Pytania przed wizytą</h3>
          <p>W sprawach organizacyjnych można zadzwonić lub napisać na podany adres e-mail.</p>
          <More href={paths.faq}>Najczęstsze pytania</More>
          <p>Natychmiastowe wsparcie: <a href="/pomoc-w-kryzysie/">gdzie szukać pilnej pomocy</a>.</p>
        </div>}
      </div>
    </section>
  </main>;
}
