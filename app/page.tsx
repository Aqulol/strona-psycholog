import {Fragment, type CSSProperties} from 'react';
import {Icon, type IconName} from '../components/icons/Icon';
import {introCallSchema} from '../components/IntroCall';
import BookingPicker from '../components/BookingPicker';
import {Json} from '../components/Site';
import {config, consultationRate} from '../lib/config';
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

// Słowa tytułu wysuwają się spod linii przy wejściu na stronę (app/redesign.css, „Przewijanie jak Mira”).
function Words({text, from = 0}: {text: string; from?: number}) {
  return <>{text.split(' ').map((word, i) => <Fragment key={word}>{i > 0 && ' '}<span className="w" style={{'--i': from + i} as CSSProperties}><span>{word}</span></span></Fragment>)}</>;
}

export default function Home() {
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
          <div className="pin-inner">
          <p className="hero-signature">Grzegorz Plebaniak <span>Psycholog, psychoterapeuta</span></p>
          <h1 id="home-name"><Words text="Psycholog" from={0}/> <em><Words text="we Wrocławiu" from={1}/></em></h1>
          <p className="hero-lead">Konsultacje i psychoterapia dla dorosłych i młodzieży od 15 lat. W gabinecie we Wrocławiu lub online.</p>
          <div className="hero-actions" role="group" aria-label="Pierwszy kontakt">
            <a className="booking" href="#konsultacja">Umów konsultację</a>
            <a className="button-secondary" href="#bezplatna-rozmowa">Bezpłatna rozmowa, 15 min</a>
          </div>
          </div>
        </section>

        <section className="chapter chapter-pinned" data-view={HOME_VIEW.help} aria-labelledby="tematy-konsultacji">
          <div className="pin-inner">
          <h2 id="tematy-konsultacji">W czym mogę <em>pomóc?</em></h2>
          <p>Pomagam osobom, które mierzą się między innymi z:</p>
          <ul className="concerns">
            <li><a href="/w-czym-pomagam/powtarzajace-sie-trudnosci-w-relacjach/">powtarzającymi się konfliktami lub trudnościami z bliskością</a>,</li>
            <li><a href="/w-czym-pomagam/zaburzenia-lekowe/">lękiem, napięciem i ciągłym zamartwianiem się</a>,</li>
            <li><a href="/w-czym-pomagam/depresja/">obniżonym nastrojem i utratą radości z codziennych spraw</a>,</li>
            <li><a href="/w-czym-pomagam/stres/">stresem, przeciążeniem lub wypaleniem zawodowym</a>.</li>
          </ul>
          <div className="chapter-actions">
            <More href="/oferta/">Zobacz ofertę</More>
            <More href={paths.signs}>W czym jeszcze pomagam</More>
          </div>
          </div>
        </section>

        <section className="chapter" data-view={HOME_VIEW.consult} aria-labelledby="home-konsultacja">
          <div className="pin-inner">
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
          </div>
        </section>

        <section className="chapter" data-view={HOME_VIEW.method} aria-labelledby="home-method">
          <div className="pin-inner">
          <h2 id="home-method">Jak <em>pracuję?</em></h2>
          <p>Pracuję w nurcie psychodynamicznym, także w <a href={paths.tfp}>podejściu TFP</a>. Punktem wyjścia jest to, co dziś sprawia trudność. Pomagam zrozumieć własne emocje i to, co powtarza się w relacjach.</p>
          <More href={paths.method}>Więcej o psychoterapii psychodynamicznej</More>
          </div>
        </section>

        <section id="o-mnie" className="chapter" data-view={HOME_VIEW.about} aria-labelledby="home-about">
          <div className="pin-inner">
          <h2 id="home-about">O mnie</h2>
          <p>Jestem psychologiem i psychoterapeutą. Ukończyłem psychologię na Uniwersytecie Wrocławskim, specjalność: psychologia kliniczna i zdrowia.</p>
          <More href={paths.about}>Poznaj mnie</More>
          </div>
        </section>
      </div>
    </div>

    <section className="home-band home-calendar" aria-labelledby="home-calendar-heading">
      <div className="shell home-calendar-grid">
        <div className="home-calendar-intro">
          <h2 id="home-calendar-heading">Wolne terminy</h2>
          <p>Konsultacja wstępna albo bezpłatna rozmowa telefoniczna, 15 min.</p>
          <p>Termin można też wybrać <a href={config.twojPsychologUrl} rel="noreferrer">w TwojPsycholog</a> lub umówić telefonicznie: <a href={`tel:${config.phoneInternational}`}>{config.phone}</a>.</p>
        </div>
        <BookingPicker />
      </div>
    </section>

    <section className="home-band home-office" aria-labelledby="home-contact">
      <div className="shell">
        <div>
          <h2 id="home-contact">Gabinet i kontakt</h2>
          <address>
            <span>{config.address}</span>
            <span>Godziny przyjęć: {config.openingHoursText}</span>
            <More href={`tel:${config.phoneInternational}`} icon="phone">{config.phone}</More>
            <More href={`mailto:${config.email}`} icon="mail">{config.email}</More>
          </address>
          <div className="chapter-actions">
            <More href={paths.office} icon="pin">Dojazd</More>
            <More href={paths.contact}>Napisz wiadomość</More>
          </div>
        </div>
      </div>
    </section>
  </main>;
}
