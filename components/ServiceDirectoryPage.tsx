import AssessmentPanel from './AssessmentPanel';
import { services, offerPath, type ServiceKey } from '../lib/services';
import type { ReactNode } from 'react';
import { config } from '../lib/config';
import { webPage } from '../lib/entities';
import { servicePaths } from '../lib/service-paths';
import { meta, paths } from '../lib/site';
import { Booking, Crumbs, Json, Questions } from './Site';
import { OfferGroups, TherapyReadingLinks } from './ServiceCards';
import VisitDetails from './VisitDetails';

type Kind = keyof typeof servicePaths;
const metadataByKind = {
  psychologist: {
    h1: 'Usługi psychologiczne we Wrocławiu', title: 'Usługi psychologiczne we Wrocławiu | Grzegorz Plebaniak',
    description: 'Prywatny gabinet psychologa we Wrocławiu. Poznaj dostępne konsultacje, diagnostykę psychologiczną i indywidualną psychoedukację oraz zasady kontaktu.',
  },
  therapist: {
    h1: 'Psychoterapeuta we Wrocławiu', title: 'Psychoterapeuta we Wrocławiu | Grzegorz Plebaniak',
    description: 'Jak zaczyna się psychoterapia we Wrocławiu lub online? Poznaj zasady pracy, rolę konsultacji oraz miejsce podejścia TFP w psychoterapii psychodynamicznej.',
  },
  diagnostic: {
    h1: 'Konsultacja diagnostyczna', title: 'Konsultacja diagnostyczna – zakres i dalsze kroki',
    description: 'Czym różni się rozpoznawanie trudności podczas rozmowy z psychologiem od formalnej diagnozy? Wyjaśniam zakres konsultacji i kiedy poszukać specjalisty.',
  },
  counselling: {
    h1: 'Poradnictwo psychologiczne', title: 'Poradnictwo psychologiczne – czym jest wsparcie?',
    description: 'Czym jest poradnictwo psychologiczne i kiedy może pomóc w decyzji lub zmianie życiowej? Wyjaśniam, czym różni się od konsultacji i psychoterapii.',
  },
};

