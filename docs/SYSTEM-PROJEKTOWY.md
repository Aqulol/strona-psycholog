# System projektowy – Luxury Editorial (grudzień 2026)

Kierunek: nocne wydanie czarnej wizytówki. Strona ma się czytać jak dobrze złożony magazyn, a nie jak szablon gabinetu. Paleta i kroje bez zmian (patrz `IDENTYFIKACJA-WIZUALNA.md`); ten dokument opisuje, jak się ich używa.

Kod: `app/design-system.css` (ładowany po `editorial.css`), ikony: `SYSTEM-IKON.md`, ruch: `app/motion.css`.

## Zasady

1. **Typografia niesie hierarchię.** Lora 400 w tytułach, Lato w treści. Różnicę robi rozmiar i kolor, nie pogrubienie.
2. **Karta tylko dla tego, co się wybiera** (usługi, rezerwacja, obszary pomocy). Reszta strony to cienkie linie i odstęp.
3. **Zero cieni, zero gradientów, krawędź 2 px.** Głębia z kroków powierzchni (`--paper` → `--surface` → `--navy-panel`) i linii.
4. **Granat jako jedyny pas akcentu** na stronie głównej („W czym mogę pomóc?”) i w panelach rezerwacji.
5. **Etykiety nad tytułem to metadane** (kategoria, miejsce): mały, wyciszony tekst, bez wersalików.

## Skala typografii

| Token | Rozmiar | Użycie |
|---|---|---|
| `--fs-display` | 44–88 px | tytuł strony głównej |
| `--fs-h1` | 38–68 px | tytuły podstron, zdanie w stopce |
| `--fs-h2` | 29–44 px | nagłówki sekcji |
| `--fs-h3` | 19–23 px | tytuły kart i grup |
| `--fs-lead` | 18–21 px | lead pod tytułem |
| `--fs-body` | 17 px | treść, interlinia 1,7–1,75 |
| `--fs-small` | 15 px | przyciski, etykiety pól |
| `--fs-meta` | 13 px | okruszki, podpisy, kategorie |

Tracking tytułów od −0,018 em (h2/h3) do −0,032 em (display), nigdy poniżej −0,04 em.

## Odstępy

Siatka 4 px: `--s1` 4 · `--s2` 8 · `--s3` 12 · `--s4` 16 · `--s5` 24 · `--s6` 32 · `--s7` 48 · `--s8` 64. Sekcje: `--section-space` (64–128 px). Szerokość: `--shell` 77 rem, kolumna tekstu `--measure` 69 znaków.

## Linie

| Token | Kolor | Użycie |
|---|---|---|
| `--rule` | #1D2028 | podziały wewnątrz kart i list |
| `--rule-section` | #2C303A | podziały sekcji, ramki notatek |
| `--card-hover` | #3E4554 | obrys karty po najechaniu |
| `--strong-rule` | #7A8494 | obrysy pól formularza (kontrast ≥ 3:1) |

## Komponenty

- **Przycisk główny** (`.booking`): ivory na czerni, 48 px wysokości. Gdy prowadzi do innej strony, ma strzałkę, która przesuwa się o 3 px przy najechaniu. Przy wysyłce formularza strzałki nie ma.
- **Przycisk drugi** (`.button-secondary`): obrys ivory 55%, po najechaniu pełny.
- **Linki w tekście**: podkreślenie w 35% koloru, pełne przy najechaniu.
- **Karty usług i obszarów**: obrys `--rule`, po najechaniu `--card-hover`; strzałki w listach przesuwają się o 3 px.
- **Pola formularzy**: obrys `--strong-rule`, przy najechaniu mgła, przy fokusie ivory i ciemniejsze tło.
- **Pytania (FAQ)**: cienka linia, chevron obraca się przy otwarciu.
- **Stopka**: zdanie zamykające „Umów konsultację” z przyciskiem i telefonem, potem monogram, kolumny i informacja o pilnej pomocy.
- **Powierzchnie przeglądarki**: zaznaczenie tekstu w granacie, kursor i kontrolki w ivory, pasek przewijania w tonacji strony.

## Ruch (`app/motion.css`, `components/MotionReveal.tsx`)

| Gdzie | Co | Czas | Po co |
|---|---|---|---|
| Sekcje strony głównej | cienka linia nad sekcją rysuje się od lewej, treść pojawia się z 14 px | 1100 / 640 ms, raz | jedyny autorski moment: linia z wizytówki prowadzi przez stronę |
| Karty usług, obszarów pomocy, bazy wiedzy | pojawienie się jako lista, opóźnienie 0/70/140 ms | 640 ms, raz | lista czyta się jako całość |
| Przyciski | kolor 200 ms, nacisk `scale(.98)` 120 ms, strzałka +3 px | 120–200 ms | potwierdzenie działania |
| Karty i listy tematów | obrys jaśnieje, strzałka +3 px | 200 ms | pokazuje, co jest klikalne |
| Pola formularzy | obrys i tło przy najechaniu i fokusie | 200 ms | stan pola |
| Menu, podmenu, rozwijane listy, FAQ | krótkie wejście, obrót chevronu | 180–200 ms | ciągłość |
| Przejście między stronami | przenikanie (View Transitions, gdzie przeglądarka wspiera) | 180 ms | płynna nawigacja |

