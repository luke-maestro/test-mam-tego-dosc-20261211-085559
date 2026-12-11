// Uruchomienie lokalne: sprawdza wymagania, a potem otwiera stronę tak, jak używa jej właścicielka,
// czyli w przeglądarce. Aplikacja nie ma usług ani zmiennych środowiska i nie zajmuje żadnego zasobu
// lokalnego (ani portu, ani bazy, ani kontenera), więc nic nie koliduje z innym projektem.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const wymagana = 26;
const aktualna = Number(process.versions.node.split('.')[0]);
if (aktualna < wymagana) {
  console.error(
    `Wymagany Node.js ${wymagana} albo nowszy (jest ${process.versions.node}). ` +
      'Zainstaluj go poleceniem: mise install (wersja jest w mise.toml).',
  );
  process.exit(1);
}

const plik = path.resolve('public/index.html');
if (!existsSync(plik)) {
  console.error(`Brak pliku ${plik}. Uruchom polecenie w głównym folderze projektu.`);
  process.exit(1);
}

const adres = pathToFileURL(plik).href;
console.log(`Dziennik biegów: ${adres}`);

const polecenie =
  process.platform === 'darwin'
    ? ['open', [adres]]
    : process.platform === 'win32'
      ? ['cmd', ['/c', 'start', '', adres]]
      : ['xdg-open', [adres]];

const dziecko = spawn(polecenie[0], polecenie[1], { stdio: 'ignore', detached: true });
dziecko.on('error', () => {
  console.log('Nie udało się otworzyć przeglądarki sama: otwórz powyższy adres w przeglądarce.');
});
dziecko.on('spawn', () => dziecko.unref());
