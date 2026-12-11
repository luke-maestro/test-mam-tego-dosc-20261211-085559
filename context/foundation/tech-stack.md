---
starter_id: prototyp
package_manager: npm
project_name: dziennik-biegow
hints:
  language_family: js
  team_size: solo
  deployment_target: cloudflare-pages
  ci_provider: github-actions
  ci_default_flow: auto-deploy-on-merge
  bootstrapper_confidence: best-effort
  path_taken: standard
  quality_override: false
  self_check_answers: null
  has_auth: false
  has_payments: false
  has_realtime: false
  has_ai: false
  has_background_jobs: false
---

## Why this stack

Dziennik biegów to jeden ekran dla jednej biegaczki: trzy pola, dwa proste obliczenia (tempo i suma tygodnia) i zapis w przeglądarce jej telefonu, bez kont, bez bazy i bez usług z zewnątrz. Aplikacja nie słucha na żadnym porcie, więc serwer ani framework nic by tu nie dodały, a zostaje przy technologii zaakceptowanego prototypu: zwykłej stronie HTML, CSS i JavaScript bez budowania. Biblioteka wyglądu nie jest potrzebna: ciemne tło `#121212`, karty `#1e1e1e`, akcent `#fc4c02` i duże liczby tempa i dystansu z prototypu da się zapisać zwykłym CSS, więc ten wygląd i motyw powstają bez żadnej biblioteki ekranów. Szkielet to strona prototypu kopiowana bez zmian do `public/index.html`; zapis w `localStorage` i pusta lista na starcie dochodzą w kawałkach. Usług zewnętrznych aplikacja nie potrzebuje, a podgląd gałęzi i darmowy hosting statycznej strony ocenia krok infrastruktura.

## Testy przeglądarkowe

Narzędzie: Playwright 1.65.0 z klientem w JavaScripcie (język projektu), pakiet projektu w tej samej wersji 1.65.0, uruchamiany wprost, bez docker run, w kontenerze projektu z obrazu factory-projekt:v1.65.0-1 (zbudowanego z obrazu mcr.microsoft.com/playwright:v1.65.0-noble@sha256:6e3fb709361521eb27161606e6da6d2674e5e89fa16516cb37d6fdd91372273d, z Chromium tej wersji, node, python3 i pip), na komputerze, na którym Factory buduje, bez roota.

Kawałki sprawdzają kroki scenariusza pierwszej wersji w Chromium w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844, ze sprawdzeniem układu w obu (bez przewijania w poziomie, elementy kroku widoczne i klikalne). Scenariusz ma 2 kroki, więc to aplikacja mała: oba kroki biegną w obu rozdzielczościach. Strona jest podawana na czas testów statycznie, lokalnie, na porcie 4173.
