---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
context_type: greenfield
product_type: web-app
target_scale:
  users: small
  qps: jedna osoba, kilka wpisów dziennie
  data_volume: około 200 biegów rocznie (4 biegi w tygodniu)
---

# Dziennik biegów: PRD

Źródło: zaakceptowany opis `context/foundation/co-zbuduje.md` i prototyp `context/foundation/prototyp/prototyp.html` (suma `prototyp.html sha256:` w `context/foundation/prototyp/akceptacja.md`). PRD niczego nie dodaje ponad opis.

## Vision & Problem Statement

Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”. Notatka ma tylko dystans i czas, więc tempo trzeba liczyć ręcznie, a sumę tygodnia sumuje ręcznie.

Dziennik biegów to jeden prosty ekran na telefonie: po biegu wpisuje się datę, dystans i czas, a aplikacja pokazuje tempo na kilometr i sumę kilometrów tygodnia. Arkusz na telefonie jest za mały, a formuła rozjeżdża się przy wpisywaniu; Strava chce zegarka i konta, a biegaczka chce wpisać tylko trzy liczby.

## User & Persona

Jedna biegaczka, która biega cztery razy w tygodniu, sama, i wpisuje bieg na swoim telefonie zaraz po biegu. Sumę tygodnia sprawdza co niedzielę.

## Success Criteria

### Primary

- Biegaczka przestaje liczyć tempo i sumę tygodnia ręcznie: tempo na kilometr i suma kilometrów tygodnia są na ekranie po wpisaniu biegu.
- Aplikacja nie myli sumy tygodnia.

### Secondary

- Wygląd jak Strava: ciemne tło i duże liczby (tempo i dystans). Biegaczka tego chce, ale sam wygląd nie dowodzi, że aplikacja działa.

### Guardrails

- Bez kont i bez logowania.
- Biegi są tylko biegaczki i zostają na jej telefonie; nikt inny ich nie ogląda.
- Aplikacja nic nie kosztuje biegaczki.
- Biegaczka wpisuje tylko trzy liczby: datę, dystans i czas.

### Scenariusz pierwszej wersji

1. Biegaczka po biegu otwiera aplikację na telefonie, wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km. Tło jest ciemne, a tempo i dystans są pokazane dużymi liczbami.
   - Sprawdzenie: test w przeglądarce w Chromium w dwóch rozdzielczościach, komputera 1280×800 i telefonu 390×844, wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km, na ciemnym tle i z liczbą tempa większą niż reszta wpisu; w obu rozdzielczościach strona nie przewija się w poziomie, a pola daty, dystansu i czasu, przycisk zapisu i bieg na liście są widoczne i klikalne. Odpowiedź tak, gdy wszystko to jest prawdą.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia. Tydzień trwa od poniedziałku do niedzieli.
   - Sprawdzenie: test w przeglądarce w Chromium w dwóch rozdzielczościach, komputera 1280×800 i telefonu 390×844, wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km; w obu rozdzielczościach strona nie przewija się w poziomie, a suma tygodnia i lista biegów są widoczne. Odpowiedź tak, gdy wszystko to jest prawdą.

Żaden krok nie zależy od usługi z zewnątrz ani od danych niewidocznych w aplikacji, więc żaden nie ma zdania „Na żywo” ani „Wyjątek”.

## User Stories

### US-01: Biegaczka wpisuje bieg i widzi tempo

- **Given** biegaczka po biegu, z aplikacją otwartą na telefonie
- **When** wpisuje datę, dystans 5,2 km i czas 28:36 i zapisuje bieg
- **Then** widzi bieg na liście z tempem 5:30 min/km, pokazanym dużą liczbą na ciemnym tle

#### Acceptance Criteria

- Dystans można wpisać z przecinkiem (np. 5,2); czas jako mm:ss albo g:mm:ss (np. 28:36).
- Niepoprawny wpis nie zapisuje biegu i pokazuje komunikat: „Wpisz datę.”, „Dystans to liczba kilometrów, np. 5,2.” albo „Czas wpisz jako mm:ss, np. 28:36.”.

### US-02: Biegaczka widzi sumę tygodnia

- **Given** biegaczka z biegami z jednego tygodnia (5,2 km, 8 km i 10,3 km)
- **When** w niedzielę patrzy na aplikację
- **Then** widzi sumę kilometrów tego tygodnia: 23,5 km

#### Acceptance Criteria

- Tydzień trwa od poniedziałku do niedzieli.

## Functional Requirements

- FR-001: Biegaczka może wpisać bieg: datę, dystans w kilometrach i czas. Priority: must-have
- FR-002: Biegaczka widzi na liście biegów, od najnowszego, datę i dystans oraz tempo na kilometr (min/km) każdego biegu. Priority: must-have
- FR-003: Biegaczka widzi sumę kilometrów bieżącego tygodnia, liczonego od poniedziałku do niedzieli, z podpisem, od którego poniedziałku liczony jest tydzień. Priority: must-have
- FR-004: Biegi zostają zapisane na telefonie biegaczki i są na liście po ponownym otwarciu aplikacji; aplikacja zaczyna od pustej listy. Priority: must-have
- FR-005: Aplikacja ma ciemne tło i duże liczby tempa i dystansu. Priority: must-have

Ekran pierwszej wersji (z prototypu): nagłówek „DZIENNIK BIEGÓW”; karta „Ten tydzień” z sumą kilometrów dużą liczbą; karta z formularzem (data, dystans, czas, komunikat o błędzie, przycisk „Zapisz bieg”); karta z listą biegów (data i dystans po lewej, tempo dużą liczbą po prawej). Tło `#121212`, karty `#1e1e1e`, akcent `#fc4c02`, jeden układ w kolumnie, czytelny na telefonie i na komputerze.

## Non-Functional Requirements

- Aplikacja jest czytelna i używalna na ekranie telefonu (390×844) i komputera (1280×800), bez przewijania w poziomie.
- Biegi nie opuszczają telefonu biegaczki.
- Aplikacja nie wymaga konta, logowania ani zegarka.
- Aplikacja nic nie kosztuje biegaczki.

## Business Logic

Tempo biegu to czas biegu podzielony przez dystans (min/km), a suma tygodnia to suma dystansów biegów od poniedziałku do niedzieli.

Wejście: data, dystans (km) i czas biegu, jak wpisuje je biegaczka. Wyjście: tempo każdego biegu (np. 28:36 na 5,2 km to 5:30 min/km) i suma kilometrów bieżącego tygodnia (5,2 km, 8 km i 10,3 km z jednego tygodnia to 23,5 km). Biegaczka widzi je na jednym ekranie, zaraz po zapisaniu biegu.

## Access Control

Single user; no auth; data lives on-device only.

## Non-Goals

- Konta i logowanie: „Bez kont i bez logowania.” — poza pierwszą wersją z woli człowieka.
- Zegarek i łączenie z zegarkiem: „chce zegarka” — biegaczka wpisuje trzy liczby ręcznie.
- Przeniesienie biegów z notatek: biegi z notatek zostają w notatkach, aplikacja zaczyna od pustej listy.
- Biegi na innym telefonie czy komputerze: biegi są zapisane w jednej przeglądarce, więc po wyczyszczeniu danych przeglądarki albo na innym urządzeniu listy nie będzie.

## Open Questions

None.
