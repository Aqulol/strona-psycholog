// Publication dates and descriptions previously declared on the individual article pages.
export const standalonePublication = {
  'czy-przeszlosc-ma-znaczenie': {published: '2026-08-11', description: 'Dlaczego wracamy pamięcią do dawnych zdarzeń i czy dzieciństwo wpływa na dzisiejsze emocje i relacje? Jak psychoterapia łączy przeszłość z teraźniejszością.'},
  'dlaczego-sama-swiadomosc-nie-wystarcza': {published: '2026-08-11', description: 'Dlaczego rozumienie problemu nie zawsze zmienia sposób reagowania? O roli emocji, powtórzeń i relacji w pracy podczas psychoterapii psychodynamicznej.'},
  'dlaczego-wybieram-podobnych-partnerow': {published: '2026-08-11', description: 'Dlaczego wybieramy podobnych partnerów? O powtarzających się wzorcach w relacjach, granicach badań i pytaniach, które można omówić podczas konsultacji.'},
  'jak-wybrac-psychoterapeute': {published: '2026-08-20', description: 'Jak wybrać psychoterapeutę i o co zapytać podczas konsultacji? W tekście omawiam wykształcenie, szkolenie, superwizję i zasady regularnych spotkań.'},
  'narcyzm-wrazliwy': {published: '2026-10-14', description: 'Jak rozpoznać narcyzm wrażliwy, zwany też ukrytym? Nadwrażliwość na krytykę, wstyd, porównywanie się i lęk przed bliskością. To opis, nie diagnoza.'},
  'relacja-terapeutyczna-zrodlo-zmiany': {published: '2026-08-11', description: 'Co dzieje się w relacji z psychoterapeutą? O tym, jak podczas spotkań można dostrzec powracające wzorce, emocje i oczekiwania wobec innych osób.'},
} as const;

// First appearance in the repository, for articles that never had a date.
export const firstPublication = {
  'psychoterapia-psychodynamiczna-pierwsze-spotkanie': '2026-11-26',
  'tfp-dla-kogo': '2026-11-26',
  'pierwsze-spotkanie-mlodziez-rodzic': '2026-11-26',
  'jak-przygotowac-sie-do-diagnozy-adhd': '2026-11-27',
  'cechy-borderline-a-zaburzenie-osobowosci': '2026-11-27',
  'adhd-a-borderline-u-doroslych': '2026-11-27',
  'jak-rozpoznac-postepy-w-psychoterapii': '2026-11-27',
  'czy-mozna-zloscic-sie-na-psychoterapeute': '2026-11-27',
  'adhd-u-doroslych': '2026-11-27',
} as const;

const dateFormatter = new Intl.DateTimeFormat('pl-PL', { dateStyle: 'long', timeZone: 'UTC' });
// "2026-08-11" -> "11 sierpnia 2026"
export const formatPublicationDate = (isoDate: string) => dateFormatter.format(new Date(isoDate));
