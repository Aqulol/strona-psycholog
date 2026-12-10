# Kalendarz cyklicznych terminów — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rozbudować własny kalendarz o rezerwację z e-mailem i telefonem, tworzenie zablokowanych terminów oraz cotygodniowe serie do 52 tygodni, a następnie osadzić go na stronie głównej.

**Architecture:** Zachowujemy statyczny eksport Next.js i istniejący Firebase Web SDK. Każde wystąpienie serii jest osobnym dokumentem `calendarSlots`, a rezerwacja pozostaje atomową transakcją zmieniającą status i tworzącą prywatny dokument `calendarBookings`. Komponent publiczny zostanie użyty zarówno na `/rezerwacja/`, jak i w sekcji strony głównej.

**Tech Stack:** Next.js 15, React 19, TypeScript, Firebase Auth/Firestore, Node test runner, Firebase Hosting.

**Spec:** `docs/superpowers/specs/2026-11-30-kalendarz-cykliczne-terminy-design.md`

## Global Constraints

- Nie synchronizować z Booksy ani z zewnętrznym kalendarzem.
- Seria „bez końca” oznacza jawnie 52 tygodnie do przodu.
- Publiczne dokumenty terminów nie zawierają danych pacjentów.
- Rezerwacja wymaga imienia, poprawnego e-maila i telefonu.
- Nie nadpisywać istniejących terminów podczas tworzenia serii.
- Nie zbierać opisu trudności ani danych medycznych.

## Review Focus

- Termin rozpoczynający się w przeszłości, z końcem przed początkiem lub dłuższy niż 4 godziny — komunikat wskazuje konkretną przyczynę.
- Seria obejmująca zmianę czasu letni/zimowy — lokalna godzina pozostaje stała.
- Seria kolidująca z istniejącym terminem — żaden dokument nie zostaje nadpisany.
- Pacjent wysyłający rezerwację bez telefonu lub z równoległą rezerwacją — formularz i reguły odrzucają dane.
- Widok mobilny strony głównej — kalendarz pozostaje klikalny i nie powoduje poziomego przewijania.

---

### Task 1: Model serii i czytelna walidacja

**Files:**
- Modify: `lib/calendar/model.mjs`
- Test: `calendar-worker/calendar.test.mjs`

**Interfaces:**
- Produces `weeklySlotInputs(start: string, end: string, count: number, status: SlotStatus, now?: Date)` returning normalized slots with stable IDs.
- Existing `normalizeSlotInput` keeps its output shape and actionable Polish errors.

- [ ] Write failing tests for counts 1/10/25/52, invalid count, DST-safe local weekly time, and detailed validation errors.
- [ ] Run `node --test calendar-worker/calendar.test.mjs` and verify the new tests fail.
- [ ] Implement `weeklySlotInputs` using local-date week increments and `normalizeSlotInput` for every occurrence.
- [ ] Run the calendar tests and verify all pass.

### Task 2: Safe Firestore creation of single and recurring slots

**Files:**
- Modify: `lib/calendar/client.ts`
- Test: `calendar-worker/calendar.test.mjs`

**Interfaces:**
- `createRecurringSlots(start: string, end: string, status: SlotStatus, count: number): Promise<CalendarSlot[]>`.
- `createSlot` delegates to the recurring implementation with count `1`.

- [ ] Add source-level tests asserting the API uses a transaction, reads all target IDs before writes, and rejects existing IDs.
- [ ] Run tests to verify they fail.
- [ ] Implement a Firestore transaction that checks all refs before writing and reports the first conflict without partial writes.
- [ ] Keep admin-only write behavior and existing status changes intact.
- [ ] Run tests and verify pass.

### Task 3: Admin form for status and recurrence

**Files:**
- Modify: `components/CalendarAdmin.tsx`
- Modify: `app/editorial.css`

**Interfaces:**
- Form fields: start, end, status (`available`/`blocked`), recurrence (`1`/`10`/`25`/`52`).
- Success message reports the number of created slots; conflict and validation errors remain visible.

- [ ] Add UI-level source tests for status and recurrence controls, actionable date validation, min datetime, and automatic 50-minute end default.
- [ ] Run tests to verify the new expectations fail.
- [ ] Implement the controls and submit through `createRecurringSlots`.
- [ ] Add responsive styles for select controls, helper text, and action layout.
- [ ] Run build/type checks and verify the panel renders without hydration errors.

### Task 4: Public patient booking and homepage placement

**Files:**
- Modify: `components/AvailabilityCalendar.tsx`
- Modify: `app/page.tsx`
- Modify: `app/editorial.css`
- Modify: `firestore.rules`

**Interfaces:**
- Public booking requires name, email and phone; the existing atomic reservation API remains the only write path.
- Calendar component accepts no required props and is safe to render in both page contexts.

- [ ] Add tests for required phone input and Firestore phone length validation.
- [ ] Run tests to verify failure.
- [ ] Make phone required in the public form, validate it client-side and in rules, and keep medical-data warning visible.
- [ ] Add a homepage section with a clear heading, short explanation and embedded calendar component; keep the full `/rezerwacja/` page.
- [ ] Add responsive styles and accessible labels/focus states.
- [ ] Run build, link checks and calendar tests.

### Task 5: Privacy copy and production verification

**Files:**
- Modify: `app/polityka-prywatnosci/page.tsx`
- Test: `calendar-worker/calendar.test.mjs`

- [ ] Add privacy copy explaining that scheduling name, email and phone are stored for appointment handling, without medical descriptions.
- [ ] Run `npm run build`, calendar tests, link/sitemap checks and inspect generated homepage HTML for the calendar heading.
- [ ] Deploy with `firebase deploy --only hosting,firestore:rules`.
- [ ] Verify live homepage, `/rezerwacja/` and `/admin/kalendarz/` return HTTP 200 and perform a browser smoke test of the public form and admin login.
