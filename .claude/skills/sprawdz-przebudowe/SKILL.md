---
name: sprawdz-przebudowe
description: Pełna kontrola strony po zmianach w wyglądzie lub przebudowie - build, SEO względem zapisanego stanu, przekierowania, dane strukturalne, zrzuty w 3 szerokościach. Uruchamiaj przed każdym PR z przebudowy.
disable-model-invocation: true
---

# Sprawdź przebudowę

Jedna komenda kontrolna przed PR-em z przebudowy strony. Nie kończ na „kod się kompiluje”: każdy krok ma wynik, który podajesz Grzegorzowi.

## Kroki

1. **Build** (ok. 2 min):
   `NEXT_PUBLIC_CONTACT_ENDPOINT=https://gabinet-kontakt.gabinet-plebaniak.workers.dev/kontakt npm run build`
   Postbuild sprawdza sitemapę. Jeśli build się wywali na `WasmHash`, usuń `.next` i powtórz.
2. **Typy:** `npx tsc --noEmit`.
3. **SEO względem stanu sprzed przebudowy:** `npm run check:seo-baseline`.
   - REGRESJE (zniknięta podstrona, nowy noindex, zmieniony canonical, brak typu danych strukturalnych, spadek linków wewnętrznych o 30%+) = błąd do naprawy, nie do akceptacji.
   - „Zmiany do świadomej akceptacji” (title, description, H1) wypisz Grzegorzowi w raporcie.
   - Gdy zmiana URL-a jest naprawdę konieczna: 301 w `firebase.json` wymaga zgody Grzegorza (hook blokuje ten plik).
   - Nowy stan zapisuj (`npm run seo:baseline`) dopiero po zmergowaniu przebudowy i zgodzie Grzegorza.
4. **Pozostałe kontrole SEO:** `npm run check:redirects`, `npm run check:indexability`, `npm run check:structured-data`.
   `check:export` ma budżet gzip strony głównej (39 KB HTML+CSS), a `check:lastmod` ma znany błąd na main: porównaj z wynikiem na main, zanim uznasz błąd za nowy.
5. **Zrzuty i błędy w przeglądarce:** w drugim terminalu `npm run preview`, potem `node scripts/screenshots.mjs`.
   Robi 14 kluczowych podstron x telefon 390, tablet 820, komputer 1440 do `zrzuty/` (poza gitem) i zgłasza błędy JS, nieudane zasoby z serwera i poziome przewijanie.
   Obejrzyj zrzuty (nie oceniaj wyglądu z kodu). Porównaj z zrzutami sprzed zmian, jeśli są.
6. **Ruch:** jeśli zmieniono animacje, sprawdź ręcznie lub skryptem: przewijanie w dół i w górę, zatrzymanie w połowie przejścia, `prefers-reduced-motion` (treść widoczna bez animacji), CLS 0.

## Raport (format ADHD z CLAUDE.md)

Krótka lista: krok - wynik (✓ / ✗ + przyczyna). Na końcu: co zostało do decyzji Grzegorza (zmienione title/H1, ewentualne przekierowania). Funkcji, których nie dało się kliknąć (prawdziwy kalendarz, formularz, GA4), nie oznaczaj jako sprawdzonych.
