# Dziennik biegów

Jeden ekran do zapisywania biegów: wpisujesz datę, dystans i czas, a aplikacja pokazuje tempo na kilometr i sumę kilometrów tygodnia. Bez kont i bez logowania, ciemny wygląd z dużymi liczbami. Zwykła strona (HTML, CSS i JavaScript) w `public/index.html`, bez budowania.

## Uruchomienie lokalne

`npm start`

Polecenie sprawdza wymagania (Node.js 26 albo nowszy, wersja w `mise.toml`) i otwiera stronę w przeglądarce. Aplikacja nie ma usług lokalnych ani zmiennych środowiska.

## Testy i sprawdzenie projektu

- `npm run verify`: instaluje zależności z `package-lock.json`, uruchamia testy w przeglądarce (Chromium, rozdzielczości 1280×800 i 390×844) i skanuje historię gita pod kątem sekretów (gitleaks).
- `npm ci && npm run test:uslugi`: testy, które wymagają usług lokalnych; na razie ich nie ma.

Testy otwierają `public/index.html` wprost z dysku. Przeglądarki Playwright są w obrazie kontenera projektu; poza nim doinstaluj je poleceniem `npx playwright install chromium`.
