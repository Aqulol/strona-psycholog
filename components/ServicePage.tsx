import {Icon} from './icons/Icon';
import type {ReactNode} from 'react';
import ProfileLinks from './ProfileLinks';
import VisitDetails from './VisitDetails';
import {introCallAnswer, introCallQuestion} from './IntroCall';
import IntroCallForm from './IntroCallForm';
import {responsiveSrcSet} from '../lib/responsive-images';
import { empathyStudy } from '../lib/research';
import GlossaryLink from './GlossaryLink';
import { services } from '../lib/services';
import { contextLinks } from '../lib/context-links';
import { servicePaths } from '../lib/service-paths';
import YouthConsultationTopics from './YouthConsultationTopics';
import {personId, webPage} from '../lib/entities';
import {crisisPath} from '../lib/knowledge';
import {Booking, Crumbs, Json, Questions, SeeAlso} from './Site';
import ExternalFrame from './ExternalFrame';
import {pages} from '../lib/pages';
import {calendarPath, faq, paths} from '../lib/site';
import {config, consultationRate} from '../lib/config';

type Kind = Exclude<keyof typeof paths, 'signs'>;

/** Closing call to action: one per page, worded for that page's reader. */
function NextStep({title, children}:{title:string; children:ReactNode}) {
  return <section><h2>{title}</h2>{children}<p><Booking/></p></section>;
}

