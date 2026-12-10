# System ikon (grudzień 2026)

Jeden zestaw line-art dla całej strony: `components/icons/Icon.tsx`, ścieżki generuje `scripts/build-icons.mjs` (wynik: `components/icons/icon-paths.ts`, nie edytować ręcznie).

## Zasady

- Siatka 24 × 24, tylko obrys (bez wypełnień), zaokrąglone końce i łączenia, kolor `currentColor`.
- Jedna grubość: obrys jest przeliczany tak, by przy każdym rozmiarze miał ~1,1 px na ekranie.
- Okręgi i dłuższe linie mają lekką, powtarzalną nieregularność (dryf promienia, zachodzący koniec kreski, delikatne wygięcie), jak w ilustracji redakcyjnej. Ikony interfejsu (strzałki, menu, zamknij) są geometryczne i czyste.
- Motywy psychologiczne tylko symbolicznie: fale, linie, relacje przestrzenne. Człowiek wyłącznie jako piktogram (ikona `body`), bez twarzy.
- Ikony zawsze w kolorze tekstu pomocniczego (`--mist`), nigdy kolorowe tła ani „plakietki”.
- Ikona stoi tylko tam, gdzie pomaga rozpoznać rodzaj treści lub działanie. Brak ikony jest domyślny.
- Logotypy zewnętrznych serwisów (Mapy Google, TwojPsycholog, ZnanyLekarz) zostają, bo identyfikują serwis, ale w wyciszonej, monochromatycznej wersji.

## Co było nie tak (audyt)

| Problem | Gdzie | Rozwiązanie |
|---|---|---|
| ~120 różnych ikon lucide, w tym generyczne symbole (mózg, kieliszek wina, kawa, dziecko, kciuk w górę, iskierki, pękające serce) | katalog „W czym mogę pomóc?”, oferta, strona główna | własny zestaw 44 ikon, lucide-react usunięte z zależności |
| Ikona przy każdym z 74 tematów | `HelpTopicIndex`, `HelpCategoryCard` | usunięte: lista tematów to czysta lista z cienką linią i strzałką |
| Kolorowe tła ikon (piaskowe, różowe, niebieskie, zielone `data-tone`) | plakietki obszarów pomocy | usunięte: sama ikona w kolorze mgły |
| Różne grubości obrysu (1.6, 1.65, 1.7, domyślne 2) | ReadingTime, ServiceCards, HelpTopicIcon i inne | jedna grubość liczona z rozmiaru |
| Ikona nakładana na ikonę (mózg na lupie, książka na mózgu) | `ServiceIcon` | jedna ikona na usługę |
| Znaki typograficzne zamiast ikon: `↗`, `‹`, `›` | oferta, kalendarz rezerwacji, panel kalendarza | ikony `arrow-right`, `chevron-left`, `chevron-right` |
| Ikona przy tytule sekcji i przy pierwszej karcie w tej samej sekcji (dublowanie) | `/oferta/` | ikony zostają tylko na kartach usług |
| Nieużywany plik z ikonami lucide | `lib/home-content.ts` | usunięty |

## Mapa ikon

### Interfejs

| Ikona | Znaczenie | Gdzie | Wcześniej |
|---|---|---|---|
| `arrow-right` | przejście dalej | lista tematów, „Szczegóły” w ofercie, superwizja na stronach usług, link do konsultacji młodzieży, przyciski-linki (CSS) | ChevronRight, ArrowRight, ArrowUpRight, `↗` |
| `chevron-down` | rozwinięcie | menu główne, „Zobacz wszystkie tematy”, pytania FAQ (CSS) | ChevronDown, znacznik przeglądarki |
| `chevron-left` / `chevron-right` | poprzedni / następny miesiąc | kalendarz rezerwacji, panel kalendarza | `‹` `›` |
| `menu` / `close` | menu mobilne | nagłówek | Menu, X |
| `search` | wyszukiwarka | nagłówek | Search |
| `phone`, `mail`, `pin` | kontakt, adres | stopka, strona główna, „Zobacz także”, strona „Kiedy zgłosić się na terapię” | Phone, Mail, MapPin |
| `clock` | czas czytania, cennik | artykuły, „Zobacz także” | Clock |
| `calendar` | rezerwacja terminu | panel rezerwacji, CTA | CalendarDays |
| `book`, `document` | czytelnia | Baza wiedzy | BookOpen, BookText, FileText |
| `screen` | spotkania online | (w zestawie usług: `monitor`) | Monitor |

