// Testy, które wymagają usług lokalnych (np. bazy): osobne polecenie, które uruchamia autopilot po poleceniu
// sprawdzającym. Aplikacja nie ma żadnych usług lokalnych, więc na razie nie ma takich testów.
// Kawałek roadmapy, który doda taki test, kładzie go w tests-uslugi/ (pliki *.spec.js) i dopisuje usługę
// w sekcji „Usługi testów” w CLAUDE.md, oraz dodaje playwright.uslugi.config.js.
import { existsSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const folder = 'tests-uslugi';
const sa = existsSync(folder) && readdirSync(folder).some((f) => f.endsWith('.spec.js'));
if (!sa) {
  console.log('Brak testów wymagających usług lokalnych (aplikacja nie ma usług).');
  process.exit(0);
}
const wynik = spawnSync('npx', ['playwright', 'test', '--config', 'playwright.uslugi.config.js'], {
  stdio: 'inherit',
});
process.exit(wynik.status ?? 1);
