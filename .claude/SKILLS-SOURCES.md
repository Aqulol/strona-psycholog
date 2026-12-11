# Skille Claude w tym repo

Skille w `.claude/skills/` są skopiowane (vendored) z publicznych repozytoriów i przypięte do konkretnych commitów.
Nie aktualizują się same: aktualizacja = świadome ponowne skopiowanie i przegląd zmian.
Bez hooków, bez pluginów, bez zmiany dostawcy modelu. Przegląd: ręczny + NVIDIA SkillSpector (`--no-llm`) 2026-12-10;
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
| frontend-patterns, verification-loop, coding-standards + agenci (planner, architect, code-reviewer, security-reviewer, build-error-resolver) w `.claude/agents/` + komendy (/plan, /build-fix, /verify) w `.claude/commands/` | github.com/worldflowai/everything-claude-code (fork affaan-m/everything-claude-code) | 432485b | MIT | Sam tekst, bez skryptów. Przegląd ręczny 2026-12-11: brak wysyłki danych. Pominięte: hooki (blokada `npm run dev` bez tmux, blokada nowych .md, auto-prettier, zapisy sesji), MCP, `setup-pm` (preferuje bun, strona używa npm), skille dublujące wbudowane (security-review, code-review). |
