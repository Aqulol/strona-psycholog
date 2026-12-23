import { OfferGroups } from '../../components/ServiceCards';
import { Crumbs, Json } from '../../components/Site';
import { webPage } from '../../lib/entities';
import { offerPath, services } from '../../lib/services';
import { meta } from '../../lib/site';

const title = 'Oferta gabinetu psychologicznego i psychoterapeutycznego';
const description = 'Oferta gabinetu we Wrocławiu: konsultacje psychologiczne, trzy obszary diagnozy, psychoedukacja i psychoterapia. Sprawdź formy spotkań dostępne online.';
export const metadata = meta(offerPath,'Oferta gabinetu psychologicznego we Wrocławiu',description);
export default function OfferPage() {
  return <main id="tresc" className="shell reading offer-shell">
    <Crumbs path={offerPath} title="Oferta"/><Json data={webPage(offerPath,title,description)}/>
    <p className="page-kicker">Oferta</p>
    <h1>{title}</h1>
    <p className="hero-copy">Konsultacje, diagnoza psychologiczna i psychoterapia indywidualna. Stacjonarnie we Wrocławiu lub <a href={services.onlineConsult.href}>online</a>, dla dorosłych i młodzieży od 15. roku życia.</p>
    <p><a className="text-link" href="/jakiej-pomocy-potrzebuje/">Nie wiem, jakiej pomocy potrzebuję</a></p>
    <OfferGroups categories={['support','diagnosis','education','therapy']}/>
  </main>;
}
