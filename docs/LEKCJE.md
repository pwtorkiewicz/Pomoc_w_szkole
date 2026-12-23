# Jak pisać lekcje (tryb „🎓 Lekcja”)

Lekcja to kilka kroków, które w przystępny i obrazowy sposób tłumaczą jeden dział. Uczeń przechodzi krok po kroku: grafika → krótkie wyjaśnienie → „Zapamiętaj” → trik pamięciowy → mini-pytanie.
Zasada: **jeden obraz mówi więcej niż tysiąc słów** – każdy krok ma grafikę, a grafika ma pokazywać istotę zagadnienia (mechanizm, porównanie, schemat), a nie być ozdobą.

Wzór: `js/lekcje/matematyka.js` → `matematyka/geometria`. Obejrzyj go przed pisaniem.

## Format

```js
window.LESSONS = window.LESSONS || {};
window.LESSONS['<przedmiot>/<id działu>'] = [
  {
    title: 'Krótki, ciekawy tytuł kroku',          // może zawierać proste HTML
    svg: `<svg viewBox="0 0 400 200" role="img" aria-label="Opis rysunku">…</svg>`, // albo widget
    widget: { type: 'pitagoras', a: 3, b: 4 },     // zamiast svg (opcjonalnie)
    text: `<p>2–4 krótkie zdania wyjaśnienia.</p>`,  // HTML: <p>, <b>, <i>, <ul><li>
    remember: 'Najważniejsza reguła/wzór',          // ramka „💡 Zapamiętaj” (opcjonalnie)
    hook: 'Skojarzenie, rymowanka, trik',           // ramka „🧠 Trik pamięciowy” (opcjonalnie)
    check: { q: 'Pytanie?', options: ['A', 'B', 'C'], answer: 0, explain: 'Dlaczego.' }, // opcjonalnie
  },
];
```

## Zasady treści

1. **Klucz** lekcji = `<id przedmiotu>/<id działu>` dokładnie jak w `js/dane/*.js`.
2. **Treść tylko z zakresu działu.** Opieraj się na `theory`, `flashcards`, `questions` i `basis` danego działu w pliku danych ścieżki (`js/dane/*.js` lub `js/dane/<ścieżka>/*.js`) – te treści zostały sprawdzone z podstawą programową (a w ścieżce egzaminacyjnej – z informatorami CKE). Możesz tłumaczyć je prościej, dawać nowe przykłady i analogie, ale **nie dodawaj nowych faktów ani materiału spoza podstawy**. Jeśli nie masz pewności co do faktu – pomiń go.
3. Ścieżka egzaminacyjna – rzeczy, których **nie wolno** uczyć (są poza egzaminem): matematyka – potęgi o wykładniku 0 i ujemnym (poza notacją wykładniczą), mediana, dominanta, reguła mnożenia w kombinatoryce, wzór na sumę kątów n-kąta, symetria środkowa / symetralna / dwusieczna; angielski – zdania warunkowe typu II („If I were…”).
4. **Język**: polski, zwracaj się do ucznia na „ty”, krótkie zdania, bez lania wody. Klasa 8 i egzamin: przyjaźnie i nowocześnie, bez infantylizmu (to 14-latkowie). Klasa 4: proste wyjaśnienia, każdy nowy termin objaśniony, przykłady z życia 10-latka. Klasa 3: bardzo krótko, dużo obrazków.
5. **4–6 kroków** na lekcję. Pierwszy krok: o co chodzi i po co to jest. Ostatni: podsumowanie lub typowe pułapki (w ścieżce egzaminacyjnej – egzaminacyjne).
6. Co najmniej **2 kroki z pytaniem `check`**. Pytania jednoznaczne, poprawna odpowiedź tylko jedna, sprawdzona.
7. W co najmniej połowie kroków dodaj **`hook`** – skojarzenie, mnemotechnikę, rymowankę, analogię z życia, które pomagają zapamiętać.

## Zasady grafiki (SVG)

