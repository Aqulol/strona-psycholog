#!/usr/bin/env node
// PreToolUse: blokuje edycję sekretów i konfiguracji produkcyjnej (Firebase).
// Zmiana tych plików wymaga wyraźnej zgody Grzegorza: wtedy edytuj je ręcznie albo tymczasowo wyłącz hook.
let input = '';
process.stdin.on('data', chunk => (input += chunk));
process.stdin.on('end', () => {
  let path = '';
  try {
    const data = JSON.parse(input);
    path = data.tool_input?.file_path ?? data.tool_input?.notebook_path ?? '';
  } catch {
    process.exit(0);
  }
  const name = path.replace(/\\/g, '/').split('/').pop();
  const protectedFile =
    /^\.env(\..*)?$/.test(name) && name !== '.env.example' ||
    ['firebase.json', '.firebaserc', 'firestore.rules', 'storage.rules', 'firestore.indexes.json'].includes(name) ||
    /^wrangler\.(toml|jsonc?)$/.test(name);
  if (protectedFile) {
    console.error(`Zablokowano edycję ${name}: to sekrety lub konfiguracja produkcyjna. Zapytaj Grzegorza o zgodę i opisz zmianę.`);
    process.exit(2);
  }
  process.exit(0);
});
