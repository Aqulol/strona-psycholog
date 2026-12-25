# Kalendarz rezerwacji: architektura

Stan na 2026-12-19. Kod: `lib/calendar/client.ts`, `lib/calendar/sync.mjs`, `components/AvailabilityCalendar.tsx` (strona `/rezerwacja/`), `components/CalendarAdmin.tsx` (panel `/admin/kalendarz/`). Reguły: `firestore.rules`, indeks: `firestore.indexes.json`. Konfiguracja: [calendar-setup.md](calendar-setup.md).

Admin to wyłącznie konto Google `gpplebaniak@gmail.com` z potwierdzonym adresem. Pacjent dostaje anonimową sesję Firebase Auth dopiero przy rezerwacji.

## Kolekcje Firestore

| Kolekcja | Zawartość | Czyta | Zapisuje |
|---|---|---|---|
| `calendarAvailabilityRules` | reguła `daily-default`: zakres 10:00–20:00, sesje 50 min; otwarte dni i godziny: `lib/calendar/schedule.mjs` | admin (reguły pozwalają czytać każdemu, strona publiczna z tego nie korzysta) | admin |
| `calendarSlots` | wyjątki od reguły: terminy zablokowane i zajęte | admin | admin; sesja anonimowa tylko zmiana wolny → zajęty w transakcji rezerwacji |
| `calendarPublicSlots` | wyłącznie wolne terminy, kopia dla pacjentów | każdy (`get`; lista tylko z `limit` ≤ 500, admin bez limitu) | admin (tylko `status: available`); sesja anonimowa tylko usuwa termin, który właśnie rezerwuje |
| `calendarBookings` | dane rezerwacji: imię, e-mail, telefon, opcjonalnie `service: 'rozmowa'`, `place: 'gabinet'` lub `'online'` (konsultacja), `expireAt` | admin | sesja anonimowa (tworzenie, walidacja pól w regułach); admin aktualizuje i usuwa |
| `calendarBookers` | znacznik „ta sesja już rezerwowała” (bez danych osobowych) | admin | sesja anonimowa (tworzenie); admin usuwa |
| `calendarPublicSync` | dokument `daily-default`: `horizon`, `syncedAt`, `extendedAt` | admin | admin |

Pozostałe ścieżki (w tym archiwalne `/messages`) są w regułach zamknięte (`allow read, write: if false`).

## Rezerwacja (`reserveSlot`)

1. Strona pobiera wolne terminy jednego miesiąca z `calendarPublicSlots` (zapytanie `status` + zakres `start`, limit 500; wymaga indeksu złożonego).
2. Formularz sprawdza dane tym samym walidatorem co Worker (`lib/booking-contact.mjs`) i termin co najmniej 2 h od teraz.
3. Logowanie anonimowe, potem jedna transakcja: usuwa termin z `calendarPublicSlots`, ustawia `calendarSlots/<id>` na `booked`, tworzy `calendarBookings/<id>` i `calendarBookers/<uid>`. Reguły wymuszają, że termin był wolny, godziny się zgadzają, `expireAt` wynosi 360–370 dni po terminie i sesja rezerwuje tylko raz.
4. Po zapisie przeglądarka wysyła powiadomienie do Workera kontaktowego (`NEXT_PUBLIC_CONTACT_ENDPOINT`, Resend, limit 18 s). Błąd powiadomienia nie cofa rezerwacji (`notified: false`). Worker loguje tylko błędy wysyłki, bez danych osobowych.

## Publiczne terminy i horyzont

- Pierwsze wejście admina do panelu zapisuje regułę dzienną i wykonuje pełną synchronizację: wolne godziny z reguły minus wyjątki z `calendarSlots`, na 730 dni (`PUBLIC_WINDOW_DAYS` w `lib/calendar/sync.mjs`).
- Każde kolejne wejście tylko dopisuje brakujące dni między zapisanym `horizon` a dziś + 730 dni. Bez reguły dziennej horyzont się nie przesuwa.
- Blokowanie i udostępnianie w panelu od razu zmienia też `calendarPublicSlots`.

## Retencja

Nie ma TTL (wymaga planu Blaze). `purgeExpiredBookings()` usuwa rezerwacje i znaczniki sesji po `expireAt` (ok. 12 miesięcy po terminie) oraz starsze rezerwacje bez `expireAt` ok. 13 miesięcy po utworzeniu. Działa **tylko przy wejściu admina do panelu**, więc trzeba logować się regularnie (np. raz w miesiącu). Anonimowe konta w Firebase Auth nie są usuwane przez kod.

## Znane ograniczenia

- Brak App Check: limit „jedna rezerwacja na sesję” obejdzie odświeżenie strony (nowy uid). Pełna ochrona wymagałaby App Check albo rezerwacji przez Worker z Turnstile.
- „Odwołaj rezerwację” w panelu usuwa dane i zwalnia termin, ale nie zawiadamia pacjenta.
- Horyzont i czyszczenie danych zależą od logowania admina.
- Zwykłe `firebase deploy` publikuje reguły i indeksy razem z Hostingiem; reguły publikuj świadomie (`npm run test:rules`, potem `firebase deploy --only firestore`).
