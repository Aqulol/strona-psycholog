import {officeId} from '../../lib/entities';
import {Booking, Crumbs, Json, Questions} from '../../components/Site';
import {meta} from '../../lib/site';
import {consultationRate, therapyRate} from '../../lib/config';
import { adhdAssessment, adhdDuration, adhdPriceSplit, adhdDocumentation, firstAssessmentConsult, psychoeducationTerms, priceServices, services } from '../../lib/services';

export const metadata=meta('/cennik/','Cennik konsultacji i terapii, psycholog Wrocław','Sprawdź cenę konsultacji psychologicznej i sesji psychoterapii we Wrocławiu lub online. Sprawdź też cenę pełnej diagnozy ADHD i zasady pierwszej konsultacji diagnostycznej.');

/**
 * Podstrona /cennik/ - osobny adres pod frazy „cennik psychoterapia Wrocław”.
 * Ceny pochodzą z jednego źródła (lib/config.ts), więc nie rozjadą się
 * z sekcją cennika na stronie głównej. JSON-LD: OfferCatalog.
 */
export default function CennikPage() {
  const prices = priceServices.flatMap(item => item.rate ? [{...item.rate, name:item.name, href:item.href, category:item.category}] : []).concat([{...adhdAssessment,name:services.adhd.name,href:services.adhd.href,category:'diagnosis'}]);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'OfferCatalog',
        name: 'Cennik: psycholog Grzegorz Plebaniak, Wrocław',
        url: 'https://psychologplebaniak.pl/cennik/',
        itemListElement: prices.map((p) => ({
          '@type': 'Offer',
          seller: { '@id': officeId },
          name: p.name,
          itemOffered: { '@id': `https://psychologplebaniak.pl${p.href}#usluga` },
          price: String(p.price),
          priceCurrency: 'PLN',
          category: p.category === 'diagnosis' ? 'Diagnostyka' : p.category === 'therapy' ? 'Psychoterapia' : 'Konsultacja psychologiczna',
          description: p.category === 'diagnosis' ? `${adhdDuration}, ${adhdPriceSplit}. Tylko stacjonarnie we Wrocławiu. Pierwsza konsultacja w cenie. ${adhdDocumentation}` : `Sesja ${p.duration}. Stacjonarnie we Wrocławiu i online.`,
          areaServed: 'Wrocław',
          url: `https://psychologplebaniak.pl/cennik/#${p.key}`,
        })),
      },
    ],
  };

  return (
    <>

      <main id="tresc" className="container section max-w-3xl price-editorial">
        <Crumbs path="/cennik/" title="Cennik"/>
        <h1 className="mt-4 text-5xl leading-tight text-accent md:text-6xl">
          Cennik konsultacji, psychoterapii i diagnozy
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/80">
          Ta sama cena w gabinecie i online. Diagnoza ADHD tylko stacjonarnie.
        </p>

        <div className="price-ledger">
          {prices.map((p) => (
            <div key={p.key} id={p.key} className="price-row">
              <h2 className="text-2xl text-accent"><a href={p.href}>{p.name}</a></h2>
              <p className="price-number">{p.price} zł</p>
              <p className="mt-1 text-sm text-ink/70">{p.category === 'diagnosis' ? adhdDuration : `sesja ${p.duration}`}</p>
              <p className="mt-4 leading-7 text-ink/80">
                {p.category === 'diagnosis' ? `Cena całego procesu (${adhdPriceSplit}) obejmuje pierwszą konsultację. ${adhdDocumentation}` : p.key === 'konsultacja'
                  ? 'Spotkanie, na którym omawiamy trudności i oczekiwania. Nie zobowiązuje do rozpoczęcia psychoterapii. Psychoterapię poprzedzają zwykle cztery konsultacje, po których wspólnie ustalamy dalszą formę pomocy.'
                  : 'Regularne sesje psychoterapii indywidualnej w nurcie psychodynamicznym i TFP, raz lub dwa razy w tygodniu. Ta sama stawka obowiązuje w gabinecie i online.'}
              </p>
            </div>
          ))}
        </div>

        <section className="diagnostic-note"><h2>Pozostałe diagnozy i psychoedukacja</h2>
          <p>Pierwsza konsultacja w ramach <a href={services.general.href}>diagnozy psychologicznej</a> lub <a href={services.personality.href}>diagnozy osobowości</a>: {firstAssessmentConsult}. Diagnoza osobowości zajmuje zwykle około 4 spotkań. Dalszy zakres ustalamy indywidualnie.</p>
          <p>{psychoeducationTerms} Nie ma odrębnej stawki.</p>
        </section>
        <Questions items={[
          ['Ile kosztuje miesiąc psychoterapii?', `Przy jednej sesji w tygodniu ${4*therapyRate.price} zł za cztery spotkania, a przy dwóch ${8*therapyRate.price} zł za osiem. W miesiącu z dodatkowym tygodniem dochodzi jedna lub dwie sesje.`],
          ['Ile kosztuje psycholog we Wrocławiu prywatnie?', `U mnie konsultacja i sesja psychoterapii kosztują po ${consultationRate.price} zł za 50 minut. W 10 wrocławskich cennikach sprawdzonych 23 grudnia 2026 r. indywidualne spotkanie osoby dorosłej kosztowało od 200 do 350 zł, najczęściej 200–275 zł.`],
          ['Co obejmuje cena?', 'Całe spotkanie: 50 minut rozmowy w gabinecie albo online. Piętnastominutowa rozmowa telefoniczna przed pierwszą wizytą jest bezpłatna.'],
          ['Czy można przyjść na NFZ?', 'Nie, gabinet we Wrocławiu jest prywatny. Dorośli mogą skorzystać z bezpłatnej pomocy w centrach zdrowia psychicznego, bez skierowania.'],
          ['Czym różni się konsultacja od psychoterapii?', 'Konsultacje, zwykle cztery, służą poznaniu sytuacji i wspólnej decyzji o dalszych krokach. Nie zobowiązują do terapii. Psychoterapia to regularna, długoterminowa praca w nurcie psychodynamicznym. Jej zasady ustalamy po konsultacjach.'],
          ['Jak często odbywają się spotkania?', 'Sesje psychoterapii odbywają się zwykle raz lub dwa razy w tygodniu, o stałej porze. Częstotliwość zależy od potrzeb, możliwości i ustaleń kontraktu terapeutycznego.'],
        ]}/>

        <h2 className="mt-12 text-4xl text-accent">Jak umówić wizytę?</h2>
        <p className="mt-4 leading-8 text-ink/80">
          Termin konsultacji albo bezpłatnej 15-minutowej rozmowy telefonicznej można wybrać w kalendarzu, bez zakładania konta. Od konsultacji
          zaczyna się też każda diagnoza. Jeśli ma to być diagnoza ADHD, proszę wybrać spotkanie w gabinecie i przed wizytą potwierdzić to
          telefonicznie lub mailowo. Gdy żaden termin nie pasuje, zapraszam do <a className="text-accent underline" href="/kontakt/">kontaktu telefonicznego lub mailowego</a>.
        </p>
        <p className="mt-6"><Booking/></p>

      </main>

      <Json data={ld} />
    </>
  );
}