/** Linked paragraphs placed inside the section with the given heading (prose in lib/pages.ts stays plain text). */
const sectionExtras: Partial<Record<Kind, Record<string, ReactNode>>> = {
  consult: {
    'Kiedy warto umówić konsultację?': <p>Przykłady trudności opisuję w katalogu <a href={paths.signs}>„W czym pomagam?”</a>. Konsultacja nie zastępuje pomocy w nagłym kryzysie: wtedy proszę sprawdzić, <a href={crisisPath}>gdzie szukać pilnej pomocy</a>.</p>,
  },
  method: {
    'Z czym można się zgłosić?': <p>Więcej przykładów opisuję w katalogu <a href={paths.signs}>„W czym pomagam?”</a>. Osobno piszę o <a href={paths.adults}>psychoterapii dorosłych</a> i <a href={paths.youth}>młodzieży od 15. roku życia</a>.</p>,
    'Czy psychoterapia psychodynamiczna pomaga?': <>
      <p>Tak, w kilku grupach trudności potwierdzają to badania. Według <a href="https://doi.org/10.1002/wps.21104" rel="noreferrer">przeglądu metaanaliz z 2023 roku</a> w depresji, zaburzeniach lękowych i zaburzeniach osobowości dawała lepsze wyniki niż w grupach kontrolnych, a od innych aktywnych terapii nie różniła się istotnie.</p>
      <p>To średnie wyniki grup, a część porównań opiera się na niewielu badaniach. Nie pozwalają przewidzieć przebiegu konkretnej terapii, dlatego podczas współpracy wracamy do pytania, co się zmienia, a co nie.</p>
    </>,
    'Jak zaczynamy i jak długo trwa terapia?': <p>Przebieg konsultacji opisuję dokładniej na stronie <a href={paths.consult}>konsultacji psychologicznych</a>.</p>,
  },
  tfp: {
    'Czym jest TFP?': <p>TFP należy do <a data-context-link href={paths.method}>nurtu psychodynamicznego</a> i wywodzi się z <GlossaryLink slug="relacje-z-obiektem">teorii relacji z obiektem</GlossaryLink>. Klasyczny przebieg terapii opisuje <a href="https://istfp.org/about-tfp/about-transference-focused-psychotherapy-tfp/" rel="noreferrer">International Society for Transference-Focused Psychotherapy</a>.</p>,
    'Co mówią badania o TFP?': <>
      <p>W <a href="https://doi.org/10.1176/ajp.2007.164.6.922" rel="noreferrer">amerykańskim badaniu z 2007 roku</a> 90 osób z rozpoznaniem borderline przydzielono losowo do rocznego leczenia: TFP, terapii dialektyczno-behawioralnej albo terapii podtrzymującej. Wyniki policzono dla 62 z nich. Poprawę odnotowano w każdej z tych grup, a w TFP objęła najwięcej mierzonych obszarów. W <a href="https://doi.org/10.1192/bjp.bp.109.070177" rel="noreferrer">badaniu z 2010 roku</a> wzięły udział 104 kobiety. Rzadziej przerywały TFP niż terapię u innych doświadczonych psychoterapeutów i rzadziej podejmowały próby samobójcze.</p>
      <p>Te wyniki dotyczą grup dorosłych z jednym rozpoznaniem, więc nie pozwalają przewidzieć przebiegu konkretnej terapii. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10786009/" rel="noreferrer">Przegląd badań z 2024 roku</a> nie wskazuje jednej metody, która byłaby w borderline lepsza od pozostałych.</p>
    </>,
    'Jak korzystam z TFP w swojej pracy?': <p>TFP nie jest osobną usługą do wyboru przy rezerwacji, tylko częścią mojego sposobu pracy w <a data-context-link href={services.individual.href}>psychoterapii indywidualnej</a>. Jeśli pytanie dotyczy rozpoznania utrwalonych wzorców, więcej wyjaśniam w opisie <a data-context-link href={services.personality.href}>diagnozy osobowości</a>. Ocena nie oznacza automatycznie wskazania do TFP.</p>,
  },
  adults: {
    'Jak wygląda praca na sesjach?': <p>Skąd bierze się taki sposób rozmowy, wyjaśniam na stronie <a data-context-link href={paths.method}>psychoterapii psychodynamicznej</a>.</p>,
    'Z czym dorośli zgłaszają się na psychoterapię?': <p>Nie trzeba przechodzić kryzysu, żeby rozważyć terapię. Więcej przykładów opisuję w katalogu <a href={paths.signs}>„W czym pomagam?”</a>, a do tematów relacji i emocji wracam w artykułach o <a href="/blog/samotnosc/">samotności</a> i <a href="/blog/poczucie-wlasnej-wartosci/">poczuciu własnej wartości</a>.</p>,
    'Jak zaczynamy i jak często się spotykamy?': <p>Szczegółowo opisuję to na stronie <a href={paths.consult}>konsultacji psychologicznych</a>. Jeśli nie wie Pan/Pani, czy wybrać spotkania w gabinecie czy <a href={paths.online}>online</a>, możemy to omówić na początku.</p>,
  },
  youth: {
    'Pierwsze spotkanie z rodzicem lub rodzicami': <p>Rodzic, który chce najpierw sam omówić trudności nastolatka, może przeczytać, jak wygląda <a data-context-link href={services.parents.href}>konsultacja dla rodziców</a>. Osobny artykuł opisuje <a data-context-link href="/blog/pierwsze-spotkanie-mlodziez-rodzic/">pierwsze spotkanie nastolatka i rodzica</a>.</p>,
    'Kiedy pomyśleć o konsultacji?': <p>W nagłym zagrożeniu nie należy czekać na wizytę: trzeba zadzwonić pod <a href="tel:112">112</a>. Bezpłatny telefon zaufania dla dzieci i młodzieży to <a href="tel:116111">116 111</a>. Więcej numerów jest na stronie o <a href={crisisPath}>pilnej pomocy</a>.</p>,
    'Udział rodziców i poufność': <>
      <h3>Czy potrzebna jest zgoda rodzica?</h3>
      <p>Co do zasady tak. Do ukończenia 18 lat potrzebna jest zgoda rodzica lub innego przedstawiciela ustawowego. Po ukończeniu 16 lat potrzebna jest także zgoda samego nastolatka. Taką zasadę dla świadczeń zdrowotnych opisuje <a href="https://www.gov.pl/web/rpp/prawo-do-wyrazenia-zgody-pacjent-maloletni2" rel="noreferrer">Rzecznik Praw Pacjenta</a>. Jeśli rodzice nie są zgodni co do spotkań albo o sprawach dziecka decyduje sąd, proszę o <a href={paths.contact}>kontakt przed wizytą</a>.</p>
    </>,
  },
  online: {
    'Czy psychoterapia online działa?': <>
      <p>Badania porównujące leczenie przez wideo i w gabinecie dają podobne wyniki. <a href="https://doi.org/10.2196/44790" rel="noreferrer">Metaanaliza z 2023 roku</a> zebrała 20 badań z losowym przydziałem. Skuteczność, zadowolenie pacjentów i odsetek rezygnacji nie różniły się istotnie. <a href="https://pubmed.ncbi.nlm.nih.gov/36974478/" rel="noreferrer">Druga metaanaliza</a>, obejmująca 18 publikacji, nie wykazała istotnej różnicy w relacji z terapeutą.</p>
      <p>Te wyniki mają granice. Pierwsza analiza dotyczyła głównie PTSD i depresji, nie objęła zaburzeń osobowości, a wśród badanych metod nie było terapii psychodynamicznej. W <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10540621/" rel="noreferrer">ankiecie z 2020 roku</a> 479 psychoterapeutów, w większości pracujących w <a data-context-link href={paths.tfp}>TFP</a>, opisywało łatwiejszy dostęp do terapii, ale też słabszy odbiór sygnałów niewerbalnych i kłopoty z prywatnością w domu.</p>
    </>,
    'Online czy w gabinecie?': <p>Wyłącznie w gabinecie prowadzę <a data-context-link href={services.adhd.href}>diagnozę ADHD</a>. Spotkania online nie są też pomocą w nagłym kryzysie: wtedy proszę sprawdzić, <a data-context-link href="/pomoc-w-kryzysie/">gdzie szukać pilnej pomocy</a>.</p>,
    'Co, jeśli coś utrudnia rozmowę?': <p>Jeśli trudno znaleźć w domu warunki do spokojnej rozmowy, można rozważyć spotkania w <a href={paths.office}>gabinecie we Wrocławiu</a>.</p>,
  },
  office: {
    'Jak trafić do gabinetu?': <>
      <p>Adres: {config.address}. Gabinet znajduje się w oficynie <a href="https://centrumrownowagi.com" rel="noreferrer">Centrum Równowagi</a>.</p>
      <p>Godziny przyjęć: {config.openingHoursText}.</p>
      <p><a className="map-route-link" href={config.mapsLink} rel="noreferrer"><Icon name="pin" size={18}/>Wyznacz trasę w Mapach Google</a></p>
      <p>Gabinet nie jest dostosowany do potrzeb osób poruszających się na wózku. Konsultacje i psychoterapia mogą wtedy odbywać się online. W sprawie szczegółów wejścia proszę <a data-context-link href={paths.contact}>skontaktować się przed wizytą</a>.</p>
      <p>Po otwarciu mapy jej dostawca otrzyma informacje o połączeniu.</p>
      <ExternalFrame src={config.mapsUrl} title={`Mapa: gabinet przy ul. ${config.streetAddress}`} label="Pokaż mapę Google"/>
    </>,
    'Wizyta w gabinecie': <p>Szczegóły zawiera <a href="/cennik/">cennik</a>. Termin można wybrać w <a href={calendarPath}>kalendarzu rezerwacji</a>.</p>,
  },
};

