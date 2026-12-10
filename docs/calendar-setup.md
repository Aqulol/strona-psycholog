# Konfiguracja kalendarza rezerwacji

Kalendarz korzysta z Firebase Authentication i Cloud Firestore. Dane formularza rezerwacji są przechowywane w Firestore, a po zapisie wysyłane przez istniejący endpoint kontaktowy (Resend).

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
firebase deploy --only firestore:rules
npm run build
firebase deploy --only hosting
```

Nie umieszczaj w `.env` kluczy serwerowych ani danych logowania. Konfiguracja Web Firebase jest publiczna; dostęp administratora ograniczają reguły Firestore do wskazanego adresu e-mail Google.

## Test ręczny

1. Wejdź na `/admin/kalendarz/` i zaloguj się kontem administratora.
2. Dodaj przyszły termin i ustaw go jako „Wolny”.
3. Otwórz `/rezerwacja/` w oknie prywatnym, wybierz termin i wyślij formularz bez opisu trudności.
4. Sprawdź, że termin zmienił się na „Zajęty”, pojawiła się rezerwacja w panelu i dotarła wiadomość z istniejącego endpointu Resend.
5. W panelu ustaw termin jako „Wolny” lub „Zablokuj”, aby ręcznie zmienić dostępność.
