import { Icon, type AreaIconName } from '../icons/Icon';
import { topicCount } from '../../lib/plural';

export type HelpLink = { href: string; label: string };
export type HelpCategory = { title: string; icon: AreaIconName; topics: HelpLink[] };

export function HelpLinks({ topics }: { topics: HelpLink[] }) {
  return <ul className="help-links" role="list">
    {topics.map(({ href, label }) => <li key={href}>
      <a href={href}><span>{label}</span><Icon name="arrow-right" size={16}/></a>
    </li>)}
  </ul>;
}

export function HelpBadge({ icon }: Pick<HelpCategory, 'icon'>) {
  return <span className="help-badge"><Icon name={icon} size={36}/></span>;
}

const descriptions: Record<string,string> = {
 'Nastrój i emocje':'Nastrój, poczucie sensu i przeżywanie silnych uczuć.',
 'Lęk i stres':'Obawy, napięcie oraz przeciążenie w życiu i pracy.',
 'Samoocena i rozumienie siebie':'Obraz siebie, potrzeby i decyzje życiowe.',
 'Relacje z innymi':'Granice, komunikacja, samotność i zaufanie.',
 'Związki i bliskość':'Więź, konflikty, rozstania i powtarzające się wzorce.',
 'Osobowość i tożsamość':'Utrwalone wzorce oraz spójność przeżywania siebie.',
 'Kryzysy i trudne doświadczenia':'Strata, ważne zmiany i skutki trudnych doświadczeń.',
 'Ciało i zdrowie':'Relacja z ciałem i psychologiczny kontekst zdrowia.',
 'Ciąża i rodzicielstwo':'Emocje i relacje związane z rodzicielstwem.',
};

export default function HelpCategoryCard({ category,id }: { category: HelpCategory; id:string }) {
  const { title, topics } = category;
  return <div id={id} className="help-category">
    <div className="help-category-heading"><HelpBadge {...category}/><h3>{title}</h3></div>
    <p className="help-category-description">{descriptions[title]} <span>· {topicCount(topics.length)}</span></p>
    <HelpLinks topics={topics.slice(0, 4)}/>
    {topics.length > 4 && <details className="help-more">
      <summary><span className="sr-only">{title}: </span><span className="help-more-open">Zobacz wszystkie tematy ({topics.length})</span><span className="help-more-close">Zwiń tematy</span><Icon name="chevron-down" size={16}/></summary>
      <HelpLinks topics={topics.slice(4)}/>
    </details>}
  </div>;
}
