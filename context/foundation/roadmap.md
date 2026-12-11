---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
updated: 2026-12-11
prd_version: 1
---

# Roadmap: Dziennik biegów

> Derived from `context/foundation/prd.md` (v1). Items in dependency order; the table is the index.

## At a glance

| ID   | Change ID                   | Outcome (user can …)                                                                                          | Prerequisites | PRD refs                                              | Status |
| ---- | --------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------- | ------ |
| S-01 | pierwsza-wersja-dziennika   | wpisać bieg (datę, dystans, czas), zobaczyć na liście jego tempo i sumę kilometrów tygodnia, na ciemnym ekranie z dużymi liczbami, z biegami zapisanymi na telefonie | —             | US-01, US-02, FR-001, FR-002, FR-003, FR-004, FR-005 | ready  |

## Foundations

Brak. Szkielet (strona `public/index.html`, testy Playwright, `npm start`, `npm run verify`) jest już gotowy i niczego nie wymaga ponad niego; wdrożenie nie jest pozycją roadmapy (hosting wybiera i wdrożenie robi pierwsze „Wdrażamy”, nad działającą aplikacją).

## Slices

### S-01: Pierwsza wersja Dziennika biegów

- **Outcome:** biegaczka może wpisać bieg (datę, dystans z przecinkiem i czas mm:ss albo g:mm:ss), zobaczyć go na liście od najnowszego z tempem na kilometr (np. 5,2 km w 28:36 to 5:30 min/km) i zobaczyć sumę kilometrów bieżącego tygodnia od poniedziałku do niedzieli (5,2 + 8 + 10,3 km to 23,5 km), na ciemnym tle i z dużymi liczbami tempa i dystansu; biegi zostają w przeglądarce telefonu i są na liście po ponownym otwarciu, a aplikacja zaczyna od pustej listy.
- **Change ID:** pierwsza-wersja-dziennika
- **PRD refs:** US-01, US-02, FR-001, FR-002, FR-003, FR-004, FR-005; NFR (bez przewijania w poziomie na 390×844 i 1280×800, bez kont, biegi nie opuszczają telefonu, bez kosztu)
- **Potrzebuje:** nic
- **Prerequisites:** —
- **Parallel with:** —
- **Blockers:** —
- **Unknowns:** —
- **Zakres sprawdzenia:** oba kroki scenariusza z PRD jako testy w Chromium w 1280×800 i 390×844: (1) wpisanie biegu 5,2 km w 28:36 daje na liście tempo 5:30 min/km, na ciemnym tle, z liczbą tempa większą niż reszta wpisu; (2) trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) dają sumę tygodnia 23,5 km; w obu rozdzielczościach brak przewijania w poziomie, a pola, przycisk zapisu, suma i lista są widoczne i klikalne. Komunikaty błędu: „Wpisz datę.”, „Dystans to liczba kilometrów, np. 5,2.”, „Czas wpisz jako mm:ss, np. 28:36.”. Wygląd: ekran prototypu `context/foundation/prototyp/prototyp.html` (prototyp ma jeden ekran, bez osobnych stanów); tło `#121212`, karty `#1e1e1e`, akcent `#fc4c02`.
- **Risk:** jedyny kawałek pierwszej wersji, więc kończy go PRD; ryzyko to pomyłka w sumie tygodnia (granice poniedziałek–niedziela, przecinek w dystansie), którą łapią testy. Konto hostingu (Cloudflare) nie blokuje kawałka: jest potrzebne dopiero przy pierwszym „Wdrażamy” (zapisane w `context/foundation/infrastructure.md`, sekcja „Sprawy odłożone”), a biegi zostają w przeglądarce, więc po wyczyszczeniu jej danych albo na innym telefonie listy nie będzie (znane ograniczenie z PRD).
- **Status:** ready

## Done

(Empty on first generation; `/archive` appends entries.)
