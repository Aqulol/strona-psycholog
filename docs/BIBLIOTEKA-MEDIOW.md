# Biblioteka mediów – audyt i zasady (grudzień 2026)

Zasada nadrzędna: **żadnych realistycznych ludzi** poza prawdziwymi zdjęciami właściciela. Bez twarzy, portretów, fikcyjnych psychologów i pacjentów, scen konsultacji, zdjęć stockowych. Motyw człowieka tylko jako abstrakcja (line-art, geometria, symbol). Każdy obraz ma przypisaną funkcję i jedno miejsce na stronie.

Kopie zapasowe oryginałów przed zmianami (42 pliki z `public/`):
- `D:\Strona\media-oryginaly_2026-12-10.zip`
- pliki projektu: `biblioteka-mediow/media-oryginaly_2026-12-10.zip`
- historia gita (każdy usunięty plik da się przywrócić).

## 1. Audyt zasobów

| Zasób | Gdzie | Ocena | Decyzja |
|---|---|---|---|
| `images/portret2.webp` (1280×855, 67 KB) + `responsive/portret-hero-*` (96–855 px, 2,6–57 KB) | Hero strony głównej (LCP), miniatura w panelu rezerwacji, schema `Person`/`LocalBusiness` | Prawdziwe zdjęcie, dobra jakość, srcset + `fetchpriority=high`, wymiary podane | **Zostaje** |
| `images/portret.webp` (1280×1280, 60 KB) + `responsive/portret-*` | Nagłówek „O mnie” | Inne, prawdziwe zdjęcie (plener), nie duplikat portret2 | **Zostaje** |
| `responsive/portret2-*` | Tylko srcset w kodzie pomocniczym | Generowane skryptem, nie są ciężkie | Zostaje |
| `logo.png` (1434×258, **237 KB**) | `logo` w danych strukturalnych | Stare logo w zieleni, sprzed identyfikacji z wizytówki; 60× za ciężkie | **Zastąpione** monogramem GP z wizytówki: 512×512, ivory na czerni, 3,6 KB |
| `logo.webp` + `responsive/logo-160…780.webp` (6 plików) | Nigdzie | Stare logo, nieużywane | **Usunięte** |
| `components/OfficeGallery.tsx` | Nigdzie | Galeria gabinetu wskazująca na zdjęcia, których nie ma w repo | **Usunięta** (martwy kod) |
| `scripts/gen-favicons.cjs` | — | Tnie favicon ze starego logo; favicony są już z monogramu | **Usunięty** |
| `og-image.png` (1200×630, 41 KB) + `og-image.svg` (źródło) | Podgląd w mediach społecznościowych, wszystkie strony | Monogram na czerni, zgodny z wizytówką | **Zostaje** |
| `favicon.svg/32/192/512`, `apple-touch-icon.png` | Ikony przeglądarki | Monogram na siatce, lekkie | **Zostają** |
| `images/profiles/*` (Booksy, ZnanyLekarz, Psycheo, TwojPsycholog, FB, IG, Mapy) | Lista profili zawodowych, linki do map | Logotypy serwisów: tu uzasadnione (rozpoznawalność), małe pliki, `alt=""` bo obok jest nazwa | **Zostają**. Kolorowe znaki serwisów to jedyne kolory spoza palety; ewentualne wyciszenie należy do wątku systemu ikon |
| Logo Zaufany Psycholog | Lista profili | Ładowane z cudzego serwera (hotlink, wpis w CSP) | **Do zrobienia**: pobrać lokalnie jako 32×32 (z tej sesji serwer jest niedostępny) |

Nie znaleziono: zdjęć stockowych, grafik z AI, obrazów o złych proporcjach (wszystkie mają `width`/`height`), obrazów w niskiej rozdzielczości.

**AVIF**: nie wprowadzony. Jedyne źródła zdjęć to już skompresowane WebP (brak oryginalnych JPG na dysku), więc ponowne kodowanie do AVIF obniżyłoby jakość twarzy na zdjęciu przy zysku kilkunastu KB. Jeśli pojawi się oryginał z aparatu: `HERO_PORTRAIT_SOURCE=plik.jpg sh scripts/resize-site-images.sh`, wtedy warto dodać też AVIF.

## 2. Ilustracje redakcyjne (nowe)

Autorski zestaw line-art, generowany kodem (`scripts/generate-illustrations.py`), więc powtarzalny i edytowalny. Format SVG: ostre na każdym ekranie, 1–16 KB, `loading="lazy"`, wymiary podane (bez przesunięć układu). Kadr 2:1, tło przezroczyste.

