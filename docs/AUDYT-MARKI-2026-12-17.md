# Audyt marki i spójności wyglądu (2026-12-17)

Narzędzia: dembrandt 0.48.0 (odczyt tokenów z wyrenderowanej strony), Hallmark `sloplint` (statycznie, bez renderu), logo-design `svg_audit.py` + arkusz testowy logo.
Zakres: lokalny build `main` po PR #154 i #156, strony `/`, `/o-mnie/`, `/rezerwacja/`, `/cennik/` (1440 px). Niczego w wyglądzie nie zmieniono.

## Co jest dobrze

- Kontrast WCAG AA: 0 błędów na 4 stronach (najsłabsza para tekstu ok. 9:1).
- 2 kroje (Cormorant Garamond + Lato), 10 kolorów w użyciu, wszystkie z palety granat + krem.
- Jedna krzywa ruchu (`cubic-bezier(0.16, 1, 0.3, 1)`), bez gradientów.
- Monogram GP: jeden kolor, 7 węzłów, kwadrat, czytelny od 32 px. Favicon ma już grubszą kreskę (osobna wersja na małe rozmiary).

## Do poprawy (od najważniejszego)

| # | Problem | Gdzie | Poprawka | Czas |
|---|---|---|---|---|
| 1 | Kalendarz rezerwacji ma stare niebieskie kolory spoza palety (#132443, #1A3058, #22406E, #22345A, #3A5384, #6D7C98) | `app/editorial.css:457` (`.calendar-date-cell`) | zamienić na tokeny `--night-deep`, `--night-raised`, `--rule` | ok. 20 min |
| 2 | 39 kombinacji rozmiar/grubość tekstu, wiele prawie takich samych (13,28 / 13,44 / 13,6 / 14 / 14,4 px; 23,2 / 24 / 24,8 px; grubość 650 obok 600 i 700) | 5 warstw CSS: `globals`, `editorial`, `design-system`, `redesign`, `motion` | sprowadzić do skali `--fs-*` i 3 grubości (400/600/700) | ok. 1,5 h |
| 3 | 7 różnych zaokrągleń (2, 6,4, 8, 10, 14, 16, 999 px), system mówi „2 px + pigułki” | np. `app/redesign.css:63` (14px), `:198` (10px), `app/design-system.css:356,362` (16px), `app/globals.css:228` (.4rem) | wybrać 3 wartości: 2 px, 12 px (pola, panele), 999 px | ok. 30 min |
| 4 | Zostały cienie mimo zasady „bez cieni” | `app/editorial.css:35,71`, `app/globals.css:72,130` | zastąpić obramowaniem `--rule` | ok. 15 min |
| 5 | Mylące nazwy tokenów (`--paper` i `--surface` są ciemne, `--ink` jest jasny, `--pine` to szaroniebieski) | `:root` w CSS | aliasy z nazwami ról (`--bg`, `--text`, `--accent`), stare stopniowo usunąć | ok. 1 h |
| 6 | Brak `overflow-x: clip` na `html` i `body` (zabezpieczenie przed poziomym przewijaniem na telefonie) | `app/redesign.css` | 1 linia | 2 min |
| 7 | Etykiety przycisków rezerwacji łączone kropką („50 min · 200 zł”) | strona główna, wybór usługi | cena w drugiej linii | ok. 10 min |

## Uwagi Hallmark, których NIE ruszamy bez decyzji

- Kursywa jednego słowa w nagłówkach („Psycholog *we Wrocławiu*”, „W czym mogę *pomóc?*”). Hallmark uważa to za typowy znak stron z AI. To jednak świadomy wybór z kierunku Mira (2026-12-10). Decyzja należy do właściciela.
- Hallmark zgłasza półpauzy „–”. W polszczyźnie zakresy (10:00–14:00, wtorek–czwartek) zapisuje się właśnie półpauzą, więc to fałszywy alarm.
- Zgłoszenie „brak :focus-visible” to fałszywy alarm (style są w zewnętrznym CSS, 15 reguł).

## Logo (logo-design, tryb krytyki)

| Kryterium | Ocena 1–5 | Uzasadnienie |
|---|---|---|
| Pomysł | 4 | G i P dzielą jedną belkę: jedna myśl, łatwa do opisania |
| Prostota | 4 | 2 ścieżki, 7 węzłów |
| Wyróżnienie | 3 | monogram z linii jest częsty u terapeutów; wspólna belka to element własny |
| Rzemiosło | 3 | kreska 2,5/48 przy 16–24 px robi się szara; znak siedzi minimalnie nisko (margines górny 4, dolny 3) |
| Wszechstronność | 4 | działa w 1 kolorze, w negatywie, w kółku awatara |

Najważniejsze 3 zmiany (tylko po zgodzie właściciela):

1. Zasada: poniżej 32 px używać tylko wersji z grubszą kreską (jak favicon). Nagłówek ma stałe 48 px, więc tam zmiana niepotrzebna.
2. Master do druku z kreską zamienioną na kontur (wypełnione kształty), żeby skalował się przewidywalnie.
3. Podnieść znak o ok. 0,5 jednostki (środek optyczny lekko nad geometrycznym).

Arkusz testowy logo: `skille-claude/hallmark-logo-2026-12-17/logo-arkusz-testowy.png` w plikach projektu.
