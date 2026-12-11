---
project: dziennik-biegow
researched_at: 2026-12-11
recommended_platform: Cloudflare Workers ze statycznymi plikami (Workers Static Assets), wdrażane z GitHub Actions
---

## Recommendation

**Run on Cloudflare Workers with static assets (a Worker with no script, only the `public/` folder), deployed by one GitHub Actions workflow on every push to `main`.**

Aplikacja to jedna statyczna strona (`public/index.html`), bez serwera, bazy i kont; biegi zostają w `localStorage` telefonu. Hosting statycznych plików jest tu wystarczający, a Cloudflare ma dla niego darmowy zapas bez limitu żądań o pliki statyczne, wersje zbudowane bez włączenia (`versions upload`), cofnięcie jednym poleceniem (`wrangler rollback`) i adresy wersji z ochroną przez Cloudflare Access. Wybrałem Workers Static Assets, a nie Cloudflare Pages (wpis `cloudflare-pages` w `tech-stack.md` był wskazówką), bo dokumentacja Pages dla nowych statycznych stron i wdrożeń z CLI odsyła do Workers Static Assets, a Pages nie ma stopniowych wdrożeń. Serwer Factory (Tailscale Serve) odpada: daje adres tylko w prywatnej sieci Tailscale, więc biegaczka nie otworzy aplikacji na swoim telefonie bez Tailscale, i nie ma podglądu gałęzi.

**Cost:** 0 zł miesięcznie. Plan Workers Free: „Requests to static assets are free and unlimited”, a ruch jednej osoby (kilka otwarć dziennie) mieści się też w 100 000 żądań dziennie planu Free. Potrzebne jedno darmowe konto Cloudflare i token API do wdrożeń. Nie potwierdziłem w dokumentacji, czy założenie konta Free wymaga karty płatniczej; gdy będzie wymagana, to jest pytanie o płatną usługę dla właściciela, nie decyzja kroku (najgorszy przypadek). Płatnego planu ($5 miesięcznie) aplikacja nie potrzebuje.

## Hosting criteria

- **Podgląd gałęzi i kto go otworzy**: Workers tworzą adres każdej wersji (`<prefiks>-<nazwa>.<subdomena>.workers.dev`) przy `wrangler versions upload`, także z aliasem (`--preview-alias`); adres jest domyślnie publiczny, a włącza się go kluczem `preview_urls` w konfiguracji. Aplikacja jest jednej osoby i bez danych na serwerze, więc adres podglądu nic nie ujawnia poza kodem strony. Zgodnie z wymaganiami wersji próbnej Factory (publikuje tylko workflow z gałęzi głównej) pierwsza wersja ma `preview_urls: false` i nie ma podglądów innych gałęzi; możliwość zostaje do włączenia osobną decyzją · source: https://developers.cloudflare.com/workers/versions-and-deployments/preview-urls/
- **Ochrona podglądu i produkcji**: Cloudflare Access chroni same podglądy („Previews only”) albo cały ruch („All traffic”), z regułą dla konta lub domeny e-mail; wymaga włączonego Zero Trust na koncie. Dokumentacja nie mówi, czy Zero Trust jest w planie Free bez karty (nie potwierdzone). Produkcja pierwszej wersji jest publiczna z założenia: strona nie ma danych, a biegi zostają w przeglądarce telefonu, więc ochrona nie jest potrzebna · source: https://developers.cloudflare.com/workers/configuration/cloudflare-access/
- **Wersja produkcyjna zbudowana bez włączenia**: `npx wrangler versions upload` wgrywa wersję bez ruchu, a `npx wrangler versions deploy` włącza ją (także stopniowo). Pierwsze wdrożenie nowego Workera idzie przez `wrangler deploy`. Pages tego nie ma („Gradual Deployments: not supported”) · source: https://developers.cloudflare.com/workers/configuration/versions-and-deployments/
- **Osobna baza podglądu**: nie dotyczy, bo aplikacja nie ma bazy (dane w `localStorage` przeglądarki, każda przeglądarka ma własne). Podgląd i produkcja mają więc osobne dane z natury · source: https://developers.cloudflare.com/workers/static-assets/
- **Darmowy zapas, gdy właściciel odmówi płatnego planu**: plan Workers Free wystarcza w całości: pliki statyczne bez opłat i bez limitu żądań, do 20 000 plików po 25 MiB na wersję, wersje przechowywane 30 dni (i 100 ostatnich). Aplikacja ma jeden plik · source: https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ i https://developers.cloudflare.com/workers/platform/pricing/

