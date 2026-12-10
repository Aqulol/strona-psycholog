import {ClipboardList, Mail, MapPin, MessageCircle, Phone, UsersRound, type LucideIcon} from 'lucide-react';
import BookingLink from '../components/BookingLink';
import ContactForm from '../components/ContactForm';
import GlossaryLink from '../components/GlossaryLink';
import IntroCall, {introCallSchema} from '../components/IntroCall';
import IntroCallForm from '../components/IntroCallForm';
import LazyAvailabilityCalendar from '../components/LazyAvailabilityCalendar';
import {Json} from '../components/Site';
import {config, consultationRate} from '../lib/config';
import {contactEndpoint} from '../lib/contact-endpoint.mjs';
import {officeId, webPage, websiteId} from '../lib/entities';
import {heroPortraitSizes, heroPortraitSrcSet} from '../lib/responsive-images';
import {calendarPath, domain, meta, paths} from '../lib/site';

const homeTitle = 'Psycholog Wrocław – konsultacje | Grzegorz Plebaniak';
const homeDescription = 'Konsultacje, psychoterapia psychodynamiczna i diagnoza psychologiczna. Dorośli i młodzież od 15. roku życia, we Wrocławiu i online. Rezerwacja w TwojPsycholog.';
export const metadata = meta('/', homeTitle, homeDescription);

function More({href, children, icon: Icon}: {href: string; children: React.ReactNode; icon?: LucideIcon}) {
  return <a className="personal-link" href={href}>{Icon && <Icon size={17} aria-hidden="true"/>}{children}</a>;
}