Zasady: tylko `transform` i `opacity`; treść jest widoczna bez JavaScriptu; ukrywane są wyłącznie elementy poniżej pierwszego ekranu (brak migania i przesunięć, CLS = 0); hero, artykuły i strony tematów nie mają animacji wejścia. Przy `prefers-reduced-motion: reduce` znika cały ruch przestrzenny i przejście stron; zostają zmiany koloru. Na ekranach dotykowych strzałki nie reagują na „hover”.

## Przebudowa 12.2026 (punkt odniesienia: Mira)

Kod: `app/redesign.css` (ładowany ostatni, nadpisuje starsze warstwy), `components/ScrollStage.tsx`, `lib/home-stage.ts`.

- **Kolory bez zmian** (granat zmierzchu `#1C2034` + krem `#F3ECE0`), dopracowane role: linie ciepłe (`--rule #33364A`, `--rule-section #434659`), tekst pomocniczy ciepły (`--muted #BAB3A7`, kontrast ok. 8:1), stopka głębsza (`--night-deep #15182A`).
- **Tytuły: Newsreader 450/550, treść: Hanken Grotesk** (18.12.2026, OFL, w `public/fonts/`, polskie znaki w osobnym małym pliku, `font-display:optional` + preload). Cormorant, Lato i Lora usunięte. W tytułach bez kursywy.
- **Skala:** display 50–116 px, h1 43–82 px, h2 34–56 px, h3 22–28 px, lead 18–21 px.
- **Mniej ramek:** nagłówek usługi, „Informacje przed wizytą”, notatki i powiązane materiały stoją na papierze z linią nad blokiem. Ramka tylko tam, gdzie coś się wybiera (oferta, kalendarz).
- **Pola formularzy:** krawędź `#6A6D80` (≥3:1 do tła), promień 10 px, fokus kremowy.

### Scena zdjęć sterowana przewijaniem (strona główna)

Mechanizm odtworzony z kodu Miry (`assets/main.js`, `assets/scene.js`): stała warstwa zdjęć, rozdziały tekstu wskazują kadr (`data-view`), pozycja przewijania wyznacza ciągły indeks kadru.

- Rozdział trzyma swój kadr od chwili, gdy jego góra mija 65% ekranu, do chwili, gdy jego dół mija 85% ekranu. Między rozdziałami następny kadr przenika poprzedni na odcinku pół ekranu przewijania (krzywa ease-in-out cubic).
- Indeks dąży do celu z bezwładnością 11% na klatkę (niezależnie od liczby klatek na sekundę); zatrzymanie w połowie zostawia oba kadry, przewijanie w górę działa symetrycznie.
- Kadr na ekranie powoli się przybliża (skala 1,04 → 1,09) i przesuwa o 1,5% w swoim kierunku. Tylko `opacity` i `transform`; pętla `requestAnimationFrame` działa tylko, gdy obraz się zmienia.
- Kolejne zdjęcia pobierają się 1,2 s po wczytaniu strony (pierwsze ma `fetchpriority="high"`).
- Telefon i tablet (< 64rem): jeden kadr nad tytułem, bez sceny. `prefers-reduced-motion`: bez przybliżania i przesuwania, przejście bez bezwładności.
- **Nowe zdjęcia** (np. gabinet): wpis w `stageViews` i numer w `HOME_VIEW` (`lib/home-stage.ts`). Tylko prawdziwe zdjęcia, bez ludzi poza właścicielem, bez stocku i AI.

## Porządki 30.12.2026: siatka, skala, akcent

Ta sekcja zastępuje wcześniejsze wartości w tym dokumencie.

- **Siatka 12 kolumn** od 64rem, odstęp `--col-gap`, jedna szerokość `--shell` na wszystkich stronach (koniec `app/redesign.css`). Tytuł 5 kolumn, treść 6, panel boczny 4 (kolumny 9–12). Oferta 4 + 8. Przycisk w nagłówku kończy się na prawej krawędzi siatki.
- **Skala pisma** (komputer 1440 px): 14 `--fs-meta` · 16 `--fs-small` · 18 `--fs-body` · 21 `--fs-lead` · 23 `--fs-h3` · 32 `--fs-title` · 43 `--fs-h2` · 63 `--fs-h1` · 80 `--fs-display`. Nowy tekst bierze token, nie własną liczbę. Wyjątki: znak firmowy i drobne napisy w siatce kalendarza.
- **Jeden akcent:** stalowy błękit `#88A1BB` (`--accent` = `--mist` = `--pine`) dla linków, etykiet, ikon i strzałek; na kremowym tle jego ciemna wersja `#2E4A68`. Krem to kolor tytułów i przycisku głównego, nie akcent.
- **Hierarchia:** „Umów konsultację” nad stopką ma rozmiar h2, zawsze mniejszy od tytułu strony.
- **Mikrointerakcje:** strzałka na kafelkach form pomocy, podkreślenie tytułów na blogu i w cenniku, płynnie rozwijane pytania (240 ms). Bez efektów przy przewijaniu.
- **Wejście:** tylko góra strony głównej, raz przy otwarciu, elementy po kolei co 60–80 ms (`hero-enter` w `app/motion.css`). Bez WebGL i bez ruchu przy przewijaniu.
