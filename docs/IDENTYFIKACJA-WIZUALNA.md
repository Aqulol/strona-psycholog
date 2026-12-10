# Identyfikacja wizualna – strona spójna z wizytówką (grudzień 2026)

Źródło: dwie wersje wizytówki (czarna z białym monogramem GP, kremowa z granatowym monogramem i grafitowym tekstem w kroju Lato). Kolory zostały pobrane bezpośrednio z pikseli plików wizytówki, nie dobrane „na oko”.

Kierunek: **Luxury Editorial**. Szeryfowe nagłówki (Lora), treść w Lato jak na karcie, granat jako jedyny kolor marki, czerń z ivory w stopce (odpowiednik czarnej wizytówki), cienka linia w stalowej mgle jako ornament. Ruch tylko subtelny (krótkie przejścia koloru, łagodne wejście treści, `prefers-reduced-motion` wyłącza animacje).

## 0. Aktualnie: ciemny motyw (od 10.12.2026, na prośbę właściciela)

Strona korzysta z ciemnego motywu opartego na **czarnej wizytówce**: tło w czerni, tekst i monogram w ivory, granat jako tło wyróżnionych paneli, stalowa mgła jako ornament i kolor opisów. Paleta bazowa poniżej się nie zmienia; zmieniły się tylko role w `:root` (`app/editorial.css`).

| Rola | Token | HEX |
|---|---|---|
| Tło strony | `--night-page` | `#06070C` |
| Karty | `--night-raised` | `#10131A` |
| Pasy sekcji | `--night-band` | `#0B0D13` |
| Panele wyróżnione | `--navy-panel` | `#0B1A33` |
| Nagłówki, przyciski | `--ivory` | `#FFFAF4` |
| Tekst treści | `--ivory-soft` | `#E8E3DC` |
| Linki, etykiety | `--steel-light` | `#B9C8DC` |
| Opisy | `--mist-muted` | `#A9B1BC` |
| Linie | `--hairline` | `#23262F` |
| Obrys kontrolek | `--control-rule` | `#7A8494` |
| Pola formularzy | `--field` | `#151922` |

Kontrast WCAG 2.2 (wszystko co najmniej AA, tekst AAA):

| Para | Kolory | Kontrast |
|---|---|---|
| Tekst treści na tle strony | #E8E3DC / #06070C | 15.77:1 |
| Nagłówki na tle strony | #FFFAF4 / #06070C | 19.39:1 |
| Linki i etykiety na tle strony | #B9C8DC / #06070C | 11.84:1 |
| Opisy na tle strony | #A9B1BC / #06070C | 9.30:1 |
| Tekst na karcie | #E8E3DC / #10131A | 14.56:1 |
| Opisy na karcie | #A9B1BC / #10131A | 8.59:1 |
| Tekst na panelu granatowym | #E8E3DC / #0B1A33 | 13.60:1 |
| Linki na panelu granatowym | #B9C8DC / #0B1A33 | 10.22:1 |
| Przycisk: czerń na ivory | #04050B / #FFFAF4 | 19.61:1 |
| Przycisk hover: czerń na mgle jasnej | #04050B / #C9D1DB | 13.21:1 |
| Obrys pól na tle / na polu | #7A8494 / #06070C, #151922 | 5.32:1, 4.65:1 |
| Fokus (obrys ivory) | #FFFAF4 / #06070C | 19.39:1 |

**Monogram** jest narysowany na siatce 48 px (grubość linii 4 px, pion, belka i podstawa na pełnych pikselach), więc w nagłówku i stopce (48 px) ma ostre krawędzie także na ekranach bez skalowania. Favicon 32 px ma osobną wersję na siatce 24 px; dodatkowo `favicon.svg`.

Sekcje 1–2 poniżej opisują paletę bazową i pierwszą, jasną wersję.

## 1. Paleta

### Kolory bazowe (z wizytówki)