- Każdy krok ma `svg` albo `widget`.
- `viewBox` o szerokości **od 300 do 440** (na telefonie rysunek się zmniejsza – szerszy byłby nieczytelny). Wysokość dowolna, zwykle 140–260.
- `role="img"` i `aria-label="…"` – obowiązkowe.
- **Tylko klasy CSS, żadnych kolorów wpisanych na sztywno** (dzięki temu działa tryb ciemny):
  - linie: `ln` (kontur w kolorze tekstu), `ln-thin` (cienka szara), `dash` (przerywana), `sw` (grubsza linia)
  - wypełnienia: `f1` niebieski, `f2` pomarańczowy, `f3` zielony, `f4` żółty, `f5` fioletowy (pastelowe)
  - obrysy: `s1`…`s5` (mocne kolory) – łącz z wypełnieniem: `class="f1 s1 sw"`
  - piksele obrazka: `px-k` czarny (stały, także w trybie ciemnym) i `fl-w` biały
  - tekst: `tx` (16px), `tx-b` (pogrubiony 18px), `tx-s` (mały, szary 13px); kolor tekstu: `t1`…`t5`
  - tło karty: `bg`
  - barwy flagi Polski (wyjątek – nie zmieniają się w trybie ciemnym): `pl-w` biały, `pl-r` czerwony; obrysuj je klasą `ln`
  - barwy flag innych krajów (też stałe): wypełnienia `fl-w` biały, `fl-r` czerwony, `fl-b` granatowy, `fl-g` zielony, `fl-o` pomarańczowy; obrysy `fl-ws` (biały), `fl-rs` (czerwony) – np. krzyże flagi brytyjskiej; całą flagę obrysuj klasą `ln`
- Tekst w SVG nie mniejszy niż `tx-s`, najlepiej `tx`/`tx-b`. **Napisy nie mogą wychodzić poza viewBox ani na siebie nachodzić** – licz ok. 9 px na znak dla `tx` i 10 px dla `tx-b`.
- SVG musi być poprawnym XML-em: zamykaj tagi, `&` pisz jako `&amp;`, `<` jako `&lt;`. Nie używaj `${` w lekcjach.
- Dobre pomysły na grafiki: schematy z blokami i strzałkami, osie czasu, tabele-kafelki, oś liczbowa, rozkład wyrazu na kolorowe części (np. przedrostek | rdzeń | przyrostek), drzewko zdania, porównanie „źle / dobrze”, mapa postaci lektury, kafelki z ikonami z emoji (emoji w `<text>` są OK).
- Strzałki: `<path d="…" class="ln" marker-end="url(#a)"/>` z `<defs><marker id="a" …><path d="M0,0 L8,4 L0,8 z" class="t2"/></marker></defs>` – **id markera musi być unikalne w całej lekcji** (np. `a-mat-proc-1`).

## Gotowe interaktywne widżety (`widget`)

| type | parametry | co robi |
|---|---|---|
| `pitagoras` | `a`, `b` | suwaki a, b; kwadraty na bokach trójkąta i obliczenie c |
| `procent` | `p`, `of` | siatka 10×10, suwak p%, oblicza p% z `of` |
| `kostka` | – | rzuty kostką, wykres częstości vs 1/6 |
| `kolo` | `r` | suwak promienia, obwód 2πr i pole πr² |
| `zegar` | `h` (0–23), `m` | zegar ze wskazówkami i elektroniczny 24 h, suwaki godzin i minut (klasa 3) |
| `tabliczka` | `a`, `b` | a rzędów po b kropek, mnożenie i dzielenie (klasa 3) |
| `monety` | `cel` (gr, opcjonalnie), `max` (gr), `start` | klikane monety i banknoty, suma w zł i gr; z `cel` – „odlicz kwotę” (klasa 3) |
| `kalendarz` | `rok`, `miesiac`, `dzien` | miesiąc z dniami tygodnia, zapis daty, miesiąc cyframi rzymskimi (klasa 3) |
| `obwod` | `a`, `b` (`'+'`, `'-'`, `'0'`), `mid`, `mids` (lista rzeczy w przerwę), `fixed` | prosty obwód: ustaw przewody i to, co jest w przerwie, przewidź „zaświeci czy nie”, tabela prób; rysunek z `window.SW_OBWOD` (`js/dane/swiat/elektrycznosc.js` – te same rysunki co w pytaniach; Świat) |
| `piksele` | `tryb`: `rysuj`, `odczytaj` albo `szerokosc` | siatka 8 × 8: klikane kratki i ich kod; odczytywanie obrazka z kodu; ten sam ciąg bitów przy różnej szerokości wiersza; obrazki z `window.SW_PIX` (`js/dane/swiat/informacja.js`; Świat) |
| `uczciwy` | – | planowanie uczciwego testu: pytanie, ustawienia toru B (autko, górka, podłoga, start), 3 próby, ocena „ile rzeczy się zmieniło”; rysunek z `window.SW_TEST` (`js/dane/swiat/inzynier.js`; Świat) |
| `waga` | `zadania` (opcjonalnie: lista `{ otwór: liczba ciężarków }` po lewej) | waga belkowa z otworami 1–6: zadania (lewa strona ustalona) i tryb swobodny, tabela równowag, przycisk „Pokaż regułę” – ciężarki × otwór (Świat, Mechanizmy) |

