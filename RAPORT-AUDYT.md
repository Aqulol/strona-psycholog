# Audyt strony psychologplebaniak.pl - raport specjalisty IT + SEO + Google Search Console

**Data audytu:** 2026-08-20
**Domena:** https://psychologplebaniak.pl
**Stack:** Next.js 15 (App Router) → eksport statyczny → Firebase Hosting (plan Spark), Firestore, GA4

---

## 0. Ocena ogólna

**8,5/10.** Strona jest wykonana bardzo dobrze jak na tego typu serwis: lekki statyczny eksport, własne fonty, WebP z lazy loadingiem, poprawny JSON-LD, dostępność WCAG 2.2 AA (0 naruszeń w audycie axe), weryfikacja GSC i analityka zgodna z RODO. To rzadkość wśród stron gabinetów.

**Ale jest jeden poważny błąd SEO** (kanonikal), który blokował indeksację artykułów - **został już naprawiony w tym repo** (szczegóły w pkt 2). Po wdrożeniu builda na produkcję trzeba zrobić kilka kliknięć w Search Console (pkt 4.2).

---

## 1. Co działa dobrze (potwierdzone)

| Obszar | Stan |
|---|---|
| SSL + przekierowanie www → bez www | ✔ zweryfikowane na produkcji |
| Weryfikacja Google Search Console | ✔ **podwójna**: meta tag `google-site-verification` w `<head>` ORAZ plik `google2391dcad42225921.html` - oba działają (plik odpowiada poprawnie) |
| robots.txt + sitemap.xml | ✔ poprawne; sitemap ma adresy z końcówką `/` (bez błędu „Przekierowanie” w GSC - potwierdza ostatni commit) |
| Indeksacja domeny | ✔ strona główna w indeksie Google (od ok. stycznia 2026) |
| Tytuły i opisy meta | ✔ unikalne; aktywne strony po skróceniu: tytuły 38-54 znaki, opisy 94-126 znaków |
| H1 na stronę | ✔ dokładnie 1; hierarchia H1→H2→H3 poprawna |
| `lang="pl"` | ✔ |
| JSON-LD | ✔ LocalBusiness + MedicalBusiness + ProfessionalService + Person + FAQPage + BreadcrumbList (home), OfferCatalog (cennik), Article + BreadcrumbList (artykuły); FAQPage tylko przy widocznym FAQ |
| Wydajność | ✔ First Load JS ~103-112 kB, fonty self-hostowane, preload LCP (portret) z `fetchPriority=high`, WebP, lazy loading obrazów w galerii |
| Dostępność | ✔ udokumentowany audyt WCAG 2.2 AA (docs-a11y-audit.md) - 0 naruszeń |
| RODO / prywatność | ✔ GA4 ładuje się DOPIERO po zgodzie w banerze; polityka prywatności kompletna; formularz nie przyjmuje danych o zdrowiu |
| Analityka zdarzeń | ✔ `book_click`, `call_click`, `email_click`, `form_submit` (potwierdzone w docs-ga4-evidence.json) |
| Formularz | ✔ honeypot antyspamowy, walidacja, reguły Firestore blokujące nieznane pola |
| Nowoczesny AI-SEO | ✔ `llms.txt`, meta `ai-content`/`ai-audience`/`ai-topic`/`ai-region` |

---

## 2. 🔴 Błędy znalezione - NAPRAWIONE w tym repo

### 2.1. KRYTYCZNY: kanonikal strony głównej na wszystkich podstronach
**Objaw:** `app/layout.tsx` zawierał `alternates: { canonical: '/' }`. Metadata layoutu jest **dziedziczona przez wszystkie podstrony**, więc `/blog`, wszystkie 4 artykuły i `/polityka-prywatnosci` wysyłały Google kanonikal `https://psychologplebaniak.pl/`.

**Skutek:** Google traktował każdą podstronę jako duplikat strony głównej → artykuły bloga (publikowane 11.08.2026) praktycznie nie miały szans na indeksację. Potwierdzenie: wyszukiwarka zwraca frazę „dlaczego ciągle wybieram podobnych partnerów” z innych serwisów, a strona główna widnieje w SERP, ale żaden z artykułów nie - mimo że istnieją od ponad tygodnia.

