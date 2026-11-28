# Strona główna gabinetu — raport przed publikacją

Punkt odniesienia: `2bb28f74d03cfe71fd98767ddd9347c0744cb77c`, zbudowany przed zmianami. Bez wdrożenia na Firebase. Publicznie dostępna strona referencyjna pokazała krótką drogę od przedstawienia specjalisty przez opis sposobu pracy do kontaktu. Zastosowano tę zasadę hierarchii, bez kopiowania tekstu, wyglądu, kodu ani deklaracji kwalifikacji. Historyczne raporty `booksy-ux`, `strona-glowna`, `oferta-glowna`, `redesign` oraz zrzuty `menu-qa` posłużyły do zachowania portretu, bezpośredniej rezerwacji, dostępności rozwijanych menu oraz dotychczasowych proporcji i typografii poza stroną główną.

## Projekt i przeniesienie ekspozycji

Strona główna ma sześć sekcji: przedstawienie, obszary pomocy, podejście, biogram, pierwsze spotkanie, gabinet i kontakt. Największym elementem jest imię i nazwisko; obok są zawód, lokalizacja i istniejący portret. Na telefonie zdjęcie jest przed dłuższym tekstem, a przycisk rezerwacji zaraz po zdjęciu (drugi dostępny już w nagłówku). Na komputerze tekst i portret są obok siebie. Sekcje rozdzielają delikatne linie; beż wyróżnia pierwsze spotkanie. Zostały pierwotne fonty, logo i paleta. Na końcu jest jedno zdjęcie gabinetu, nie galeria ani mapa.

| Wyłączone na homepage | Gdzie pozostały informacje |
|---|---|
| Trust band, kwalifikacje w kafelkach, publikacja i sześć profili | Naturalny biogram na homepage; szczegóły i `#publikacje` na `/o-mnie/`; sześć profili także na `/kontakt/` i w `Person.sameAs`. |
| Osobna oferta i `HomeServiceCards` | `/oferta/` zachowuje grupy konsultacji, diagnozy, psychoedukacji, terapii i tryb online. Doprecyzowano zakres standardowej konsultacji w ofercie; szczegółowe opisy i ceny były już na stronach usługowych i w cenniku. Komponent zachowano. |
| Osiem kategorii, 24 linki szczegółowe | `/kiedy-zglosic-sie-na-terapie/`, istniejące strony szczegółowe, artykuł ADHD i strona psychoedukacji ADHD. Rejestru `home-content.ts` nie zmieniono. |
| Kroki współpracy, osobna sekcja grup odbiorców, FAQ homepage | Strony konsultacji, dorosłych, młodzieży i informacje dla pacjentów zachowują przebieg konsultacji, udział rodziców i zasady współpracy. `/faq/` uzupełniono o przebieg pierwszej rozmowy, brak skierowania lub wcześniejszej diagnozy i brak zobowiązania do terapii. |
| `BookingAndContact`, mapa/galeria, rozbudowany kontakt | Formularz i karta Booksy nadal na `/kontakt/`; pełna galeria i dojazd na `/gabinet-wroclaw/`. Na homepage klikalny telefon, e-mail i bezpośrednie linki do rezerwacji. |
| Siatka wiedzy, zapowiedzi artykułów i ich czasy czytania | `/baza-wiedzy/`, `/blog/`, słownik i informacje dla pacjentów przez menu oraz stopkę. Czasy czytania pozostają na blogu i właściwych podstronach. |

Menu ma sześć pozycji, wyszukiwarkę i osobną rezerwację. Oferta i Baza wiedzy mają link niezależny od strzałki. W Ofercie znajdują się Psycholog, diagnostyka i psychoedukacja oraz Psychoterapia z dostępem do grup wiekowych i spotkań online. Linki do treści informacyjnych są oznaczone. Na szerokim ekranie nagłówek jest jednorzędowy; przy 1152 px jest dwurzędowy, a poniżej działa natywne menu mobilne. Stopka zachowuje dane, pomoc kryzysową, politykę i ustawienia prywatności, z bezpośrednim dostępem również do oferty, bloga i informacji dla pacjentów. Nie zmieniano cen, reguł, hostingu, formularza, Resend, CSP ani analityki.