export function serviceMetadata(kind: Kind) {
  const { title, description } = metadataByKind[kind];
  return meta(servicePaths[kind], title, description);
}
function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section><h2>{title}</h2>{children}</section>;
}
function Practical({ title, children }: { title: string; children: ReactNode }) {
  return <Section title={title}>
    {children}
    <p><Booking/></p>
  </Section>;
}
function Psychologist() {
  return <>
    <p className="hero-copy">Jestem psychologiem, absolwentem Uniwersytetu Wrocławskiego (specjalność: psychologia kliniczna i zdrowia dorosłych). W prywatnym gabinecie prowadzę konsultacje dla dorosłych i młodzieży od 15. roku życia, we Wrocławiu i online. Nie trzeba mieć diagnozy, żeby zacząć rozmowę.</p>
    <VisitDetails/>
    <Section title="Z czym można się zgłosić?">
      <p>Powodem może być <a href="/w-czym-pomagam/samotnosc/">samotność</a>, powtarzające się <a href="/w-czym-pomagam/problemy-w-relacjach/">problemy w relacjach</a> albo trudność w odnalezieniu się po ważnej zmianie. Konsultację można rozważyć również wtedy, gdy nie wiadomo, co się właściwie zmieniło, ale zwykłe sprawy kosztują więcej wysiłku niż dawniej. Więcej przykładów zawiera <a href={paths.signs}>katalog „W czym pomagam?”</a>.</p>
    </Section>
    <OfferGroups categories={['support','diagnosis','education']} compact/>
    <p>Pełny zakres pomocy, razem z psychoterapią, opisuje strona <a href={offerPath}>Oferta</a>.</p>
    <Section title="Jak wygląda pierwsze spotkanie?">
      <p>Zaczynamy od tego, co skłoniło Pana/Panią do kontaktu właśnie teraz. Pytam o okoliczności, oczekiwania i ewentualną wcześniejszą pomoc. Pierwsza rozmowa nie zobowiązuje do psychoterapii. Przebieg krok po kroku opisuję na stronie <a href={paths.consult}>konsultacji psychologicznych</a>.</p>
    </Section>
    <Section title="Dorośli i młodzież od 15. roku życia">
      <p>Osobno opisuję <a href={paths.adults}>pomoc dla dorosłych</a> i <a href={paths.youth}>pomoc dla młodzieży od 15. roku życia</a>. Na pierwsze spotkanie z osobą niepełnoletnią zapraszam rodzica lub rodziców; udział rodziców w kolejnych spotkaniach i granice poufności omawiamy podczas konsultacji.</p>
    </Section>
    <Section title="Psycholog czy psychoterapeuta?">
      <p>Konsultacja psychologiczna pomaga zrozumieć sytuację i ustalić dalszy krok. Psychoterapia to uzgodniona, regularna praca, która wymaga osobnego szkolenia. Jestem psychologiem i <a href={servicePaths.therapist}>psychoterapeutą (w trakcie szkolenia)</a>, więc po konsultacjach mogę też zaproponować psychoterapię, jeśli będzie odpowiednia.</p>
    </Section>
    <Section title="Przed rozmową na konkretny temat">
      <p>Te przewodniki pomagają przygotować się do konsultacji. Nie są osobnymi usługami do rezerwacji.</p>
      <ul>{(['counselling','crisis','parents','relationships','choice','diagnostic'] satisfies ServiceKey[]).map(key => <li key={key}><a href={services[key].href}>{services[key].name}</a></li>)}</ul>
    </Section>
    <Section title="Najczęściej zadawane pytania"><Questions items={[
      ['Czy trzeba mieć rozpoznanie?', 'Nie. Można opowiedzieć o tym, co budzi niepokój, bez nazywania tego diagnozą.'],
      ['Czy konsultacja musi prowadzić do terapii?', 'Nie. Może pomóc określić, czy potrzeba psychoterapii, innej pomocy lub dalszej oceny.'],
      ['Czy potrzebne jest skierowanie?', 'Nie. Na prywatną konsultację można umówić się bez skierowania.'],
    ]}/></Section>
    <Practical title="Umów konsultację"><p>Termin można wybrać w kalendarzu rezerwacji, bez zakładania konta, albo w TwojPsycholog. Jeśli żaden nie pasuje, proszę <a href={paths.contact}>zadzwonić lub napisać</a>. Ceny wszystkich spotkań zawiera <a href="/cennik/">cennik</a>.</p></Practical>
  </>;
}
function Therapist() {
  return <>
    <p className="hero-copy">Jestem psychologiem i psychoterapeutą (w trakcie szkolenia). Prowadzę psychoterapię indywidualną w nurcie psychodynamicznym, wykorzystując podejście skoncentrowane na przeniesieniu (TFP). Przyjmuję dorosłych i młodzież od 15. roku życia, we Wrocławiu i online.</p>
    <VisitDetails therapy/>
    <Section title="Kiedy warto rozważyć psychoterapię?">
      <p>Psychoterapia to regularne spotkania, podczas których przyglądamy się temu, jak przeżywa Pan/Pani emocje i relacje. Warto ją rozważyć, gdy mimo prób zmiany wraca na przykład <a href="/w-czym-pomagam/lek-przed-odrzuceniem/">lęk przed odrzuceniem</a> albo utrzymują się <a href="/w-czym-pomagam/powtarzajace-sie-trudnosci-w-relacjach/">trudności w relacjach</a>. Sama nazwa problemu nie przesądza, czy psychoterapia jest właściwą formą pomocy; to ustalamy na konsultacjach.</p>
    </Section>
    <Section title="Jak pracuję?"><p>Proponuję jedną formę regularnej pracy: <a href={services.individual.href}>psychoterapię indywidualną</a>. Nurt psychodynamiczny i TFP opisują mój sposób pracy, a online to forma spotkań. Przy rezerwacji umawia się konsultację wstępną, a nie wybiera metodę.</p><TherapyReadingLinks/></Section>
    <Section title="Od konsultacji do regularnych spotkań">
      <p>Zaczynamy od <a href={paths.consult}>konsultacji wstępnych</a>, zwykle czterech. Jeśli po nich zdecydujemy się kontynuować, ustalamy kontrakt terapeutyczny, czyli zasady współpracy. Spotkania odbywają się raz lub dwa razy w tygodniu, a psychoterapia jest długoterminowa, bez z góry ustalonej liczby sesji.</p>
    </Section>
    <Section title="Szkolenie i superwizja">
      <p>Ukończyłem psychologię na Uniwersytecie Wrocławskim. Szkolę się w Międzynarodowej Szkole Psychoterapii Psychodynamicznej i regularnie korzystam z superwizji. Więcej o tych ramach piszę na stronie <a href={`${paths.about}#superwizja`}>O mnie</a>. Ważna jest dla mnie <a href="/blog/relacja-terapeutyczna-zrodlo-zmiany/">relacja terapeutyczna</a>: na sesjach można rozmawiać także o tym, jak przebiega nasza rozmowa.</p>
    </Section>
    <Section title="Dla kogo?">
      <p>Prowadzę <a href={paths.adults}>psychoterapię dorosłych</a> oraz <a href={paths.youth}>psychoterapię młodzieży od 15. roku życia</a>. Jeśli dojazd jest trudny, można sprawdzić, jak wyglądają <a href={paths.online}>spotkania online</a>.</p>
    </Section>
    <Section title="Najczęściej zadawane pytania"><Questions items={[
      ['Co oznacza „w trakcie szkolenia”?', 'Jestem w trakcie szkolenia psychoterapeutycznego w Międzynarodowej Szkole Psychoterapii Psychodynamicznej. Swoją pracę z pacjentami regularnie omawiam na superwizji.'],
      ['Czy mogę od razu umówić sesję psychoterapii?', 'Pierwszym krokiem jest konsultacja wstępna. Po konsultacjach wspólnie decydujemy, czy rozpocząć psychoterapię.'],
    ]}/></Section>
    <Practical title="Umów konsultację wstępną"><p>Psychoterapię zaczynamy od konsultacji, więc to ją rezerwuje się w kalendarzu. Jeśli woli Pan/Pani najpierw o coś zapytać, proszę <a href={paths.contact}>zadzwonić lub napisać</a>.</p></Practical>
  </>;
}
function Diagnostic() {
  return <>
    <p className="hero-copy">Nie zawsze wiadomo, czy trudności wymagają diagnozy, a jeśli tak, to jakiej. Na konsultacji diagnostycznej ustalamy, jakie pytanie warto zadać dalszej ocenie i gdzie jej szukać. Sama rozmowa nie kończy się rozpoznaniem. W gabinecie odbywa się ona w ramach standardowej konsultacji psychologicznej.</p>
    <AssessmentPanel id="diagnostic"/>
    <Section title="Kiedy taka rozmowa pomaga?">
      <p>Na przykład gdy <a href="/w-czym-pomagam/trudnosci-ze-snem/">problemy ze snem</a>, napięcie i wycofywanie się z kontaktów pojawiły się równocześnie i nie wiadomo, od czego zacząć. Albo gdy ktoś zastanawia się nad diagnozą, ale nie jest pewien, czy dotyczy ona ADHD, osobowości czy czegoś innego.</p>
    </Section>
    <Section title="Co ustalamy podczas konsultacji?">
      <p>Rozmawiamy o tym, od kiedy trudność trwa, gdzie się pojawia i co zmieniła w pracy, nauce albo relacjach. Można też powiedzieć o dotychczasowej pomocy i o tym, czego oczekuje się od oceny. Rozmowa pomaga określić, czy właściwym krokiem będzie diagnoza psychologiczna, konsultacja lekarska, ocena psychiatryczna, czy zgłoszenie do specjalisty od konkretnej diagnostyki.</p>
    </Section>
    <Section title="Konsultacja a pełna diagnoza">
      <p>Konsultacja służy przede wszystkim określeniu pytania do oceny. Pojedyncze spotkanie nie wystarcza do rozpoznania: pełna diagnoza wymaga zwykle analizy historii objawów i porównania kilku możliwych wyjaśnień.</p>
    </Section>
    <Section title="Diagnozy, które prowadzę">
      <p>Prowadzę <a data-context-link href={services.general.href}>diagnozę psychologiczną</a>, <a data-context-link href={services.personality.href}>diagnozę osobowości</a> oraz <a data-context-link href={services.adhd.href}>diagnozę ADHD</a>. Każda odpowiada na inne pytania; na każdej z tych stron opisuję jej przebieg.</p>
    </Section>
    <Section title="Jak się przygotować?"><p>Wystarczy zapisać, czego chce się dowiedzieć, i przypomnieć sobie jeden konkretny przykład trudności z codzienności. Nie trzeba samodzielnie wybierać testów ani specjalisty.</p></Section>
    <Section title="Najczęściej zadawane pytania"><Questions items={[
      ['Czy rozmowa kończy się rozpoznaniem?', 'Nie. To nie jest formalna diagnoza. Ustalamy, czy potrzebna będzie odrębna ocena i gdzie jej szukać.'],
      ['Czy trzeba samodzielnie wybrać specjalistę przed zgłoszeniem?', 'Nie. Jeżeli kierunek nie jest jasny, można zapytać o niego na standardowej konsultacji psychologicznej.'],
    ]}/></Section>
    <Practical title="Umów konsultację"><p>Konsultacja diagnostyczna to standardowa konsultacja psychologiczna ({services.consult.rate?.duration}, {services.consult.rate?.price} zł). Jeśli wiadomo już, że chodzi o diagnozę ADHD, warto przed rezerwacją przeczytać, <a href={services.adhd.href}>jak ona przebiega</a>.</p></Practical>
  </>;
}
function Counselling() {
  return <>
    <p className="hero-copy">Poradnictwo psychologiczne to rozmowa skupiona na jednej konkretnej sytuacji: decyzji, zmianie albo przeciążeniu. Nie polega na udzielaniu gotowych rad i nie jest regularną psychoterapią. W gabinecie taka rozmowa odbywa się w ramach standardowej konsultacji psychologicznej.</p>
    <Section title="Z czym można przyjść?">
      <p>Przykładem jest <a href="/w-czym-pomagam/utrata-pracy-i-zmiany-zawodowe/">zmiana zawodowa</a> lub utrata pracy, napięcie w relacji z przełożonym, trudność w ustaleniu granic w nowej sytuacji albo wybór, którego konsekwencje trudno ocenić. Może to być też rozstanie albo okres przeciążenia. Pomoc w uporządkowaniu sytuacji nie wymaga uznania jej za objaw zaburzenia.</p>
      <p>Rozmawiam z dorosłymi i młodzieżą od 15. roku życia. Rozmowa psychologiczna nie jest doradztwem zawodowym. Więcej o przewlekłym stresie piszę w materiale o <a data-context-link href="/w-czym-pomagam/wypalenie-zawodowe/">wypaleniu zawodowym</a>.</p>
    </Section>
    <Section title="Na czym polega taka rozmowa?">
      <p>Pomagam oddzielić to, co wymaga decyzji teraz, od tego, na co nie ma się wpływu. Nazywamy dostępne wsparcie, obawy i możliwe następstwa każdego wyboru. Decyzja pozostaje po Pana/Pani stronie; psycholog nie zastępuje też porady prawnej ani medycznej.</p>
      <p>Czasem rozmowa o jednej sprawie prowadzi do pytań o własne potrzeby i motywacje, na przykład o to, dlaczego tak trudno wyrazić odmienne zdanie. Takiemu <a data-context-link href="/w-czym-pomagam/zrozumienie-siebie/">lepszemu rozumieniu siebie</a> można poświęcić część spotkania. Pomocny kontekst daje artykuł o <a data-context-link href="/blog/poczucie-wlasnej-wartosci/">poczuciu własnej wartości</a>.</p>
    </Section>
    <Section title="Poradnictwo czy psychoterapia?">
      <p>Na <a href={paths.consult}>konsultacji psychologicznej</a> można opisać konkretną sprawę i powiedzieć, czego Pan/Pani potrzebuje. Jeśli okaże się, że trudność powtarza się w różnych okolicznościach, możemy omówić, czy odpowiednia byłaby <a href={servicePaths.therapist}>psychoterapia</a>. Przy uporczywych objawach może być potrzebna <a href={servicePaths.diagnostic}>odrębna ocena</a>.</p>
    </Section>
    <Section title="Gdy potrzebna jest pilna pomoc">
      <p>Gabinet nie prowadzi dyżuru interwencyjnego. W nagłej sytuacji proszę sprawdzić, <a data-context-link href="/pomoc-w-kryzysie/">gdzie szukać pilnej pomocy</a>.</p>
    </Section>
    <Section title="Najczęściej zadawane pytania"><Questions items={[
      ['Czy mogę przyjść z jedną konkretną sprawą?', 'Tak, można rozpocząć konsultację od jednej decyzji albo zmiany. Nie trzeba zobowiązywać się do psychoterapii ani do określonej liczby spotkań.'],
      ['Czy mogę zarezerwować osobną wizytę poradniczą?', 'Nie ma osobnej rezerwacji ani ceny. Umawia się standardową konsultację psychologiczną i na niej omawiamy Pana/Pani sprawę.'],
    ]}/></Section>
    <Practical title="Cena i rezerwacja"><p>Rozmowa odbywa się w ramach standardowej konsultacji psychologicznej: {services.consult.rate?.duration}, {services.consult.rate?.price} zł, w gabinecie przy ul. {config.address} lub <a href={services.onlineConsult.href}>online</a>. W sprawach organizacyjnych można <a href={paths.contact}>zadzwonić lub napisać</a>.</p></Practical>
  </>;
}
const content = { psychologist: Psychologist, therapist: Therapist, diagnostic: Diagnostic, counselling: Counselling };
export default function ServiceDirectoryPage({ kind }: { kind: Kind }) {
  const { h1, description } = metadataByKind[kind];
  const path = servicePaths[kind];
  const Content = content[kind];
  return <main id="tresc" className="reading directory-editorial">
    <Crumbs path={path} title={h1}/><Json data={webPage(path, h1, description)}/>
    <p className="eyebrow">Gabinet psychologiczny · Wrocław i online</p><h1>{h1}</h1><Content/>
  </main>;
}
