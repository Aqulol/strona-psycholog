# Kalendarz ręcznej dostępności Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dodać publiczny kalendarz ręcznej dostępności z rezerwacją terminu i prywatnym panelem administracyjnym.

**Architecture:** Statyczny Next.js renderuje publiczny kalendarz i panel. Firebase Web SDK obsługuje Google Auth oraz Firestore. Reguły Firestore rozdzielają publiczne statusy terminów od prywatnych danych rezerwacji i wymuszają atomową zmianę statusu.

**Tech Stack:** Next.js 15 static export, React 19, TypeScript, Firebase Web SDK, Cloud Firestore, Firebase Authentication, istniejący Cloudflare Worker/Resend.

**Spec:** `docs/superpowers/specs/2026-11-30-kalendarz-rezerwacji-design.md`

## Global Constraints

- Nie synchronizować z Booksy ani z zewnętrznym kalendarzem.
- Nie przechowywać ani nie wysyłać opisu trudności zdrowotnych.
- Panel administracyjny i dane rezerwacji nie mogą być indeksowane ani publicznie odczytywane.
- Zachować obecny statyczny eksport i istniejące formularze kontaktowe.

## Review Focus

- Wyścig dwóch rezerwacji tego samego terminu — test Firestore rules/transaction.
- Próba odczytu prywatnej rezerwacji bez logowania — test reguł.
- Administrator zwalniający lub blokujący termin — test dozwolonych przejść statusu.
- Terminy w przeszłości i zmiana strefy czasowej — test normalizacji ISO i Europe/Warsaw.
- Brak konfiguracji Firebase — publiczna strona pokazuje bezpieczny komunikat, nie udaje działającej rezerwacji.

---

### Task 1: Konfiguracja i model danych

**Files:**
- Modify: `package.json`, `package-lock.json`, `firebase.json`, `firestore.rules`, `.env.example`
- Create: `lib/calendar/types.ts`, `lib/calendar/config.ts`
- Test: `calendar-worker/calendar.test.mjs`

**Interfaces:**
- Produces `CalendarSlot`, `CalendarBooking`, `slotIdFor(startIso)` and `normalizeSlotInput()` for UI tasks.

- [ ] Write failing tests for slot ID normalization, allowed status values and rejection of past/malformed slots.
- [ ] Run the focused test and verify it fails because the calendar module does not exist.
- [ ] Add Firebase dependency, environment names, Firestore target configuration and secure rules.
- [ ] Implement pure model/config helpers with Europe/Warsaw display and UTC storage.
- [ ] Run focused tests and `npm run check:redirects`.

### Task 2: Public calendar and reservation flow

**Files:**
- Create: `lib/calendar/client.ts`, `components/AvailabilityCalendar.tsx`, `app/rezerwacja/page.tsx`
- Modify: `app/editorial.css`, `app/globals.css`, `lib/site.ts`, `scripts/check-export.mjs`
- Test: `scripts/check-calendar.mjs`

**Interfaces:**
- Consumes model helpers from Task 1.
- Produces public route `/rezerwacja/` and atomic `reserveSlot(slot, form)` behavior.

- [ ] Write failing export tests for the route, noindex-safe copy, disabled occupied slots and visible booking form.
- [ ] Run the tests and verify the new route/assertions fail.
- [ ] Implement month/day/slot UI, loading/error/empty states and reservation transaction without exposing booking documents.
- [ ] Add descriptive links from homepage/contact navigation without adding a second Booksy widget.
- [ ] Run focused export tests and a production build.

### Task 3: Private administrator panel

**Files:**
- Create: `components/CalendarAdmin.tsx`, `app/admin/kalendarz/page.tsx`
- Modify: `app/robots.ts`, `scripts/check-export.mjs`, `app/editorial.css`
- Test: `scripts/check-calendar-admin.mjs`

**Interfaces:**
- Consumes Firestore helpers from Tasks 1–2.
- Produces Google sign-in, slot creation, status controls and logout.

- [ ] Write failing tests for auth-gated admin copy and available/booked/blocked controls.
- [ ] Run tests and verify failure.
- [ ] Implement Google sign-in, admin-email guard, slot editor and status actions.
- [ ] Add noindex metadata and ensure the route is excluded from sitemap.
- [ ] Run focused tests and `npm run check:export`.

### Task 4: End-to-end verification and deployment

**Files:**
- Modify: `README-WDROZENIE.md` or create `docs/kalendarz/URUCHOMIENIE.md`

- [ ] Document enabling Firestore and Google provider, adding web app config, and deploying rules.
- [ ] Run all focused tests, `npm run build`, `npm run check:export`, `npm run check:sitemap`, and `npm run check:indexability`.
- [ ] Use local preview/browser checks at desktop and 390px widths.
- [ ] Deploy Hosting and Firestore rules after Firebase configuration is available.