**Naprawa (wdrożona):** usunięto globalny canonical; kanonikale ustawione per strona:

| Strona | Canonical po naprawie |
|---|---|
| `/` | `https://psychologplebaniak.pl/` |
| `/blog/` | `https://psychologplebaniak.pl/blog/` |
| 4 artykuły | `https://psychologplebaniak.pl/blog/<slug>/` |
| `/polityka-prywatnosci/` | `https://psychologplebaniak.pl/polityka-prywatnosci/` |

Zweryfikowane w wygenerowanym HTML (build 2026-08-20) - każda strona ma swój poprawny kanonikal z końcówką `/`.

### 2.2. Sitemap: `lastmod` zmieniał się przy każdym buildzie
`app/sitemap.ts` używał `lastModified: new Date()` → przy każdym deployu Google dostawał sygnał, że wszystkie 7 stron się zmieniły, i niepotrzebnie przeszukiwał wszystko. **Naprawa:** stałe daty - artykuły: data publikacji (2026-08-11), pozostałe: data ostatniej istotnej zmiany (2026-08-19).

### 2.3. Zduplikowane preloady obrazów
`logo.png` (232 kB!) i `portret.webp` były preloadowane **podwójnie** (ręcznie w layout/page + automatycznie przez Next.js 15). **Naprawa:** usunięto ręczne wpisy, zostawiono automatyczne (po 1 sztuce).

### 2.4. JSON-LD artykułów: adresy bez końcówki `/`
`mainEntityOfPage` i BreadcrumbList w `lib/articleJsonLd.ts` wskazywały `.../blog/slug` (bez `/`), podczas gdy rzeczywisty adres i canonical są z `/`. **Naprawa:** ujednolicono (z `/`).

### 2.5. Brak `og:url`
Podczas udostępniania w social media nie było jawnego `og:url`. **Naprawa:** dodany na stronie głównej, liście bloga, artykułach i polityce prywatności.

> **Do zrobienia po tej sesji:** `npm run build` → `firebase deploy --only hosting` → w GSC „Zażądaj ponownego zindeksowania” dla artykułów (pkt 4.2).

### 2.6. Dodatkowe poprawki wdrożone w tej sesji (P1+P2 z pkt 5)
- ✅ **Nowa podstrona `/cennik/`** - osobny adres pod frazy „cennik psychoterapia Wrocław”, dane strukturalne `OfferCatalog` z cenami (200 zł / 200 zł), linki w stopce, blogu i artykułach.
- ✅ **Nowy artykuł** „Jak wybrać psychoterapeutę? Praktyczny przewodnik” (`/blog/jak-wybrac-psychoterapeute/`, 2026-08-20) - z JSON-LD Article+FAQ, dodany do listy bloga, sitemap, llms.txt i sekcji „Przeczytaj także” innych wpisów.
- ✅ **Baner cookies:** dodany przycisk **„Tylko niezbędne”** (równoważna odmowa - zgodność ePrivacy/RODO); zdarzenia analityczne dodatkowo blokowane bez zgody (twarda brama w `lib/analytics.ts`).
- ✅ **Consent Mode v2** - deklaracja stanów zgody (`analytics_storage` itd.) przed konfiguracją GA4.
- ✅ **GTM:** placeholder usunięty (`gtmId: ''`) - GA4 działa bezpośrednio, bez ryzyka podwójnego zliczania.
- ✅ **LocalBusiness JSON-LD rozszerzony** o `url`, `@id`, `image`, `logo`, `hasMap`; `geo` dołączane automatycznie po uzupełnieniu współrzędnych w `lib/config.ts`.
- ✅ **301 redirecty** starych adresów bloga (artykul-1…4, jak-radzic-sobie-z-lekiem itd.) w `firebase.json` - zamiast stron z meta refresh (przekazują moc linków).
- ✅ **Logo:** `logo.webp` (12,7 kB zamiast 232 kB, -95%) używane w headerze; `logo.png` pozostaje tylko dla schema.org.
- ✅ **PWA/manifest:** `public/manifest.json`, `theme-color`, favicony z atrybutami `sizes` (32/192/512).
- ✅ **Bezpieczeństwo:** `Content-Security-Policy` + `Permissions-Policy` w nagłówkach Firebase Hosting.
- ✅ **Wzmianka o lokalizacji:** sekcja „Gabinet” informuje o miejscu przyjęć: centrumrownowagi.com, Zygmunta Krasińskiego 13A Oficyna, 50-449 Wrocław.
- ✅ **Porządek w repo:** usunięto z gita `workspace-*.zip` i oryginalne JPG-i (wersje WebP są w `public/images/`); wzorce dodane do `.gitignore`.

