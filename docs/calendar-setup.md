# Konfiguracja kalendarza rezerwacji

Kalendarz korzysta z Firebase Authentication i Cloud Firestore. Dane formularza rezerwacji są przechowywane w Firestore, a po zapisie wysyłane przez istniejący endpoint kontaktowy (Resend). Opis kolekcji i przepływu: [kalendarz-architektura.md](kalendarz-architektura.md).

## Jednorazowa konfiguracja w Firebase

W projekcie `psychologplebaniak-e4480`:

1. Utwórz bazę **Cloud Firestore** w trybie produkcyjnym.
2. Włącz **Authentication → Sign-in method → Google**.
3. Włącz również logowanie anonimowe — jest używane do bezpiecznego zablokowania terminu podczas rezerwacji.
4. Dodaj aplikację Web i skopiuj publiczny obiekt `firebaseConfig`.
5. W pliku `.env.production.local` uzupełnij zmienne `NEXT_PUBLIC_FIREBASE_*` zgodnie z `.env.example` oraz pozostaw `NEXT_PUBLIC_CALENDAR_ADMIN_EMAIL=gpplebaniak@gmail.com`.

## Publikacja

Po konfiguracji uruchom:

```text
firebase login --reauth
npm run test:rules
firebase deploy --only firestore:rules,firestore:indexes
npm run build
firebase deploy --only hosting
```

Indeks `calendarPublicSlots` (`status` + `start`) z `firestore.indexes.json` jest potrzebny publicznemu kalendarzowi; bez niego zapytanie na `/rezerwacja/` zwraca błąd. Zwykłe `firebase deploy` (bez `--only`) publikuje reguły i indeksy razem z Hostingiem.

Nie umieszczaj w `.env` kluczy serwerowych ani danych logowania. Konfiguracja Web Firebase jest publiczna; dostęp administratora ograniczają reguły Firestore do wskazanego adresu e-mail Google.

## Test ręczny

1. Wejdź na `/admin/kalendarz/` i zaloguj się kontem administratora. Przy pierwszym logowaniu panel zapisuje regułę dostępności (zakres 10:00–20:00, sesje 50 min; dni i godziny otwarte określa `lib/calendar/schedule.mjs`) i publikuje wolne terminy na 730 dni do przodu; przy każdym kolejnym wejściu dopisuje brakujące dni, żeby horyzont stale wynosił 730 dni. Poczekaj na komunikat o synchronizacji.
2. Terminów nie dodaje się ręcznie: godziny z grafiku są wolne, dopóki ich nie zablokujesz; pozostałe są zablokowane, dopóki ich nie udostępnisz.
3. Otwórz `/rezerwacja/` w oknie prywatnym, wybierz termin i wyślij formularz bez opisu trudności.
4. Sprawdź, że termin zmienił się na „Zajęty”, pojawiła się rezerwacja w panelu i dotarła wiadomość z istniejącego endpointu Resend.
5. W panelu wybierz dzień i godzinę, a potem „Zablokuj wybrany termin” albo „Udostępnij wybrany termin”. Zajętego terminu panel nie zwalnia (nie ma akcji odwołania rezerwacji).
