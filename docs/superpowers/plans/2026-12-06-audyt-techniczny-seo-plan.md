# Audyt techniczny i SEO — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Zweryfikować i bezpiecznie poprawić techniczną jakość całego eksportu strony bez zmiany wyglądu, treści merytorycznych ani funkcji rezerwacji.

**Architecture:** Audyt działa na statycznym eksporcie `out/` oraz na źródłach Next.js. Wspólne kontrole pozostają w skryptach audytowych; poprawki są wprowadzane w źródłach i sprawdzane przez build oraz crawl HTTP produkcji.

**Tech Stack:** Next.js 15, React 19, TypeScript, static export, Firebase Hosting, Node test runner, parse5.

**Spec:** `docs/superpowers/specs/2026-12-06-audyt-techniczny-seo-design.md`

## Global Constraints

- Nie zmieniać wyglądu, kolorystyki, typografii, układu, treści merytorycznych ani adresów URL.
- Nie usuwać istniejących formularzy, rezerwacji, kalendarza ani integracji.
- Nie dodawać ukrytych treści, danych pacjentów ani analityki bez zgody.
- Nie wdrażać zmian produkcyjnych przed przejściem builda i testów.

## Review Focus

- CSP musi dopuszczać tylko faktycznie używane endpointy i integracje — test `check:conversions`.
- Zewnętrzny widget TwojPsycholog nie może zostać zablokowany — test eksportu i kontrola CSP.
- Obrazy dekoracyjne i informacyjne muszą zachować alt, wymiary i stabilny layout — audyt statyczny.
- Każda strona musi zachować jeden H1, canonical, metadata i SSR HTML — `check:indexability`.
- Menu, formularze i kalendarz nie mogą mieć regresji — istniejące testy browser/worker oraz build.

### Task 1: Ustalenie baseline i audyt

**Files:**
- Read: `scripts/audit-static-seo.mjs`, `scripts/check-indexability.mjs`, `scripts/check-export.mjs`, `firebase.json`
- Test: existing scripts and a generated audit summary

- [ ] Uruchomić audyt statyczny, indeksowalności, eksportu, konwersji i sitemap.
- [ ] Porównać lokalny eksport z produkcją przez `check-hosting.mjs`.
- [ ] Zapisać tylko potwierdzone problemy; nie poprawiać ostrzeżeń wynikających z celowej optymalizacji hero/header.

### Task 2: Naprawa potwierdzonych problemów technicznych

**Files:**
- Modify: `firebase.json` lub `lib/contact-endpoint.mjs` tylko jeśli baseline potwierdzi niespójność CSP.
- Modify: `scripts/*` tylko w celu dodania stabilnych kontroli, nie do wyciszania błędów.

- [ ] Dodać test reprodukujący potwierdzoną niespójność.
- [ ] Naprawić minimalną warstwę źródłową, zachowując wszystkie wymagane integracje.
- [ ] Uruchomić test jednostkowy przed i po poprawce.

### Task 3: Kontrole obrazów, SEO, dostępności i linków

**Files:**
- Modify: istniejący skrypt audytowy lub dodać `scripts/check-technical-audit.mjs`.
- Test: `node scripts/check-technical-audit.mjs`.

- [ ] Sprawdzać jeden H1, brak przeskoków nagłówków, title/description/canonical, JSON-LD i linki wewnętrzne.
- [ ] Sprawdzać `alt`, `width`, `height`, lazy loading z wyjątkami dla logo/hero.
- [ ] Nie wymuszać zmian w komponentach, jeśli audyt nie potwierdzi problemu.

### Task 4: Build, regresja i wdrożenie

**Files:**
- Generated: `out/` via build only.

- [ ] Uruchomić `npm.cmd run build`.
- [ ] Uruchomić `npm.cmd run check:export`, `npm.cmd run check:indexability`, `npm.cmd run check:conversions` i testy kalendarza.
- [ ] Wykonać crawl lokalny i produkcyjny.
- [ ] Wdrożyć `firebase deploy --only hosting --project psychologplebaniak-e448`.
- [ ] Po wdrożeniu sprawdzić robots, sitemap, HTTP statusy, canonicale i H1.
