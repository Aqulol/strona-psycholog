import {Icon, type IconName} from '../components/icons/Icon';
import {introCallSchema} from '../components/IntroCall';
import BookingPicker from '../components/BookingPicker';
import {Json} from '../components/Site';
import {config, consultationRate} from '../lib/config';
import {officeId, webPage} from '../lib/entities';
import {calendarPath, domain, meta, paths} from '../lib/site';

const homeTitle = 'Psycholog Wrocław i online | Grzegorz Plebaniak';
const homeDescription = `Prywatny gabinet: konsultacje psychologiczne i psychoterapia dla dorosłych i młodzieży od 15. roku życia. Stacjonarnie we Wrocławiu lub online. ${consultationRate.price} zł / ${consultationRate.duration}.`;
export const metadata = meta('/', homeTitle, homeDescription);

function More({href, children, icon}: {href: string; children: React.ReactNode; icon?: IconName}) {
  return <a className="personal-link" href={href}>{icon && <Icon name={icon} size={18}/>}{children}</a>;
}

/** Tematy z opisu w ZnanyLekarz (12.2026); każdy prowadzi do strony tematu. */
const concerns: [string, string][] = [
  ['powtarzajace-sie-trudnosci-w-relacjach', 'Trudności w relacjach z innymi'],
  ['intensywne-emocje', 'Przytłaczające emocje'],
  ['depresja', 'Obniżony nastrój'],
  ['zaburzenia-lekowe', 'Lęk i ciągłe zamartwianie się'],
  ['niska-samoocena', 'Niska samoocena'],
  ['poczucie-pustki', 'Poczucie pustki'],
  ['stres', 'Stres i przeciążenie'],
  ['zaburzenia-osobowosci', 'Trudności w funkcjonowaniu osobowości'],
];

const forms = [
  {tag:'Pierwszy krok', title:'Konsultacje psychologiczne', href:paths.consult, text:'Zwykle cztery spotkania po 50 minut. Przyglądamy się trudnościom, określamy cele i wybieramy formę dalszej pracy.'},
  {tag:'Regularna praca', title:'Psychoterapia psychodynamiczna', href:paths.method, text:'Bieżące trudności i mniej świadome wzorce w relacjach. Zwykle długoterminowo, raz lub dwa razy w tygodniu.'},
  {tag:'Młodzież', title:'Psychoterapia od 15. roku życia', href:paths.youth, text:'Konsultacje i psychoterapia dla nastolatków. Na pierwsze spotkanie zapraszam też rodzica.'},
  {tag:'Diagnoza', title:'Diagnoza ADHD', href:'/diagnoza-adhd-wroclaw/', text:'Ocena trudności z uwagą, nadruchliwością i impulsywnością. Zwykle trzy spotkania, wyłącznie stacjonarnie.'},
];

