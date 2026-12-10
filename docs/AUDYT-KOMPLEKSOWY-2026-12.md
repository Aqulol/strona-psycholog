# Kompleksowy audyt i optymalizacja – 10.12.2026

Zakres: cała witryna (199 indeksowalnych adresów z sitemap), wdrożenie w kodzie bez deployu.
Wykorzystane skille (przeczytane i zastosowane): impeccable (audit + craft floor), unslop (tryb „light slop": poprawki bez zmiany kierunku wizualnego), fix-layout-shift (pomiar CLS), mobile-native (tap highlight, rozmiar pól formularzy), emil-design-eng (stany `:active`), ponytail (najmniejsza kompletna zmiana). Hallmark przeczytany, nie uruchamiany: dotyczy nowych projektów albo wyraźnego „hallmark redesign".

## A. Audyt początkowy

Stan wyjściowy był dobry, bo strona przeszła wcześniej wiele audytów (docs/AUDYT-SEO-2026-11.md i inne):

- PageSpeed z linku (mobile, 10.12): Wydajność 100, Dostępność 100, Sprawdzone metody 100, SEO 100; LCP 0,9 s, TBT 0 ms, CLS 0.
- Produkcja (sprawdzona przez przeglądarkę): realne 404, przekierowania 3xx dla adresów bez ukośnika, HSTS, CSP, sitemap 199 adresów, robots.txt zgodny z kodem.
- Skan eksportu: 0 duplikatów title/description, 1 H1 na stronę, brak pominiętych poziomów nagłówków, wszystkie obrazy z alt, obrazy poniżej pierwszego ekranu z `loading="lazy"`, 0 stron osieroconych, 0 ogólnych anchorów („więcej", „kliknij tutaj").

Znalezione problemy:

1. **/rezerwacja/ – wydajność**: Lighthouse mobile 68, LCP 8,4 s. Strona ładowała cały Firebase (auth + Firestore) w głównym pakiecie.
2. **/rezerwacja/ – układ**: klasy `page-shell`/`narrow-shell` nie istniały w CSS, więc strona nie miała marginesów (tekst przy krawędzi ekranu na telefonie) ani stylu nagłówka. To samo w panelu kalendarza.
3. **Strona główna – powtórzenia**: „Bezpłatna rozmowa" była dwa razy (w pierwszym ekranie i niżej jako osobna sekcja), kalendarz miał etykietę-nadtytuł „Dostępne terminy" i drugi nagłówek „Wybierz termin" wewnątrz.
4. **Kanibalizacja**: `/psychoterapia-dorosli/` („Psychoterapia indywidualna dorosłych we Wrocławiu") i `/psychoterapia-indywidualna-wroclaw/` celowały w tę samą frazę; `/psycholog-wroclaw/` („Konsultacje i diagnostyka psychologiczna Wrocław") nachodziło na `/konsultacje-psychologiczne-wroclaw/`.
5. **Metadane**: 8 haseł słownika z opisem < 70 lub > 165 znaków, hasło TFP z tytułem 76 znaków, tematy „W czym pomagam" z tytułami typu „Wstyd - konsultacja" (19 znaków, bez kontekstu lokalnego).
6. **Kalendarz rezerwacji słabo podlinkowany**: 1 link wewnętrzny do `/rezerwacja/`.
7. **Strona główna nie linkowała** do diagnozy ADHD, psychoterapii indywidualnej ani psychoterapii młodzieży w treści.
8. **Dane strukturalne**: `areaServed` tylko na stronie głównej; brak powiązania gabinet ↔ osoba (`founder`/`employee`/`worksFor`) i zakresu usług (`knowsAbout`).
9. **llms.txt / llms-full.txt**: opisy techniczne (Next.js, Cloudflare, Resend) zamiast informacji przydatnych dla odpowiedzi AI; brak cen, kwalifikacji i zakresu wyłączeń w jednym miejscu.
10. **Etykiety wersalikami z rozstrzeleniem** (nadtytuły, kolumny stopki, nagłówek kalendarza) – typowy „szablonowy" znak, gorsza czytelność.

## B. Design i UX/UI

- Strona główna: usunięta powtórzona sekcja „Bezpłatna rozmowa" (zostaje w pierwszym ekranie, z kotwicą `#rozmowa-organizacyjna`). Informacja o 112 przeniesiona do panelu rezerwacji.
- Sekcja kalendarza: nagłówek „Wolne terminy konsultacji", cena i czas w opisie, alternatywy (TwojPsycholog, telefon); bez nadtytułu i bez zdublowanego nagłówka kalendarza (zostaje dla czytników ekranu).
- /rezerwacja/: poprawny układ (marginesy, nagłówek jak na innych stronach), okruszki, cena/czas/miejsce przed kalendarzem, alternatywy i informacja o pilnej pomocy pod kalendarzem.
- Etykiety: zwykła wielkość liter, bez rozstrzelenia, 14 px.
- Mobile: wyłączony szary błysk przy dotknięciu (`-webkit-tap-highlight-color`); przyciski mają własne stany `:active`. Wszystkie pola formularzy ≥ 16 px (brak zoomu na iOS) – sprawdzone.

## C. SEO

- Tytuły rozdzielone: `/psychoterapia-dorosli/` → „Psychoterapia dla dorosłych – Wrocław i online"; `/psycholog-wroclaw/` → „Usługi psychologiczne we Wrocławiu" (H1 też). Strona główna zostaje główną stroną frazy „psycholog Wrocław", `/psychoterapia-indywidualna-wroclaw/` – „psychoterapia indywidualna Wrocław".
- Słownik: tytuł skracany, gdy przekracza 60 znaków; opis 110–160 znaków (krótkie definicje dostają informację o zawartości, długie są skracane na granicy zdania).
- Tematy „W czym pomagam": tytuł „<temat> – konsultacja psychologiczna Wrocław", jeśli mieści się w 60 znakach, inaczej krótszy wariant.
- /rezerwacja/: tytuł i opis z ceną, `WebPage` + `Service` + `Offer`, `BreadcrumbList`.
- Linkowanie: kalendarz podlinkowany z panelu rezerwacji w 74 tematach „W czym pomagam" i ze strony kontaktu; strona główna linkuje do psychoterapii indywidualnej, młodzieży i diagnozy ADHD opisowymi anchorami.
- Bez zmian adresów URL, przekierowań i treści merytorycznych.

## D. GEO i AI

- `LocalBusiness`: `areaServed` (Wrocław, z identyfikatorem Wikidata), `founder`/`employee` → osoba, `knowsAbout` (8 usług z oferty), `logo`, `addressRegion`. `Person`: `worksFor`, `knowsAbout`. Bez godzin otwarcia i współrzędnych – brak potwierdzonych danych.
- `llms.txt` przepisany wg llmstxt.org (H1, streszczenie, fakty, sekcje linków, „Optional"): kwalifikacje, ceny, rezerwacja, wyłączenia (terapia par, uzależnienia, coaching, nagłe sytuacje). `llms-full.txt`: osoba, lokalizacja, usługi z cenami, FAQ, tematy, artykuły. Bez szczegółów technicznych. llms.txt nie jest gwarancją indeksowania ani cytowania.
- Crawlery: bez zmian w robots.txt (patrz H – decyzja).

## E. Anchor text

- 0 ogólnych anchorów w całym eksporcie (przed i po), 0 stron osieroconych.
- Nowe połączenia: strona główna → psychoterapia indywidualna, młodzież, diagnoza ADHD; tematy i kontakt → /rezerwacja/.
- Mało linków przychodzących w treści (< 2) nadal mają m.in. `/oferta/` (jest w menu), kilka tematów i dwa artykuły blogowe – menu i katalog zapewniają dostęp, dalsze linki tylko tam, gdzie wynikają z treści.

## F. Wydajność i dostępność (pomiary lokalne, Lighthouse mobile, mediana 3 przebiegów)

| Strona | Przed | Po |
|---|---|---|
| / | 99, LCP 1,50 s, CLS 0 | 99, LCP 1,50 s, CLS 0 |
| /rezerwacja/ | 68, LCP 8,38 s, TBT 327 ms | 94, LCP 1,35 s, TBT 272 ms, CLS 0 |
| /kontakt/ | 100 | 100 |

axe-core (WCAG 2.0/2.1/2.2 A i AA) na 9 kluczowych stronach, 390 i 1440 px: 0 naruszeń. Lighthouse Dostępność 100. Brak poziomego przewijania.
Pozostaje: TBT /rezerwacja/ ~270 ms (Firebase po hydratacji; dalsza redukcja wymaga rozdzielenia kodu panelu admina od publicznego kalendarza w `lib/calendar/client.ts`). Ocena „Sprawdzone metody" 96 lokalnie na /kontakt/ i /o-mnie/ wynika z zablokowanych w środowisku testowym obrazków zewnętrznych, nie z kodu.

## G. Pliki

- `app/page.tsx` – usunięta zdublowana sekcja, nowy opis kalendarza, linki do usług, 112 w panelu, `areaServed` przeniesione do wspólnych encji.
- `app/rezerwacja/page.tsx` – leniwe ładowanie kalendarza (LCP), układ, metadane, schema, okruszki, alternatywy.
- `app/admin/kalendarz/page.tsx`, `app/editorial.css` – istniejące klasy układu, etykiety bez wersalików, tap highlight.
- `components/BookingSidebar.tsx`, `components/BookingAndContact.tsx` – link do kalendarza gabinetu.
- `components/GlossaryEntryPage.tsx`, `lib/help-topics.ts`, `lib/pages.ts`, `components/ServiceDirectoryPage.tsx` – tytuły i opisy.
- `lib/entities.ts` – dane strukturalne gabinetu i osoby.
- `public/llms.txt`, `public/llms-full.txt` – nowe treści.
- `scripts/check-export.mjs` – test struktury strony głównej dopasowany do usunięcia powtórzonej sekcji (7 sekcji, bezpłatna rozmowa w pierwszym ekranie, informacja o 112).

## H. Pozostałe

**Wdrożone:** wszystko z punktów B–E powyżej.

**Wykryte, niewdrożone:**
- `npm run check:lastmod` kończy się błędem w teście wewnętrznym (kopiuje istniejącą stronę i trafia na duplikat tytułu) – niezwiązane z tymi zmianami.
- Rozdzielenie kodu Firebase (admin vs publiczny kalendarz) dla dalszego obniżenia TBT na /rezerwacja/.
- Build wymaga `NEXT_PUBLIC_CONTACT_ENDPOINT` (walidacja CSP) – bez pliku `.env` lokalny build się nie uruchomi.

**Decyzje dla właściciela:**
1. Główny kanał rezerwacji: kalendarz na stronie (/rezerwacja/, rezerwacja bez konta) czy TwojPsycholog? Teraz główny przycisk prowadzi do TwojPsycholog, kalendarz jest drugi.
2. Roboty AI: blokowane są tylko GPTBot i ClaudeBot (trening). Roboty wyszukiwania AI (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot) są dozwolone, więc widoczność w odpowiedziach AI nie jest blokowana. Niespójność: Google-Extended, Applebot-Extended, CCBot i Meta nie są blokowane. Opcje: zostawić, zablokować wszystkie treningowe albo odblokować wszystkie.
3. Dane do schema i Google: link do wizytówki Google (do `sameAs`), godziny przyjęć, ewentualnie współrzędne pinezki.
4. Klucz `bookingUrl` w `lib/config.ts` wskazuje ZnanyLekarz i jest używany tylko na liście profili; nazwa myli. Zmienić nazwę na `znanyLekarzUrl`?

**Poza kodem:** wdrożenie (`firebase deploy` po akceptacji PR), sprawdzenie danych strukturalnych w Rich Results Test po wdrożeniu, zgłoszenie sitemap w GSC/Bing, porównanie CWV w GSC po 28 dniach. „Dodatkowo" 1–3 i 5 (zapytania N+1, indeksy, cache danych, optimistic UI) nie dotyczą statycznej strony bez bazy danych; cache plików ustawia już Firebase Hosting. Obrazy poniżej pierwszego ekranu były już ładowane leniwie.

**Konkurencja:** wyniki wyszukiwania na „psycholog psychoterapeuta Wrocław psychodynamiczna" zajmują katalogi (ZnanyLekarz). Wniosek: profile w katalogach i wizytówka Google mają duże znaczenie lokalne; spójne NAP i link do strony w każdym profilu. Nie podaję pozycji konkurentów – brak zweryfikowanych danych.

## Aktualizacja 10.12.2026 – decyzje właściciela (PR po #99)

- **Rezerwacja:** główny kanał to kalendarz na stronie (`/rezerwacja/`). Wszystkie główne przyciski (nagłówek, strona główna, usługi, diagnozy, tematy, kontakt) prowadzą do kalendarza. TwojPsycholog zostaje jako alternatywa obok przycisków i jako widget na stronie kontaktu. Kliknięcia w kalendarz liczą się jako `booking_click` (tylko przy włączonym, zgodnym pomiarze). Teksty o rezerwacji, FAQ i opisy meta zaktualizowane.
- **Roboty:** usunięta blokada GPTBot i ClaudeBot; wszystkie roboty mają dostęp do treści publicznych. Test `scripts/sitemap-lib.mjs` dostosowany.
- **Wizytówka Google:** link „Otwórz w Mapach Google" i mapa na stronie gabinetu prowadziły do wyszukiwania adresu (pokazywało Centrum Równowagi). Teraz prowadzą do wizytówki po stałym identyfikatorze CID (`https://maps.google.com/?cid=16343293861462547648`, ustalony z linku udostępniania). Ten adres jest też w `sameAs` i `hasMap` gabinetu.
- **Godziny przyjęć:** wtorek–czwartek 10:00–14:00 i 16:00–20:00 w `OpeningHoursSpecification`, na stronie głównej, kontaktu, gabinetu i w llms.txt.

Do poprawienia ręcznie w Profilu Firmy w Google (spójność NAP):
- adres w wizytówce to „Zygmunta Krasińskiego 13", na stronie „Zygmunta Krasińskiego 13A Oficyna" – ujednolicić;
- godziny w wizytówce (otwarcie we wtorek o 9:00) różnią się od podanych 10–14 i 16–20.

Uwaga do polityki prywatności (niezmieniona merytorycznie): zdanie „Witryna nie osadza kalendarza TwojPsycholog" nie zgadza się z widgetem TwojPsycholog na stronie kontaktu (był tam już wcześniej). Do decyzji: zmienić zdanie albo zostawić sam link.
