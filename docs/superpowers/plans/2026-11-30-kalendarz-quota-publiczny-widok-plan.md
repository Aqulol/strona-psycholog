# Kalendarz — quota, prywatny widok pacjenta i wydajność Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ograniczyć liczbę operacji Firestore przy masowym blokowaniu, odseparować zajęte terminy od odpowiedzi dla pacjenta i zmierzyć poprawę działania kalendarza.

**Architecture:** Panel terapeuty nadal czyta pełną kolekcję `calendarSlots`, natomiast klient publiczny dostaje tylko dokumenty z `status == available` w zakresie aktualnego miesiąca. Masowe blokowanie używa seryjnych batchy do 450 zapisów, retry z wykładniczym backoffem i transakcyjnego fallbacku tylko wtedy, gdy reguły wykryją wyścig z rezerwacją.

**Tech Stack:** Next.js 15 static export, React 19, Firebase Auth, Cloud Firestore, Firebase Hosting, Node test runner.

**Spec:** opis zadania użytkownika z 2026-11-30 (quota exceeded, publiczny widok tylko wolnych terminów, optymalizacja).

## Global Constraints

- Pacjent nie może otrzymać z Firestore dokumentów zajętych ani zablokowanych terminów.
- Dzień bez wolnego terminu pozostaje widoczny w siatce, ale bez godzin i z neutralnym komunikatem.
- Rezerwacja musi pozostać atomowa i bez podwójnych rezerwacji.
- Masowe blokowanie musi być idempotentne, pokazywać postęp i pomijać termin zajęty przez pacjenta.
- Nie zmieniać istniejących funkcji panelu terapeuty poza zakresem quota/prywatność/wydajność.
- Nie wykonywać destrukcyjnej migracji danych produkcyjnych; reguły i indeks wdrażać osobno przed Hostingiem.

## Review Focus

- Publiczne zapytanie bez warunku statusu — test reguł i źródła klienta.
- Dzień mieszany oraz dzień całkowicie zajęty — test czystego filtra i renderowania.
- Wyścig batcha z rezerwacją — test reguły i transakcyjnego fallbacku.
- Błąd `resource-exhausted`/`unavailable` — test retry i limitu prób.
- Ponowienie tej samej blokady — test deduplikacji i braku dublowania danych.

---

### Task 1: Czyste reguły filtrowania i retry

**Files:**
- Create: `lib/calendar/public.mjs`
- Create: `lib/calendar/bulk.mjs`
- Modify: `calendar-worker/calendar.test.mjs`

**Interfaces:**
- `publicCalendarSlots(slots, now)` zwraca wyłącznie status `available` możliwy do rezerwacji.
- `uniqueAvailableSlots(slots)`, `chunkSlots(slots, size)`, `retryWithBackoff(operation, options)` są używane przez klienta Firestore.

- [ ] Napisać testy dla dnia mieszanego, dnia całkowicie zajętego, deduplikacji i retry.
- [ ] Uruchomić testy i potwierdzić czerwony wynik.
- [ ] Zaimplementować minimalne funkcje w dwóch modułach.
- [ ] Uruchomić `node --test calendar-worker/calendar.test.mjs` i potwierdzić zielony wynik.

### Task 2: Prywatne zapytanie publiczne i bezpieczne batchowanie

**Files:**
- Modify: `lib/calendar/client.ts`
- Modify: `components/AvailabilityCalendar.tsx`
- Modify: `components/CalendarAdmin.tsx`
- Modify: `firestore.rules`
- Modify: `firebase.json`
- Create: `firestore.indexes.json`
- Modify: `calendar-worker/calendar.test.mjs`

**Interfaces:**
- `watchPublicSlots(month, onChange, onError)` pobiera tylko `status == available` oraz zakres miesiąca.
- `watchAdminSlots(onChange, onError)` zachowuje pełny odczyt dla administratora.
- `blockSlots` używa chunków 450, retry/backoff i fallbacku transakcyjnego przy konflikcie.

- [ ] Dodać testy źródła publicznego zapytania, reguły statusu i zachowania race.
- [ ] Uruchomić testy czerwone.
- [ ] Rozdzielić watchery, dodać indeks, regułę publicznego odczytu tylko wolnych dokumentów i zabezpieczenie admina przed nadpisaniem `booked`.
- [ ] Zastąpić transakcje po 50 batchami z retry oraz fallbackiem.
- [ ] Uruchomić testy zielone.

### Task 3: UI pacjenta i obsługa wyścigu

**Files:**
- Modify: `components/AvailabilityCalendar.tsx`
- Modify: `app/page.tsx`
- Modify: `app/rezerwacja/page.tsx`
- Modify: `calendar-worker/calendar.test.mjs`

- [ ] Dodać testy, że UI nie zawiera etykiet zajętych/zablokowanych godzin i resetuje formularz po konflikcie.
- [ ] Usunąć informację o oznaczaniu zajętych godzin i pokazywać wyłącznie wolne godziny.
- [ ] Po konflikcie rezerwacji zamknąć nieaktualny formularz, pokazać spokojny komunikat i pozostawić listenerowi odświeżenie listy.
- [ ] Uruchomić testy zielone.

### Task 4: Pomiar i dokumentacja

**Files:**
- Create: `scripts/measure-calendar.mjs`
- Modify: `docs/superpowers/sdd/2026-11-30-kalendarz-quota-publiczny-widok-plan/progress.md`

- [ ] Dodać deterministyczny pomiar dla 300 slotów: liczba commitów, odczytów i zapisów przed/po.
- [ ] Uruchomić pomiar i zapisać wynik wraz z ograniczeniem, że nie wykonuje destrukcyjnej operacji na produkcji.

### Task 5: Build, reguły, deploy i kontrola produkcji

**Files:**
- Generated: `out/` (build artifact)

- [ ] Uruchomić pełne testy, `npm.cmd run build` i walidację sitemap.
- [ ] Wdrożyć `firebase deploy --only firestore:rules,firestore:indexes`.
- [ ] Wdrożyć `firebase deploy --only hosting`.
- [ ] Sprawdzić HTTP 200, publiczne zapytanie bez statusów booked/blocked w kodzie i brak błędów konsoli.

