# Kalendarz rezerwacji i terminów cyklicznych — projekt

## Intencja

Pacjent ma na stronie głównej zobaczyć responsywny, klikalny kalendarz, wybrać wolną godzinę i zarezerwować ją po podaniu imienia, adresu e-mail oraz numeru telefonu. Właściciel gabinetu ma w prywatnym panelu tworzyć pojedyncze lub cotygodniowe terminy, od razu oznaczać je jako wolne albo zablokowane oraz później zmieniać ich status.

## Stan obecny

Strona ma już komponent publicznego kalendarza pod `/rezerwacja/`, panel `/admin/kalendarz/`, Firestore z kolekcjami `calendarSlots` i `calendarBookings`, atomową rezerwację oraz reguły ograniczające dane rezerwacji do administratora. Na stronie głównej istnieje odnośnik do kalendarza, ale kalendarz nie jest jeszcze osadzony bezpośrednio w jej głównej ścieżce konwersji.

## Zakres

- Osadzić ten sam komponent kalendarza na stronie głównej w sekcji rezerwacji; `/rezerwacja/` pozostaje pełną wersją.
- Wymagać od pacjenta imienia, e-maila i telefonu; nie zbierać opisu trudności ani danych medycznych.
- Uporządkować formularz administratora: status nowego terminu `Wolny dla pacjentów` albo `Zablokowany`, długość terminu i powtarzanie co tydzień.
- Powtarzanie: tylko ten termin, 10 tygodni, 25 tygodni albo 52 tygodnie do przodu. Każde wystąpienie jest osobnym terminem, więc można je niezależnie zablokować, zwolnić lub oznaczyć jako zajęte.
- Nie nadpisywać istniejących terminów podczas tworzenia serii; administrator dostaje jasny komunikat o konflikcie.
- Zachować atomową ochronę przed podwójną rezerwacją tego samego terminu.
- Zachować oznaczenia szare dla terminów zajętych i zablokowanych oraz dostępność klawiatury i urządzeń mobilnych.

## Poza zakresem

- Synchronizacja z Booksy, Google Calendar lub innym zewnętrznym kalendarzem.
- Rzeczywiście nieskończona seria generowana przez backend; w obecnej architekturze limit 52 tygodni jest jawny i bezpieczny.
- Publiczny dostęp do danych pacjentów, panelu administratora lub historii rezerwacji.

## Podejścia i decyzja

Rozważono: (1) tworzenie osobnych dokumentów Firestore dla każdego tygodniowego wystąpienia, (2) przechowywanie reguł serii i dynamiczne generowanie terminów oraz (3) integrację z zewnętrznym kalendarzem. Wybrano wariant 1, ponieważ wykorzystuje istniejące reguły i transakcje Firestore, pozwala ręcznie zmieniać pojedyncze godziny i nie wymaga funkcji backendowych. Opcja „bez końca” została świadomie zastąpiona 52 tygodniami do przodu.

## Dane i bezpieczeństwo

Publiczne dokumenty terminów zawierają wyłącznie początek, koniec i status. Imię, e-mail i telefon są zapisywane w osobnym dokumencie rezerwacji, dostępnym tylko administratorowi. Rezerwacja atomowo zmienia status terminu z `available` na `booked`; wysyłka powiadomienia e-mail nie zwalnia terminu.

## Kryteria akceptacji

1. Na stronie głównej i `/rezerwacja/` można przełączyć miesiąc, dzień i godzinę na telefonie oraz komputerze.
2. Pacjent nie może wysłać rezerwacji bez poprawnego e-maila i telefonu.
3. Administrator może utworzyć serię 1/10/25/52 terminów, a każdy występuje w kalendarzu osobno.
4. Administrator może utworzyć termin od razu jako wolny albo zablokowany i zmienić status istniejącego terminu.
5. Próba utworzenia serii kolidującej z istniejącym terminem nie nadpisuje danych i pokazuje komunikat.
6. Dwie równoległe rezerwacje tego samego terminu kończą się najwyżej jedną rezerwacją.
7. Build, testy kalendarza, kontrola linków i wdrożenie Firebase Hosting przechodzą pomyślnie.