---

## 3. SEO - pełna analiza

### 3.1. Techniczne SEO
| Element | Ocena | Uwagi |
|---|---|---|
| Canonical | ✅ po naprawie | wcześniej krytyczny błąd (pkt 2.1) |
| Sitemap / robots | ✅ | adresy z `/`, brak 301 |
| Struktura URL-i | ✅ | krótkie, czytelne, polskie slugi |
| Nagłówki | ✅ | 1×H1, logiczna hierarchia |
| Obrazy | ✅ | alt, width/height, WebP, lazy |
| 404 | ✅ | statyczna 404.html |
| Prędkość | ✅ | lekka strona; logo zoptymalizowane (232 kB → 12,7 kB); pomiar CWV w terenie do zrobienia w GSC |
| Bezpieczeństwo | ✅ | dodane CSP + Permissions-Policy (do weryfikacji po wdrożeniu) |
| PWA/manifest | ✅ | manifest.json, theme-color, favicony z sizes |

### 3.2. SEO treści
- **Targetowanie fraz:** strona główna dobrze celuje w „psycholog Wrocław”, „psychoterapia psychodynamiczna Wrocław” i „psycholog online”. ✔
- **Blog:** 6 artykułów (4 z 2026-08-11, „Jak wybrać psychoterapeutę?” z 2026-08-20 oraz „Narcyzm wrażliwy” z 2026-10-14) - dobry materiał pod frazy informacyjne („jak wybrać psychoterapeutę”, „narcyzm wrażliwy”, „dlaczego wybieram podobnych partnerów”, „wypalenie zawodowe”, „lęk”). Warto utrzymać regularność publikacji (2-4 wpisy/mies.).
- **Cennik:** dodana osobna podstrona `/cennik/` (targetowanie fraz „psychoterapia Wrocław cennik”) z danymi strukturalnymi `OfferCatalog`. **„Kontakt” jako osobny URL** nadal można dodać w przyszłości.
- **Linkowanie wewnętrzne:** dobre - sekcja „Przeczytaj także” w artykułach, kotwice nawigacji. Można dodać linki kontekstowe w treści artykułów do sekcji strony głównej (już częściowo są).
- **Struktura danych:** LocalBusiness ma `url`, `logo`, `image`, `hasMap` i `geo`; do uzupełnienia pozostają potwierdzone godziny przyjęć (`openingHours`).

