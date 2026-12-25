import type { Addition } from './help-topic-additions';

export const newTopics: Addition[] = [
  {
    group: 3, slug: 'perfekcjonizm', label: 'Perfekcjonizm',
    description: 'Perfekcjonizm potrafi utrudniać kończenie zadań i odpoczynek. Konsultacja pozwala przyjrzeć się związkom wymagań i błędów z poczuciem własnej wartości.',
    intro: 'Wysokie standardy nie muszą być problemem. W perfekcjonizmie stają się trudnością, gdy nie można dopasować ich do sytuacji, a drobny błąd podważa poczucie własnej wartości.',
    sections: [
      ['Standardy, które utrudniają ukończenie pracy', 'Wielokrotne poprawianie i odkładanie pokazania efektu pomagają odsunąć ocenę. Kosztem jest czas, odpoczynek i mniejsza swoboda wyboru zadań. Samokrytycyzm dotyczy przede wszystkim reakcji na błąd; w perfekcjonizmie sztywna miara wyniku wpływa już na planowanie i wykonanie. Znaczenie mają także realne wymagania otoczenia: nie każde przywiązanie do dokładności wynika z lęku.'],
      ['Poczucie wartości niezależne od wyniku', 'W pracy psychodynamicznej można rozumieć perfekcyjny wynik jako sposób ochrony przed wstydem lub utratą uznania. To hipoteza, którą trzeba odnieść do sytuacji danej osoby. Praca może służyć bardziej elastycznemu stosowaniu wymagań, tolerowaniu błędów i odróżnianiu staranności od przymusu udowadniania wartości.'],
    ], firstVisit: 'Znaczenie ma to, które zadania pochłaniają niewspółmiernie dużo czasu i co, zdaniem zgłaszającej się osoby, by się stało po oddaniu pracy z drobnym błędem.', links: ['lek-przed-porazka', 'nadmierny-samokrytycyzm', 'odpoczynek-i-przeciazenie'],
  },
  {
    group: 1, slug: 'lek-przed-porazka', label: 'Lęk przed porażką',
    description: 'Kiedy strach przed niepowodzeniem prowadzi do rezygnacji z ważnych wyzwań, można omówić związek lęku ze wstydem, oceną i wymaganiami wobec siebie.',
    intro: 'Lęk przed porażką dotyczy przewidywanych skutków niepowodzenia. Wynik może oznaczać realną stratę, ale też być przeżywany jako dowód braku zdolności lub powód utraty szacunku.',
    sections: [
      ['Jak przewidywane niepowodzenie ogranicza wybory', 'Odkładanie zgłoszenia, wybieranie wyłącznie bezpiecznych zadań czy przygotowywanie się bez podjęcia próby dają krótką ulgę. Z czasem utrudniają sprawdzenie, z czym dana osoba potrafi sobie poradzić. Próba może być szczególnie trudna, jeśli przed porażką nie chroni nawet sukces: potwierdza on tylko, że następnym razem trzeba osiągnąć co najmniej tyle samo.'],
      ['Co w porażce jest najbardziej dotkliwe', 'Psychoterapia może pomóc rozdzielić ryzyko praktyczne od oczekiwania zawstydzenia, utraty więzi lub statusu. W pracy psychodynamicznej istotne jest znaczenie błędu w oczach własnych i ważnych osób, nie nakłanianie do podejmowania dowolnego ryzyka. Od perfekcjonizmu odróżnia ten temat nacisk na to, co przed próbą prowadzi do wycofania.'],
    ], firstVisit: 'Przykład niewykorzystanej możliwości pomaga ustalić, czego dotyczył lęk i jakie były koszty rezygnacji.', links: ['perfekcjonizm', 'wstyd', 'lek-spoleczny', 'zaburzenia-lekowe'],
  },
  {
    group: 0, slug: 'nadmierne-poczucie-winy', label: 'Nadmierne poczucie winy',
    description: 'Konsultacja dotycząca wyrzutów sumienia po naprawieniu szkody lub przy odmowie. O różnicy między przeżywaną winą a rzeczywistą odpowiedzialnością.',
    intro: 'Poczucie winy może skłaniać do uznania szkody i jej naprawienia. Staje się nadmierne, gdy nie odpowiada rzeczywistej odpowiedzialności albo nie ustępuje mimo podjęcia możliwych działań naprawczych.',
    sections: [
      ['Wyrzuty sumienia i rzeczywista odpowiedzialność', 'Można czuć się winnym rozczarowania innej osoby, choć nie złamało się ustalenia i nie miało wpływu na jej decyzje. Obowiązek stałego uprzedzania cudzych potrzeb utrudnia odmowę i odpoczynek. W odróżnieniu od wstydu, który zwykle dotyczy obrazu całej osoby, wina skupia się bardziej na czynie, zaniechaniu lub przypisywanej sobie odpowiedzialności. Oba uczucia mogą współwystępować.'],
      ['Konflikt między zobowiązaniami a własnymi potrzebami', 'W psychoterapii można badać surowe wewnętrzne reguły i to, czy czyjś smutek jest traktowany jak dowód wyrządzenia krzywdy. Celem nie jest pozbycie się sumienia, lecz uznawanie własnego udziału bez przypisywania sobie cudzej odpowiedzialności. Bardzo nasilona wina wraz z pogorszeniem nastroju i funkcjonowania uzasadnia szerszą ocenę.'],
    ], firstVisit: 'Punktem wyjścia może być sytuacja, po której wyrzuty sumienia nie ustępują, oraz to, na co rzeczywiście miało się wpływ.', links: ['wstyd', 'asertywnosc-i-granice', 'depresja'],
  },
  {
    group: 0, slug: 'wstyd', label: 'Wstyd',
    description: 'Konsultacja, gdy wstyd utrudnia mówienie o potrzebach, przyjmowanie wsparcia lub bycie widocznym. O różnicy między wstydem, winą i obawą przed oceną.',
    intro: 'Wstyd wiąże się z doświadczeniem bycia widzianym w sposób, który zagraża poczuciu własnej wartości albo przynależności. Pojawia się także bez publicznej oceny, kiedy odrzucenia się dopiero spodziewamy.',
    sections: [
      ['Wstyd może skłaniać do ukrywania się', 'Milczenie, unikanie spojrzeń, samokrytyka lub złość mogą doraźnie chronić przed poczuciem obnażenia. Ceną bywa rezygnacja z pomocy właśnie wtedy, gdy jest potrzebna. Poczucie winy częściej odnosi się do tego, co się zrobiło; wstyd do tego, jak przeżywa się siebie. Jeśli ktoś faktycznie poniża lub dyskryminuje, nie należy sprowadzać problemu do nadmiernej wrażliwości.'],
      ['Zachować kontakt mimo obawy przed oceną', 'W relacji terapeutycznej można dostrzegać, kiedy pytanie zaczyna brzmieć jak osąd i jaki kontekst nadaje mu ten sens. Praca służy rozróżnianiu potrzebnej prywatności od ukrywania tego, co wydaje się nie do przyjęcia. Nie wymaga ujawniania spraw, o których osoba nie jest gotowa rozmawiać.'],
    ], firstVisit: 'Wystarczy powiedzieć, że pewne sprawy trudno nazwać z obawy przed oceną. Opowiadanie szczegółów nie jest warunkiem rozmowy.', links: ['nadmierne-poczucie-winy', 'nadwrazliwosc-na-krytyke', 'lek-przed-odrzuceniem'],
  },
  {
    group: 3, slug: 'trudnosci-w-podejmowaniu-decyzji', label: 'Trudności w podejmowaniu decyzji',
    description: 'Konsultacja, gdy niezdecydowanie blokuje wybór mimo informacji. O sprzecznych potrzebach, koszcie rezygnacji z opcji i odpowiedzialności za decyzje.',
    intro: 'Ważny wybór oznacza nie tylko wybranie jednej możliwości, lecz także rezygnację z innych. Niezdecydowanie staje się obciążeniem, gdy odwlekanie zmniejsza liczbę opcji, a zebranie dalszych informacji nie przybliża do decyzji.',
    sections: [
      ['Niepewność czy konflikt potrzeb?', 'Ostrożność jest uzasadniona, jeśli brakuje wiadomości lub konsekwencje są trudne do odwrócenia. W innej sytuacji wiadomo już wystarczająco dużo, ale żadna decyzja nie godzi dwóch istotnych potrzeb, np. samodzielności i pozostania blisko rodziny. Nadmierna analiza może wtedy odkładać konfrontację z kosztem wyboru.'],
      ['Przyjąć, że wybór nie musi dać pewności', 'W podejściu psychodynamicznym znaczenie mają jednoczesne, sprzeczne pragnienia oraz wyobrażenie reakcji ważnych osób. Praca może pomóc rozpoznać, które ograniczenia są realne, a które wynikają z przewidywanego poczucia winy albo potrzeby uzyskania aprobaty. Psycholog nie podejmuje decyzji za osobę zgłaszającą się.'],
    ], firstVisit: 'Można wskazać decyzję, która pozostaje otwarta, i to, czego szkoda byłoby utracić po wyborze każdej z możliwości.', links: ['nadmierne-analizowanie', 'potrzeba-akceptacji', 'zrozumienie-siebie'],
  },
  {
    group: 2, slug: 'zaleznosc-emocjonalna', label: 'Zależność emocjonalna',
    description: 'Konsultacja, gdy obawa przed utratą więzi utrudnia samodzielne decyzje i wyrażanie sprzeciwu. O różnicy między wzajemnym oparciem a podporządkowaniem.',
    intro: 'Potrzebowanie drugiej osoby jest częścią bliskości. Problem pojawia się, gdy utrzymanie kontaktu regularnie wymaga rezygnowania z własnych potrzeb oraz prawa do podejmowania decyzji.',
    sections: [
      ['Kiedy bliskość zaczyna ograniczać', 'Zależność emocjonalna nie jest rozpoznaniem psychiatrycznym. Określenie opisuje sytuację, w której własne samopoczucie i decyzje są silnie uzależnione od dostępności lub aprobaty ważnej osoby. Samo szukanie pomocy tego nie oznacza. Czasem samodzielne decyzje utrudniają pieniądze, opieka nad bliskimi albo to, że ktoś naprawdę kontroluje. Przy przemocy najważniejsze jest bezpieczeństwo.'],
      ['Być blisko i nie zgadzać się na wszystko', 'W podejściu psychodynamicznym można przyjrzeć się obawie, że własna decyzja zostanie odebrana jako odejście. Pracujemy nad tym, żeby rozpoznawać swoje potrzeby i decydować o sobie, zachowując więź, jeśli to możliwe. Nie zalecam zrywania kontaktu i nie prowadzę terapii par.'],
    ], firstVisit: 'Pomocny jest przykład własnej decyzji, której trudno było się trzymać po sprzeciwie drugiej osoby.', links: ['lek-przed-odrzuceniem', 'asertywnosc-i-granice', 'doswiadczenie-przemocy'],
  },
  {
    group: 9, slug: 'zaburzenia-psychosomatyczne', label: 'Zaburzenia psychosomatyczne',
    description: 'Konsultacja dotycząca związku samopoczucia z dolegliwościami fizycznymi. Objawy są realne, a pomoc psychologiczna nie zastępuje diagnostyki ani leczenia.',
    intro: 'Ciało i psychika wpływają na siebie nawzajem. Ból i niepewność o zdrowie zwiększają napięcie, a napięcie i gorszy sen mogą nasilać odczuwanie dolegliwości. Nie mówi to jeszcze, skąd się wzięły.',
    sections: [
      ['Najpierw wizyta u lekarza', 'Psychosomatyka zajmuje się tym, jak psychika i ciało wpływają na siebie. Nie rozpoznaje się jej na podstawie jednego objawu. Dobry wynik jednego badania nie dowodzi, że przyczyna jest psychiczna. Nowe, utrzymujące się lub nasilające objawy należy omówić z lekarzem. W bezpośrednim zagrożeniu nie należy czekać na konsultację psychologiczną.'],
      ['Jak radzić sobie z objawami na co dzień', 'Wsparcie psychologiczne może dotyczyć obaw o zdrowie, zmian aktywności, reakcji otoczenia i przeżywania ograniczeń. Można też uczyć się zauważać napięcie i emocje w konkretnych sytuacjach. Nie szukam ukrytego znaczenia każdego objawu. Konsultacja może uzupełniać opiekę medyczną, nie zastępuje zaleceń lekarskich.'],
    ], firstVisit: 'Ważne są wpływ dolegliwości na codzienność, przebieg kontaktu z lekarzem i to, jakiego wsparcia psychologicznego potrzeba.', links: ['trudnosci-zwiazane-z-choroba', 'trudnosci-ze-snem', 'stres'], urgent: true,
  },
  {
    group: 6, slug: 'trudnosci-w-okresleniu-tozsamosci', label: 'Trudności w określeniu własnej tożsamości',
    description: 'Konsultacja przy trudnościach w rozpoznaniu własnych wartości, celów i poczucia ciągłości. Poszukiwanie tożsamości nie jest samo w sobie zaburzeniem.',
    intro: 'Tożsamość to poczucie, że mimo zmian jest się tą samą osobą, odrębną od innych, która wie, co jest dla niej ważne. Zmienia się wraz z doświadczeniem. Nie trzeba mieć jednej stałej odpowiedzi na pytanie, kim się jest.',
    sections: [
      ['Zwykła niepewność czy coś więcej?', 'Pytania o wartości i kierunek życia mogą nasilać się przy zmianie pracy, rozstaniu lub zmianie środowiska. Konsultacja nabiera znaczenia, gdy oczekiwania innych niemal całkowicie zastępują własne wybory albo trudno powiązać dzisiejsze decyzje z wcześniejszymi doświadczeniami. Orientacja seksualna i tożsamość płciowa nie są zaburzeniami. Cierpienie po dyskryminacji nie świadczy o zaburzeniu tożsamości.'],
      ['Można się zmieniać i pozostać sobą', 'Chodzi przede wszystkim o poczucie, że decyzje, wartości i cele są własne i że coś je łączy na przestrzeni lat. W podejściu psychodynamicznym można przyglądać się potrzebom, które do siebie nie pasują, i temu, od kogo przejęło się różne oczekiwania. Nie trzeba przy tym wybierać jednej etykiety.'],
    ], firstVisit: 'Rozmowę można rozpocząć od sytuacji, w której szczególnie trudno rozróżnić to, co ważne dla siebie, od oczekiwań innych.', links: ['stabilny-obraz-siebie', 'zrozumienie-siebie', 'dorastanie-i-tozsamosc'],
  },
  {
    group: 0, slug: 'impulsywnosc', label: 'Impulsywność',
    description: 'Konsultacja dotycząca działań podejmowanych zanim da się ocenić ich skutki. O związku impulsywności z emocjami, frustracją i codziennymi relacjami.',
    intro: 'Impulsywność dotyczy działania podjętego, zanim uda się rozważyć skutki i inne możliwości. Nie jest tym samym co spontaniczność ani silna emocja: intensywne przeżycie nie musi prowadzić do pochopnego działania.',
    sections: [
      ['Najpierw ulga, potem skutki', 'Nagłe zerwanie rozmowy, wysłanie wiadomości w złości lub podjęcie kosztownej decyzji może doraźnie zmniejszyć napięcie. Warto szukać pomocy zwłaszcza wtedy, gdy takie reakcje się powtarzają, przynoszą szkody albo trudno zachować się inaczej. Impulsywność sama nie rozstrzyga o ADHD ani borderline. Jeśli pojawiła się nagle, razem z bardzo małą potrzebą snu, wzrostem aktywności lub ryzykownymi działaniami, potrzebna może być pilna konsultacja lekarska.'],
      ['Znaleźć chwilę na wybór', 'W psychoterapii można uczyć się zauważać chwilę między frustracją a działaniem. W podejściu psychodynamicznym sprawdza się też, czy szybkie działanie na krótko oddala wstyd, bezradność lub obawę przed utratą relacji. Nie zawsze tak jest.'],
    ], firstVisit: 'Warto opisać kolejność wydarzeń przed działaniem i jego skutki. Jeśli ktoś jest zagrożony, nie należy czekać na termin.', links: ['intensywne-emocje', 'radzenie-sobie-ze-zloscia', 'trudnosci-emocjonalne'], urgent: true,
  },
  {
    group: 0, slug: 'brak-satysfakcji-z-zycia', label: 'Brak satysfakcji z życia',
    description: 'Konsultacja, gdy życie nie daje satysfakcji mimo zachowanej zdolności do przeżywania przyjemności. O potrzebach, wartościach i ograniczeniach.',
    intro: 'Brak satysfakcji to niezadowolenie z kierunku lub jakości własnego życia. Można nadal czerpać przyjemność ze spotkań czy zainteresowań, choć praca, relacje albo rozkład codziennych obowiązków nie odpowiadają temu, co jest ważne.',
    sections: [
      ['Brak satysfakcji czy brak przyjemności?', 'Brak satysfakcji może dotyczyć jednej dziedziny życia albo tego, że oczekiwania są większe niż możliwości. Czymś innym jest anhedonia, czyli utrata zainteresowań i przyjemności. Razem z innymi objawami może być częścią depresji. Jeżeli poza niezadowoleniem wyraźnie zmieniły się nastrój, energia lub możliwość czerpania przyjemności, przydatna jest szersza ocena.'],
      ['Czyja to miara sukcesu?', 'W podejściu psychodynamicznym można sprawdzić, czy cel jest własny, czy służy głównie temu, żeby zasłużyć na uznanie ważnych osób. Znaczenie mają też warunki pracy, zdrowie i wsparcie. W pracy szukamy tego, czego naprawdę się potrzebuje i na co ma się wpływ. Nikt nie musi być stale zadowolony.'],
    ], firstVisit: 'Pomocne jest porównanie jednej rzeczy, która nadal daje przyjemność, z obszarem, w którym wysiłek nie przynosi poczucia satysfakcji.', links: ['depresja', 'poczucie-pustki', 'trudnosci-w-podejmowaniu-decyzji'],
  },
  {
    group: 1, slug: 'nadmierne-analizowanie', label: 'Nadmierne analizowanie',
    description: 'Konsultacja, gdy ciągłe analizowanie rozmów lub decyzji utrudnia odpoczynek i działanie. O ruminacjach, zamartwianiu się oraz tolerowaniu niepewności.',
    intro: 'Nadmierne analizowanie polega na wielokrotnym wracaniu do tego samego problemu bez wyraźnego postępu. Nie chodzi o liczbę myśli, lecz o trudność w zakończeniu rozważań, nawet gdy nie pojawiają się nowe informacje.',
    sections: [
      ['Zastanawianie się, rozpamiętywanie i zamartwianie', 'Namysł prowadzi zwykle do nowego wniosku lub kolejnego kroku. Ruminacja to uporczywe roztrząsanie przeżyć, ich znaczenia lub konsekwencji, a zamartwianie się częściej dotyczy tego, co może się wydarzyć. Powtarzanie pytań daje czasem poczucie kontroli, ale może odbierać sen, utrudniać decyzję i nie pozwalać zapomnieć o rozczarowaniu.'],
      ['Na niektóre pytania samo myślenie nie odpowie', 'W pracy psychodynamicznej można sprawdzić, czy kolejna analiza ma zapobiec odrzuceniu albo odsuwa trudne uczucie, na przykład wstyd. Można też uczyć się zauważać, kiedy przygotowanie jest już wystarczające, a dalsze myślenie to szukanie pewności, której nie da się mieć. Wtedy pozostaje podjąć decyzję mimo niepewności.'],
    ], firstVisit: 'Na konsultacji przydatny jest jeden powracający temat oraz informacja, czy rozważania przynoszą rozwiązanie, czy głównie odsuwają decyzję.', links: ['natlok-mysli', 'trudnosci-w-podejmowaniu-decyzji', 'zaburzenia-lekowe'],
    sources: [['https://pubmed.ncbi.nlm.nih.gov/18298268/', 'Watkins: konstruktywne i niekonstruktywne myślenie powtarzalne']],
  },
];
