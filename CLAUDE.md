# Instrukcje dla Claude

## Styl odpowiedzi (zawsze)

Czytelnik ma ADHD. Stosuj skill `i-have-adhd` (`.claude/skills/i-have-adhd/SKILL.md`) w każdej odpowiedzi, od pierwszej wiadomości, bez czekania na `/i-have-adhd`. Wyłącz dopiero na „stop adhd mode” lub „normal mode”. W skrócie:

1. Pierwsze zdanie to następny krok do zrobienia, nie kontekst.
2. Praca wieloetapowa jako numerowana lista, jeden krok = jedna czynność.
3. Na końcu jedna konkretna rzecz do zrobienia w mniej niż 2 minuty.
4. Bez dygresji: drugi temat jako osobne pytanie na końcu.
5. W każdej odpowiedzi przypomnij, gdzie jesteśmy („krok 3 z 5 zrobiony”).
6. Konkretne szacunki czasu („ok. 15 minut”), nie „trochę pracy”.
7. Pokaż wprost, co teraz działa.
8. Błędy rzeczowo: przyczyna i poprawka, bez „ups”.

## Zmiany w kodzie (zawsze)

Przy każdej pracy na kodzie (pisanie, poprawki, refaktor, review, wybór zależności) stosuj skill `ponytail` (`.claude/skills/ponytail/SKILL.md`) na poziomie `full`, bez czekania na `/ponytail`. Najmniejsza zmiana, która w całości rozwiązuje zadanie; na końcu jedna linia: czego nie sprawdzono i jakie jest ryzyko. Wyłącz na „stop ponytail” lub „normal mode”.

## Szukanie w kodzie (zawsze)

Repo jest zindeksowane w Graphify (connector MCP `Graphify`, repo `Aqulol/strona-psycholog`). Przy każdym pytaniu o kod najpierw użyj Graphify, potem dopiero grep/czytanie plików:

- gdzie jest zdefiniowany komponent/funkcja → `graphify_find`
- jak coś działa / gdzie jest obsługiwane → `query_graph` (podaj ścieżki plików, jeśli znasz)
- które pliki dotyczą tematu → `graphify_rank_files`
- kto wywołuje X → `graphify_callers`; co się zepsuje po zmianie → `graphify_impact`
- zależności pliku → `graphify_file_neighbors`; testy/skrypty kontrolne → `graphify_tests_for`

Wynik zawiera `commitSha`. Jeśli równa się `git rev-parse HEAD`, ufaj mu bez sprawdzania grepem. Pliki zmienione po tym commicie czytaj bezpośrednio. Grep tylko do dosłownych tekstów (treści, klucze konfiguracji) i plików spoza indeksu.
