# Co zbuduję: Dziennik biegów

**Problem.** Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Nie zna tempa biegu | Notatka ma tylko dystans i czas, a tempo trzeba liczyć ręcznie | „aplikacja pokazuje tempo na kilometr” | krok 1 |
| Suma tygodnia wychodzi źle | Biegi z notatek sumuje ręcznie na kalkulatorze | „co niedzielę sumuję tydzień na kalkulatorze, często się mylę” | krok 2 |
| Arkusz na telefonie nie pomaga | Arkusz jest za mały na telefonie, a formuła rozjeżdża się przy wpisywaniu | „na telefonie arkusz jest za mały i formuła rozjeżdża się przy wpisywaniu” | krok 1 |
| Strava jest za ciężka | Strava chce zegarka i konta, a biegaczka chce wpisać tylko trzy liczby | „Próbowałam Stravy, ale chce zegarka i konta, a ja chcę tylko wpisać trzy liczby.” | krok 1 · nie zbuduję, bo bez kont i bez logowania |

**Przykład.**
1. Biegaczka po biegu otwiera aplikację na telefonie, wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km. Tło jest ciemne, a tempo i dystans są pokazane dużymi liczbami (dodała Factory, bo chce wyglądu jak Strava).
   - Sprawdzenie: test wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km, na ciemnym tle i z liczbą tempa większą niż reszta wpisu.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia. Tydzień trwa od poniedziałku do niedzieli (dodała Factory, bo biegaczka sumuje co niedzielę).
   - Sprawdzenie: test wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km.

**Po co w strategii.** Biegaczka przestaje liczyć tempo i sumę tygodnia ręcznie; aplikacja nie może pomylić sumy.

**Istniejące dane.** Biegi z notatek zostają w notatkach; aplikacja zaczyna od pustej listy.

**Czy warto to budować.** Biegaczka biega cztery razy w tygodniu i dziś liczy tydzień ręcznie; arkusz i Stravę już próbowała. Koszt jest mały: jeden ekran bez kont i bez bazy.
- Wykonalność: niskie — dwa proste obliczenia (tempo i suma tygodnia) i zapis w przeglądarce telefonu, bez usług z zewnątrz.

**Czego nie zbuduję.**
- Kont i logowania: „Bez kont i bez logowania.” — poza pierwszą wersją z woli człowieka.
- Zegarka i łączenia z zegarkiem: „chce zegarka” — biegaczka wpisuje trzy liczby ręcznie.

**Czego nie wiem.**
- nic

**Granice.** Biegi są tylko biegaczki i zostają w jej telefonie; nic nie kosztuje, a na komputerze Factory przybędą tylko narzędzia budowy i testów.

**Kogo dotyczy.** Jedna biegaczka na swoim telefonie. Problem u użytkownika: tak — „co niedzielę sumuję tydzień na kalkulatorze, często się mylę”. Gdzie zmiana nie działa: plik — nie działa, bo biegi zostają w przeglądarce telefonu; baza lokalna — nie działa, bo aplikacja jest bez bazy; baza w usłudze zewnętrznej — nie działa, bo aplikacja jest bez bazy; komputer właściciela — nie działa, bo biegaczka wpisuje biegi na telefonie; serwer — działa; hosting — działa; sklep — nie działa, bo aplikacja nie idzie do sklepu z aplikacjami; strona — działa; terminal — nie działa, bo biegaczka nie używa terminala; rozszerzenie przeglądarki — nie działa, bo to nie jest rozszerzenie przeglądarki; nowa — działa; przejęta — nie działa, bo to nowa aplikacja, a nie przejęty projekt; laboratorium — nie działa, bo to aplikacja człowieka, a nie laboratorium.

**Ograniczenia.**
- Aplikacja działa w przeglądarce telefonu biegaczki, a biegi są zapisane w tej jednej przeglądarce: po wyczyszczeniu danych przeglądarki albo na innym telefonie czy komputerze listy nie będzie (dodała Factory).

**W czym zbuduję i co zainstaluję.** Zwykła strona (HTML, CSS i JavaScript, bez biblioteki wyglądu) z zapisem w przeglądarce telefonu; testy Playwright w dwóch rozdzielczościach; zainstaluję: Node.js LTS i Playwright z Chromium (bez administratora)

**Potrzebne zgody.**
- publiczne repo https://github.com/luke-maestro/test-mam-tego-dosc-20261211-085559 i wysyłka kodu na końcu startu
- domyślne zabezpieczenia projektu