export default function Home() {
  const hasContactForm = Boolean(contactEndpoint(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT));
  return <main id="tresc" className="editorial-home">
    <Json data={webPage('/', homeTitle, homeDescription)}/>
    <Json data={{'@context':'https://schema.org','@graph':[
      {'@type':'WebSite','@id':websiteId,url:domain+'/',name:config.name,alternateName:'Psycholog Plebaniak'},
      {'@id':officeId, '@type':'LocalBusiness', areaServed:{'@type':'City',name:'Wrocław'}},
      {'@type':'Service', '@id':`${domain}/#konsultacja`, name:'Konsultacja psychologiczna', provider:{'@id':officeId}, description:'Konsultacja w gabinecie we Wrocławiu lub online.', url:domain + paths.consult, offers:{'@type':'Offer',price:consultationRate.price,priceCurrency:'PLN',description:consultationRate.duration,url:config.twojPsychologUrl}},
      introCallSchema,
    ]}}/>
    <section className="personal-opening" aria-labelledby="home-name">
      <div className="shell personal-hero">
      <div className="personal-intro">
        <p className="personal-location">Grzegorz Plebaniak</p>
        <p className="personal-role">Psycholog <span>Psychoterapeuta <small>(w trakcie szkolenia)</small></span></p>
        <h1 id="home-name">Psycholog we Wrocławiu</h1>
        <div className="personal-intro-copy">
          <p>Pomagam osobom, które mierzą się z trudnościami w relacjach, lękiem, obniżonym nastrojem lub silnymi emocjami.</p>
          <p>Dla dorosłych i młodzieży od 15. roku życia. We Wrocławiu i online.</p>
        </div>
        <div className="personal-options" role="group" aria-label="Dostępne formy pierwszego kontaktu">
          <article className="personal-option personal-option-paid">
            <p className="personal-option-label">Konsultacja wstępna</p>
            <p className="personal-option-meta">{consultationRate.price} zł <span>·</span> {consultationRate.duration}</p>
            <p>Spotkanie w gabinecie lub online. Pomaga uporządkować bieżącą sytuację i ustalić dalsze kroki.</p>
            <a className="booking" href={config.twojPsychologUrl} rel="noreferrer">Umów konsultację</a>
            <More href="#home-konsultacja">Jak wygląda konsultacja?</More>
          </article>
          <article className="personal-option personal-option-free">
            <p className="personal-option-label">Bezpłatna rozmowa</p>
            <p className="personal-option-meta">Bez zobowiązań <span>·</span> 15 minut</p>
            <p>Krótka rozmowa wstępna przez telefon, żeby łatwiej zdecydować o pierwszym kroku.</p>
            <IntroCallForm/>
          </article>
        </div>
      </div>
      <img className="personal-portrait" src="/images/responsive/portret-hero-855.webp" srcSet={heroPortraitSrcSet} sizes={heroPortraitSizes} width="855" height="855" alt="Portret Grzegorza Plebaniaka" fetchPriority="high"/>
      </div>
    </section>

    <section className="personal-meeting" aria-labelledby="home-konsultacja">
      <div className="shell personal-row personal-split">
        <div className="personal-prose">
          <h2 id="home-konsultacja">Jak wygląda konsultacja wstępna?</h2>
          <p>Można się zgłosić, nawet jeśli trudno nazwać problem. Podczas spotkania pomagam uporządkować bieżące trudności. Wspólnie ustalamy, jaka forma pomocy może być odpowiednia i co zrobić dalej.</p>
          <p>Pierwsze spotkanie nie zobowiązuje do rozpoczęcia psychoterapii.</p>
          <div className="personal-actions"><More href={paths.consult}>Więcej o konsultacji</More></div>
        </div>
        <div id="home-booking" className="personal-panel">
          <h3>Rezerwacja konsultacji wstępnej</h3>
          <BookingLink label="Umów konsultację wstępną"/>
          <a className="calendar-cta" href={calendarPath}>Wybierz termin w kalendarzu</a>
          <div className="personal-actions">
            <More href={`tel:${config.phoneInternational}`} icon={Phone}>{config.phone}</More>
            <More href={`mailto:${config.email}`} icon={Mail}>{config.email}</More>
          </div>
        </div>
      </div>
      <div className="shell intro-call-home"><IntroCall/></div>
    </section>

    <section className="shell personal-calendar-home" aria-labelledby="home-calendar-heading">
      <div className="personal-calendar-intro">
        <p className="personal-section-label">Dostępne terminy</p>
        <h2 id="home-calendar-heading">Kalendarz rezerwacji</h2>
        <p>Wybierz dogodną godzinę konsultacji. Zarezerwujesz ją od razu po podaniu imienia, adresu e-mail i numeru telefonu.</p>
      </div>
      <LazyAvailabilityCalendar />
    </section>

    <section className="personal-services" aria-labelledby="tematy-konsultacji">
      <div className="shell personal-section">
        <h2 id="tematy-konsultacji">W czym mogę pomóc?</h2>
        <div className="personal-prose">
          <p>Pomagam osobom, które mierzą się między innymi z:</p>
          <ul className="personal-concerns">
            <li>powtarzającymi się konfliktami lub trudnościami z bliskością,</li>
            <li>lękiem, napięciem i ciągłym zamartwianiem się,</li>
            <li>obniżonym nastrojem i utratą radości z codziennych spraw,</li>
            <li>samotnością lub poczuciem pustki,</li>
            <li>silnymi emocjami i reakcjami, które trudno zrozumieć,</li>
            <li>niskim poczuciem własnej wartości i surową oceną siebie,</li>
            <li>trudnymi zmianami, takimi jak rozstanie lub strata bliskiej osoby.</li>
          </ul>
          <More href={paths.signs}>Kiedy warto rozważyć konsultację</More>
          <h3>Formy pomocy</h3>
          <div className="personal-actions">
            <More href={paths.consult} icon={MessageCircle}>Konsultacje psychologiczne</More>
            <More href={paths.method} icon={UsersRound}>Psychoterapia psychodynamiczna</More>
            <More href="/diagnoza-psychologiczna-wroclaw/" icon={ClipboardList}>Diagnoza psychologiczna</More>
          </div>
        </div>
      </div>
    </section>

    <section className="shell personal-row" aria-labelledby="home-method">
      <h2 id="home-method">Jak pracuję?</h2>
      <div className="personal-prose">
        <p>W psychoterapii psychodynamicznej punktem wyjścia jest to, co obecnie sprawia trudność. Pomagam lepiej rozumieć własne emocje i reakcje oraz dostrzegać, co powtarza się w relacjach z innymi.</p>
        <p>W <a href={paths.tfp}>podejściu TFP</a> ważne jest to, jak w danej chwili przeżywamy siebie i drugą osobę. Przyglądamy się temu zarówno w codziennych relacjach, jak i w kontakcie ze mną podczas sesji.</p>
        <p>Podczas <a href={paths.consult}>konsultacji psychologicznej</a> pomagam uporządkować bieżące trudności i wspólnie ustalić, jaka forma pomocy może być odpowiednia. Można się zgłosić także wtedy, gdy trudno nazwać problem lub zdecydować, czy rozpocząć psychoterapię.</p>
        <More href={paths.method}>Więcej o psychoterapii psychodynamicznej</More>
      </div>
    </section>

    <section id="o-mnie" className="shell personal-row" aria-labelledby="home-about">
      <h2 id="home-about">O mnie</h2>
      <div className="personal-prose">
        <p>Jestem psychologiem, absolwentem Uniwersytetu Wrocławskiego ze specjalnością psychologia kliniczna i zdrowia dorosłych.</p>
        <p>Rozwijam swoje kompetencje w ramach czteroletniego szkolenia w Międzynarodowej Szkole Psychoterapii Psychodynamicznej. Swoją pracę poddaję regularnej <GlossaryLink slug="superwizja">superwizji</GlossaryLink>.</p>
        <More href={paths.about}>Poznaj mnie</More>
      </div>
    </section>

    <section className="shell personal-row personal-split personal-office" aria-labelledby="home-contact">
      <div className="personal-prose">
        <h2 id="home-contact">Gabinet i kontakt</h2>
        <p>Gabinet mieści się w oficynie Centrum Równowagi.</p>
        <address>
          <span>{config.address}</span>
          <More href={`tel:${config.phoneInternational}`} icon={Phone}>{config.phone}</More>
          <More href={`mailto:${config.email}`} icon={Mail}>{config.email}</More>
        </address>
        <div className="personal-actions">
          <More href={paths.office} icon={MapPin}>Wskazówki dojazdu</More>
          <a className="personal-link map-route-link" href={config.mapsLink} rel="noreferrer"><img src="/images/profiles/google-maps.svg" alt="" width="16" height="16" loading="lazy" decoding="async"/>Otwórz w Mapach Google</a>
        </div>
      </div>
      {hasContactForm ? <div className="personal-panel">
        <h3>Formularz kontaktowy</h3>
        <ContactForm compact/>
      </div> : <div className="personal-panel personal-prose">
        <h3>Pytania przed wizytą</h3>
        <p>W sprawach organizacyjnych można zadzwonić lub napisać na podany adres e-mail.</p>
        <More href={paths.faq}>Najczęstsze pytania</More>
        <p>Jeśli potrzebujesz natychmiastowego wsparcia, sprawdź <a href="/pomoc-w-kryzysie/">gdzie szukać pilnej pomocy</a>.</p>
      </div>}
    </section>
  </main>;
}
