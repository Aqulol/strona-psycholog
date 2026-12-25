import {calendarPath} from '../../../lib/site';
import GlossaryLink from '../../../components/GlossaryLink';
import RelatedContent from '../../../components/RelatedContent';
import { DiagnosticConnection } from '../../../components/DiagnosticConnections';
import { contextLinks } from '../../../lib/context-links';
import ReadingTime from '../../../components/ReadingTime';
import { readingMinutes } from '../../../lib/reading-time';
import { topicDepth } from '../../../lib/help-topic-depth';
import { therapyAnswers } from '../../../lib/therapy-answers';
import { notFound } from 'next/navigation';
import BookingSidebar from '../../../components/BookingSidebar';
import { Crumbs, Json, SeeAlso } from '../../../components/Site';
import { webPage } from '../../../lib/entities';
import { helpGroups, helpTopics, topicPath } from '../../../lib/help-topics';
import { meta, paths } from '../../../lib/site';

type Props = { params: Promise<{ topic: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return helpTopics.map(({ slug }) => ({ topic: slug })); }
async function getTopic(params: Props['params']) {
  const { topic } = await params;
  const item = helpTopics.find(({slug}) => slug === topic);
  if (!item) notFound();
  return item;
}
export async function generateMetadata({ params }: Props) {
  const t = await getTopic(params);
  return { ...meta(topicPath(t.slug), t.title, t.description), referrer: 'no-referrer' as const };
}
export default async function TopicPage({ params }: Props) {
  const t = await getTopic(params);
  const path = topicPath(t.slug);
  const heading = t.h1 ?? t.label;
  const depth = topicDepth[t.slug];
  const youth = t.group === helpGroups[8];
  const body = <>
        <p className="hero-copy">{t.intro}</p>
        {t.urgent && <p data-reading-ignore className="topic-safety"><strong>W bezpośrednim zagrożeniu życia lub zdrowia należy zadzwonić pod <a href="tel:112">112</a>.</strong> Planowa konsultacja nie zastępuje pilnej pomocy. Całodobowe wsparcie dla dorosłych: <a href="tel:116123">116 123</a>; dla dzieci i młodzieży: <a href="tel:116111">116 111</a>.</p>}
        <div data-reading-ignore className="topic-mobile-booking"><a className="booking" href={calendarPath}>Umów konsultację</a><p><a href="#rezerwacja">Informacje o konsultacji</a></p></div>
        {depth && <section data-topic-depth><h2>{depth[0]}</h2><p>{depth[1]}</p></section>}
        {therapyAnswers[t.slug]}
        {t.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
        {t.slug === 'radzenie-sobie-ze-zloscia' && <p>Więcej o różnicy między uczuciem, naruszeniem granic i krzywdzącym działaniem: <GlossaryLink slug="agresja">agresja w słowniku psychologicznym</GlossaryLink>.</p>}
        {t.slug === 'zrozumienie-siebie' && <section><h2>Samopoznanie bez rozpoznania klinicznego</h2><p>Powodem rozmowy może być chęć lepszego rozumienia swoich potrzeb, emocji i motywów, nie tylko cierpienie związane z rozpoznanym zaburzeniem. Można zacząć od jednej powtarzającej się sytuacji: co robię, gdy zależy mi jednocześnie na bliskości i niezależności? Jak odróżniam to, czego chcę, od tego, czego spodziewają się po mnie inni?</p><p>Zależnie od pytania przydatna może być <a data-context-link href="/psychoedukacja/">indywidualna rozmowa o emocjach i reakcjach</a> albo konsultacja skoncentrowana na konkretnej decyzji. Nie jest to coaching ani odrębny program rozwoju. Więcej kontekstu daje tekst o <a data-context-link href="/blog/poczucie-wlasnej-wartosci/">budowaniu stabilniejszego obrazu siebie</a>.</p></section>}
        {t.slug === 'wypalenie-zawodowe' && <section><h2>Presja osiągnięć i odpoczynek poza pracą</h2><p>„Syndrom oszusta” to potoczne określenie obaw, że dotychczasowe osiągnięcia były przypadkiem i że inni mogą to odkryć. Nie jest rozpoznaniem. Warto odróżnić obawę przed oceną od realnych wymagań miejsca pracy oraz od nawyku pozostawania w gotowości nawet po zakończeniu obowiązków.</p><p>Jeśli najpilniejsza jest konkretna decyzja lub trudna rozmowa w pracy, pomocne może być <a data-context-link href="/poradnictwo-psychologiczne-wroclaw/">omówienie bieżącej sytuacji podczas konsultacji</a>. Nie zastępuje to doradztwa zawodowego ani interwencji w szkodliwych warunkach pracy.</p></section>}
        <section><h2>Pierwsza konsultacja</h2><p>{t.firstVisit ?? 'Pierwsze spotkanie służy poznaniu sytuacji i oczekiwań oraz omówieniu możliwych form dalszej pomocy. Nie zobowiązuje do rozpoczęcia psychoterapii.'}</p>{youth && <p>Przyjmuję młodzież od 15. roku życia. Na pierwsze spotkanie z osobą niepełnoletnią zapraszam rodzica lub rodziców. Kolejne spotkania z młodą osobą odbywają się indywidualnie. Ramy współpracy i granice poufności omawiam podczas konsultacji.</p>}</section>
        {t.slug === 'doswiadczenie-przemocy' && <p data-reading-ignore>Pomoc przy przemocy domowej: ogólnopolska Niebieska Linia <a href="tel:800120002">800 120 002</a>, a we Wrocławiu całodobowy Ośrodek Interwencji Kryzysowej <a href="tel:+48717964085">71 796 40 85</a>. Więcej numerów: <a href="https://www.wroclaw.pl/bez-przemocy/tutaj-znajdziesz-pomoc-infolinie-i-potrzebne-numery" rel="noreferrer">lista miasta Wrocławia</a>.</p>}
        {t.faq && <section><h2>Najczęstsze pytania</h2><h3>{t.faq[0]}</h3><p>{t.faq[1]}</p></section>}
  </>;
  return <main id="tresc" className="reading topic-page">
    <Crumbs path={path} title={t.label}/>
    <Json data={webPage(path, heading, t.description)}/>
    <div className="topic-layout">
      <article>
        <p className="eyebrow">{t.group}</p>
        <h1>{heading}</h1>
        <p className="topic-reading-time"><ReadingTime minutes={readingMinutes(body)}/></p>
        {contextLinks(path, body)}
        <RelatedContent path={path}/>
        <DiagnosticConnection slug={t.slug}/>
        <SeeAlso currentPath={path} links={[...t.related, ...(t.related.some(([url]) => url === (youth ? paths.youth : paths.adults)) ? [] : [[youth ? paths.youth : paths.adults, youth ? 'Psychoterapia młodzieży od 15. roku życia' : 'Psychoterapia indywidualna dorosłych'] as [string, string]]), [paths.method, 'Jak pracuję w nurcie psychodynamicznym']]}/>
      </article>
      <BookingSidebar/>
    </div>
  </main>;
}