export default function ServicePage({kind}:{kind:Kind}){
 const page=pages[kind];
 const service = Object.values(services).find(item => item.href === paths[kind] && item.status === 'provided');
 const extras = sectionExtras[kind] ?? {};
 const prose = <>
   <p className="hero-copy">{page.intro}</p>
   {page.sections.map(([heading,...paragraphs])=>{
     const supervision = kind === 'about' && heading === 'Szkolenie i superwizja';
     return <section key={heading} id={supervision?'superwizja':undefined}>
       <h2>{heading}</h2>
       {paragraphs.map(p=><p key={p}>{p}</p>)}
       {supervision && <p><GlossaryLink slug="superwizja">Czym jest superwizja</GlossaryLink></p>}
       {extras[heading]}
     </section>;
   })}
 </>;
 const [intro, sections] = contextLinks(paths[kind], prose.props.children) as [React.ReactNode, React.ReactNode];
 return <main id="tresc" className="reading practice-editorial" data-practice-page={kind}><Json data={{...webPage(paths[kind], page.h1, page.description, service?.name, service?.rate ?? undefined), ...(kind==='about' ? {'@type':'ProfilePage', mainEntity:{'@type':'Person', '@id':personId, name:config.name}} : {})}}/><Crumbs path={paths[kind]} title={page.h1}/>
 {kind==='about' ? <header className="about-hero">
   <div>
     <p className="page-kicker">Psycholog i psychoterapeuta</p>
     <h1>{page.h1}</h1>
     {intro}
     <dl className="home-facts about-facts">
       <div><dt>Wykształcenie</dt><dd>psychologia, Uniwersytet Wrocławski</dd></div>
       <div><dt>Nurt</dt><dd>psychodynamiczny, TFP</dd></div>
       <div><dt>Szkolenie</dt><dd>psychoterapia, drugi rok z czterech</dd></div>
       <div><dt>Superwizja</dt><dd>regularna</dd></div>
     </dl>
     <Booking/>
   </div>
   <img className="practice-portrait" fetchPriority="high" decoding="async" src="/images/portret.webp" srcSet={responsiveSrcSet('portret')} sizes="(min-width: 25rem) 352px, calc(100vw - 2rem)" width="1280" height="1280" alt="Portret Grzegorza Plebaniaka"/>
 </header> : <><h1>{page.h1}</h1>{intro}</>}

 {/* What the reader needs first: rate, place and the booking button. */}
 {kind==='consult' && <VisitDetails/>}
 {(kind==='method' || kind==='tfp' || kind==='adults' || kind==='youth' || kind==='online') && <VisitDetails therapy/>}
 {kind==='method' && <p>W <a data-context-link href={services.individual.href}>psychoterapii indywidualnej</a> wykorzystuję <a data-context-link href={paths.tfp}>model skoncentrowany na przeniesieniu (TFP)</a> w ramach <GlossaryLink slug="psychoterapia-psychodynamiczna">nurtu psychodynamicznego</GlossaryLink>. To opis mojego sposobu pracy, nie osobna usługa do wyboru.</p>}
 {kind==='online' && <p>Online odbywa się ta sama <a data-context-link href={services.individual.href}>psychoterapia indywidualna</a> w <a href={paths.method}>nurcie psychodynamicznym</a> i TFP. Zmienia się forma spotkań, nie sposób pracy.</p>}
 {kind==='youth' && <YouthConsultationTopics/>}

 {kind==='about' ? <div className="about-details">{sections}</div> : sections}

 {kind==='about' && <ProfileLinks/>}
 {kind==='about' && <section id="publikacje"><h2>Działalność naukowa i publikacje</h2><p>Grzegorz Plebaniak jest współautorem publikacji naukowej:</p><p><cite lang="en">{empathyStudy.title}</cite>. {empathyStudy.journal}.</p><details><summary>Pełna lista autorów</summary><p>{empathyStudy.authors}.</p></details><p><a href={`https://doi.org/${empathyStudy.doi}`}>Publikacja u wydawcy (DOI: {empathyStudy.doi})</a></p></section>}
 {kind==='faq'&&<section><h2>Przed pierwszym spotkaniem</h2><Questions items={[[introCallQuestion,introCallAnswer],...faq]}/><IntroCallForm/></section>}

 {kind==='consult' && <>
   <section><h2>Gdy lepsza będzie inna forma pomocy</h2><p>Konsultacja nie musi prowadzić do psychoterapii. Czasem wystarczy kilka rozmów o jednej sprawie, na przykład o <a href="/w-czym-pomagam/stres/">przewlekłym stresie</a> albo <a href="/w-czym-pomagam/problemy-w-relacjach/">problemach w relacjach</a>. Jeżeli potrzebna jest <a data-context-link href={services.general.href}>pogłębiona ocena diagnostyczna</a> albo <a href={servicePaths.counselling}>wsparcie przy konkretnej decyzji</a>, ustalamy, gdzie najlepiej jej szukać.</p></section>
   <section><h2>Najczęściej zadawane pytania</h2><Questions items={[
     ['Czym różni się konsultacja od psychoterapii?', 'Konsultacje pomagają zrozumieć sytuację i wybrać dalszy krok. Psychoterapia to regularna praca, raz lub dwa razy w tygodniu, zwykle długoterminowa. Zaczyna się dopiero po konsultacjach, jeśli wspólnie tak zdecydujemy.'],
     ['Czy można przyjść tylko na jedno spotkanie?', 'Tak. Cztery konsultacje to zwykły rytm przed psychoterapią, a nie wymóg. Z jedną konkretną sprawą można umówić pojedynczą rozmowę.'],
     ['Czy potrzebne jest skierowanie?', 'Nie. Na prywatną konsultację można umówić się bez skierowania.'],
     ['Czy rozmowa jest poufna?', 'Tak. Psychologa obowiązuje tajemnica zawodowa. Wyjątkiem są między innymi sytuacje poważnego zagrożenia zdrowia lub życia.'],
     ['Czy można zgłosić się z wcześniejszym rozpoznaniem?', 'Tak. Warto powiedzieć o wcześniejszej ocenie i o pomocy, z której się obecnie korzysta. Nie trzeba jednak mieć diagnozy, aby umówić rozmowę.'],
     ['Czy pierwsze spotkanie zobowiązuje do kontynuacji?', 'Nie. Pierwsza rozmowa służy poznaniu sytuacji, a dalsze kroki uzgadniamy wspólnie.'],
     ['Czy konsultacja dotyczy też osób niepełnoletnich?', 'Tak, od 15. roku życia. Na pierwsze spotkanie z osobą niepełnoletnią zapraszam rodzica lub rodziców, a dalsze zasady ustalamy indywidualnie.'],
   ]}/></section>
   <NextStep title="Jak się umówić?"><p>Termin można wybrać w kalendarzu rezerwacji na stronie albo w <a href={config.twojPsychologUrl} rel="noreferrer">TwojPsycholog</a>. Jeśli żaden termin nie pasuje, proszę <a href={paths.contact}>zadzwonić lub napisać</a>. W wiadomości wystarczą sprawy organizacyjne; nie proszę o opis objawów ani o informacje o zdrowiu.</p></NextStep>
 </>}
 {kind==='method' && <NextStep title="Od czego zacząć?"><p>Pierwszym krokiem jest konsultacja. Można na niej zapytać o wszystko, co dotyczy sposobu pracy, zanim zdecyduje się Pan/Pani na terapię.</p></NextStep>}
 {kind==='tfp' && <NextStep title="Umów pierwszą konsultację"><p>Na pierwszym spotkaniu pomagam określić, jakie trudności wymagają wsparcia. Wspólnie zastanawiamy się, czy psychoterapia będzie odpowiednią formą pomocy. Konsultacja nie zobowiązuje do rozpoczęcia terapii.</p></NextStep>}
 {kind==='adults' && <>
   <section><h2>Inne formy pomocy</h2><p>Jeśli zależy Panu/Pani na omówieniu jednej sprawy bez regularnej terapii, punktem wyjścia jest <a data-context-link href={services.consult.href}>konsultacja psychologiczna</a>. Osobno opisuję <a data-context-link href={services.general.href}>diagnozę psychologiczną</a> i <a data-context-link href={services.edu.href}>psychoedukację</a>. Rodzice mogą przeczytać, co warto omówić w <a data-context-link href={services.parents.href}>rozmowie o trudnościach nastolatka</a>.</p></section>
   <NextStep title="Umów pierwszą konsultację"><p>Termin można wybrać w <a href={calendarPath}>kalendarzu rezerwacji</a> lub w <a href={config.twojPsychologUrl} rel="noreferrer">TwojPsycholog</a>. Jeśli brakuje odpowiedniego terminu, zapraszam do <a href={paths.contact}>kontaktu</a>.</p></NextStep>
 </>}
 {kind==='youth' && <>
   <section><h2>Najczęściej zadawane pytania</h2><Questions items={[
     ['Ile kosztuje psycholog dla nastolatka?', `Konsultacja i sesja psychoterapii kosztują po ${consultationRate.price} zł za ${consultationRate.duration.replace('min', 'minut')}, tyle samo w gabinecie i online.`],
     ['Jaki psycholog dla 17-latki lub 17-latka?', 'Taki, który pracuje z osobami w tym wieku i jasno mówi, jaki będzie udział rodziców i co pozostaje poufne. Warto o to zapytać przed pierwszą wizytą. Przyjmuję młodzież od 15. roku życia. O lekach decyduje psychiatra.'],
     ['Co zrobić, jeśli nastolatek nie chce przyjść?', 'Rodzic może najpierw umówić własną konsultację i omówić, co go niepokoi i jak o tym rozmawiać w domu. Nie jest to diagnoza nastolatka pod jego nieobecność.'],
   ]}/></section>
   <section><h2>Diagnoza i inne formy pomocy</h2><p>Punktem wyjścia może być rozmowa o tym, co dzieje się w szkole, w domu lub w relacjach, także w formie <a data-context-link href={services.onlineConsult.href}>konsultacji online</a>. Od 15. roku życia prowadzę też <a data-context-link href={services.adhd.href}>diagnozę ADHD</a>, <a data-context-link href={services.general.href}>diagnozę psychologiczną</a> i <a data-context-link href={services.personality.href}>diagnozę osobowości</a>, z metodami dobranymi do wieku. Zakres ustalamy na pierwszym spotkaniu.</p></section>
   <NextStep title="Jak umówić pierwszą konsultację?"><p>Termin można wybrać w kalendarzu na stronie lub w <a href={config.twojPsychologUrl} rel="noreferrer">TwojPsycholog</a>. Jeśli żaden termin nie pasuje, proszę <a href={paths.contact}>zadzwonić lub napisać</a>.</p></NextStep>
 </>}
 {kind==='online' && <NextStep title="Jak umówić konsultację online?"><p>Termin można wybrać w kalendarzu na stronie lub w <a href={config.twojPsychologUrl} rel="noreferrer">TwojPsycholog</a>, a w razie pytań <a href={paths.contact}>zadzwonić lub napisać</a>. Jeśli chce Pan/Pani najpierw omówić bieżącą sytuację, bez nastawienia na regularne spotkania, warto przeczytać o <a data-context-link href={services.onlineConsult.href}>konsultacjach psychologicznych online</a>.</p></NextStep>}
 {kind!=='about' && <SeeAlso currentPath={paths[kind]} links={page.related}/>}</main>;
}
