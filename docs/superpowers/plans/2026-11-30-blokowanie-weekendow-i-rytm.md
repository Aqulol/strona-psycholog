# Blokowanie weekendów i rytm powtarzania — plan wdrożenia

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Dodać w panelu administratora blokowanie terminów co 2 lub co 3 tygodnie oraz przygotować bezpieczne zablokowanie wskazanych weekendów 2026/2027.

**Architecture:** Obecny formularz masowej blokady zachowuje zakres dat, godziny i wybór dni tygodnia. Nowy interwał tygodniowy filtruje kandydatów względem tygodnia zawierającego datę początkową; pojedyncze weekendy są blokowane osobną operacją, aby nie pomylić ich z regularną serią.

**Tech Stack:** Next.js static export, React, Firebase Firestore client SDK, Node test runner.

**Spec:** Prośba użytkownika z 2026-11-30.

## Global Constraints

- Nie zmieniać statusów zarezerwowanych terminów na zablokowane.
- Pacjent nadal ma widzieć wyłącznie wolne terminy.
- Terminy sesji pozostają o pełnych godzinach i trwają 50 minut.
- Teksty panelu pozostają po polsku.

## Review Focus

- Interwał 2/3 tygodnie nie może obejmować tygodni pomiędzy wybranymi tygodniami.
- Zmiana daty początkowej musi zmieniać kotwicę rytmu w sposób przewidywalny.
- Pojedynczy weekend sobota+niedziela musi zablokować oba dni, ale pominąć istniejące rezerwacje.
- Po zablokowaniu publiczne wolne dokumenty muszą zostać usunięte.
- Powtórne uruchomienie tej samej blokady nie może dublować danych.

### Task 1: Interwał blokady

**Files:**
- Modify: `lib/calendar/model.mjs`
- Modify: `components/CalendarAdmin.tsx`
- Test: `calendar-worker/calendar.test.mjs`

- [ ] Dodać testy interwału tygodniowego dla 1, 2 i 3 tygodni oraz granic zakresu.
- [ ] Dodać funkcję `matchesWeekInterval(dateValue, anchorValue, interval)` i użyć jej przy wyznaczaniu kandydatów.
- [ ] Dodać select „Powtarzaj co” z opcjami 1, 2 i 3 tygodnie.
- [ ] Uruchomić testy i build.

### Task 2: Zablokowanie wskazanych weekendów

**Files:**
- Existing deployed admin flow through `/admin/kalendarz/`.

- [ ] Zalogować się jako administrator.
- [ ] Wykonać siedem blokad zakresów sobota–niedziela dla dat podanych przez użytkownika.
- [ ] Sprawdzić komunikaty, liczbę zablokowanych terminów i widok publiczny.

### Task 3: Publikacja i weryfikacja

- [ ] Uruchomić `node --test calendar-worker/calendar.test.mjs`.
- [ ] Uruchomić `npm.cmd run build`.
- [ ] Wdrożyć hosting Firebase.
- [ ] Potwierdzić, że publiczne terminy z tych weekendów nie są dostępne.