| Nazwa | Token | HEX | RGB | Skąd | Zastosowanie |
|---|---|---|---|---|---|
| Granat | `--navy` | `#01285A` | 1, 40, 90 | monogram GP, wizytówka jasna | nagłówki, przyciski, sygnet, fokus |
| Grafit | `--graphite` | `#2E2B2C` | 46, 43, 44 | nazwisko i dane na wizytówce jasnej | tekst podstawowy |
| Krem | `--cream` | `#FDF9F3` | 253, 249, 243 | tło wizytówki jasnej | tło strony |
| Ivory | `--ivory` | `#FFFAF4` | 255, 250, 244 | monogram na wizytówce czarnej | tekst i sygnet na ciemnym tle |
| Czerń nocy | `--night` | `#04050B` | 4, 5, 11 | tło wizytówki czarnej | stopka, obraz OG |
| Stalowa mgła | `--mist` | `#9CAAB6` | 156, 170, 182 | linia pod specjalizacją | wyłącznie ornament (linie, akcenty) |

### Kolory pochodne (wyliczone z bazowych)

| Nazwa | Token | HEX | RGB | Zastosowanie |
|---|---|---|---|---|
| Granat jasny | `--navy-soft` | `#1D4677` | 29, 70, 119 | linki, etykiety, hover przycisku |
| Błękit mgły | `--tint` | `#E8ECF2` | 232, 236, 242 | tła wyróżnionych sekcji i kart (dawny zielony „sage”) |
| Kamień | `--stone` | `#F3EEE6` | 243, 238, 230 | ciepłe pasy sekcji (dawny „sand”) |
| Grafit jasny | `--graphite-soft` | `#5A5658` | 90, 86, 88 | opisy, podpisy, treści drugorzędne |
| Mgła jasna | `--mist-light` | `#C9D1DB` | 201, 209, 219 | etykiety w stopce na czerni |
| Linia | `--hairline` | `#E4E0D8` | 228, 224, 216 | cienkie podziały (dekoracyjne) |
| Obrys kontrolek | `--control-rule` | `#7D8796` | 125, 135, 150 | ramki pól formularzy i przycisków drugorzędnych |
| Powierzchnia | `--surface` | `#FFFDFA` | 255, 253, 250 | karty na kremowym tle |

Złoty akcent z poprzedniej wersji strony został usunięty: na wizytówce go nie ma.

## 2. Kontrast WCAG 2.2

| Para | Kolory | Kontrast | Wynik |
|---|---|---|---|
| Grafit na kremie (tekst) | #2E2B2C / #FDF9F3 | 13.36:1 | AAA |
| Granat na kremie (nagłówki, linki) | #01285A / #FDF9F3 | 13.78:1 | AAA |
| Granat jasny na kremie (linki, etykiety) | #1D4677 / #FDF9F3 | 9.12:1 | AAA |
| Grafit jasny na kremie (opisy) | #5A5658 / #FDF9F3 | 6.89:1 | AA (AAA dla dużego tekstu) |
| Biały na granacie (przycisk) | #FFFFFF / #01285A | 14.46:1 | AAA |
| Biały na granacie jasnym (hover) | #FFFFFF / #1D4677 | 9.57:1 | AAA |
| Ivory na czerni (stopka) | #FFFAF4 / #04050B | 19.61:1 | AAA |
| Mgła jasna na czerni (etykiety stopki) | #C9D1DB / #04050B | 13.21:1 | AAA |
| Granat na błękicie mgły | #01285A / #E8ECF2 | 12.19:1 | AAA |
| Grafit na błękicie mgły | #2E2B2C / #E8ECF2 | 11.82:1 | AAA |
| Granat na kamieniu | #01285A / #F3EEE6 | 12.52:1 | AAA |
| Grafit jasny na kamieniu | #5A5658 / #F3EEE6 | 6.26:1 | AA |
| Obrys pól formularza | #7D8796 / #FDF9F3 | 3.47:1 | spełnia 3:1 dla elementów UI |
| Stalowa mgła na kremie | #9CAAB6 / #FDF9F3 | 2.27:1 | tylko ornament, nigdy tekst |
| Fokus (obrys granatowy) | #01285A / #FFFDFA | 14.24:1 | spełnia 3:1 |

