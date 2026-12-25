import type { ReactNode } from 'react';
import { helpTopics, topicPath } from '../lib/help-topics';
import { paths } from '../lib/site';
import { topicCount } from '../lib/plural';
import HelpCategoryCard, { HelpBadge, HelpLinks, type HelpCategory } from './help/HelpCategoryCard';
import { Icon } from './icons/Icon';

// Presentation only: topic pages retain their own taxonomy, text and metadata.
const groups = [
  ['Nastrój i emocje', 'mood', [
    'depresja',
    'poczucie-pustki',
    'brak-satysfakcji-z-zycia',
    'trudnosci-emocjonalne',
    'rozpoznawanie-emocji',
    'radzenie-sobie-ze-zloscia',
    'intensywne-emocje',
    'impulsywnosc',
    'nadmierne-poczucie-winy',
    'wstyd',
  ]],
  ['Lęk i stres', 'anxiety', [
    'zaburzenia-lekowe',
    'lek-spoleczny',
    'lek-przed-porazka',
    'stres',
    'wypalenie-zawodowe',
    'trudnosci-ze-snem',
    'odpoczynek-i-przeciazenie',
    'natlok-mysli',
    'nadmierne-analizowanie',
  ]],
  ['Samoocena i rozumienie siebie', 'self', [
    'niska-samoocena',
    'niestabilna-samoocena',
    'nadmierny-samokrytycyzm',
    'perfekcjonizm',
    'nadwrazliwosc-na-krytyke',
    'potrzeba-akceptacji',
    'poczucie-niewystarczalnosci',
    'zrozumienie-siebie',
    'trudnosci-w-podejmowaniu-decyzji',
  ]],
  ['Relacje z innymi', 'others', [
    'problemy-w-relacjach',
    'samotnosc',
    'lek-przed-odrzuceniem',
    'lek-przed-bliskoscia',
    'trudnosci-z-zaufaniem',
    'asertywnosc-i-granice',
    'trudnosci-komunikacyjne',
    'nawiazywanie-kontaktow-spolecznych',
    'powtarzajace-sie-trudnosci-w-relacjach',
    'zaleznosc-emocjonalna',
    'stres-mniejszosciowy',
  ]],
  ['Związki i bliskość', 'closeness', [
    'kryzys-w-zwiazku',
    'doswiadczenie-zdrady',
    'rozstanie-i-rozwod',
    'samotnosc-w-zwiazku',
    'podobni-partnerzy',
    'budowanie-bliskich-relacji',
    'seksualnosc-i-intymnosc',
  ]],
  ['Osobowość i tożsamość', 'identity', [
    'zaburzenia-osobowosci',
    'borderline',
    'narcyzm',
    'stabilny-obraz-siebie',
    'trudnosci-w-okresleniu-tozsamosci',
  ]],
  ['Kryzysy i trudne doświadczenia', 'crisis', [
    'kryzys-zyciowy',
    'zaloba',
    'utrata-pracy-i-zmiany-zawodowe',
    'wazne-zmiany-zyciowe',
    'trudne-doswiadczenia-z-dziecinstwa',
    'dda',
    'doswiadczenie-przemocy',
    'powracajace-wspomnienia',
    'wczesniejsze-doswiadczenia-a-relacje',
  ]],
  ['Ciało i zdrowie', 'body', [
    'zaburzenia-psychosomatyczne',
    'trudnosci-zwiazane-z-choroba',
    'zdrowie-fizyczne-i-psychiczne',
    'trudnosci-z-odzywianiem',
    'obraz-ciala',
  ]],
  ['Ciąża i rodzicielstwo', 'parenthood', [
    'trudnosci-okoloporodowe',
    'rodzicielstwo',
  ]],
  ['Pomoc psychologiczna dla młodzieży od 15. roku życia', 'youth', [
    'stres-szkolny',
    'trudnosci-emocjonalne-mlodziezy',
    'relacje-z-rowiesnikami',
    'relacje-rodzinne-mlodziezy',
    'dorastanie-i-tozsamosc',
    'samoocena-mlodziezy',
  ]],
  ['Zakres pomocy i współpraca z innymi specjalistami', 'scope', [
    'problemowe-uzywanie-substancji',
  ]],
] as const;

const topicsBySlug = new Map(helpTopics.map(topic => [topic.slug, topic]));
const assigned = new Set<string>();
const categories: HelpCategory[] = groups.map(([title, icon, entries]) => ({
  title, icon,
  topics: entries.map(slug => {
    const topic = topicsBySlug.get(slug);
    if (!topic || assigned.has(slug)) throw new Error(`Missing or duplicated catalogue topic: ${slug}`);
    assigned.add(slug);
    return { href: topicPath(slug), label: topic.label };
  }),
}));
if (assigned.size !== helpTopics.length) throw new Error('Unassigned catalogue topics');

export default function HelpTopicIndex({ scope }: { scope: ReactNode }) {
  const [youth, services] = categories.slice(-2);
  return <>
    <section className="help-directory help-width" aria-labelledby="tematy-konsultacji">
      <h2 id="tematy-konsultacji">Obszary pomocy</h2>
      <div className="help-card-grid" id="lista-tematow">
        {categories.slice(0, -2).map((category,index) => <HelpCategoryCard id={`obszar-${index+1}`} key={category.title} category={category}/>)}
      </div>
    </section>
    <section id={`obszar-${categories.length-1}`} className="help-youth help-width" aria-labelledby="help-youth-heading">
      <div className="help-panel-heading"><HelpBadge {...youth}/><h2 id="help-youth-heading">{youth.title}</h2></div>
      <p className="help-category-description">Szkoła, dorastanie i relacje z rówieśnikami lub rodziną. {topicCount(youth.topics.length)}</p>
      <HelpLinks topics={youth.topics}/>
      <a className="help-youth-cta" href={paths.youth}>Jak wygląda konsultacja dla młodzieży? <Icon name="arrow-right" size={18}/></a>
    </section>
    <section id={`obszar-${categories.length}`} className="help-scope help-width" aria-labelledby="help-scope-heading">
      <div className="help-panel-heading"><HelpBadge {...services}/><h2 id="help-scope-heading">{services.title}</h2></div>
      <p className="help-category-description">Kiedy może być potrzebna pomoc innego rodzaju. 1 temat</p>
      <HelpLinks topics={services.topics}/>
      {scope}
    </section>
  </>;
}
