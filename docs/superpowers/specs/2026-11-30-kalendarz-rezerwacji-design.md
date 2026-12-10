# Kalendarz ręcznej dostępności — projekt

## Cel

Dodać na stronie prosty, responsywny kalendarz, który pokazuje wolne terminy, zajęte terminy na szaro i pozwala odwiedzającemu wysłać rezerwację wybranego terminu. Właściciel gabinetu otrzymuje prywatny panel do dodawania, blokowania, zwalniania i oznaczania terminów.

## Zakres

- publiczna strona `/rezerwacja/` z widokiem miesiąca i listą godzin;
- rezerwacja terminu po podaniu imienia, e-maila i telefonu;
- prywatny panel `/admin/kalendarz/` z logowaniem przez Google;
- ręczne statusy: `available`, `booked`, `blocked`;
- blokada wyścigu dwóch osób rezerwujących ten sam termin;
- e-mail o nowej rezerwacji przez istniejący mechanizm Resend;
- dane rezerwacji bez informacji o problemach zdrowotnych.

## Poza zakresem

- synchronizacja z Booksy, Google Calendar lub innym kalendarzem;
- płatności online, SMS-y, automatyczne przypomnienia i samodzielne anulowanie przez klienta;
- publiczne ujawnianie danych osób zapisanych;
- indeksowanie panelu administracyjnego i danych rezerwacji.

## Architektura

Strona pozostaje statycznym eksportem Next.js. Publiczny komponent używa Firebase Web SDK do odczytu samych dokumentów terminów. Firestore przechowuje publiczne terminy oraz oddzielne, nieczytelne publicznie rezerwacje. Firebase Authentication z dostawcą Google chroni panel administracyjny; reguły Firestore dopuszczają operacje administracyjne wyłącznie dla konta `gpplebaniak@gmail.com`.

Rezerwacja wykonuje atomową transakcję: przejście terminu z `available` na `booked` i utworzenie prywatnego dokumentu rezerwacji. Dokument rezerwacji nie jest dostępny dla niezalogowanych użytkowników. Po udanej rezerwacji formularz wyśle dane do istniejącego Workera Resend; brak dostarczenia e-maila nie zwalnia automatycznie terminu, aby nie dopuścić do podwójnego zapisu.

## Ochrona danych

W publicznych dokumentach nie ma imion, telefonów ani e-maili. Panel i kolekcja rezerwacji mają `noindex`, a dane są ograniczone do minimum niezbędnego do obsługi wizyty. Wdrożenie wymaga włączenia Firestore i logowania Google w projekcie Firebase oraz ustawienia publicznej konfiguracji aplikacji webowej.

## Kryteria akceptacji

1. Na telefonie i komputerze można przełączać miesiąc, dzień i termin.
2. Termin zajęty lub zablokowany jest wizualnie szary i nie można go wybrać.
3. Dwie równoległe próby rezerwacji tego samego terminu kończą się dokładnie jedną rezerwacją.
4. Niezalogowany użytkownik nie może odczytać dokumentu rezerwacji ani wejść do panelu.
5. Administrator może utworzyć termin, zablokować go, zwolnić i oznaczyć jako zajęty.
6. Build statyczny, kontrole sitemap/SEO i testy reguł przechodzą bez błędów.