Weryfikacja: axe-core (WCAG 2.0/2.1/2.2 A i AA) na 13 stronach w widoku 1440 px i 390 px: 0 naruszeń kontrastu. Lighthouse lokalnie (mobile, throttling): dostępność 100, SEO 100, best practices 100, wydajność 96 (przed zmianą 97, w granicach szumu pomiaru). CLS 0.

## 3. Typografia

| Rola | Krój | Uwagi |
|---|---|---|
| Nagłówki | Lora (szeryf), waga 400–450 | lekki, „redakcyjny” charakter; zastępuje cięższe nagłówki |
| Treść, interfejs | Lato 400 i 700 | ten sam krój co na wizytówce; zastępuje Inter |
| Sygnet | Lato 700, wersaliki, rozstrzelenie 0,16 em | jedyne miejsce z rozstrzeleniem, jak „GRZEGORZ PLEBANIAK” na karcie |

Fonty są hostowane lokalnie (`public/fonts`), `font-display: optional`, więc nie powodują przesunięć układu. Lato (4 pliki, ok. 57 KB) jest lżejsze niż usunięty Inter.

## 4. Tokeny w kodzie

Jedno źródło prawdy: `:root` na początku `app/editorial.css`. Komponenty używają ról (`--paper`, `--surface`, `--deep`, `--pine`, `--sage`, `--sand`, `--ink`, `--muted`, `--rule`, `--strong-rule`, `--focus`), które wskazują na paletę bazową. Zmiana koloru marki = zmiana jednej linii.

W Tailwind (`app/globals.css`, `@theme`) dostępne są klasy `text-navy`, `bg-navy`, `text-ink`, `bg-paper`, `border-mist`, `bg-pale`.

Pozostałe tokeny: promienie `--edge` 4 px i `--edge-card` 6 px (prawie proste kanty jak na karcie), ruch `--motion` 180 ms i `--motion-slow` 420 ms z łagodnym wyhamowaniem.

## 5. Sygnet i pliki marki

- Monogram GP odrysowany z wizytówki jako SVG (jedna linia o stałej grubości): `components/BrandMark.tsx`. Kolor dziedziczy z tekstu, więc ten sam plik działa w granacie (nagłówek) i w ivory (stopka).
- Nagłówek: monogram + „GRZEGORZ PLEBANIAK” + „Psycholog · Wrocław”. Na telefonie nazwisko w dwóch liniach, bez roli.
- Favicony i ikona aplikacji: granatowy monogram na kremie.
- Obraz udostępniania (OG): czarne tło, monogram i nazwisko w ivory, linia w stalowej mgle – odpowiednik czarnej wizytówki.

## 6. Spójność z fizyczną wizytówką – do decyzji

1. **Tytuł zawodowy.** Wizytówka czarna mówi „Psycholog | Psychoterapeuta”, strona mówi „Psychoterapeuta (w trakcie szkolenia)”. Strony nie zmieniałem. Przy dodruku warto ujednolicić wizytówkę do zapisu ze strony (np. „Psycholog | Psychoterapia psychodynamiczna”).
2. **Kod QR** na wizytówce jasnej: przy dodruku warto kierować go na `https://psychologplebaniak.pl/rezerwacja/` (z parametrem UTM, np. `?utm_source=wizytowka`), żeby mierzyć wejścia z karty.
3. **Linia pod specjalizacją** na karcie jest gradientem szarości i błękitu; w druku lepsza jest jednolita linia `#9CAAB6` (Pantone zbliżony: 7543 C) – ta sama co na stronie.
4. Kolory do drukarni (przybliżenia, do potwierdzenia na próbniku): granat `#01285A` ≈ Pantone 2758 C / CMYK 100 80 25 25; grafit `#2E2B2C` ≈ CMYK 0 5 0 90; krem papieru – papier naturalny/kremowy zamiast druku tła.

## 7. Zrzuty przed / po

Katalog `docs/identyfikacja/`: przed/po dla ciemnego motywu (strona główna desktop, telefon i całość, oferta, psychoterapia na telefonie) oraz zbliżenie logo.
