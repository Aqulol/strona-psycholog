import {Booking, Json} from '../components/Site';
import {config} from '../lib/config';
import {webPage} from '../lib/entities';
import {heroPortraitSizes, heroPortraitSrcSet, responsiveSrcSet} from '../lib/responsive-images';
import {meta, paths} from '../lib/site';

const homeDescription = 'Grzegorz Plebaniak, psycholog i psychoterapeuta w trakcie szkolenia. Pracuję psychodynamicznie z dorosłymi i młodzieżą od 15. roku życia, we Wrocławiu i online.';
export const metadata = meta('/', 'Grzegorz Plebaniak | Gabinet psychologiczny Wrocław', homeDescription);

function More({href, children}: {href: string; children: React.ReactNode}) {
  return <a className="personal-link" href={href}>{children}<span aria-hidden="true">↗</span></a>;
}

export default function Home() {
  return <main id="tresc" className="editorial-home">
    <Json data={webPage('/', 'Grzegorz Plebaniak – gabinet psychologiczny we Wrocławiu', homeDescription)}/>
    <section className="shell personal-hero" aria-labelledby="home-name">
      <div className="personal-intro">
        <p className="personal-location">Gabinet psychologiczny · Wrocław i online</p>
        <h1 id="home-name">Grzegorz Plebaniak</h1>
        <p className="personal-role">Psycholog i psychoterapeuta w trakcie szkolenia</p>
      </div>
      <img className="personal-portrait" src="/images/responsive/portret-hero-855.webp" srcSet={heroPortraitSrcSet} sizes={heroPortraitSizes} width="855" height="855" alt="Portret Grzegorza Plebaniaka" fetchPriority="high"/>
      <div className="personal-intro-copy">
        <div className="personal-actions"><Booking/><More href={paths.about}>Poznaj mnie</More></div>
        <p>Pomagam zrozumieć trudne relacje i uporządkować to, co się w nich powtarza. Wspólnie przyglądamy się też poczuciu pustki oraz emocjom, które trudno opanować.</p>
        <p>Pracuję w nurcie psychodynamicznym z dorosłymi i młodzieżą od 15. roku życia. Przyjmuję we Wrocławiu i online.</p>
      </div>
    </section>

    <section className="shell personal-row" aria-labelledby="tematy-konsultacji">
      <h2 id="tematy-konsultacji">W czym mogę pomóc?</h2>
      <div className="personal-prose">
        <p>Trudności w bliskich relacjach, samotność czy intensywne emocje mogą wpływać na codzienne życie. Pomagam lepiej rozumieć te doświadczenia i przyglądać się temu, jak przeżywasz siebie i budujesz relacje z innymi.</p>
        <p>Możesz zgłosić się z konkretną trudnością albo po prostu z poczuciem, że coś w życiu nie układa się tak, jak powinno.</p>
        <More href={paths.signs}>Więcej o obszarach pomocy</More>
      </div>
    </section>

    <section className="shell personal-row" aria-labelledby="home-method">
      <h2 id="home-method">Jak pracuję?</h2>
      <div className="personal-prose">
        <p>W podejściu psychodynamicznym ważne jest nie tylko to, czego doświadczasz dzisiaj, ale też to, jak wcześniejsze doświadczenia wpływają na Twoje życie i relacje.</p>
        <p>Podczas spotkań przyglądamy się temu, co powraca w Twoich przeżyciach i relacjach. Szczególne znaczenie ma dla mnie relacja terapeutyczna: także to, co dzieje się między nami, może pomóc lepiej zrozumieć te wzorce.</p>
        <More href={paths.method}>Więcej o psychoterapii psychodynamicznej</More>
      </div>
    </section>

    <section className="shell personal-row" aria-labelledby="home-about">
      <h2 id="home-about">O mnie</h2>
      <div className="personal-prose">
        <p>Jestem psychologiem, absolwentem Uniwersytetu Wrocławskiego ze specjalnością psychologia kliniczna i zdrowia dorosłych.</p>
        <p>Rozwijam swoje kompetencje w ramach czteroletniego szkolenia w Międzynarodowej Szkole Psychoterapii Psychodynamicznej. Swoją pracę poddaję regularnej superwizji.</p>
        <More href={paths.about}>Więcej o mnie</More>
      </div>
    </section>

    <section className="personal-meeting" aria-labelledby="home-konsultacja">
      <div className="shell personal-row">
        <h2 id="home-konsultacja">Pierwsze spotkanie</h2>
        <div className="personal-prose">
          <p className="personal-lead">Nie musisz wiedzieć, jak nazwać swoje trudności, aby umówić się na spotkanie.</p>
          <p>Na pierwszej konsultacji rozmawiamy o tym, czego obecnie doświadczasz, co skłoniło Cię do poszukiwania pomocy i czego potrzebujesz. Nie musisz mieć diagnozy ani wiedzieć, jaka forma pomocy będzie dla Ciebie odpowiednia. Możemy wspólnie się nad tym zastanowić.</p>
          <p>Konsultacja nie zobowiązuje do rozpoczęcia psychoterapii.</p>
          <div className="personal-actions"><Booking/><More href={paths.consult}>Jak wygląda pierwsze spotkanie?</More></div>
        </div>
      </div>
    </section>

    <section className="shell personal-office" aria-labelledby="home-contact">
      <div className="personal-prose">
        <h2 id="home-contact">Gabinet i kontakt</h2>
        <p>Gabinet mieści się w oficynie Centrum Równowagi.</p>
        <address>
          <span>{config.address}</span>
          <a className="personal-link" href={`tel:${config.phone.replace(/\s/g,'')}`}>{config.phone}</a>
          <a className="personal-link" href={`mailto:${config.email}`}>{config.email}</a>
        </address>
        <div className="personal-actions"><More href={paths.office}>Gabinet i dojazd</More><More href={paths.contact}>Kontakt</More></div>
      </div>
      <img src="/images/gabinet.webp" srcSet={responsiveSrcSet('gabinet')} sizes="auto, (min-width: 900px) 400px, min(400px, 92vw)" alt="Wnętrze gabinetu psychologicznego we Wrocławiu" width="1280" height="1707" loading="lazy"/>
    </section>
  </main>;
}
