/* 🌍 Świat – nauka z innych krajów: jak pracuje inżynier (i badacz).
 * Ścieżka POZA polską podstawą programową (decyzja rodzica, 14.11.2026; plan: docs/PLAN-swiat.md).
 * Działy ułożone według tematów, nie klas: level (1–3), age ([od, do] – sugerowany wiek), requires ('przedmiot/dział'), where – gdzie się tego uczą.
 * Fakty o szkołach za granicą – tylko z dokumentów ministerstw i oficjalnych standardów (adresy w polu basis i w js/dane/swiat/zrodla.js). */
(function () {
  const TF = ['Prawda', 'Fałsz'];

  // Dwa zjazdy autek – wspólny rysunek pytań, lekcji i widżetu „uczciwy” (window.SW_TEST).
  // tor: { auto: 0|1, gora: 0|1, dywan: 0|1, pchniecie: 0|1 }; wynik w cm (null – jeszcze nie jechało).
  const T = {
    baza: { auto: 0, gora: 0, dywan: 0, pchniecie: 0 },
    nazwa: { auto: 'autko', gora: 'górka', dywan: 'podłoga', pchniecie: 'start' },
    opcje: { auto: ['czerwone', 'niebieskie'], gora: ['niska', 'wysoka'], dywan: ['gładka', 'dywan'], pchniecie: ['puszczam', 'popycham'] },
    rozne: (a, b) => Object.keys(T.nazwa).filter((k) => a[k] !== b[k]),
    opis: (t) => Object.keys(T.nazwa).map((k) => `${T.nazwa[k]} – ${T.opcje[k][t[k]]}`).join(', '),
    svg(tory, wyniki = [null, null]) {
      const rys = tory.map((t, i) => {
        const y = 92 + i * 124; // poziom podłogi
        const h = t.gora ? 52 : 26;
        const w = wyniki[i];
        const x = w == null ? 38 : 92 + w * 1.2;
        const cy = w == null ? y - h - 9 : y - 9;
        return `<text x="4" y="${y - 8}" class="tx-b">${'AB'[i]}</text>
          <path d="M22,${y} V${y - h} H46 L92,${y} z" class="f2 s2 sw"/>
          <rect x="92" y="${y}" width="302" height="12" class="${t.dywan ? 'f5 s5' : 'f4 s4'}"/>
          ${t.dywan ? `<path d="M96,${y} V${y - 5} ${Array.from({ length: 37 }, (_, k) => `M${104 + k * 8},${y} v-5`).join(' ')}" class="s5"/>` : ''}
          <rect x="${x - 15}" y="${cy - 9}" width="30" height="11" rx="4" class="${t.auto ? 'f1 s1' : 'f2 s2'} sw"/><circle cx="${x - 8}" cy="${cy + 4}" r="4" class="ln bg"/><circle cx="${x + 8}" cy="${cy + 4}" r="4" class="ln bg"/>
          ${t.pchniecie ? `<text x="${w == null ? 1 : 24}" y="${y - h - 6}" class="tx">👉</text>` : ''}
          <text x="104" y="${y + 29}" class="tx">${t.auto ? 'niebieskie' : 'czerwone'} · ${t.gora ? 'wysoka' : 'niska'} górka</text>
          <text x="104" y="${y + 47}" class="tx">${t.dywan ? 'dywan' : 'gładka podłoga'} · ${t.pchniecie ? 'popycham' : 'puszczam'}</text>
          ${w == null ? '' : `<text x="390" y="${y - 40}" class="tx-b" text-anchor="end">${w} cm</text>`}`;
      }).join('');
      const label = tory.map((t, i) => `Tor ${'AB'[i]}: ${T.opis(t)}${wyniki[i] == null ? '' : `, wynik ${wyniki[i]} cm`}`).join('. ');
      return `<svg viewBox="0 0 400 272" role="img" aria-label="${label}">${rys}</svg>`;
    },
  };
  window.SW_TEST = T;
  const tor = (o) => ({ ...T.baza, ...o });

  window.SUBJECTS.push({
    id: 'inzynier',
    name: 'Jak pracuje inżynier',
    icon: '🧪',
    color: '#2a7fb8',
    topics: [
      // ------------------------------------------------------------------
      {
        id: 'uczciwy-test',
        name: 'Uczciwy test',
        level: 1,
        age: [7, 10],
        where: 'Anglia – science, Year 3 i 4 (dzieci 7–9 lat): proste badania, porównania i uczciwe testy; USA – standardy NGSS (przyjęte przez część stanów), klasy 3–5: uczciwe testy modeli i prototypów; Japonia – przyroda w 5. klasie (10–11 lat): co zmieniam, a czego nie zmieniam, np. przy wahadle',
        basis: `Poza polską podstawą programową – ścieżka „Świat” (decyzja rodzica). Dział według standardu „różnicy” (decyzja rodzica 14.11.2026). Research 23.12.2026 – cytaty i adresy: docs/research/research_notes/Uczciwy test – standard różnicy/zrodla.md; tłumaczenia – nasze. POLSKA (tekst podstaw, eli.gov.pl, przeszukany pełnotekstowo): Dz.U. 2024 poz. 996 – edukacja wczesnoszkolna: uczeń „planuje, wykonuje proste obserwacje, doświadczenia i eksperymenty…” (s. 38); biologia, wymagania ogólne: „określa warunki doświadczenia, rozróżnia próbę kontrolną i badawczą” (s. 147). Dz.U. 2026 poz. 378 – edukacja wczesnoszkolna, warsztat przyrodnika: „formułuje pytania badawcze, planuje i przeprowadza działania badawcze…” (s. 62); przyroda kl. IV–VI, dz. 1 wym. 4: pytania badawcze, hipotezy, planowanie badań (s. 182); biologia: zmienna, próby badawcze i kontrolne, powtarzalność badań (s. 206); chemia: zmienna niezależna (przyczyna) i zależna (skutek) w opisie eksperymentu (s. 221). Badania są więc w polskiej szkole od klas I–III, ale zasady „zmieniam tylko jedną rzecz” wymagania dla tych klas nie nazywają (przyroda kl. IV–VI też nie). INNE KRAJE: (1) Anglia – National curriculum in England: science programmes of study, key stages 1 and 2 (Department for Education, 2013), Working scientifically, Year 3 i 4 (s. 14, treść obowiązkowa): „setting up simple practical enquiries, comparative and fair tests”; uwagi (non-statutory): „recognise when a simple fair test is necessary and help to decide how to set it up”; Year 5 (s. 30, uwagi) – spadochrony i uczciwe testy jako przykład. Wiek – strony gov.uk o key stages. (2) USA – Next Generation Science Standards, 3-5-ETS1-3 (nextgenscience.org): „Plan and carry out fair tests in which variables are controlled and failure points are considered to identify aspects of a model or prototype that can be improved”; praktyka: „the number of trials considered” (liczba prób). (3) Japonia – 小学校学習指導要領解説 理科編 (MEXT, mext.go.jp): s. 14 druku – „条件を制御する” to rozróżnienie czynników, które się zmienia, i tych, których się nie zmienia; s. 65–66 – wahadło w kl. 5: czas wahnięcia zależy od długości, a nie od ciężaru; nie doczepiać ciężarków jeden pod drugim, małe wychylenie, nierozciągliwa nić, powtórzenie pomiaru. SPOSÓB UCZENIA I BŁĘDNE PRZEKONANIA – Oak National Academy (publiczna platforma lekcji, nie program; OGL v3.0 – parafrazujemy): Year 3 „Different surfaces: plan / do and review” (kulka na różnych powierzchniach; Oak nazywa to comparative test – porównanie rzeczy z nazwami, a fair test – gdy zmienia się i mierzy wielkość; dla dzieci używamy jednej nazwy „uczciwy test”), „Strongest magnet” (inny wynik niż przewidywany nie znaczy, że badanie się nie udało; mit: większy magnes zawsze silniejszy), Year 5 „Friction: plan” (zmiana jednej rzeczy), „Air resistance: do and review” (powtarzanie, żeby wynik nie był przypadkiem), „How scientists work” (mit: badanie jest ważne tylko wtedy, gdy można wszystko kontrolować; astronomowie obserwują), Year 1 „Transparent and opaque materials: plan and do” (dzieci oceniają na oko zamiast sprawdzić). WIEDZA (zpe.gov.pl): „Etapy eksperymentu” (chemia, szkoła podstawowa), „Czynności życiowe organizmów i ich odkrywanie” (biologia, szkoła podstawowa: celowo zmienia się jeden czynnik; powtarzalność), „Czy okres drgań wahadła matematycznego jest zależny od…”, Sprawdź się (liceum, zpe.gov.pl/a/sprawdz-sie/DJB05ww2C: okres zależy od długości). NASZE: przykłady z autkami, liczby w zadaniach i w widżecie (wymyślony model), karty „Zrób” (nie wykonano ich naprawdę). Czasy wahadła w karcie policzono ze wzoru na małe wychylenia: 10 wahnięć – ok. 9 s dla 20 cm i ok. 15,5 s dla 60 cm.`,
        theory: `
          <p class="tip">🇵🇱 <b>W polskiej szkole</b> badania robisz już w klasach 1–3. Program nie nazywa tam jednak ważnej zasady: <b>zmieniaj tylko jedną rzecz</b>. Na biologii poznasz potem próbę badawczą i kontrolną. A dzieci w Anglii uczą się <b>uczciwego testu</b> już w wieku 7–9 lat.</p>
          <h3>🌍 1. Zacznij od pytania</h3>
          <p>Badacz pyta: „Czy autko zajedzie dalej na gładkiej podłodze niż na dywanie?”. To dobre pytanie, bo można je <b>sprawdzić</b>.</p>
          <p>Potem <b>przewiduje</b>: „Myślę, że dalej zajedzie na gładkiej podłodze”.</p>
          <h3>🌍 2. Zmień tylko jedną rzecz</h3>
          <p>Czerwone autko zjeżdża z wysokiej górki na gładką podłogę. Niebieskie – z niskiej górki na dywan. Czerwone wygrywa. Dlaczego? <b>Nie wiadomo!</b> Inne było autko, inna górka i inna podłoga.</p>
          <p><b>Uczciwy test</b> to taki, w którym zmieniasz <b>tylko jedną rzecz</b>. Resztę zostawiasz taką samą.</p>
          <table>
            <tr><th>Pytam sam siebie</th><th>Przykład z autkiem</th></tr>
            <tr><td>🔄 Co <b>zmieniam</b>?</td><td>podłogę: gładka albo dywan</td></tr>
            <tr><td>📏 Co <b>mierzę</b>?</td><td>jak daleko zajechało autko</td></tr>
            <tr><td>🔒 Co zostaje <b>takie samo</b>?</td><td>autko, górka, sposób startu</td></tr>
          </table>
          <h3>🌍 3. Powtórz kilka razy</h3>
          <p>Raz autko może skręcić albo zahaczyć o coś. To <b>przypadek</b>. Dlatego każdą próbę powtarzasz, np. 3 razy. Gdy wyniki są podobne, możesz im bardziej ufać.</p>
          <h3>🌍 4. Zapisz i wyciągnij wniosek</h3>
          <p>Wyniki wpisujesz do <b>tabeli</b>. Od razu, wszystkie – także te dziwne.</p>
          <p><b>Wniosek</b> to odpowiedź na twoje pytanie: „Na gładkiej podłodze autko jechało dalej”.</p>
          <p>Wyszło inaczej, niż myślisz? To nie znaczy, że badanie się nie udało. <b>Powtórz próbę.</b> Znowu wychodzi tak samo? Masz <b>odkrycie</b>!</p>
          <h3>🌍 5. Inżynier testuje i poprawia</h3>
          <p>W części stanów USA dzieci w klasach 3–5 robią uczciwe testy swoich <b>modeli</b>. Szukają miejsca, które się psuje. Potem je poprawiają i testują jeszcze raz.</p>
          <h3>🌍 6. Nie wszystko da się zmienić</h3>
          <p>Astronom nie przesunie gwiazdy. Może za to <b>patrzeć</b>, zapisywać i szukać wzorów. To też jest prawdziwe badanie.</p>
          <h3>Jak uczą tego w Anglii?</h3>
          <p>Dzieci pomagają zaplanować test. Na przykład: czy kulka toczy się tak samo daleko po różnych powierzchniach? Najpierw plan, na następnej lekcji – próba i wniosek.</p>
          <h3>Jak uczą tego w Japonii?</h3>
          <p>W 5. klasie dzieci badają <b>wahadło</b> – ciężarek na nitce. Raz zmieniają tylko ciężar, raz tylko długość nitki. Niespodzianka: ciężar nie zmienia czasu wahnięcia. Zmienia go <b>długość</b>!</p>`,
        infographicNote: 'Czytaj od góry – tak krok po kroku robi się uczciwy test.',
        infographic: {
          type: 'kroki',
          items: [
            { icon: '❓', kolor: 4, title: 'Pytanie', text: 'takie, które można sprawdzić' },
            { icon: '🤔', kolor: 4, title: 'Przewiduję', text: 'co się stanie?' },
            { icon: '🔄', kolor: 2, title: 'Zmieniam jedną rzecz', text: 'tylko jedną!' },
            { icon: '🔒', kolor: 1, title: 'Reszta taka sama', text: 'np. autko, górka, start' },
            { icon: '📏', kolor: 1, title: 'Mierzę i powtarzam', text: 'np. 3 razy; zapisuję w tabeli' },
            { icon: '💡', kolor: 3, title: 'Wniosek', text: 'odpowiedź na moje pytanie' },
          ],
          bottom: { kolor: 5, title: '😮 Wyszło inaczej?', text: 'powtórz – znowu tak samo to odkrycie' },
        },
        parent: {
          goal: 'Dziecko umie zaplanować proste porównanie: wie, co zmienia, co mierzy i co zostaje takie samo, powtarza próby i mówi, czego się dowiedziało. Polska podstawa każe planować proste doświadczenia już w klasach 1–3, ale samej zasady jednej zmiany tam nie nazywa.',
          time: 'lekcja ok. 15 minut; autko ok. 25 minut; wahadło ok. 30 minut (raczej od 9 lat)',
          mistakes: [
            'Dziecko ocenia „na oko”, zamiast sprawdzić (Oak, Year 1).',
            '„Większy magnes jest zawsze silniejszy” – dobre zdanie do uczciwego sprawdzenia (Oak, Year 3).',
            '„Badanie jest ważne tylko wtedy, gdy wszystko można kontrolować” – astronomowie obserwują i szukają wzorów (Oak, Year 5).',
          ],
          avoid: [
            'Nie poprawiaj przewidywania przed próbą. Wynik inny niż oczekiwany to nie porażka.',
            'Nie wprowadzaj nazw „zmienna zależna i niezależna” – wystarczy: zmieniam, mierzę, zostawiam.',
            'Nie mów: „ten wynik jest zły, skreśl go”. Lepiej: „zapiszmy go i zastanówmy się, co się stało”.',
          ],
          prepare: [
            'autko, deska albo sztywna tektura, kilka książek, miarka zwijana (ok. 3 m), taśma malarska',
            'ok. 3 m wolnej gładkiej podłogi i dywan albo koc przyklejony taśmą',
            'do wahadła: nitka lub sznurek, 3 jednakowe metalowe nakrętki, spinacz biurowy, taśma, stoper',
            'wydrukowane karty z zakładki 🛠️ Zrób',
          ],
          talk: [
            'Dwoje dzieci ściga się, ale jedno startuje wcześniej. Czy to uczciwe? Dlaczego?',
            'Reklama mówi: „nasz płyn myje najlepiej”. Jak można to uczciwie sprawdzić?',
            'Co dziś w domu możemy sprawdzić, zamiast zgadywać?',
          ],
        },
        activities: [
          {
            id: '12feev', kind: 'doswiadczenie', title: 'Autko: gładka podłoga czy dywan?', time: '25 minut', adult: true,
            intro: 'Gdzie autko zajedzie dalej? Sprawdź to uczciwie – zmień tylko podłogę.',
            safety: [
              'Sprawdź, czy górka stoi mocno i się nie przewróci.',
              'Nie zostawiaj autka ani miarki na przejściu – ktoś może się poślizgnąć.',
            ],
            needs: ['jedno autko, które dobrze jeździ', 'deska albo sztywna tektura (około 40 cm)', 'dwie lub trzy książki', 'miarka zwijana (około 3 metry)', 'taśma malarska', 'dużo miejsca: około 3 metry wolnej gładkiej podłogi', 'dywan albo koc – koc rozłóż gładko i przyklej rogi taśmą', 'wydrukowana karta'],
            steps: [
              '🏗️ Oprzyj deskę na książkach. Dół deski ma leżeć na gładkiej podłodze.',
              '🏁 Przyklej na górze deski kawałek taśmy – to linia startu.',
              '🧪 Zrób próbny przejazd na gładkiej podłodze. Autko uderza w ścianę? Wyjmij jedną książkę.',
              '🤔 Przewiduj: gdzie autko zajedzie dalej?',
              '🚗 Postaw autko na linii i puść. Nie popychaj!',
              '📏 Zmierz, jak daleko zajechało: od dołu deski do przodu autka. Zapisz.',
              '🔁 Powtórz. Razem 3 próby.',
              '🔄 Przenieś górkę z książkami na dywan. Te same książki, to samo autko, ta sama linia. Znowu 3 próby.',
              '💡 Porównaj wyniki i powiedz wniosek.',
            ],
            table: { cols: ['Podłoga', 'Próba 1 (cm)', 'Próba 2 (cm)', 'Próba 3 (cm)'], rows: ['gładka', 'dywan'] },
            conclusion: 'Autko jechało dalej na … . Zmieniłem/zmieniłam tylko … . Takie samo było … .',
            expected: 'Na gładkiej podłodze autko zwykle jedzie dalej. Szorstki dywan mocniej je hamuje. Zmieniasz liczbę książek już po pomiarach? Zrób wtedy wszystkie próby od nowa. Jeden wynik jest zupełnie inny? Może autko skręciło – zapisz to i zrób jeszcze jedną próbę.',
            source: 'Anglia – program Year 3 (jak rzeczy poruszają się po różnych powierzchniach, proste i uczciwe testy) i lekcje Oak „Different surfaces: plan” i „do and review” (tam toczy się kulka); autko, górka i tabela – nasze',
          },
          {
            id: 'qtadkn', kind: 'doswiadczenie', title: 'Tajemnica wahadła', time: '30 minut', adult: true,
            intro: 'Wahadło to ciężarek na nitce. Co zmienia czas wahania: ciężar czy długość nitki? Tak badają to japońscy piątoklasiści. Najlepiej od 9 lat.',
            safety: [
              'Nitki i sznurka nigdy nie zakładaj na szyję.',
              'Małe nakrętki trzymaj z dala od małych dzieci – mogą je połknąć.',
              'Bujaj ciężarkiem lekko i nie stawaj na jego drodze.',
              'Spinacz odgina dorosły – koniec drutu może ukłuć.',
            ],
            needs: ['dwie osoby: jedna puszcza i liczy, druga trzyma stoper', 'nitka albo cienki sznurek, który się nie rozciąga (około 80 cm)', 'trzy jednakowe metalowe nakrętki', 'spinacz biurowy', 'mocna taśma', 'stół', 'linijka albo miarka', 'stoper', 'wydrukowana karta'],
            steps: [
              '🧵 Odegnij spinacz tak, żeby powstał haczyk. Przywiąż go do nitki i powieś na nim jedną nakrętkę.',
              '📐 Przyklej nitkę na blacie, przy samym brzegu, dwoma kawałkami taśmy. Reszta nitki leży na stole. Od brzegu stołu do środka nakrętki ma być 20 cm.',
              '🤔 Przewiduj: co się stanie, gdy będą trzy nakrętki? A gdy nitka będzie dłuższa?',
              '↔️ Odchyl nakrętkę lekko w bok, wzdłuż brzegu stołu. Puść – nie popychaj. Za każdym razem odchylaj tak samo mocno.',
              '⏱️ Zmierz czas 10 wahnięć (tam i z powrotem to jedno wahnięcie). Zrób to 3 razy i zapisz.',
              '🔩 Zmień tylko ciężar: powieś na haczyku trzy nakrętki obok siebie, nie jedną pod drugą. Sprawdź długość: dalej 20 cm. Znowu zmierz 3 razy czas 10 wahnięć.',
              '🧵 Zostaw jedną nakrętkę. Zmień tylko długość: odklej taśmę, wysuń nitkę do 60 cm i przyklej znowu. Ciężarek nie może dotykać podłogi. Znowu zmierz 3 razy czas 10 wahnięć.',
              '💡 Porównaj pierwszy wiersz tabeli z drugim, a potem pierwszy z trzecim.',
            ],
            table: { cols: ['Wahadło', '10 wahnięć – próba 1 (s)', 'próba 2 (s)', 'próba 3 (s)'], rows: ['20 cm, 1 nakrętka', '20 cm, 3 nakrętki', '60 cm, 1 nakrętka'] },
            conclusion: 'Czas zmienił się, gdy zmieniłem/zmieniłam … . Czas prawie się nie zmienił, gdy … .',
            expected: 'Przy 20 cm 10 wahnięć trwa ok. 9 sekund – z 1 i z 3 nakrętkami prawie tak samo. Przy 60 cm – ok. 15–16 sekund. Ciężar nie zmienia czasu, a długość tak. Różnica pół sekundy to zwykle spóźniony palec na stoperze.',
            source: 'Japonia – komentarz MEXT do przyrody kl. 5, s. 65–66 (wahadło: zmieniać raz ciężar, raz długość; ciężarków nie wieszać jeden pod drugim; małe wychylenie; powtarzać); haczyk, długości i liczby nakrętek – nasze; wiedza – ZPE',
          },
        ],
        materials: [
          { type: 'lekcja', title: 'Etapy eksperymentu – obrazki i krótkie zdania', url: 'https://zpe.gov.pl/a/etapy-eksperymentu/DKuOfC63v', source: 'ZPE (zpe.gov.pl) – chemia, szkoła podstawowa', note: 'Badaczka krok po kroku sprawdza, czy sól rozpuszcza się w zimnej wodzie: pytanie, hipoteza (co myślisz), plan, próba, wynik i sprawdzenie.', expect: 'Etapy eksperymentu' },
          { type: 'lekcja', title: 'Different surfaces: plan – planujemy test (po angielsku)', url: 'https://www.thenational.academy/pupils/programmes/science-primary-year-3/units/simple-forces-including-magnets/lessons/different-surfaces-plan/overview', lang: 'en', source: 'Oak National Academy (Anglia, publiczna platforma lekcji) – Science, Year 3', license: 'OGL v3.0', note: 'Lekcja z filmem i quizem: dzieci planują, jak porównać ruch po różnych powierzchniach. Lekcja nazywa to „comparative test” – testem porównawczym; zasada jest ta sama: zmieniamy jedną rzecz.', expect: 'Different surfaces' },
          { type: 'lekcja', title: 'Different surfaces: do and review – robimy test (po angielsku)', url: 'https://www.thenational.academy/pupils/programmes/science-primary-year-3/units/simple-forces-including-magnets/lessons/different-surfaces-do-and-review/overview', lang: 'en', source: 'Oak National Academy (Anglia) – Science, Year 3', license: 'OGL v3.0', note: 'Dalszy ciąg: próba, porównanie wyników i wniosek. Z filmem i quizem.', expect: 'Different surfaces' },
          { type: 'dokument', forParent: true, title: 'Program przyrody w Anglii – s. 14, Working scientifically (Year 3 i 4)', url: 'https://assets.publishing.service.gov.uk/media/5a806ebd40f0b62305b8b1fa/PRIMARY_national_curriculum_-_Science.pdf', lang: 'en', source: 'Department for Education (gov.uk)' },
          { type: 'dokument', forParent: true, title: 'Standard NGSS 3-5-ETS1-3 (USA) – uczciwe testy modeli i prototypów', url: 'https://www.nextgenscience.org/pe/3-5-ets1-3-engineering-design', lang: 'en', source: 'Next Generation Science Standards (nextgenscience.org)', expect: '3-5-ETS1-3' },
          { type: 'dokument', forParent: true, title: 'Komentarz do podstawy (Japonia, MEXT) – s. 14 i 65–66 (warunki, wahadło)', url: 'https://www.mext.go.jp/content/20211020-mxt_kyoiku02-100002607_05.pdf', lang: 'ja', source: 'MEXT (mext.go.jp)' },
          { type: 'dokument', forParent: true, title: 'Lekcja Oak „How scientists work” (Year 5) – nie każde badanie to uczciwy test', url: 'https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/properties-changes-and-separating-materials/lessons/how-scientists-work', lang: 'en', source: 'Oak National Academy (strona dla nauczyciela)', license: 'OGL v3.0', expect: 'How scientists work' },
        ],
        flashcards: [
          ['Uczciwy test', 'zmieniam tylko jedną rzecz, reszta zostaje taka sama'],
          ['Trzy pytania badacza', 'Co zmieniam? Co mierzę? Co zostaje takie samo?'],
          ['Dobre pytanie badawcze', 'takie, które można sprawdzić'],
          ['Przewidywanie', 'mówię, co się stanie, zanim to sprawdzę'],
          ['Zmieniły się dwie rzeczy naraz', 'nie wiadomo, która zadziałała'],
          ['Po co powtarzać próbę?', 'żeby wynik nie był przypadkiem'],
          ['Tabela', 'tu od razu zapisuję wszystkie wyniki'],
          ['Wniosek', 'odpowiedź na moje pytanie'],
          ['Wyszło inaczej, niż myślę', 'badanie się udało; powtarzam – znowu tak samo to odkrycie'],
          ['Inżynier po teście', 'poprawia to, co się psuje, i testuje jeszcze raz'],
          ['Astronom', 'nie zmienia gwiazd – obserwuje i szuka wzorów'],
          ['Wahadło', 'czas wahnięcia zależy od długości nitki, a nie od ciężaru'],
        ],
        questions: [
          { id: 'qohdmt', q: 'Co to jest uczciwy test?', options: ['zmieniam jedną rzecz, reszta jest taka sama', 'zmieniam wszystko naraz i patrzę, co wyjdzie', 'robię próbę tak, żeby wygrało moje autko', 'pytam kolegów, jak im się wydaje'], answer: 0, explain: 'Gdy zmieniasz tylko jedną rzecz, wiesz, co zadziałało.' },
          { id: '48yfu7', q: 'Pytanie: czy autko zajedzie dalej na gładkiej podłodze niż na dywanie? Co zmieniasz?', options: ['podłogę', 'autko', 'górkę', 'wszystko'], answer: 0, explain: 'Pytasz o podłogę – więc zmieniasz tylko podłogę.' },
          { id: 'cz5r4i', q: 'Sprawdzasz, na jakiej podłodze autko zajedzie dalej. Co mierzysz?', options: ['jak daleko zajechało autko', 'jak wysoka jest górka', 'jak mocno popycham autko', 'ile waży autko'], answer: 0, explain: 'Chcesz wiedzieć, gdzie zajedzie dalej – mierzysz odległość.' },
          { id: 'ouhx1j', q: 'Sprawdzasz, na jakiej podłodze autko zajedzie dalej. Co musi zostać takie samo?', options: ['autko, górka i start', 'tylko podłoga', 'nic nie musi być takie samo', 'wynik każdej próby'], answer: 0, explain: 'Zmieniasz tylko podłogę. Autko, górka i sposób startu zostają takie same.' },
          { id: 'lq1ead', q: 'Ola sprawdza, czy podłoga coś zmienia. Czy jej test jest uczciwy?', svg: T.svg([tor({}), tor({ dywan: 1 })]), options: ['tak, uczciwy', 'nie, nieuczciwy'], noShuffle: true, answer: 0, explain: 'Autko, górka i start są takie same. Inna jest tylko podłoga.' },
          { id: 'g4p2ts', q: 'Staś sprawdza, czy podłoga coś zmienia. Czy jego test jest uczciwy?', svg: T.svg([tor({}), tor({ dywan: 1, gora: 1 })]), options: ['tak, uczciwy', 'nie, nieuczciwy'], noShuffle: true, answer: 1, explain: 'Zmieniły się dwie rzeczy: podłoga i górka. Nie będzie wiadomo, która zadziałała.' },
          { id: 'ik89x7', q: 'Które pytanie sprawdza ten test?', svg: T.svg([tor({}), tor({ gora: 1 })]), options: ['Czy z wyższej górki autko zajedzie dalej?', 'Czy na dywanie autko zajedzie dalej?', 'Czy niebieskie autko zajedzie dalej?'], answer: 0, explain: 'Inna jest tylko górka – niska i wysoka. Ten test mówi coś o górce.' },
          { id: 'nai6t3', q: 'Ola puściła swoje autko z wysokiej górki. Staś puścił swoje z niskiej. Autko Oli zajechało dalej. Czy autko Oli jest lepsze?', options: ['nie wiadomo', 'na pewno tak'], answer: 0, explain: 'Górki były różne. Może pomogła wysoka górka, a nie autko.',
            why: { options: ['różne były autka i różne były górki', 'Ola na pewno oszukiwała w zabawie', 'autek w ogóle nie da się porównać'], answer: 0,
              explain: 'Zmieniły się dwie rzeczy naraz. Trzeba puścić oba autka z tej samej górki.',
              optionExplain: ['', 'Nie wiemy, żeby ktoś oszukiwał. Po prostu test był źle zaplanowany.', 'Da się – wystarczy ta sama górka i ta sama podłoga.'] } },
          { id: 'dp7u7h', q: 'Chcesz sprawdzić, które z dwóch autek jeździ dalej. Jak to zrobić uczciwie?', options: ['oba puszczam z tej samej górki', 'moje popycham, drugie tylko puszczam', 'jedno puszczam na dywan, drugie na panele', 'wybieram to, które jest ładniejsze'], answer: 0, explain: 'Zmieniasz tylko autko. Górka, podłoga i start są te same.' },
          { id: 'm3quny', q: 'Które pytanie można sprawdzić testem?', options: ['Czy mokry papier rwie się łatwiej niż suchy?', 'Czy zielony kolor jest najładniejszy?', 'Czy poniedziałek jest smutny?', 'Czy lody są fajniejsze niż gofry?'], answer: 0, explain: 'Papier możesz zmoczyć i sprawdzić. O to, co ładne i fajne, każdy powie co innego.' },
          { id: 'zy1fl2', q: 'Co robisz przed próbą?', options: ['przewiduję, co się stanie', 'zapisuję wynik na zapas', 'mówię od razu wniosek', 'zmieniam kilka rzeczy naraz'], answer: 0, explain: 'Najpierw mówisz, co się twoim zdaniem stanie. Potem to sprawdzasz.' },
          { id: 'snx33g', q: 'Po co powtarzasz próbę kilka razy?', options: ['żeby wynik nie był przypadkiem', 'żeby wybrać najlepszy wynik', 'żeby za każdym razem coś zmienić', 'żeby wyszło tak, jak myślę'], answer: 0, explain: 'Raz autko może skręcić. Gdy kilka wyników jest podobnych, możesz im bardziej ufać.' },
          { id: 'nd835p', q: 'Autko przejechało: 100 cm, 98 cm, 40 cm, 101 cm. Który wynik wygląda na przypadek?', options: ['40 cm', '98 cm', '100 cm', '101 cm'], answer: 0, explain: 'Trzy wyniki są blisko 100 cm. 40 cm jest zupełnie inne – może autko o coś zahaczyło.', say: 'Autko przejechało: sto centymetrów, dziewięćdziesiąt osiem centymetrów, czterdzieści centymetrów i sto jeden centymetrów. Który wynik wygląda na przypadek?' },
          { id: 'kguvqi', q: 'Jeden wynik jest bardzo dziwny. Co robisz?', options: ['zapisuję go i powtarzam próbę', 'wymazuję go i nic nie mówię', 'zmieniam go na ładniejszy', 'kończę badanie na zawsze'], answer: 0, explain: 'Uczciwy badacz zapisuje wszystko. Dziwny wynik to wskazówka, żeby sprawdzić jeszcze raz.' },
          { id: 'appx91', q: 'Myślisz, że autko zajedzie dalej na dywanie. Wychodzi inaczej: dalej zajechało na gładkiej podłodze. Czy to badanie jest coś warte?', options: ['tak, czegoś mnie uczy', 'nie, trzeba je wyrzucić'], answer: 0, explain: 'Tak! Wiesz teraz coś, czego przedtem nie było w twojej głowie. Możesz powtórzyć próbę, żeby się upewnić.',
            why: { options: ['wynik inny niż przewidywany też czegoś uczy', 'dywan zawsze wygrywa za drugim razem', 'przewidywanie trzeba potem poprawić w tabeli'], answer: 0,
              explain: 'Badanie ma pokazać, jak jest. Nie musi zgadzać się z tym, co myślisz na początku.',
              optionExplain: ['', 'Nic na to nie wskazuje. Trzeba patrzeć na wyniki.', 'Przewidywania nie zmieniamy. Zostawiamy je i porównujemy z wynikiem.'] } },
          { id: 'yk1n7p', q: 'Co to jest wniosek?', options: ['odpowiedź na moje pytanie', 'lista rzeczy do przyniesienia', 'pierwsza próba testu', 'miejsce startu autka'], answer: 0, explain: 'Na końcu mówisz, czego się dowiedziałeś lub dowiedziałaś. Np. „Na gładkiej podłodze autko jechało dalej”.' },
          { id: '493d3l', q: 'Gładka podłoga: 90, 95, 92 cm. Dywan: 40, 42, 38 cm. Jaki jest wniosek?', options: ['na gładkiej podłodze autko jechało dalej', 'na dywanie autko jechało dalej', 'wszędzie jechało tak samo daleko', 'niebieskie autko jest szybsze'], answer: 0, explain: 'Każdy wynik z gładkiej podłogi jest większy niż każdy wynik z dywanu.', say: 'Na gładkiej podłodze autko przejechało dziewięćdziesiąt, dziewięćdziesiąt pięć i dziewięćdziesiąt dwa centymetry. Na dywanie czterdzieści, czterdzieści dwa i trzydzieści osiem centymetrów. Jaki jest wniosek?' },
          { id: '6jkqja', q: 'Kiedy zapisujesz wyniki?', options: ['od razu po każdej próbie', 'następnego dnia z pamięci', 'tylko gdy mi się podobają', 'nigdy – wystarczy patrzeć'], answer: 0, explain: 'Od razu – wtedy nic się nie pomyli i nic nie zapomnisz.' },
          { id: 'jyqpng', q: 'Duży magnes i mały magnes. Czy bez sprawdzania wiadomo, że duży jest silniejszy?', options: ['nie, trzeba sprawdzić', 'tak, na pewno jest'], answer: 0, explain: 'Mały magnes może być silniejszy. Trzeba to sprawdzić uczciwie.',
            why: { options: ['po wyglądzie nie widać siły magnesu', 'większy magnes jest zawsze silniejszy', 'magnesów nie wolno nigdy porównywać'], answer: 0, myth: 1,
              explain: 'Weź te same spinacze i zmień tylko magnes. Wtedy się dowiesz.',
              optionExplain: ['', 'To częsta pomyłka (lekcje Oak). Mały magnes może być silniejszy niż duży.', 'Wolno – tylko uczciwie: te same spinacze, ten sam sposób.'] } },
          { id: 'uzh636', q: 'Sprawdzasz, który ręcznik papierowy wciąga więcej wody. Co ma być takie samo?', options: ['wielkość kawałków i ilość wody', 'marka obu ręczników', 'wynik obu prób', 'nic – niech wszystko będzie inne'], answer: 0, explain: 'Zmieniasz tylko rodzaj ręcznika. Kawałki są równe i wody jest tyle samo.' },
          { id: '9y2h1u', q: 'Ola zrobiła samolot z grubego papieru i rzuciła go mocno. Staś zrobił samolot z cienkiego papieru i rzucił go lekko. Samolot Oli poleciał dalej. Czy to na pewno dzięki grubemu papierowi?', options: ['nie wiadomo', 'tak, na pewno'], answer: 0, explain: 'Inny był papier, ale inny był też rzut. Zmieniły się dwie rzeczy.',
            why: { options: ['różny był i papier, i rzut', 'gruby papier zawsze lata dalej', 'za krótko patrzyli na samoloty'], answer: 0,
              explain: 'Uczciwie: oba samoloty rzuca ta sama osoba, tak samo mocno. Inny jest tylko papier.',
              optionExplain: ['', 'Tego właśnie nie wiemy – trzeba to dopiero sprawdzić.', 'Samo patrzenie nie pomoże, gdy dwie rzeczy są różne.'] } },
          { id: '6soh39', q: 'Model mostu złamał się w środku. Co robi inżynier?', options: ['wzmacnia środek i testuje znowu', 'wyrzuca wszystko i kończy pracę', 'mówi, że most jest dobry', 'zmienia od razu cały most'], answer: 0, explain: 'Test pokazał słabe miejsce. Inżynier je poprawia i sprawdza jeszcze raz.' },
          { id: 'xviohh', q: 'Astronom nie może zmienić gwiazd. Czy może je badać?', options: ['tak', 'nie'], noShuffle: true, answer: 0, explain: 'Tak. Patrzy, zapisuje i szuka wzorów.', optionExplain: ['', 'To częsta pomyłka (lekcje Oak). Nie każde badanie to uczciwy test – można też obserwować.'] },
          { id: 'vhje1u', q: 'Wahadło to ciężarek na nitce. Co zmienia czas jednego wahnięcia?', options: ['długość nitki', 'ciężar', 'kolor nitki'], answer: 0, explain: 'Dłuższa nitka – wolniejsze wahanie. Cięższy ciężarek waha się tak samo szybko.' },
          { id: '6pzgbv', q: 'Badasz, czy ciężar zmienia czas wahadła. Co musi zostać takie samo?', options: ['długość nitki', 'liczba ciężarków', 'zapisany wynik'], answer: 0, explain: 'Zmieniasz tylko ciężar. Nitka ma być tak samo długa.' },
          { id: 'oghe8f', q: 'Prawda czy fałsz?\nW uczciwym teście możesz zmienić trzy rzeczy naraz.', options: TF, noShuffle: true, answer: 1, explain: 'Fałsz. Zmieniasz tylko jedną. Inaczej nie wiesz, która zadziałała.' },
          { id: 'w72fh2', q: 'Prawda czy fałsz?\nWynik inny, niż myślisz, też trzeba zapisać.', options: TF, noShuffle: true, answer: 0, explain: 'Prawda. Zapisujesz każdy wynik – także ten, który cię zaskoczył.' },
          { id: '7rx4ak', q: 'Ile lat mają dzieci w Anglii, gdy uczą się robić proste uczciwe testy?', options: ['7–9 lat', '3–4 lata', '14–16 lat'], answer: 0, explain: 'To program dla Year 3 i Year 4, czyli dla dzieci w wieku 7–9 lat.', sayExplain: 'To program dla dzieci w wieku od siedmiu do dziewięciu lat.', sayOptions: ['od siedmiu do dziewięciu lat', 'od trzech do czterech lat', 'od czternastu do szesnastu lat'] },
        ],
      },
    ],
  });
})();
