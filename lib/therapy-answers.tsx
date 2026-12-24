import type { ReactNode } from 'react';
import { therapyRate } from './config';
import { services } from './services';
import { paths } from './site';

const review = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10786009/';
const nice = 'https://www.nice.org.uk/guidance/ng222/chapter/recommendations';
const outpatient = 'https://pacjent.gov.pl/archiwum/2021/leczenie-ambulatoryjne-doroslych';
const cost = <>Sesja kosztuje {therapyRate.price} zł i trwa {therapyRate.duration.replace('min', 'minut')}, w gabinecie i online. Wszystkie stawki są w <a data-context-link href="/cennik/">cenniku</a>.</>;

/** Answers with links to research, shown on a topic page before its plain-text sections. */
export const therapyAnswers: Record<string, ReactNode> = {
  'zaburzenia-osobowosci': <>
    <section><h2>Jaka terapia pomaga przy zaburzeniach osobowości?</h2>
      <p>Przy <a data-context-link href="/w-czym-pomagam/borderline/">zaburzeniu osobowości borderline</a> leczeniem z wyboru jest psychoterapia. <a href={review} rel="noreferrer">Przegląd badań z 2024 roku</a> wymienia kilka sprawdzonych metod i nie wskazuje jednej najlepszej. Jedną z nich jest <a data-context-link href={paths.tfp}>terapia skoncentrowana na przeniesieniu (TFP)</a>, którą opracowano z myślą o zaburzeniach osobowości. Te wyniki dotyczą borderline, więc nie można ich wprost przenosić na inne rozpoznania. Metodę dobiera się do konkretnej osoby i jej trudności.</p>
      <p>Jeśli trudnościom towarzyszy na przykład depresja lub silny lęk, o lekach decyduje psychiatra. Leczenie u niego można łączyć z psychoterapią.</p>
    </section>
    <section><h2>Ile trwa i ile kosztuje terapia?</h2>
      <p>To praca długoterminowa, bo dotyczy wzorców, które powstawały przez lata. Spotykamy się raz lub dwa razy w tygodniu i nie ustalam z góry liczby sesji. {cost}</p>
    </section>
    <section><h2>Zacząć od diagnozy czy od terapii?</h2>
      <p>Można umówić konsultację bez wcześniejszego rozpoznania. Jeśli najważniejsze jest samo pytanie, czy to zaburzenie osobowości, przebieg oceny i jej koszt opisuję na stronie <a data-context-link href={services.personality.href}>diagnozy osobowości</a>.</p>
    </section>
  </>,
  borderline: <>
    <section><h2>Jaka terapia pomaga przy borderline?</h2>
      <p>Leczeniem z wyboru jest psychoterapia. W badaniach sprawdzano między innymi terapię dialektyczno-behawioralną (DBT), terapię opartą na mentalizacji, terapię schematów i <a data-context-link href={paths.tfp}>terapię skoncentrowaną na przeniesieniu (TFP)</a>. <a href={review} rel="noreferrer">Przegląd z 2024 roku</a> nie wskazuje wśród nich jednej najlepszej. <a href="https://www.cochrane.org/CD012955" rel="noreferrer">Analiza Cochrane</a>, obejmująca 75 badań, wykazała, że psychoterapia zmniejsza nasilenie objawów bardziej niż zwykła opieka. Przegląd z 2024 roku podaje też, że u prawie połowy osób poprawa jest niewystarczająca. Wtedy warto wrócić do wyboru metody.</p>
      <p>Pracuję w nurcie psychodynamicznym i TFP.</p>
      <p>Według tego samego przeglądu z 2024 roku żaden lek nie ma spójnie potwierdzonego działania na główne objawy borderline. Leki bywają pomocne przy współwystępującej depresji lub lęku. Decyduje o nich psychiatra i to z nim trzeba omówić każdą zmianę lub odstawienie.</p>
    </section>
    <section><h2>Ile trwa terapia borderline?</h2>
      <p>Nie da się tego uczciwie podać z góry. NICE odradza krótkie terapie, trwające mniej niż trzy miesiące, a w dwóch badaniach nad <a data-context-link href={paths.tfp}>TFP</a> leczenie trwało rok. Pracuję długoterminowo, raz lub dwa razy w tygodniu, bez ustalonej z góry liczby sesji. {cost}</p>
    </section>
  </>,
  depresja: <>
    <section><h2>Jaka terapia pomaga w depresji?</h2>
      <p>Kilka rodzajów psychoterapii ma potwierdzone działanie. Wybór zależy od nasilenia objawów, wcześniejszego leczenia i tego, czego dana osoba oczekuje. Na listach zalecanych metod w <a href={nice} rel="noreferrer">brytyjskich wytycznych NICE</a> na pierwszych miejscach są formy terapii poznawczo-behawioralnej, a dalej między innymi krótkoterminowa terapia psychodynamiczna. Według NICE może ona być przydatna, gdy do depresji przyczyniają się trudności w relacjach. <a href="https://pubmed.ncbi.nlm.nih.gov/26281018/" rel="noreferrer">Analiza 54 badań</a> z 2015 roku nie wykazała istotnej różnicy między nią a innymi psychoterapiami w zmniejszaniu objawów depresji.</p>
      <p>Te dane dotyczą terapii krótkoterminowej, w NICE zwykle od 8 do 16 spotkań. <a data-context-link href={paths.method}>Psychoterapia psychodynamiczna</a>, którą prowadzę, trwa dłużej, dlatego nie można tych wyników wprost na nią przenosić. Na konsultacji można omówić, czy taka praca odpowiada obecnej sytuacji, czy lepiej zacząć od innej pomocy.</p>
    </section>
    <section><h2>Czy w depresji potrzebne są leki?</h2>
      <p>Nie zawsze. O lekach decyduje lekarz, najczęściej psychiatra. Przy łagodniejszej depresji NICE nie zaleca rutynowego zaczynania od leków, chyba że taka jest preferencja pacjenta. Przy cięższej można rozważyć leki, psychoterapię albo połączenie obu. Warto zgłosić się do psychiatry, jeśli objawy są bardzo nasilone, trudno zadbać o jedzenie, sen i codzienne sprawy albo poprawa nie przychodzi mimo terapii. Do psychiatry nie trzeba skierowania. Zmianę dawki lub odstawienie leku trzeba omówić z lekarzem.</p>
    </section>
    <section><h2>Ile trwa i ile kosztuje terapia?</h2>
      <p>Nie ustalam z góry liczby sesji. Najpierw odbywają się konsultacje, a jeśli zdecydujemy się na psychoterapię, spotykamy się raz lub dwa razy w tygodniu. {cost}</p>
      <p>Gabinet jest prywatny. Na NFZ dorośli mogą zgłosić się do centrum zdrowia psychicznego, <a href={outpatient} rel="noreferrer">bez skierowania</a>.</p>
    </section>
  </>,
  dda: <>
    <section><h2>Czy każde DDA potrzebuje terapii?</h2>
      <p>Nie. Mówią o tym także <a href="https://www.parpa.pl/index.php/rodzina-dzieci/standardy-form-pomocy-psychologicznej-dla-roznych-grup-doroslych-dzieci-alkoholikow-oraz-kwalifikacj" rel="noreferrer">standardy pomocy dla dorosłych dzieci alkoholików</a>, opublikowane przez PARPA. Czasem wystarcza rozmowa o bieżącym kryzysie. <a href="https://pubmed.ncbi.nlm.nih.gov/10779897/" rel="noreferrer">Przegląd badań z 2000 roku</a> wskazuje na większe ryzyko między innymi depresji i lęku, ale nie potwierdza jednego „syndromu DDA”, wspólnego dla wszystkich.</p>
      <p>Terapię można rozważyć, gdy doświadczenia z domu wciąż utrudniają relacje, odpoczynek lub dbanie o własne sprawy.</p>
    </section>
    <section><h2>Terapia indywidualna czy grupowa?</h2>
      <p>Standardy PARPA dopuszczają obie formy, także łącznie. W grupie można usłyszeć osoby z podobnym doświadczeniem. W terapii indywidualnej jest więcej miejsca na własną historię i tempo. Prowadzę <a data-context-link href={services.individual.href}>psychoterapię indywidualną</a>, nie prowadzę grup DDA. Rodzice ani inni bliscy nie muszą brać w niej udziału.</p>
    </section>
    <section><h2>Ile trwa i ile kosztuje terapia DDA?</h2>
      <p>Nie ustalam z góry liczby sesji. Pracuję długoterminowo, raz lub dwa razy w tygodniu. {cost}</p>
      <p>Bezpłatnej pomocy na NFZ można szukać w poradni leczenia uzależnień. Przyjmuje ona także bliskich osoby uzależnionej i <a href={outpatient} rel="noreferrer">nie wymaga skierowania</a>. Warto wcześniej zapytać, czy prowadzi terapię dla DDA.</p>
    </section>
  </>,
  'wypalenie-zawodowe': <>
    <section><h2>Czym wypalenie różni się od depresji?</h2>
      <p>Wypalenie wiąże się z przewlekłym stresem w pracy. Depresja obejmuje zwykle także inne części życia: odpoczynek, relacje i to, co wcześniej cieszyło. Granica nie zawsze jest wyraźna i jedno nie wyklucza drugiego. Jeśli obniżony nastrój utrzymuje się również poza pracą, warto porozmawiać z lekarzem i sprawdzić, czy nie chodzi o <a data-context-link href="/w-czym-pomagam/depresja/">depresję</a>.</p>
    </section>
    <section><h2>Psycholog czy psychiatra? Kto wystawi zwolnienie?</h2>
      <p>Z psychologiem można porozmawiać o obciążeniu, granicach i decyzjach dotyczących pracy. Do lekarza warto zgłosić się, gdy objawy są nasilone albo potrzebne są leki lub zwolnienie. Psycholog go nie wystawia. Może to zrobić lekarz, na przykład rodzinny lub psychiatra, jeśli uzna, że stan zdrowia nie pozwala pracować. Samo wypalenie <a href="https://www.who.int/standards/classifications/frequently-asked-questions/burn-out-an-occupational-phenomenon" rel="noreferrer">nie jest według WHO chorobą</a>, dlatego lekarz ocenia objawy i to, co może za nimi stać.</p>
    </section>
    <section><h2>Co pomaga przy wypaleniu?</h2>
      <p>Warto zająć się dwiema sprawami: warunkami w pracy i tym, jak radzi się sobie z obciążeniem. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6981402/" rel="noreferrer">Przegląd 10 badań</a> opisuje korzyści z łączenia pomocy indywidualnej ze zmianami w miejscu pracy. Autorzy zalecają ostrożność, bo badania miały wysokie ryzyko błędu.</p>
    </section>
    <section><h2>Ile spotkań potrzeba i ile kosztują?</h2>
      <p>To zależy od celu. Jeśli chodzi o konkretną decyzję lub rozmowę w pracy, może wystarczyć <a data-context-link href={paths.consult}>kilka konsultacji</a>. Gdy podobne przeciążenie powraca w kolejnych miejscach, można rozważyć dłuższą psychoterapię. {cost}</p>
    </section>
  </>,
};