## Wysokość i zrzuty

Pomiar w Chromium po załadowaniu fontów, z nagłówkiem i stopką, viewport 844 px wysokości dla telefonów i 900 px dla pozostałych. W bazie przy 1152 px wykryto 14 px poziomego przepełnienia; w nowej wersji nie wystąpiło na żadnej badanej szerokości.

| Szerokość w px | Przed | Po | Redukcja |
|---:|---:|---:|---:|
| 320 | 13599 | 5097 | 62.5% |
| 375 | 12061 | 4728 | 60.8% |
| 390 | 11870 | 4551 | 61.7% |
| 430 | 11345 | 4403 | 61.2% |
| 768 | 8098 | 3463 | 57.2% |
| 1024 | 7160 | 2996 | 58.2% |
| 1152 | 7150 | 3003 | 58.0% |
| 1440 | 7293 | 3259 | 55.3% |
| 1920 | 7366 | 3296 | 55.3% |

| Widok | Desktop | Telefon |
|---|---|---|
| Przed, cały | [1440](przed-1440-full.jpg) | [390](przed-390-full.jpg) |
| Przed, pierwszy ekran | [1440](przed-1440-hero.jpg) | [390](przed-390-hero.jpg) |
| Po, cały | [1440](po-1440-full.jpg) | [390](po-390-full.jpg) |
| Po, pierwszy ekran | [1440](po-1440-hero.jpg) | [390](po-390-hero.jpg) |
| Menu Oferta | [1440](po-1440-menu.jpg) | [390](po-390-menu.jpg) |

Dodatkowo: [psychoterapia psychodynamiczna](usluga.jpg), [artykuł o samotności](artykul.jpg), pomiary [przed](przed.json) i [po](po.json). Obejrzano kompozycję pierwszego i pełnego widoku, podmenu oraz dwie podstrony; po pierwszym odczycie przesunięto mobilne CTA przed akapity, aby cały przycisk mieścił się w pierwszym widoku także przy 320–390 px. Brak katalogu i siatki kart w głównej treści. Wizualnie zdjęcie pozostaje naturalne, a podstrony zachowują istniejące układy redakcyjne.

## SEO i wydajność

- Pełna lista: [sitemap przed](sitemap-przed.xml), [sitemap po](sitemap-po.xml). Odczyt głębokości, relacji, metadanych, nagłówków i JSON-LD dla każdej trasy: [snapshot przed](seo-przed.json.gz), [snapshot po](seo-po.json.gz). Nadal **198 identycznych URL, 0 osieroconych, 0 nieosiągalnych, maksymalna głębokość 2**. Wszystkie 13 wskazanych kluczowych tras: głębokość 1 przed i po, 197 innych stron z odnośnikiem do każdej z nich (liczone z nawigacją). Homepage: 62 → 35 różnych celów w ramach sitemap. Całość: 7 982 → 7 955 unikatowych skierowanych par źródło–cel. Część artykułów i tematów ma teraz o jedno kliknięcie więcej z home; dostęp jest przez odpowiednie katalogi i linki kontekstowe. Nie zakładamy niezmienności pozycji w Google.
- Canonicale, title i H1 poza homepage, metadane pozostałych tras, globalne encje i `sameAs`, robots, pliki weryfikacyjne i **229 przekierowań** zachowano. `firebase.json` bez zmian (blob `9701c6dab96fcd34e58668a5e69407963e62b5ee`, pełna konfiguracja także w bazowym commicie). Na home H1 zmieniono na „Grzegorz Plebaniak”; title zachowano. Opis oraz nazwa i opis `WebPage` podkreślają osobę, sposób pracy i lokalizację zamiast listy usług. Zachowano canonical, metadane Open Graph i Twitter z aktualnym opisem; usunięto FAQPage tylko z home, rozszerzono FAQPage właściwej podstrony.
- `lastmod:record`: indywidualne odciski `/`, `/oferta/`, `/faq/`. Pierwsze dwa wpisy miały już datę 2026-11-26 i zachowały ją; FAQ dostało nową udokumentowaną datę, **21 → 22** daty w sitemap. Żadnej masowej zmiany, daty artykułów identyczne.
- Lokalny gzip homepage: HTML 25 017 → 9 245 B, jeden współdzielony CSS 13 210 → 13 079 B; razem 38 227 → 22 324 B. Responsywny istniejący portret z `fetchPriority=high`, wymiary w HTML, fotografię gabinetu ładuje się leniwie. Nie mierzono produkcyjnych Core Web Vitals.