### Usługi (`lib/services.ts`, pole `icon`)

| Ikona | Symbol | Usługi | Wcześniej |
|---|---|---|---|
| `dialogue` | dwa otwarte łuki zwrócone ku sobie | konsultacje | MessagesSquare |
| `compass` | okrąg i linia kierunku | wybór formy pomocy | Compass |
| `fileSearch` | kartka i soczewka | diagnoza psychologiczna | FileSearch |
| `analysis` | kartka z trzema wartościami | diagnostyka, raporty | FileChartColumn |
| `profile` | zagnieżdżone, nieregularne kontury | diagnoza osobowości | Fingerprint |
| `brainSearch` | punkt i przerwana orbita (uwaga) | diagnoza ADHD | ScanSearch + nakładka Brain |
| `book` / `brainBook` | otwarta książka (z punktem) | psychoedukacja / psychoedukacja ADHD | BookOpen / BrainCircuit + nakładka |
| `support` | mała forma w otwartym łuku | wsparcie w kryzysie | HeartHandshake |
| `parents` | duża i mała forma połączone linią | konsultacje dla rodziców | UsersRound |
| `relationships` | dwa nachodzące okręgi | problemy w relacjach | Workflow |
| `choice` | droga, która się rozdziela | wybór psychoterapii | Route |
| `growth` | łodyga z liśćmi | młodzież | Sprout |
| `brain` | warstwy pod powierzchnią | psychoterapia psychodynamiczna | Brain |
| `network` | trzy połączone punkty | TFP, współpraca | Network |
| `monitor` / `video` | ekran (z sylwetką-okręgiem) | psychoterapia / konsultacje online | Monitor, Video |

### Obszary pomocy (`components/HelpTopicIndex.tsx`)

| Ikona | Symbol | Obszar | Wcześniej |
|---|---|---|---|
| `mood` | słońce nisko nad horyzontem | Nastrój i emocje | CloudSun |
| `anxiety` | napięta linia, która się uspokaja | Lęk i stres | Wind |
| `self` | forma i jej odbicie | Samoocena i rozumienie siebie | Fingerprint |
| `others` | dwie formy w odległości, połączone | Relacje z innymi | UsersRound |
| `closeness` | dwa nachodzące okręgi | Związki i bliskość | HeartHandshake |
| `identity` | zagnieżdżone kontury | Osobowość i tożsamość | Brain |
| `crisis` | linia, która się urywa i biegnie dalej na innym poziomie | Kryzysy i trudne doświadczenia | Sprout |
| `body` | uproszczony piktogram postaci | Ciało i zdrowie | HeartPulse |
| `parenthood` | duża forma osłaniająca małą | Ciąża i rodzicielstwo | Baby |
| `youth` | łodyga z liśćmi | Młodzież od 15. roku życia | GraduationCap |
| `scope` | trzy połączone punkty | Zakres pomocy i współpraca | ShieldCheck |

## Dodawanie ikony

1. Dopisz ścieżki w `scripts/build-icons.mjs` (helpery `circle`, `arc`, `line` dają ten sam charakter kreski).
2. `node scripts/build-icons.mjs`.
3. Użyj `<Icon name="…" size={…}/>`. Ikona jest zawsze `aria-hidden`; znaczenie niesie tekst obok.
