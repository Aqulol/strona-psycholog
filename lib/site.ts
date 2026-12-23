import type { Metadata } from 'next';
import { config, visitRatesText } from './config';
export const domain = 'https://psychologplebaniak.pl';
export const blogPath = (slug: string) => `/blog/${slug}/`;
export const details = 'Szczegóły ustalamy podczas konsultacji, a w razie pytań zapraszam do kontaktu telefonicznego lub mailowego.';
export const status = 'Grzegorz Plebaniak, psycholog, psychoterapeuta';
export const faq = [
 ['Czy muszę wiedzieć, z czym przychodzę?', 'Nie. Można zacząć od opowiedzenia o tym, co niepokoi lub zabiera siły, nawet jeśli trudno to nazwać.'],
 ['Ile trwa i kosztuje spotkanie?', visitRatesText],
 ['Czy mogę spotkać się online?', 'Tak, przyjmuję online oraz stacjonarnie we Wrocławiu.'],
 ['Czy rodzic uczestniczy w pierwszym spotkaniu?', 'Na pierwsze spotkanie z osobą niepełnoletnią zapraszam rodzica lub rodziców. Dalsze zasady ustalamy indywidualnie.'],
 ['Ile konsultacji poprzedza rozpoczęcie psychoterapii?', 'Zazwyczaj cztery. Pomagają nam wspólnie zdecydować, czy rozpocząć psychoterapię. Nie jest to wymagana liczba spotkań przy każdej formie pomocy.'],
 ['Jak często odbywa się terapia?', 'Spotkania odbywają się raz lub dwa razy w tygodniu. W opisie klasycznego modelu TFP typowy rytm to dwie sesje tygodniowo. Częstotliwość dobieramy indywidualnie.'],
 ['Czy z góry ustalamy koniec terapii?', 'Nie określam z góry liczby sesji. Proponuję psychoterapię długoterminową, a jej przebieg jest indywidualny.'],
 ['Co zrobić, jeśli w kalendarzu nie ma odpowiednich terminów?', 'Terminy są też w TwojPsycholog. Można również zadzwonić lub napisać.'],
 ['Gdzie zapytać o sprawy organizacyjne?', details],
 ['Jak wygląda pierwsza konsultacja?', 'Rozmawiamy o tym, co skłoniło do szukania pomocy. Jest też czas na pytania o zasady spotkań i możliwe dalsze kroki.'],
 ['Czy potrzebuję skierowania lub wcześniejszej diagnozy?', 'Na prywatną konsultację można umówić się bez skierowania i wcześniejszej diagnozy.'],
 ['Czy konsultacja zobowiązuje do rozpoczęcia psychoterapii?', 'Nie. Po konsultacji wspólnie omawiamy możliwości, a decyzja o dalszych spotkaniach należy do Pana/Pani.'],
];
export const articles = [
 ['narcyzm-wrazliwy','Narcyzm wrażliwy a relacje'],
 ['jak-wybrac-psychoterapeute','Jak wybrać psychoterapeutę?'],
 ['dlaczego-wybieram-podobnych-partnerow','Dlaczego wybieram podobnych partnerów?'],
 ['dlaczego-sama-swiadomosc-nie-wystarcza','Dlaczego sama świadomość nie wystarcza?'],
 ['relacja-terapeutyczna-zrodlo-zmiany','Relacja terapeutyczna jako źródło zmiany'],
 ['czy-przeszlosc-ma-znaczenie','Czy przeszłość ma znaczenie?'],
] as const;
export const paths = {
 method: '/psychoterapia-psychodynamiczna-wroclaw/', tfp: '/terapia-skoncentrowana-na-przeniesieniu-tfp/', adults: '/psychoterapia-dorosli/', youth: '/psychoterapia-mlodziezy-od-15-roku-zycia/', online: '/psychoterapia-online/', consult: '/konsultacje-psychologiczne-wroclaw/', signs: '/kiedy-zglosic-sie-na-terapie/', about: '/o-mnie/', office: '/gabinet-wroclaw/', faq: '/faq/', contact: '/kontakt/',
};
export const calendarPath = '/rezerwacja/';
const snippets: Record<string, [string, string]> = {
 [paths.about]: ['Grzegorz Plebaniak: psycholog i psychoterapeuta Wrocław', 'Psychologia na Uniwersytecie Wrocławskim, drugi rok czteroletniego szkolenia w psychoterapii psychodynamicznej, regularna superwizja. Sprawdź, jak pracuję.'],
 [paths.signs]: ['W czym pomagam? | Grzegorz Plebaniak', 'Trudności w relacjach, lęk, obniżony nastrój lub silne emocje. Sprawdź, z czym można zgłosić się na konsultację psychologiczną we Wrocławiu lub online.'],
 '/oferta/': ['Oferta psychologa we Wrocławiu | Grzegorz Plebaniak', 'Sprawdź zakres konsultacji psychologicznych, psychoterapii psychodynamicznej i diagnostyki. Zobacz, jak wybrać pierwsze spotkanie i umówić wizytę.'],
 '/cennik/': ['Cennik: psycholog i psychoterapia Wrocław | Plebaniak', 'Konsultacja i sesja psychoterapii kosztują po 200 zł za 50 minut. Sprawdź też koszt diagnozy ADHD i bezpłatną 15-minutową rozmowę organizacyjną.'],
 [paths.consult]: ['Konsultacje psychologiczne Wrocław | Grzegorz Plebaniak', 'Jak wygląda pierwsza konsultacja? Pomagam rozpoznać bieżące trudności i ustalić dalsze kroki. Wrocław i online. 200 zł za 50 minut, rezerwacja online.'],
 '/diagnoza-psychologiczna-wroclaw/': ['Diagnoza psychologiczna Wrocław | Grzegorz Plebaniak', 'Sprawdź, jak przebiega diagnoza psychologiczna we Wrocławiu, od czego zacząć i jak omawiam wyniki. Osobno opisane są ścieżki oceny ADHD i osobowości.'],
 '/psychoterapia-indywidualna-wroclaw/': ['Psychoterapia indywidualna Wrocław | Grzegorz Plebaniak', 'Jak zacząć psychoterapię indywidualną, jak często się spotykamy i ile trwa sesja. Dorośli i młodzież od 15. roku życia, Wrocław i online. 200 zł / 50 minut.'],
 [paths.method]: ['Psychoterapia psychodynamiczna Wrocław | Plebaniak', 'Dowiedz się, na czym polega psychoterapia psychodynamiczna, jak pracuję z emocjami i relacjami oraz jak zacząć. Spotkania we Wrocławiu i online.'],
 [paths.online]: ['Psychoterapia psychodynamiczna online | Plebaniak', 'Jak wygląda psychoterapia psychodynamiczna online, co mówią o niej badania i kiedy lepszy będzie gabinet. Dorośli i młodzież od 15 lat, 200 zł / 50 minut.'],
 [paths.tfp]: ['Terapia TFP Wrocław i online | Grzegorz Plebaniak', 'TFP, czyli terapia skoncentrowana na przeniesieniu: na czym polega, dla kogo jest i ile trwa. Przyjmuję we Wrocławiu i online, sesja 200 zł / 50 minut.'],
 [paths.office]: ['Gabinet psychologiczny Wrocław: dojazd | Plebaniak', 'Adres gabinetu Grzegorza Plebaniaka we Wrocławiu. Sprawdź, jak trafić do oficyny Centrum Równowagi i jak otworzyć mapę dojazdu.'],
 [paths.contact]: ['Kontakt i rezerwacja: psycholog Wrocław | Plebaniak', 'Adres gabinetu, telefon i e-mail. Konsultację można zarezerwować w kalendarzu online, a bezpłatną 15-minutową rozmowę przez SMS lub e-mail.'],
 [paths.faq]: ['Pytania przed pierwszą wizytą | Grzegorz Plebaniak', 'Odpowiedzi na pytania o pierwszą konsultację, ceny, spotkania online i z młodzieżą. Sprawdź też, jak umówić krótką rozmowę organizacyjną.'],
 '/blog/': ['Blog o psychologii i psychoterapii | Grzegorz Plebaniak', 'Artykuły o emocjach, relacjach, psychoterapii psychodynamicznej i diagnozie. Znajdź informacje o poczuciu własnej wartości, samotności i ADHD.'],
 '/baza-wiedzy/': ['Baza wiedzy psychologicznej | Grzegorz Plebaniak', 'Artykuły o psychologii i psychoterapii, słownik pojęć i informacje dla pacjentów. Sprawdź, gdzie znaleźć wyjaśnienie lub przygotować się do wizyty.'],
 '/slownik-psychologiczny/': ['Słownik psychologiczny | Grzegorz Plebaniak', 'Przystępne wyjaśnienia pojęć z psychologii, psychoterapii psychodynamicznej i diagnostyki. Sprawdź między innymi, czym są superwizja, TFP i przeniesienie.'],
 '/informacje-dla-pacjentow/': ['Informacje dla pacjentów | Grzegorz Plebaniak', 'Dowiedz się, jak przygotować się do pierwszej wizyty, jak umówić spotkanie we Wrocławiu lub online i jak wyglądają zasady współpracy w gabinecie.'],
};

export function meta(path:string, title:string, description:string, article = false): Metadata {
 const [pageTitle, pageDescription] = snippets[path] ?? [title, description];
 const image = {url:'/og-image.png',width:1200,height:630,alt:'Grzegorz Plebaniak, psycholog we Wrocławiu, psychoterapia psychodynamiczna'};
 return {
  title:pageTitle, description:pageDescription, alternates:{canonical:path},
  openGraph:{title:pageTitle,description:pageDescription,url:path,locale:'pl_PL',siteName:config.siteName,type:article?'article':'website',images:[image]},
  twitter:{card:'summary_large_image',title:pageTitle,description:pageDescription,images:[{url:image.url,alt:image.alt}]},
 };
}
