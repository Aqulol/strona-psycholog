import type { ReactNode } from 'react';
import { therapyRate } from './config';
import { services } from './services';
import { paths } from './site';

const review = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10786009/';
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
      <p>Pracuję w nurcie psychodynamicznym i TFP. Nie prowadzę DBT, którą <a href="https://www.nice.org.uk/guidance/cg78/chapter/1-Guidance" rel="noreferrer">brytyjskie wytyczne NICE</a> zalecają rozważyć u kobiet, gdy najpilniejszym celem jest ograniczenie powtarzających się samouszkodzeń. Jeśli tak jest, na konsultacji można omówić, gdzie szukać takiej pomocy.</p>
      <p>Według tego samego przeglądu z 2024 roku żaden lek nie ma spójnie potwierdzonego działania na główne objawy borderline. Leki bywają pomocne przy współwystępującej depresji lub lęku. Decyduje o nich psychiatra i to z nim trzeba omówić każdą zmianę lub odstawienie.</p>
    </section>
    <section><h2>Ile trwa terapia borderline?</h2>
      <p>Nie da się tego uczciwie podać z góry. NICE odradza krótkie terapie, trwające mniej niż trzy miesiące, a w dwóch badaniach nad <a data-context-link href={paths.tfp}>TFP</a> leczenie trwało rok. Pracuję długoterminowo, raz lub dwa razy w tygodniu, bez ustalonej z góry liczby sesji. {cost}</p>
    </section>
  </>,
};