## Infografiki „🗺️ W pigułce”

Infografika to **jeden pionowy obraz całego działu** – schemat, w który uczeń wkłada szczegóły z lekcji i fiszek. Pole działu `infographic` (opis treści dla szablonu – niżej – albo string z jednym `<svg>`) i opcjonalnie `infographicNote` (jedno zdanie: jak czytać schemat). Gdy dział ma infografikę, pojawia się zakładka **„🗺️ W pigułce”** (`#/s/<przedmiot>/t/<dział>/pigulka`, między „Ściąga” a „Fiszki”), a na końcu lekcji – przycisk „🗺️ Zobacz dział w pigułce”. Infografikę można wydrukować (przycisk 🖨️ – druk zawsze na jasnym tle). Plan i decyzje: `docs/PLAN-infografiki.md`.

**Zasady**
- **Treść tylko ze ściągi i fiszek tego działu** – infografika streszcza, nie dodaje faktów. Daty, wzory, nazwy dokładnie jak w ściądze.
- Ma pokazywać **zależności** (kolejność, przyczyna → skutek, cykl, porównanie, podział), a nie być ozdobą. **5–9 elementów**, krótkie hasła, wyraźne strzałki.
- `viewBox` szerokości **400** (300–440), wysokość dowolna – format pionowy pod telefon. Tekst `tx` / `tx-b` (16/18 px); `tx-s` tylko na drobne dopiski. W polu szerokim na 388 px mieści się ok. 40 znaków `tx`.
- Grafika jak w lekcjach (sekcja wyżej): tylko klasy CSS, `role="img"`, **`aria-label` z pełną treścią** (to, co jest na obrazie, zdaniami – czyta to czytnik ekranu i przycisk 🔊), id markerów unikalne w całej ścieżce: `a-ig-<dział>`.
- Kolory mają znaczenie i są stałe w obrębie infografiki (np. przyczyna – `f2`, wydarzenia – `f1`, skutki – `f3`; daty – `f4`).
- Ton jak w ścieżce: kl. 4 – proste słowa; egzamin/kl. 8 – krótko, rzeczowo; kl. 3 – prawie same obrazki.

**Wzory** (pierwsze infografiki – obejrzyj je przed pisaniem nowej)

| Wzór | Do czego | Przykład |
|---|---|---|
| Oś czasu | historia, kolejność wydarzeń | kl4 `historia/polska-litwa`: przyczyna (u góry) → pionowa oś z datami w „pigułkach” → skutki (u dołu) |
| Cykl / proces | przemiany, obieg, droga czegoś | kl4 `przyroda/woda`: trzy stany jeden pod drugim, strzałki w górę po lewej, w dół po prawej, przemiany „z pominięciem” linią przerywaną po bokach |
| Porównanie | wzory i cechy kilku rzeczy obok siebie | egzamin `matematyka/bryly`: dwie kolumny (rysunek u góry), wiersze z podpisem pośrodku – porównuje się w poziomie |
| Drzewko podziału | klasyfikacje (rodzaje, gatunki) | – (jeszcze nie ma; korzeń u góry, gałęzie w dół, liście jako kafelki 2 w rzędzie) |
| Mapa postaci | lektury | kl4 `polski/lektura-ronja`: dwie kolumny (dwa rody), relacje na „szwie” (⚔️, ❤️), pod spodem konflikt → przebieg → rozwiązanie |
| Oś czasu (gramatyka) | czasy gramatyczne | egzamin `angielski/past`: karta na czas, w każdej mini-oś z „teraz” po prawej |