## Operational Story

- **Preview deploys**: w pierwszej wersji brak podglądów innych gałęzi (wymaganie wersji próbnej Factory: publikuje tylko workflow z gałęzi głównej). Gałąź sprawdza się lokalnie (`python3 -m http.server 4173 --directory public` i testy Playwright). Gdy właściciel zechce podglądy: `preview_urls: true` i `npx wrangler versions upload --preview-alias <gałąź>`, z ochroną przez Access „Previews only”.
- **Secrets**: `CLOUDFLARE_API_TOKEN` (token „Edit Cloudflare Workers” zawężony do jednego konta) i `CLOUDFLARE_ACCOUNT_ID` w sekretach repozytorium GitHub, czytane tylko przez workflow wdrożenia; token nie trafia do repo. Rotacja: nowy token w panelu Cloudflare, podmiana sekretu, stary token usunięty. Sama aplikacja nie ma sekretów.
- **Rollback**: `npx wrangler rollback` (bez parametru cofa do wersji sprzed ostatniej; z `<VERSION_ID>` do wskazanej) tworzy nowe wdrożenie w kilka sekund. Można cofnąć tylko do jednej ze 100 ostatnich wersji. Aplikacja nie ma danych serwera ani migracji, więc cofnięcie niczego nie niszczy; biegi w telefonie nie są ruszane.
- **Approval**: człowiek: założenie konta Cloudflare, utworzenie tokenu i wpisanie sekretów, zmiana domeny na własną, włączenie podglądów i Access, przejście na płatny plan. Agent bez nadzoru: wdrożenie z gałęzi głównej przez workflow, cofnięcie wersji.
- **Logs**: log budowy i wdrożenia: `gh run list --workflow deploy.yml` i `gh run view <id> --log`. Aplikacja nie ma kodu po stronie serwera, więc nie ma logów uruchomieniowych (`npx wrangler tail` pokazuje ruch tylko Workerów ze skryptem); stan wdrożeń: `npx wrangler deployments list`.

## Wdrożenie

Pola w kształcie `## Wdrożenie` z `CLAUDE.md` aplikacji; pisze je sesja główna przy pierwszym „Wdrażamy”, gdy właściciel założy konto. Adres znany będzie dopiero po pierwszym wdrożeniu.

- hosting: Cloudflare Workers (statyczne pliki), konto Free
- workflow: .github/workflows/deploy.yml (uruchamiany tylko wysłaniem na `main`)
- krok wdrożenia: Wdróż na Cloudflare (`cloudflare/wrangler-action@v4`, polecenie `deploy`)
- narzędzia z sekretami: cloudflare/wrangler-action
- sekret: polecenie czytające wartość z wejścia i jej nie wypisujące (`gh secret set CLOUDFLARE_API_TOKEN` oraz `gh secret set CLOUDFLARE_ACCOUNT_ID`) < dostępy `cloudflare-api-token` i `cloudflare-account-id` z `## Dostępy`
- cofnięcie: `npx wrangler rollback`
- adres: `https://dziennik-biegow.<subdomena-konta>.workers.dev` (subdomenę nadaje Cloudflare przy pierwszym wdrożeniu)
- punkt zdrowia: ten sam adres, kod 200 (strona statyczna nie ma ustawień, więc nigdy nie zwraca 503)
- kopia: brak
- przywrócenie: brak
- przeniesienie: brak
- porównanie: brak
- konfiguracja: `wrangler.jsonc` z `name: dziennik-biegow`, `compatibility_date` z dnia pierwszego wdrożenia, `assets.directory: ./public`, bez `main`, `preview_urls: false`

## Polecenia na serwerze

- brak

## Sprawy odłożone

