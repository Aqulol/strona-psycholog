import { Icon } from './icons/Icon';
import { calendarPath, paths } from '../lib/site';
import { adhdAssessment, adhdDuration, psychoeducationTerms, categoryNames, categoryServices, services, type Category, type ServiceKey } from '../lib/services';

export function TherapyReadingLinks() {
  return <ul>
    <li><a href={services.method.href}>Czym jest psychoterapia psychodynamiczna?</a></li>
    <li><a href={services.tfp.href}>Czym jest terapia skoncentrowana na przeniesieniu (TFP)?</a></li>
    <li><a href={services.onlineTherapy.href}>Jak wyglądają spotkania online?</a></li>
  </ul>;
}
function TherapyCard() {
  const {href,name,description,rate,audience} = services.individual;
  return <article className="editorial-card service-directory-card" data-therapy-card>
    <h3><a href={href}>{name}</a></h3><p>{description}</p>
    <p className="offer-meta">{audience} · {rate?.price} zł / {rate?.duration} za sesję</p>
    <TherapyReadingLinks/>
    <div className="offer-actions"><a className="booking" href={calendarPath}>Umów konsultację wstępną</a></div>
  </article>;
}
export function ServiceCards({ cards }: { cards: readonly ServiceKey[] }) {
  return <div className="offer-cards">{cards.map(key => {
    const {href,name,description,audience,rate,bookingUrl} = services[key];
    return <article key={href} className="editorial-card service-directory-card">
      <h3><a href={href}>{name}</a></h3><p>{description}</p>
      {audience && <p className="offer-meta">{audience}</p>}
      {rate && <p className="offer-meta">{rate.price} zł / {rate.duration}</p>}
      {key === 'adhd' && <p className="offer-meta">{adhdAssessment.price} zł · {adhdDuration}</p>}
      <div className="offer-actions"><a className="text-link" href={href} aria-label={`Szczegóły: ${name}`}>Szczegóły <Icon name="arrow-right" size={16}/></a>
      {services[key].category !== 'education' && <a className="text-link" href={bookingUrl ?? paths.contact} rel={bookingUrl ? 'noreferrer' : undefined}>{bookingUrl ? 'Umów konsultację' : 'Zapytaj o spotkanie'}</a>}</div>
    </article>;
  })}</div>;
}
export function OfferGroups({categories, compact = false}: {categories:readonly Category[];compact?:boolean}) {
  return <>{categories.map(category => {
    const keys = categoryServices[category].filter(key => category === 'education' || services[key].status === 'provided');
    return <section className="offer-section" key={category} id={`oferta-${category}`}>
      <div className="offer-section-title"><h2>{categoryNames[category]}</h2></div>
      {category === 'diagnosis' && <p>Trzy odrębne ścieżki oceny. Zakres i sprawy organizacyjne warto ustalić przed umówieniem spotkania.</p>}
      {category === 'education' && <p>{psychoeducationTerms}</p>}
      {category === 'support' && <p>Planowa pomoc w bieżących trudnościach i ustaleniu kolejnego kroku.</p>}
      {category === 'therapy' ? <TherapyCard/> : compact ? <ul>{keys.map(key => <li key={key}><a href={services[key].href}>{services[key].name}</a></li>)}</ul> : <ServiceCards cards={keys}/>}
      {category === 'online' && <p>Ta sama <a href={services.individual.href}>psychoterapia indywidualna</a> może odbywać się na odległość. <a href={services.onlineTherapy.href}>Jak działają sesje online?</a></p>}
    </section>;
  })}</>;
}