export default function Home() {
  return <main id="tresc" className="editorial-home">
    <Json data={webPage('/', homeTitle, homeDescription)}/>
    <Json data={{'@context':'https://schema.org','@graph':[
      {'@type':'Service', '@id':`${domain}/#konsultacja`, name:'Konsultacja psychologiczna', provider:{'@id':officeId}, description:'Konsultacja psychologiczna stacjonarnie we Wrocławiu lub online.', url:domain + paths.consult, audience:{'@type':'PeopleAudience', suggestedMinAge:15}, offers:{'@type':'Offer',price:consultationRate.price,priceCurrency:'PLN',description:consultationRate.duration,url:domain + calendarPath}},
      introCallSchema,
      {'@id':officeId, hasOfferCatalog:{'@type':'OfferCatalog', name:'Formy pomocy', itemListElement:forms.map(f => ({'@type':'Offer', itemOffered:{'@type':'Service', name:f.title, url:domain + f.href, description:f.text, provider:{'@id':officeId}}}))}},
    ]}}/>
    <section className="home-hero" aria-labelledby="home-name">
      <div className="shell home-hero-grid">
        <div>
          <h1 id="home-name" className="home-eyebrow">Psycholog i psychoterapeuta we Wrocławiu</h1>
          <p className="home-claim">Lepiej rozumieć siebie i relacje z innymi</p>
          <p className="hero-lead">Konsultacje psychologiczne i psychoterapia psychodynamiczna dla dorosłych i młodzieży od 15. roku życia, a także diagnoza ADHD. Stacjonarnie w prywatnym gabinecie we Wrocławiu, przy ul. Krasińskiego 13, lub online.</p>
          <div className="hero-actions" role="group" aria-label="Pierwszy kontakt">
            <a className="booking" href="#konsultacja">Umów konsultację</a>
            <a className="button-secondary" href="#bezplatna-rozmowa">Bezpłatna rozmowa, 15 min</a>
          </div>
        </div>
        <dl className="home-facts">
          <div><dt>Konsultacja</dt><dd>{consultationRate.duration} · {consultationRate.price} zł</dd></div>
          <div><dt>Nurt</dt><dd>psychodynamiczny i TFP</dd></div>
          <div><dt>Forma</dt><dd>stacjonarnie lub online</dd></div>
        </dl>
      </div>
    </section>

    <section className="home-values" aria-label="Najważniejsze informacje">
      <div className="shell home-values-grid">
        <div><h2>Dorośli i młodzież</h2><p>Pracuję z osobami dorosłymi i z młodzieżą od 15. roku życia.</p></div>
        <div><h2>Bez zobowiązań</h2><p>Konsultacje nie zobowiązują do rozpoczęcia psychoterapii.</p></div>
        <div><h2>Superwizja</h2><p>Swoją pracę regularnie poddaję superwizji.</p></div>
        <div><h2>Stacjonarnie lub online</h2><p>Gabinet w centrum Wrocławia albo spotkanie przez internet.</p></div>
      </div>
    </section>

    <section className="home-section" aria-labelledby="tematy-konsultacji">
      <div className="shell home-split">
        <div>
          <p className="home-kicker">Z czym można przyjść</p>
          <h2 id="tematy-konsultacji">W czym mogę pomóc?</h2>
          <p>Można się zgłosić także wtedy, gdy trudno nazwać, co dokładnie się dzieje.</p>
          <div className="chapter-actions">
            <More href="/oferta/">Zobacz ofertę</More>
            <More href={paths.signs}>W czym jeszcze pomagam</More>
          </div>
        </div>
        <ul className="home-concerns">
          {concerns.map(([slug, label]) => <li key={slug}><a href={`/w-czym-pomagam/${slug}/`}>{label}</a></li>)}
        </ul>
      </div>
    </section>

    <section className="home-section home-section-raised" aria-labelledby="home-konsultacja">
      <div className="shell">
        <p className="home-kicker">Formy pomocy</p>
        <h2 id="home-konsultacja">Od pierwszej rozmowy do regularnej pracy</h2>
        <ul className="home-forms">
          {forms.map(f => <li key={f.href}>
            <p className="home-forms-tag">{f.tag}</p>
            <h3><a href={f.href}>{f.title}</a></h3>
            <p>{f.text}</p>
          </li>)}
        </ul>
      </div>
    </section>

    <section id="o-mnie" className="home-section" aria-labelledby="home-about">
      <div className="shell home-split">
        <div>
          <p className="home-kicker">O mnie</p>
          <h2 id="home-about">Grzegorz Plebaniak</h2>
          <p>Jestem psychologiem i psychoterapeutą. Doświadczenie zdobywam w praktyce gabinetowej oraz we współpracy z Poradnią Zdrowia Psychicznego.</p>
          <div className="chapter-actions"><More href={paths.about}>Poznaj mnie</More></div>
        </div>
        <ul className="home-quals">
          <li><strong>Psychologia</strong><span>Uniwersytet Wrocławski, specjalność psychologia kliniczna i zdrowia</span></li>
          <li><strong>Nurt psychodynamiczny i TFP</strong><span><a href={paths.tfp}>Psychoterapia skoncentrowana na przeniesieniu</a> (Transference-Focused Psychotherapy)</span></li>
          <li><strong>Superwizja</strong><span>Regularna superwizja pracy terapeutycznej</span></li>
        </ul>
      </div>
    </section>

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
      <div className="shell home-split">
        <div>
          <h2 id="home-contact">Gabinet i kontakt</h2>
          <address>
            <span>{config.address}</span>
            <span>Godziny przyjęć: {config.openingHoursText}</span>
          </address>
        </div>
        <ul className="home-concerns home-office-links">
          <li><a href={`tel:${config.phoneInternational}`}>{config.phone}</a></li>
          <li><a href={`mailto:${config.email}`}>{config.email}</a></li>
          <li><a href={paths.office}>Dojazd do gabinetu</a></li>
          <li><a href="/cennik/">Ceny konsultacji i psychoterapii</a></li>
          <li><a href={paths.contact}>Napisz wiadomość</a></li>
        </ul>
      </div>
    </section>
  </main>;
}