Styl: jedna kreska ivory 1,5 px (lekko drżąca, jak pióro), linie pomocnicze w stalowej mgle, **jedna** plama granatu na ilustrację jako akcent znaczenia. Bez gradientów, cieni, postaci.

| Plik | Strona | Metafora |
|---|---|---|
| `relacja.svg` | Strona główna, „Jak pracuję?” | Dwa otwarte okręgi; ich część wspólna to przestrzeń relacji |
| `wzorzec.svg` | Psychoterapia psychodynamiczna | Powtarzające się pętle; przy ostatniej linia zmienia kierunek |
| `przeniesienie.svg` | Terapia TFP | Kształt rzutowany na płaszczyznę wraca powiększony i zmieniony |
| `granice.svg` | Psychoterapia dorosłych | Linia z przerwą, przez którą biegnie nić między dwiema formami |
| `tozsamosc.svg` | Psychoterapia młodzieży | Fragmenty składają się w spójną formę |
| `odleglosc.svg` | Psychoterapia online | Dwa odległe okna połączone jedną linią |
| `porzadek.svg` | Konsultacje psychologiczne | Rozrzucone kreski układają się w równe linie |
| `prog.svg` | Kontakt | Uchylone drzwi i smuga światła: pierwszy krok |

Wstawianie: `<EditorialFigure name="…"/>` (`components/EditorialFigure.tsx`), teksty alternatywne w `lib/illustrations.ts`, styl w `app/illustrations.css`. Strony usługowe dostają ilustrację automatycznie, jeśli ich klucz jest w `lib/illustrations.ts`.

## 3. Czego brakuje (do zrobienia przez właściciela)

| Grafika | Funkcja | Format i rozmiar | Miejsce |
|---|---|---|---|
| 3–4 zdjęcia **prawdziwego** gabinetu bez ludzi: wnętrze w naturalnym świetle, detal (faktura, roślina, lampa), wejście do oficyny | Pacjent wie, dokąd idzie; obniża lęk przed pierwszą wizytą | Pion 3:4, oryginał min. 2400 px, eksport WebP 1280 px + srcset 320–960 | Strona „Gabinet” |
| Zdjęcie wejścia / bramy od ulicy | Wskazówka dojazdu | 4:3, 1600 px | „Gabinet”, sekcja „Jak trafić” |
| Oryginał portretu (JPG z aparatu) | Lepsza jakość hero, możliwy AVIF | — | Hero |

Zdjęć nie generuję: fotografia „gabinetu” wygenerowana przez AI udawałaby rzeczywistość, której pacjent potem nie zobaczy.

## 4. Struktura i nazewnictwo

```
public/
  logo.png, og-image.png(+.svg), favicon*   – znak marki
  images/
    portret.webp, portret2.webp             – oryginały 1280 px (WebP q≈80)
    responsive/<nazwa>-<szerokość>.webp     – warianty srcset (skrypt)
    ilustracje/<metafora>.svg               – ilustracje redakcyjne
    profiles/<serwis>.(svg|png)             – logotypy profili zewnętrznych
    gabinet/<miejsce>-<detal>.webp          – (przyszłe) zdjęcia gabinetu
```

- Nazwy: małe litery, polskie słowa bez znaków diakrytycznych, myślniki, bez dat i numerów wersji (`gabinet-wnetrze.webp`, nie `IMG_2041-final2.webp`).
- Zdjęcia: WebP, oryginał 1280 px, warianty 320/480/640/800/960, zawsze `width`/`height`, `loading="lazy"` poza pierwszym ekranem, `fetchpriority="high"` tylko dla obrazu LCP.
- Grafiki liniowe i znaki: SVG.
- Limit: zdjęcie w treści ≤ 80 KB w największym wariancie, ilustracja ≤ 20 KB.

## 5. Zasady alt textów

- Zdjęcie właściciela: „Portret Grzegorza Plebaniaka”. Bez słów kluczowych typu „psycholog Wrocław”.
- Ilustracja: „Ilustracja: [co widać]. Symbol [czego].” Jedno, dwa zdania.
- Zdjęcie gabinetu: co i gdzie, np. „Fotel i lampa w gabinecie przy ul. Krasińskiego”.
- Ikona obok tekstu, który mówi to samo (profile, mapa): `alt=""`.
- Miniatura obok imienia i nazwiska: `alt=""` (informacja jest już w tekście).
