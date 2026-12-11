import {domain} from '../lib/site';
import {officeId} from '../lib/entities';
import IntroCallForm from './IntroCallForm';
import {calendarPath} from '../lib/site';

export const introCallName = 'Bezpłatna rozmowa';
export const introCallDescription = 'Bez zobowiązań. 15 minut rozmowy wstępnej.';
export const introCallQuestion = 'Czy mogę najpierw porozmawiać krótko przez telefon?';
export const introCallAnswer = 'Tak. Bezpłatną 15-minutową rozmowę można zarezerwować w kalendarzu na stronie rezerwacji albo poprosić o oddzwonienie przez formularz. O wybranej godzinie zadzwonię z numeru 693 087 574. Bez zobowiązań.';
export const introCallSchema = {
  '@type': 'Service',
  '@id': `${domain}/#rozmowa-organizacyjna`,
  name: introCallName,
  description: introCallDescription,
  serviceType: 'Bezpłatna rozmowa przez telefon',
  provider: {'@id': officeId},
  url: `${domain}/#rozmowa-organizacyjna`,
  offers: {'@type': 'Offer', price: 0, priceCurrency: 'PLN', description: '15 minut. Rezerwacja w kalendarzu lub prośba o oddzwonienie.'},
};

export default function IntroCall({privacy = false}: {privacy?: boolean}) {
  return <section id="rozmowa-organizacyjna" className="intro-call" aria-labelledby="intro-call-heading">
    <h2 id="intro-call-heading">{introCallName}</h2>
    <p>{introCallDescription}</p>
    <p><a className="booking" href={`${calendarPath}#bezplatna-rozmowa`}>Wybierz termin w kalendarzu</a></p>
    <IntroCallForm/>
    {privacy && <p className="intro-call-note">Numer, proponowaną porę i adres e-mail (jeśli został podany) wykorzystuję do ustalenia i przeprowadzenia rozmowy. Korespondencję organizacyjną przechowuję do czasu obsługi sprawy, maksymalnie 12 miesięcy od ostatniego kontaktu. Nie zapisuję opisów trudności na potrzeby umawiania rozmowy. <a href="/polityka-prywatnosci/">Polityka prywatności</a>.</p>}
    <p className="intro-call-note">W nagłym zagrożeniu proszę dzwonić pod <a href="tel:112">112</a>. <a href="/pomoc-w-kryzysie/">Gdzie szukać pilnej pomocy</a>.</p>
  </section>;
}