### Szablony (zalecane)

Zamiast rysować SVG ręcznie, w polu `infographic` podaj **opis treści** – `js/infografiki.js` narysuje z niego SVG (sam łamie tekst, liczy wysokości, rysuje strzałki; tryb ciemny i druk działają). Ręczny SVG zostaw na rysunki, których szablon nie odda (bryły, model drobin).

Wspólne pola: `type`, opcjonalnie `top` i `bottom` (pudełko na pełną szerokość: przyczyna / „💡 Zapamiętaj” / skutki), opcjonalnie `label` (aria-label; domyślnie składany z całej treści). **Pudełko**: `{ title, text, kolor, icon, items }` – `title` 1–5 słów, `text` krótko (do ok. 12 słów), `kolor` 1–5 (1 niebieski, 2 pomarańczowy, 3 zielony, 4 żółty, 5 fioletowy), `icon` – jedno emoji, `items` – krótka lista punktów. Tekst łamie się sam; `\n` wymusza nową linię.

| type | pola | do czego |
|---|---|---|
| `os` | `items: [{ label: '1410', title, text, kolor }]` (`label` – data/okres, do ok. 10 znaków) | oś czasu, kolejność wydarzeń |
| `kroki` | `items: [pudełko]`, `cykl: true` (przerywana strzałka z ostatniego na pierwszy) | proces, procedura, algorytm, cykl |
| `porownanie` | `kolumny: [{ title, kolor }]` (2–3), `wiersze: [{ label, cells: ['…', '…'], bold }]` (`bold` – wzory, krótkie hasła) | cechy/wzory kilku rzeczy obok siebie |
| `drzewo` | `root: pudełko`, `branches: [pudełko z items]`, `kolumny: 1 \| 2` | podział, klasyfikacja, mapa postaci (root = bohater, gałęzie = postacie z relacją w `text`) |
| `karty` | `items: [pudełko z icon]`, `kolumny: 1–3` | zestaw pojęć/słówek, klasa 3 (duże emoji, mało tekstu) |

```js
infographicNote: 'Czytaj od góry: od parowania do opadów – i od nowa.',
infographic: {
  type: 'kroki', cykl: true,
  items: [
    { icon: '☀️', title: 'Parowanie', text: 'Słońce ogrzewa wodę – woda paruje' },
    { icon: '☁️', title: 'Skraplanie', text: 'para ochładza się – powstają chmury' },
    { icon: '🌧️', title: 'Opady', text: 'deszcz, śnieg' },
    { icon: '🏞️', title: 'Wsiąkanie i spływ', text: 'woda wsiąka w glebę albo spływa rzekami' },
  ],
  bottom: { title: '💡 Zapamiętaj', text: '…' },
},
```

Wskazówki: 5–9 elementów (liczą się `items`/`wiersze`/`branches` oraz `top`, `bottom`, `root`); w `porownanie` komórki do ok. 6 słów (3 kolumny – do 3 słów); emoji tylko tam, gdzie coś mówią. Kolory nadawaj z sensem (np. „dobrze” – 3, „źle/uwaga” – 2) i konsekwentnie w obrębie infografiki.

### Ręczny SVG

Przykład – fragment osi czasu:

```js
infographicNote: 'Czytaj od góry: przyczyna → wydarzenia po kolei → skutki.',
infographic: `
  <svg viewBox="0 0 400 300" role="img" aria-label="Oś czasu: … (cała treść zdaniami)">
    <defs><marker id="a-ig-moj-dzial" markerWidth="14" markerHeight="14" refX="11" refY="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L13,7 L0,14 z" class="t2"/></marker></defs>
    <rect x="6" y="6" width="388" height="66" rx="12" class="f2 s2 sw"/>
    <text x="200" y="32" text-anchor="middle" class="tx-b">⚔️ Przyczyna</text>
    <path d="M38,72 V290" class="ln sw" marker-end="url(#a-ig-moj-dzial)"/>
    <rect x="78" y="88" width="316" height="56" rx="10" class="f1 s1"/>
    <text x="88" y="112" class="tx-b">Wydarzenie</text>
    <text x="88" y="135" class="tx">krótki opis</text>
    <rect x="7" y="100" width="62" height="32" rx="16" class="f4 s4 sw"/>
    <text x="38" y="122" text-anchor="middle" class="tx-b">1385</text>
  </svg>
`,
```

Sprawdzanie: `node tools/sprawdz-lekcje.js [ścieżka[/przedmiot]]` sprawdza też infografiki (XML, szerokość viewBox, `role`, `aria-label`, kolory na sztywno, powtórzone id, napisy poza kadrem i nachodzące, zakładka i link z końca lekcji). Podgląd: `node tools/zrzut.js <[ścieżka/]przedmiot/dział> pigulka <plik.png> [dark] [420]`.

## „🛠️ Zrób”: karty doświadczeń i projektów

Pole działu `activities` (decyzja rodzica 14.11.2026, raport: `docs/research/reports/Zakładki działu – burza mózgów.md`). Gdy dział je ma, zakładka „✍️ Zadania otwarte” zmienia się w **„🛠️ Zrób”** (`#/s/<przedmiot>/t/<dział>/zrob`): karty doświadczeń i projektów + zadania otwarte (`…/zrob/zadania`). Karta (`…/zrob/<id>`) ma przycisk 🖨️ – drukuje się z pustą tabelą do wypełnienia. Wynik zapisuje się jak zadanie otwarte (`state.tasks`; doświadczenie: 1 = zrobione, projekt: liczba spełnionych kryteriów) – bez nowego pola w synchronizacji. Ścieżka egzaminacyjna bez zmian (brak `activities`).

```js
activities: [{
  id: 'zt9qv0',                        // z node tools/nowe-id.js (wspólna pula z pytaniami)
  kind: 'doswiadczenie',               // albo 'projekt'
  title: 'Jak daleko sięga magnes?', time: '20 minut', adult: true,   // adult – 🧑‍👧 z dorosłym
  intro: '…', safety: ['…'],           // safety obowiązkowe, zawsze widoczne
  needs: ['…'], steps: ['…', '…'],
  table: { cols: ['Odległość', 'Przewiduję', 'Wynik'], rows: ['6 cm', '5 cm'] },   // karta pracy do druku
  criteria: ['…'], constraints: ['…'], // projekt: 2–6 kryteriów (samoocena), ograniczenia
  conclusion: 'Im dalej, tym …', expected: 'Co powinno wyjść (zwinięte)',
  source: 'skąd pomysł – kraj, dokument, lekcja',
}],
```

Zasady: każde doświadczenie i projekt bezpieczne w domu (bez ognia, gniazdka 230 V, małych kulek magnetycznych i baterii guzikowych; ostre narzędzia – dorosły), materiały o pewnym zachowaniu; najlepiej wcześniej wykonane naprawdę. W karcie pracy dla młodszych – całe liczby, najwyżej 6 wierszy.

## „🔮 Przewiduj i wyjaśnij” – pytanie dwuetapowe

Zwykłe pytanie quizu z polem `why` – drugi etap „Dlaczego?” (pokazywany po dobrym przewidywaniu; w trybie młodszego ucznia tylko pierwszy etap). Wynik liczy się pod tym samym `id` (dobrze = oba etapy dobrze). Opcje drugiego etapu są tasowane.