## Walidacja i pliki

Przeszły `npm ci`, `npm run build` oraz `check:export`, `check:sitemap`, `check:links`, `check:indexability`, `check:redirects`, `check:lastmod`, `check:content`, `check:conversions` (6/6), porównanie eksportów i skrypt diagnostyki/bloga. Lokalna kontrola HTTP: 198 × 200, 229 przekierowań, przykładowe 404 i poprawne MIME dla sitemap/robots.

- **Kod:** `app/page.tsx`, `app/{editorial,globals}.css`, `app/oferta/page.tsx`, `components/{Site,MainNavigation,MobileNavigation}.tsx`, `lib/{site,navigation,responsive-images}.ts`, `content/lastmod.json`.
- **Oczekiwania regresji:** `check-export.mjs` testuje sześć sekcji, brak oferty/katalogów/formularza/FAQPage na home, wymagany komunikat, dwa linki Booksy, dostępność diagnostyki, profili i bazy wiedzy na odpowiednich trasach. Zostają dotychczasowe kontrole schema, cen, metadanych, obrazów i limitu HTML/CSS. `check-design-export.py` porównuje oba eksporty, dopuszczając wyłącznie opisane wyjątki w metadanych/schema/lastmod, i zapisuje audyt grafu. `check-homepage-browser.mjs` mierzy układ i sprawdza nawigację, wyszukiwanie, fokus, Escape i kliknięcie poza menu na dziewięciu szerokościach. `check-design-browser.cjs` dodaje 1152 px do macierzy. `check-conversions-browser.mjs` i `check-typography-controls.cjs` wybierają nowe menu Oferta. `check-link-styles.cjs` sprawdza nowy link na homepage i istniejący link do polityki Booksy. `check-stage2-browser.cjs` odchodzi od historycznych oczekiwań iframe i lokalnej wyszukiwarki słownika: sprawdza bezpośrednie przejście Booksy bez referrera, formularz na kontakcie, indeks słownika, galerię i ścieżkę kryzysową. Audyt braku GA pozostał bez zmian.
- **Ograniczenia:** testy lokalne Chromium w zadanych szerokościach, nie fizyczne urządzenia, nie pełny ręczny audyt dostępności i nie dane użytkowników. Test kliku Booksy przechwytuje nawigację; bez rezerwacji i bez oceny dostępności terminów. Formularz pozostaje w eksporcie, bez wysyłki do Resend/Gmail. Nie testowano publikacji produkcyjnej ani wpływu na wyniki wyszukiwania.

**Wynik Playwright:** wszystkie przebiegi końcowe przeszły: strona główna przy 9 szerokościach; 17 reprezentatywnych tras × 10 szerokości bez poziomego przepełnienia; axe (reguły tagowane WCAG 2 A/AA, 2.1 AA i 2.2 AA) na 17 trasach × 2 szerokościach bez automatycznie wykrytych naruszeń. Testy Stage 2, typografii, linków, Booksy z testową odpowiedzią i braku analityki przeszły. Nie zaobserwowano błędów wykonania JS w teście homepage ani ruchu zewnętrznego przed kliknięciem. Dane i zrzuty można odtworzyć skryptami `check-homepage-browser.mjs <adres-podglądu> <katalog> [przed|po]` i `python scripts/check-design-export.py <bazowe-out> out <katalog>`.
