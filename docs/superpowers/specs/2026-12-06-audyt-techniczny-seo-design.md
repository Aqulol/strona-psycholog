# Audyt techniczny i optymalizacja — zakres

## Cel

Przejrzeć cały statyczny eksport strony psychologplebaniak.pl pod kątem SEO, semantyki, obrazów, dostępności, wydajności, linkowania i lokalnych danych strukturalnych, a następnie wdrożyć wyłącznie bezpieczne poprawki techniczne bez zmiany wyglądu, treści merytorycznych ani adresów URL.

## Stan wyjściowy

- Next.js 15 z `output: export`, statyczne HTML w `out/`, Firebase Hosting.
- 199 kanonicznych stron w sitemapie; istniejące kontrole wykazują jeden H1, unikalne metadata, brak osieroconych stron i brak uszkodzonych linków.
- Formularz kontaktowy, kalendarz rezerwacji i widget TwojPsycholog muszą pozostać bez zmian funkcjonalnych.
- Obrazy w eksporcie mają `alt`, `width` i `height`; logo nagłówka i portret hero są ładowane priorytetowo, pozostałe obrazy leniwie.

## Zakres zmian

1. Uzupełnić audyt o automatyczne kontrole hierarchii nagłówków, obrazów, linków, canonicali, JSON-LD i dostępności bez przepisywania treści.
2. Naprawić wyłącznie potwierdzone problemy techniczne, w szczególności niespójność walidacji CSP z rzeczywiście używanymi endpointami i zewnętrznymi integracjami.
3. Ograniczyć zasoby blokujące renderowanie tylko wtedy, gdy test potwierdzi brak regresji LCP/CLS i formularzy.
4. Zachować istniejącą politykę prywatności: bez ukrytych treści, identyfikowania pacjentów i bez uruchamiania analityki bez zgody.

## Poza zakresem

- Zmiana kolorystyki, typografii, układu, treści merytorycznych i adresów URL.
- Usuwanie komponentów bez jednoznacznego dowodu, że są nieużywane.
- Włączanie Google Analytics, nagrywania sesji lub nowych usług zewnętrznych.

## Kryteria akceptacji

- Build produkcyjny przechodzi.
- Wszystkie istniejące kontrole eksportu, sitemap, indeksowalności i konwersji przechodzą.
- Każda strona nadal ma jeden H1, poprawne metadata, canonical i JSON-LD.
- Formularze, kalendarz, menu, widget rezerwacji oraz responsywność przechodzą testy regresji.
- Dopiero po tych warunkach następuje deploy Firebase Hosting.
