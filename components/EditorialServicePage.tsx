import AssessmentPanel from './AssessmentPanel';
import RelatedContent from './RelatedContent';
import VisitDetails from './VisitDetails';
import { config } from '../lib/config';
import { personId, webPage } from '../lib/entities';
import { editorial, type EditorialKey } from '../lib/service-editorial';
import { adhdAssessment, assessmentKeys, categoryNames, services } from '../lib/services';
import { calendarPath, meta, paths } from '../lib/site';
import { Crumbs, Json, Questions } from './Site';
import { ServiceIcon } from './ServiceCards';

function fields(id:EditorialKey) {
  const text = editorial[id];
  return { ...text, h1:'h1' in text ? text.h1 : services[id].name };
}
export function editorialMetadata(id:EditorialKey) {
  const {title,description} = fields(id);
  return meta(services[id].href,title,description);
}
export default function EditorialServicePage({id}:{id:EditorialKey}) {
  const {href,name,status,category,icon,rate,bookingUrl,audience} = services[id];
  const {h1,description,intro,sections} = fields(id);
  const entry = editorial[id];
  return <main id="tresc" className="reading service-editorial" data-service-category={category}>
    <Crumbs path={href} title={h1}/>
    <Json data={{...webPage(href,h1,description,status === 'provided' ? name : undefined,id === 'adhd' ? {price:adhdAssessment.price, duration:adhdAssessment.duration, description:'Cały proces diagnostyczny, stacjonarnie we Wrocławiu. Pierwsza konsultacja w cenie; dokumentacja pisemna dodatkowo płatna.'} : rate ?? undefined),...(category !== 'diagnosis' ? {author:{'@id':personId}} : {})}}/>
    <div className="service-masthead"><p className="eyebrow">{status === 'guide' ? 'Przewodnik po konsultacjach' : categoryNames[category]}</p>
    <ServiceIcon name={icon}/><h1>{h1}</h1><p className="hero-copy">{intro}</p>
    <p className="offer-meta">{category === 'diagnosis' ? 'Gabinet prowadzi: ' : 'Opracowanie: '}<a href={paths.about}>{config.name}</a>, psycholog</p></div>
    {id === 'individual' && <VisitDetails therapy/>}
    {status === 'guide' && <div className="diagnostic-note"><p>Materiał informacyjny. Nie jest to osobna pozycja do rezerwacji. Na <a data-context-link href={services.consult.href}>standardowej konsultacji psychologicznej</a> można omówić swoją sytuację i możliwy dalszy krok.</p></div>}
    <AssessmentPanel id={id}/>
    {category === 'diagnosis' && <nav className="page-toc diagnostic-toc" aria-label="Spis treści diagnozy"><ol>{sections.map(([title],index)=><li key={title}><a href={`#etap-${index+1}`}>{title}</a></li>)}</ol></nav>}
    {sections.map(([title,content],index) => <section key={title} id={category==='diagnosis'?`etap-${index+1}`:undefined}><h2>{title}</h2>{content}</section>)}
    {(id === 'general' || id === 'personality') && <section><h2>Jak się przygotować do diagnozy?</h2>
      <p>{id === 'general' ? 'Warto zapisać jedno pytanie, na które chce Pan/Pani uzyskać odpowiedź, oraz przykłady trudności: kiedy się zaczęły, gdzie występują i co się wtedy zmieniło.' : 'Warto przypomnieć sobie konkretne sytuacje, które powtarzają się w relacjach lub wpływają na obraz siebie. Pomaga przykład aktualny i taki z wcześniejszego okresu. Nie trzeba samodzielnie dobierać testów ani rozpoznania.'}</p>
    </section>}
    {'faq' in entry && <section><h2>Najczęściej zadawane pytania</h2><Questions items={entry.faq}/></section>}
    <RelatedContent path={href}/>
    {category === 'diagnosis' && <section className="diagnostic-note"><h2>Powiązane ścieżki diagnostyczne</h2><ul>
      {assessmentKeys.filter(key=>key!==id).map(key=><li key={key}><a href={services[key].href}>{services[key].name}</a></li>)}
      <li><a href={services.diagnostic.href}>Czym jest konsultacja diagnostyczna?</a></li>
    </ul></section>}
    {category === 'education' ? <section><h2>Jak korzystam z psychoedukacji?</h2><p>Zakres omawiamy podczas <a href={services.consult.href}>konsultacji psychologicznej</a> lub <a href={services.individual.href}>psychoterapii</a>. Psychoedukacja nie ma osobnej ceny ani rezerwacji.</p></section> : id === 'adhd' ? <section><h2>Jak zacząć diagnozę ADHD?</h2><p>Proszę wybrać termin pierwszej konsultacji w <a href={calendarPath}>kalendarzu rezerwacji</a> i przed wizytą potwierdzić, że ma ona rozpocząć diagnostykę ADHD. Jeśli nie ma pewności, czy diagnoza ADHD jest właściwym krokiem, można o tym porozmawiać na <a href={services.diagnostic.href}>konsultacji diagnostycznej</a> albo <a href={paths.contact}>zadzwonić lub napisać</a>.</p></section> : id !== 'individual' &&
    <section><h2>{category === 'diagnosis' ? 'Kontakt i konsultacja' : 'Informacje praktyczne'}</h2>
      {audience && <p>{audience}.</p>}
      {rate && <p>Stawka: {rate.price} zł / {rate.duration}. Więcej w <a href="/cennik/">cenniku</a>.</p>}
      <p>{bookingUrl ? <a className="booking" href={bookingUrl}>Umów konsultację</a> : category === 'diagnosis' ? <><a className="booking" href={calendarPath}>Umów standardową konsultację</a>{' · '}<a href={paths.contact}>Kontakt w sprawie diagnozy</a></> : <a className="booking" href={paths.contact}>Skontaktuj się z gabinetem</a>}</p>
    </section>}
  </main>;
}
