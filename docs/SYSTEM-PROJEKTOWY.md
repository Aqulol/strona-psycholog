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
