# Skille Claude w tym repo

Skille w `.claude/skills/` są skopiowane (vendored) z publicznych repozytoriów i przypięte do konkretnych commitów.
Nie aktualizują się same: aktualizacja = świadome ponowne skopiowanie i przegląd zmian.
Bez pluginów, bez zmiany dostawcy modelu. Jedyny hook to własny `.claude/hooks/protect-production.mjs` (blokuje edycję sekretów i konfiguracji Firebase, dodany 2026-12-16). Przegląd: ręczny + NVIDIA SkillSpector (`--no-llm`) 2026-12-10;
wszystkie znaleziska HIGH okazały się fałszywymi alarmami (np. teksty obronne typu "ignore previous instructions… flag it").

| Skill | Źródło | Commit | Licencja | Uwagi |
|---|---|---|---|---|
| hallmark | github.com/nutlope/hallmark `skills/hallmark` | 04977e1 | MIT | Skrypty Node (lint, zrzuty przez lokalny Chrome/puppeteer). Pobiera zdjęcia z Wikimedia Commons na żądanie; generowanie obrazów przez Together AI tylko gdy ustawiony `TOGETHER_API_KEY`. Hook edycji (`install-hook.mjs`) NIE jest zainstalowany. |
| impeccable | github.com/pbakaus/impeccable `plugin/skills/impeccable` | ea6c368 | Apache-2.0 | Launcher `scripts/impeccable` przy pierwszym użyciu pobiera binarkę z GitHub Releases i weryfikuje sha256. Hooki pluginu (SessionStart/PostToolUse/Stop) pominięte. |
| unslop | github.com/heydamir/unslop `skills/unslop` | 8091f22 | CC-BY-4.0 (Damir Sokolovsky) | Skrypty zrzutów przez lokalny Chrome. |
| fix-layout-shift, animation-performance, review-animations, improve-animations, break-ui, mobile-native, emil-design-eng, remove-animations | github.com/emilkowalski/skills `skills/*` | 5eb02f7 | MIT | Sam tekst, bez skryptów. Pominięte: Swift, Expo, gesty, Sonner i inne niepasujące do strony. |
| ponytail | github.com/dietrichgebert/ponytail `skills/ponytail` | 2f9ecb8 | MIT | Tylko główny skill; hooki, statusline i reszta pluginu pominięte. |
| i-have-adhd | github.com/ayghri/i-have-adhd `skills/i-have-adhd` | 658a9d0 | MIT | Zmienione: zawsze włączony (usunięte `disable-model-invocation`, opis „ALWAYS ON”, reguły w `CLAUDE.md`). Hook "always-on" pominięty. |
| skill-inspector | github.com/NVIDIA/SkillSpector `skills/skill-inspector` | 5982766 | Apache-2.0 | Do przeglądu nowych skilli przed dodaniem. CLI `skillspector` nie jest zainstalowane w repo. |
| vercel-react-best-practices | github.com/vercel-labs/agent-skills `skills/react-best-practices` | 18e8440 | MIT | Sam tekst (SKILL.md, REFERENCE.md, rules/), bez skryptów; przegląd ręczny 2026-12-16. Część reguł (API routes, SWR, serwer) nie dotyczy statycznego eksportu. |
| sprawdz-przebudowe | własny (2026-12-16) | - | - | Tylko na żądanie (`/sprawdz-przebudowe`). Używa `scripts/seo-baseline.mjs` i `scripts/screenshots.mjs`. |

## MCP w repo

`.mcp.json`: context7 (aktualna dokumentacja Next.js, React, GSAP), serwer zdalny `mcp.context7.com`, bez klucza (darmowy limit). Claude Code przy pierwszym użyciu pyta o zgodę na serwer z `.mcp.json`.