- Konto Cloudflare, token API i sekrety repozytorium zakłada człowiek przy pierwszym „Wdrażamy”; do czasu szkieletu i testów lokalnych nie są potrzebne. Skutek: do tego czasu aplikacja działa tylko lokalnie. Kiedy wrócić: przy pierwszym „Wdrażamy”, plik `wrangler.jsonc` i `.github/workflows/deploy.yml`.
- Podglądy innych gałęzi i ochrona Access nie są włączone (wymaganie wersji próbnej Factory). Kiedy wrócić: gdy właściciel poprosi o podgląd gałęzi.

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Konto Cloudflare Free albo Zero Trust poprosi o kartę płatniczą (dokumentacja tego nie rozstrzyga) | M | M | Przy pierwszym „Wdrażamy” zapytać właściciela jak o płatną usługę; aplikacja nie wymaga Access, więc bez Zero Trust też działa |
| Publiczny adres produkcji: ktoś obcy otwiera stronę | H | L | Strona nie ma danych; biegi są w `localStorage` przeglądarki każdego odwiedzającego. Nie wpisywać do kodu żadnych danych biegaczki |
| Utrata biegów: wyczyszczenie danych przeglądarki albo inny telefon | M | M | Znane ograniczenie z opisu (PRD, Non-Goals); nie da się naprawić bez kont i serwera, o czym jest informacja w aplikacji i na liście końcowej |
| Wyciek tokenu API Cloudflare | L | H | Token zawężony do jednego konta i uprawnienia „Edit Cloudflare Workers”, tylko w sekretach GitHub, rotacja po każdym podejrzeniu; sekretu nie wypisywać w logach |
| Podglądy wersji (`preview_urls`) włączone domyślnie i publikujące inną gałąź, wbrew wymaganiom Factory | M | M | `preview_urls: false` w `wrangler.jsonc`; integracja Workers Builds z repozytorium nie jest podłączana, wdraża tylko workflow na `main` |
| Zmiany w narzędziach: wrangler, `cloudflare/wrangler-action@v4`, `actions/checkout@v6`; Pages vs Workers (hint `cloudflare-pages` w `tech-stack.md` nie pasuje do wybranej drogi) | M | L | Przypiąć dokładną wersję wranglera w `package.json` po sprawdzeniu `npm view wrangler version`; polecenia `pages deploy` zastąpione przez `wrangler deploy`; nie podłączać Pages |
| `wrangler deploy` w funkcji Static Assets bez skryptu (`main`): `"binding": "ASSETS"` ważne tylko z `main` | L | L | Konfiguracja bez `main` i bez `binding`; nieznane ścieżki zwracają 404 |
| Wersje starsze niż 30 dni lub poza 100 ostatnimi nie nadają się do cofnięcia | L | L | Cofać tylko do niedawnych wersji; aplikacja bez migracji danych |

## Getting Started

1. Szkielet i testy lokalne bez kont: `public/index.html` z prototypu, `python3 -m http.server 4173 --directory public` i Playwright 1.65.0 (jak w `tech-stack.md`); żadne konto nie jest potrzebne.
2. Przy pierwszym „Wdrażamy” właściciel zakłada darmowe konto Cloudflare i token „Edit Cloudflare Workers” (zawężony do konta), a sesja wpisuje `CLOUDFLARE_API_TOKEN` i `CLOUDFLARE_ACCOUNT_ID` jako sekrety repozytorium (`gh secret set`, wartość z wejścia).
3. Dodać `wrangler.jsonc` (`name`, `compatibility_date` z dnia wdrożenia, `assets.directory: ./public`, `preview_urls: false`) i dodać `wrangler` do `devDependencies` w wersji sprawdzonej `npm view wrangler version`; dokumentacja wymienia funkcje od wersji 3.40.0 (`versions`), 4.34.0 (więcej plików) i 4.102.0 (`--temporary`), a aktualnej wersji głównej nie podaje, więc numer ustala się wtedy poleceniem.
4. Dodać `.github/workflows/deploy.yml`: wyzwalacz `push` na `main`, `actions/checkout@v6`, `cloudflare/wrangler-action@v4` z `apiToken` i `accountId` z sekretów i poleceniem `deploy`; potem krok `curl -fsS --retry 5 <adres>`.
5. Pierwsze wdrożenie idzie przez `wrangler deploy` (tak zaczyna się nowy Worker); kolejne wersje można wgrywać `wrangler versions upload` i włączać `wrangler versions deploy`; cofnięcie: `npx wrangler rollback`.
