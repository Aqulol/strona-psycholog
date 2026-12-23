import type { ReactNode } from 'react';
import type { ArticleFaq } from './articleJsonLd';
import { services } from './services';
import { articles } from './site';
import { body as past } from './blog-standalone/czy-przeszlosc-ma-znaczenie';
import { body as awareness } from './blog-standalone/dlaczego-sama-swiadomosc-nie-wystarcza';
import { body as partners } from './blog-standalone/dlaczego-wybieram-podobnych-partnerow';
import { body as choosing, faq as choosingFaq } from './blog-standalone/jak-wybrac-psychoterapeute';
import { body as narcissism } from './blog-standalone/narcyzm-wrazliwy';
import { body as alliance } from './blog-standalone/relacja-terapeutyczna-zrodlo-zmiany';

// Signed articles with their own layout, rendered by app/blog/[article]/page.tsx.
// Dates and descriptions live in lib/blog-publication.ts.
export type StandaloneArticle = {
  title: string; // <title> / og:title
  headline: string; // h1, breadcrumb, JSON-LD headline
  body: ReactNode;
  faq?: ArticleFaq;
  updated?: string;
  timeTag?: boolean; // wrap the publication date in <time>
  after?: ReactNode; // rendered after the body
  related?: boolean; // render RelatedContent
};

export const standaloneArticles = {
  'narcyzm-wrazliwy': {
    title: 'Narcyzm wrażliwy (ukryty): cechy i wpływ na związek',
    headline: 'Narcyzm wrażliwy: czym jest i jak może wpływać na relacje?',
    body: narcissism,
    timeTag: true,
    after: <p>To, co teoria opisuje jako narcyzm wrażliwy, nie jest wynikiem testu ani odrębnym rozpoznaniem. Jeśli pytanie dotyczy oceny klinicznej, osobno opisuję, jak wygląda <a data-context-link href={services.personality.href}>diagnoza osobowości</a>.</p>,
    related: true,
  },
  'jak-wybrac-psychoterapeute': {
    title: 'Jak wybrać psychoterapeutę?',
    headline: 'Jak wybrać psychoterapeutę? Praktyczny przewodnik',
    body: choosing,
    updated: '2026-12-23',
    faq: choosingFaq,
  },
  'dlaczego-wybieram-podobnych-partnerow': {
    title: 'Wybieranie podobnych partnerów: dlaczego się powtarza?',
    headline: 'Dlaczego ciągle wybieram podobnych partnerów?',
    body: partners,
    updated: '2026-11-26',
    faq: [
      [
        'Czy podobne wybory w relacjach zawsze są powodem do niepokoju?',
        'Nie. Powtarzalne wzorce występują u wielu osób. O problemie warto myśleć wtedy, gdy regularnie prowadzą do cierpienia, ograniczają wybór lub utrudniają tworzenie bezpiecznej bliskości.',
      ],
      [
        'Czy za każdy schemat odpowiada dzieciństwo?',
        'Nie. Znaczenie mają także późniejsze związki, temperament, aktualne warunki życia i doświadczenia społeczne. Terapia bada indywidualną historię zamiast zakładać jedną przyczynę.',
      ],
      [
        'Czy samo rozpoznanie wzorca wystarczy, aby go zmienić?',
        'Zwykle jest konieczne, ale nie zawsze wystarczające. Schemat obejmuje emocje i automatyczne sposoby reagowania, dlatego zmiana wymaga czasu oraz wielokrotnego przepracowania.',
      ],
    ],
  },
  'dlaczego-sama-swiadomosc-nie-wystarcza': {
    title: 'Dlaczego sama świadomość nie wystarcza?',
    headline: 'Dlaczego sama świadomość nie wystarcza?',
    body: awareness,
    faq: [
      [
        'Czy wgląd jest w takim razie niepotrzebny?',
        'Jest potrzebny, ponieważ pomaga rozpoznać wzorzec i nadać mu znaczenie. Największą moc zyskuje jednak wtedy, gdy łączy się z emocjami i doświadczeniem relacyjnym.',
      ],
      [
        'Dlaczego po ważnej sesji problem czasem wraca?',
        'Jedna rozmowa może przynieść ulgę, ale utrwalone sposoby reagowania uruchamiają się automatycznie. Powrót schematu nie musi oznaczać porażki; przepracowanie wymaga powtórzeń.',
      ],
      [
        'Czy terapia psychodynamiczna daje konkretne narzędzia?',
        'Jej głównym „narzędziem” jest pogłębione rozumienie i praca w relacji. Efektem mogą być bardzo konkretne zdolności: wcześniejsze rozpoznawanie emocji, stawianie granic i bardziej świadome decyzje.',
      ],
    ],
  },
  'relacja-terapeutyczna-zrodlo-zmiany': {
    title: 'Relacja terapeutyczna jako źródło zmiany',
    headline: 'Relacja terapeutyczna jako źródło zmiany',
    body: alliance,
    related: true,
    faq: [
      [
        'Czy przywiązanie do terapeuty jest czymś niewłaściwym?',
        'Nie. Uczucia wobec terapeuty są naturalną częścią znaczącej, regularnej relacji. Ważne jest, aby mogły zostać omówione przy zachowaniu profesjonalnych granic.',
      ],
      [
        'Czy można powiedzieć terapeucie o złości lub rozczarowaniu?',
        'Tak. Rozmowa o trudnych reakcjach może dostarczyć ważnych informacji i pomóc naprawić nieporozumienie. Terapeuta powinien przyjąć taki temat z ciekawością, a nie odwetem.',
      ],
      [
        'Po czym poznać bezpieczne ramy terapii?',
        'Zasady są jasne, poufność omówiona, a granice konsekwentne. Terapeuta nie wykorzystuje relacji do zaspokajania własnych potrzeb i jest otwarty na pytania dotyczące sposobu pracy.',
      ],
    ],
  },
  'czy-przeszlosc-ma-znaczenie': {
    title: 'Powracanie do przeszłości: czy dzieciństwo wpływa na dziś?',
    headline: 'Czy przeszłość naprawdę ma aż takie znaczenie?',
    body: past,
    faq: [
      [
        'Czy psychoterapia psychodynamiczna zawsze skupia się na dzieciństwie?',
        'Nie. Historia jest badana w związku z aktualnymi trudnościami. Dużo uwagi poświęca się bieżącym emocjom, relacjom i temu, co dzieje się podczas sesji.',
      ],
      [
        'Co, jeśli prawie nie ma wspomnień z wczesnych lat?',
        'Dokładne wspomnienia nie są warunkiem terapii. Materiałem do pracy pozostają obecne reakcje, wzorce relacyjne, uczucia, fantazje i sposób przeżywania kontaktu.',
      ],
      [
        'Czy zrozumienie przeszłości zmienia teraźniejszość?',
        'Może ją zmieniać, jeśli nie pozostaje wyłącznie wyjaśnieniem intelektualnym. Znaczenie ma emocjonalne przepracowanie oraz rozwijanie nowych sposobów bycia w relacji.',
      ],
    ],
  },
} satisfies Record<(typeof articles)[number][0], StandaloneArticle>;

export type StandaloneSlug = keyof typeof standaloneArticles;
export const isStandalone = (slug: string): slug is StandaloneSlug => Object.hasOwn(standaloneArticles, slug);