### 3.3. SEO lokalne - ⚠️ najważniejsza rekomendacja poza kodem
Aktualne dane lokalizacyjne na stronie: **Grzegorz Plebaniak**, Zygmunta Krasińskiego 13A Oficyna, 50-449 Wrocław, tel. +48 693 087 574, e-mail gpplebaniak@gmail.com. Miejsce przyjęć wskazane na stronie: [centrumrownowagi.com](http://centrumrownowagi.com). Część profili zewnętrznych publikuje skrócone lub starsze dane (Krasińskiego 13 / kod 50-529), dlatego wymagają ręcznego potwierdzenia przez właściciela.

**Rekomendacja:** porównać aktualny zestaw NAP (Name/Address/Phone) ze stroną z wizytówką Google, ZnanyLekarz i katalogami (np. locarate.pl), a ewentualne nieaktualne dane poprawić. Spójność nazwy, adresu i telefonu wspiera lokalne SEO.

### 3.4. Linki (off-page)
- Domenie brakuje sygnałów zewnętrznych - to naturalne (młoda domena). Najszybsze źródła wartościowych linków: **Google Business Profile**, profil **ZnanyLekarz** (już istnieje i jest mocny), strona miejsca przyjęć centrumrownowagi.com, lokalne media/katalogi, artykuły gościnne.
- Link do ZnanyLekarz z `rel="nofollow"` - OK (link partnerski); nie zmieniać na dofollow w sekcji kontakt.
- `sameAs` w JSON-LD zawiera tylko ZnanyLekarz - dodać URL wizytówki Google i profili social (jeśli są).

---

## 4. Google Search Console - analiza ustawień

### 4.1. Co jest skonfigurowane poprawnie ✅
1. **Weryfikacja zasobu - podwójna:** meta tag `google-site-verification` (content `CzlhzCDS5zGi-A7dtgAl5kU80WTzUisLFFLmqwd5wD4`, dodany 2026-08-19) w `<head>` **oraz** plik `google2391dcad42225921.html` w katalogu publicznym. Obie metody działają na produkcji (plik odpowiada `google-site-verification: google2391dcad42225921.html`).
2. **Sitemap:** `https://psychologplebaniak.pl/sitemap.xml` istnieje i jest wskazana w robots.txt; adresy z końcówką `/` - bez błędu „Przekierowanie” (poprawione w ostatnim commicie).
3. **Domena w indeksie:** strona główna zaindeksowana; przekierowanie www→bez-www działa.
4. **Brak oczywistych problemów technicznych:** poprawne nagłówki, 404, cache.

### 4.2. Checklista - co kliknąć w GSC (dane konta; z sandboxa nie da się ich odczytać)
- [ ] **Sitemaps** → czy `sitemap.xml` ma status **„Sukces”** (jeśli nie - wklej adres i zapisz).
- [ ] **URL Inspection** → wklej adresy 6 artykułów i `/cennik/` (np. `https://psychologplebaniak.pl/blog/jak-wybrac-psychoterapeute/`) → **„Zażądaj indeksowania”**. **Zrób to PO wdrożeniu naprawy kanonikali** (bez tego prośba nie ma sensu - strona kanonikalizowała na `/`).
- [ ] **Strony (Pages)** → sprawdź liczbę „Zaindeksowanych” i sekcję „Przeskanowano - obecnie nieindeksowana” / „Wykryto - obecnie nieindeksowana”. Po naprawie artykuły powinny trafić do zaindeksowanych w 1-2 tygodnie.
- [ ] **Skuteczność (Performance)** → ustaw filtr zapytania zawierające „wrocław” i „psycholog” - to Twoje główne frazy; obserwuj CTR i pozycje.
- [ ] **Core Web Vitals** → czy raport ma dane; jeśli nie, odpal PageSpeed Insights na `/` i `/blog/`.
- [ ] **Ręczne działania / Bezpieczeństwo** → powinny być puste.
- [ ] **Dodaj Bing Webmaster Tools** (www.bing.com/webmasters) - zgłoś tę samą sitemapę; darmowy ruch, a weryfikację można zrobić meta tagiem `msvalidate.01` (do dodania w `app/layout.tsx`).
- [ ] **GA4:** Administracja → Zdarzenia → oznacz jako konwersje: `book_click`, `call_click`, `email_click`, `form_submit` (bez tego GSC/GA4 nie pokaże, ile zapytań kończy się kontaktem).

### 4.3. Ocena ustawień GSC
**Dobrze ustawione (8/10).** Podwójna weryfikacja, poprawna sitemap i brak błędów technicznych to więcej, niż ma większość podobnych stron. Brakuje tylko: (a) aktywnego pilnowania raportów po stronie właściciela (sitemap zgłoszona?, artykuły zaindeksowane?), (b) Bing, (c) powiązania konwersji GA4. **Największym realnym problemem nie była konfiguracja GSC, lecz kanonikal w kodzie** - dlatego artykuły się nie indeksowały. To już naprawione.

---

## 5. Rekomendacje: poprawki / ulepszenia / dodatki (poza już naprawionymi)

### P0 - najwyższy priorytet
1. **Wdróż poprawki** (`npm run build && firebase deploy --only hosting,firestore`) i zrób checklistę 4.2. Bez deploya naprawa kanonikali nie dotrze na produkcję.
2. **Ujednolić NAP/markę.** Na stronie podano markę osobistą **Grzegorz Plebaniak** oraz aktualne miejsce przyjęć i dane kontaktowe: Zygmunta Krasińskiego 13A Oficyna, 50-449 Wrocław; centrumrownowagi.com; telefon +48 693 087 574; e-mail gpplebaniak@gmail.com. Do sprawdzenia poza stroną: Google Business Profile, ZnanyLekarz i katalogi (locarate) - część profili pokazuje skrócone/starsze dane, więc nie zmieniałem ich bez potwierdzenia adresu.
3. **Google Business Profile:** utworzyć/zweryfikować wizytówkę „Grzegorz Plebaniak - psycholog”, dane NAP identyczne ze stroną, kategoria „Psychologist”, link do strony, zdjęcia gabinetu.

### P1 - ważne, nieduży wysiłek
4. ✅ **Baner cookies z przyciskiem „Tylko niezbędne”** - wdrożone (równoważna odmowa; ePrivacy/RODO).
5. ✅ **LocalBusiness JSON-LD** zawiera `url`, `@id`, `image`, `logo`, `hasMap` i zweryfikowane `geo`. Do uzupełnienia po potwierdzeniu: `openingHours` (godziny przyjęć).
6. ✅ **Podstrona `/cennik/`** z `OfferCatalog` - wdrożone.
7. ✅ **301 redirecty** starych adresów bloga w `firebase.json` - wdrożone (16 reguł).
8. ✅ **GTM:** placeholder usunięty (`gtmId: ''`) - wdrożone.
9. ✅ **Consent Mode v2** + twarda brama zgody w `track()` - wdrożone. **Pozostaje w GA4:** oznaczyć zdarzenia jako konwersje (Administracja → Zdarzenia): `book_click`, `call_click`, `email_click`, `form_submit`.

### P2 - drobne i strategiczne
10. ✅ **Blog:** dodano wpis „Narcyzm wrażliwy: czym jest i jak może wpływać na relacje?” (2026-10-14), z bibliografią, linkami wewnętrznymi i metadanymi. Warto utrzymać regularność publikacji (2-4 wpisy/mies.).
11. ✅ **Logo zoptymalizowane:** `logo.webp` 12,7 kB (zamiast 232 kB PNG) w headerze; `logo.png` pozostaje tylko dla schema.org.
12. ✅ **PWA/manifest:** `manifest.json`, `theme-color`, favicony z `sizes` - wdrożone.
13. ✅ **Bezpieczeństwo:** `Content-Security-Policy` + `Permissions-Policy` w `firebase.json` - wdrożone (do weryfikacji po deployu: formularz, widget ZL, mapa).
14. 🟡 **Formularz:** do rozważenia w przyszłości - reCAPTCHA v3 lub limit w Cloud Function (obecnie honeypot + reguły Firestore).
15. ✅ **Porządek w repo:** usunięte `workspace-*.zip` i JPG-i; wzorce w `.gitignore`.
16. 🟡 **Godziny przyjęć** (`openingHours`) - do dodania po potwierdzeniu dokładnych godzin.

---

## 6. Wdrożenie na produkcję (krok po kroku)

Poprawki są w repo i zbudowane (`out/`). Wdrożenie wymaga zalogowania się na konto Firebase właściciela (w środowisku agenta nie ma sesji Firebase):

```bash
# w katalogu projektu
npm install
npm run build
npx firebase-tools login          # przeglądarka → konto Google właściciela projektu psychologplebaniak-e4480
npx firebase-tools deploy --only hosting,firestore
```

Po wdrożeniu (konieczne, aby poprawki trafiły na produkcję):

1. **Google Search Console** → Sitemaps → `https://psychologplebaniak.pl/sitemap.xml` (status „Sukces”).
2. **URL Inspection** → wklej po kolei adresy 6 artykułów i `/cennik/` → „Zażądaj indeksowania”.
3. **GA4** → Administracja → Zdarzenia → oznacz jako konwersje: `book_click`, `call_click`, `email_click`, `form_submit`.
4. **Zweryfikuj pinezkę mapy** na `Zygmunta Krasińskiego 13` po wdrożeniu; współrzędne są już ustawione w `lib/config.ts`.
5. **Sprawdź po wdrożeniu** działanie formularza kontaktowego, kalendarza Booksy, certyfikatu ZnanyLekarz i mapy (nowa polityka CSP może wymagać korekty, jeśli któreś zewnętrzne zasoby zostaną zablokowane - patrz komentarz w `firebase.json`).

---

## 7. Podsumowanie

| Obszar | Ocena |
|---|---|
| Technika/wydajność | 9,5/10 |
| SEO on-page | 8,5/10 (było 5/10 przez kanonikal - naprawione; dodany /cennik/ i artykuł) |
| SEO lokalne (NAP) | 6/10 - dane lokalizacyjne na stronie zaktualizowane; do weryfikacji w GBP/katalogach |
| Konfiguracja GSC | 8/10 - brakuje aktywnego korzystania + Bing |
| Dostępność | 10/10 |
| RODO/prywatność | 9,5/10 (baner z odmową + Consent Mode v2; do dopięcia: retencja GA4) |

**Najważniejsze teraz:** (1) wdrożyć build na produkcję (pkt 6), (2) w GSC zażądać indeksacji 6 artykułów i /cennik/, (3) ujednolicić NAP w Google Business Profile, ZnanyLekarz i katalogach, (4) uzupełnić godziny przyjęć w `lib/config.ts`, (5) regularnie publikować artykuły (2-4/mies.).

---

## 8. Weryfikacja uzupełniająca — 2026-12-06

Po aktualizacji zależności wykonano ponowny build i wdrożenie na Firebase Hosting (`psychologplebaniak-e4480`).

| Kontrola | Wynik |
|---|---|
| Build Next.js / eksport statyczny | ✅ 204 wygenerowane trasy, 199 stron kanonicznych |
| Sitemap i linkowanie | ✅ 199 stron, 0 osieroconych, maks. głębokość 2 |
| Testy eksportu, indeksowalności, treści i przekierowań | ✅ wszystkie zakończone kodem 0 |
| Test kalendarza i diagnostyki bloga | ✅ zakończone kodem 0 |
| axe-core WCAG 2A/2AA | ✅ 199/199 stron bez naruszeń; 3 strony z ostrzeżeniami `incomplete` do ręcznego przeglądu kontrastu |
| Geometria responsywna | ✅ 199 stron × 390 px i 1440 px, brak przepełnień/przesunięć |
| Linki zewnętrzne | ✅ 75 adresów; oczekiwane redirecty DOI, ZnanyLekarz i TwojPsycholog; UODO niedostępne z hosta testowego |
| NAP | ✅ nazwa/adres na stronie i profilach; telefon/e-mail są ukryte przez serwisy zewnętrzne |
| Zależności produkcyjne | ✅ Firebase 13.4.0, `npm audit --omit=dev --audit-level=high`: 0 podatności |
| Lighthouse mobile (publiczna domena) | ✅ performance 0.91, accessibility/best-practices/SEO 1.0; LCP 2.6 s, TBT 150 ms, CLS 0 |
| Google Rich Results (po wdrożeniu) | ✅ 2 prawidłowe elementy: LocalBusiness i Organization; dodano `image` oraz `priceRange`, aby usunąć pokazane ostrzeżenia opcjonalne |

Pomiar Lighthouse desktop po wdrożeniu był niestabilny (`NO_NAVSTART`) mimo poprawnej odpowiedzi HTTP i udanego pomiaru mobile; poprzedni wiarygodny raport desktopowy pozostaje punktem odniesienia (performance 1.0, LCP 654 ms, TBT 0 ms, CLS 0). Nie oznacza to błędu strony, tylko błąd nagrywania śladu przez Lighthouse w tym środowisku.

### Poza zakresem automatycznej weryfikacji

Google Rich Results jest dostępny w zalogowanej sesji i potwierdził 2 prawidłowe elementy; Google może jeszcze przez pewien czas pokazywać zapisany wynik sprzed wdrożenia. Nie mam dostępu do prywatnych danych Google Business Profile ani do zapytań z raportu skuteczności GSC, a NVDA/JAWS nie są dostępne w tym środowisku. Te czynności wymagają ręcznego wykonania przez właściciela (checklista znajduje się w pkt 4.2).
