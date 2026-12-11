Dopóki context/foundation/start.md nie ma sekcji „## Lista końcowa”, przy prośbie o budowę albo zmianę sesja czyta /tmp/przebieg-rozmowy-82t7t2u6/grupa-1/kopia/docs/start-projektu.md i działa według niego.
Gdy człowiek w rozmowie mówi „zrób zmianę”, „zrób <ID kawałka>”, „zrób kolejny kawałek”, „kontynuuj <change-id>” albo „co się dzieje?”, albo gdy kończy się wywołanie autopilota uruchomione w tle, sesja czyta /tmp/przebieg-rozmowy-82t7t2u6/grupa-1/kopia/docs/sesja-glowna.md i działa według niego. Krok claude -p autopilota (ma w środowisku zmienną AUTOPILOT_KROK) tego nie robi i nie uruchamia autopilota.

## Wygląd

brak: jeden prosty ekran, wygląd zwykłym CSS w `public/index.html` (ciemne tło `#121212`, karty `#1e1e1e`, akcent `#fc4c02`); żadna sesja nie dodaje biblioteki wyglądu.

## Uruchomienie lokalne

`npm start`

Sprawdza wymagania (Node.js 26 albo nowszy) i otwiera `public/index.html` w przeglądarce, tak jak używa go właścicielka. Aplikacja nie ma usług lokalnych, zmiennych środowiska ani zasobów lokalnych, które mogłyby kolidować z innym projektem.

## Testy w CI

`npm ci && npm run test:uslugi`

Uruchamia testy wymagające usług lokalnych z folderu `tests-uslugi/`; na razie takich nie ma (polecenie wypisuje to i kończy się kodem 0). Testy przeglądarkowe strony (`tests/`, Playwright, Chromium w 1280×800 i 390×844, strona otwierana z dysku przez `file://`) biegną w poleceniu sprawdzającym.

## Usługi testów

brak (aplikacja nie używa usług lokalnych w testach)

## Verify

Run `npm run verify` before every commit that changes a file outside `context/`; a commit of only files in `context/` runs no check. When the command installs the dependencies and the commit does not change the lock file of the dependencies, run only its part without the install. It runs lint, typecheck, tests and a secret scan of the git history and exits non-zero if anything fails.

Last passing run (2026-12-11):

```
4 passed (1.4s)
INF no leaks found
```