```js
{ id, q: 'Spinacz leży na cienkiej tekturze, a magnes pod spodem. Co zrobi spinacz?', options: ['pojedzie za magnesem', 'zostanie w miejscu'], answer: 0, explain: '…',
  optionExplain: ['', 'dlaczego ta odpowiedź jest zła'],           // opcjonalnie – po jednym tekście na odpowiedź
  why: { options: ['siła magnesu przechodzi przez tekturę', 'tektura zatrzymuje siłę magnesu', '…'], answer: 0,
         myth: 1,                                                    // indeks (lub lista) błędnego przekonania – „🧠 To częsty mit!”
         explain: '…', optionExplain: ['', '…', '…'] } }
```

Każdy mit musi mieć źródło (np. „common misconception” w lekcjach Oak); dokładnie jedna poprawna odpowiedź w obu etapach – sprawdza `tools/sprawdz-dane.js`, długości opcji – `tools/jakosc-pytan.js`.

## „👪 Dla rodzica” (ścieżki z `parentBox: true` – „Świat”)

Zwinięta ramka nad ściągą: pole działu `parent: { goal, time, mistakes: [], avoid: [], prepare: [], talk: [] }` + automatycznie „Skąd to wiemy?” (pole `basis`) i dokumenty źródłowe z `materials` (`forParent: true`) – w zakładce „Materiały” zostają wtedy tylko linki dla dziecka. Typowe pomyłki (`mistakes`) – tylko udokumentowane w źródłach.

## Materiały „🔗 Materiały”

Opcjonalne pole działu `materials` – lista linków do filmów, animacji, zdjęć, lekcji online i dokumentów. Gdy dział je ma, pojawia się zakładka **„🔗 Materiały”** (`#/s/<przedmiot>/t/<dział>/materialy`) i przycisk na końcu lekcji. Linki otwierają się w nowej karcie.

```js
materials: [
  { type: 'film', title: 'Jak działa kompas? – i jak zrobić własny', url: 'https://zpe.gov.pl/a/jak-dziala-kompas/DiTVdtwnf',
    source: 'ZPE (zpe.gov.pl) – przyroda', license: 'filmy CC BY 3.0', note: 'Co dokładnie jest na stronie (1–2 zdania).', expect: 'Jak działa kompas?' },
  { type: 'dokument', forParent: true, title: 'Komentarz do podstawy (Japonia, MEXT) – s. 35–36', url: 'https://www.mext.go.jp/…pdf', lang: 'ja', source: 'MEXT' },
],
```

- `type`: `film`, `animacja`, `zdjecia`, `prezentacja`, `doswiadczenie`, `lekcja`, `dokument`, `strona`; `lang`: `pl` (domyślnie), `en`, `ja`, `de`; `forParent: true` – w części „Dla rodzica” (w ścieżkach z `parentBox` – w ramce „👪 Dla rodzica”) (dokumenty źródłowe, często w obcym języku); `expect` – tekst, który musi być na stronie (sprawdza `tools/sprawdz-linki.js`).
- **Tylko oficjalne lub publiczne serwisy edukacyjne** – lista `MATERIAL_HOSTS` w `tools/sprawdz-dane.js` (ZPE, gov.pl, gov.uk, MEXT, MOE Singapur, LehrplanPLUS, Oak National Academy, BBC, NHK – edu.web.nhk). Bez YouTube i serwisów z reklamami.
- **Każdy link otwórz i przeczytaj przed dodaniem**; `note` opisuje to, co naprawdę jest na stronie. Materiał ZPE z komunikatem „Nie masz dostępu do tej treści” nie nadaje się (jest usunięty albo tylko po zalogowaniu).
- Po dodaniu: `node tools/sprawdz-linki.js <ścieżka>`.

## Sprawdzanie

```
node tools/sprawdz-lekcje.js [ścieżka/]<przedmiot>          # struktura, XML, napisy poza kadrem, błędy JS (bez ścieżki – egzamin)
node tools/zrzut.js <[ścieżka/]przedmiot/dział> <krok> <plik.png> [dark] [420]   # zrzut ekranu kroku
```
Popraw wszystkie zgłoszone problemy i obejrzyj zrzuty (jasny i ciemny motyw, szerokość 420) – rysunek ma być czytelny i ładny.
