/* Lekcje – 🌍 Świat, jak pracuje inżynier. Klucze: 'inzynier/uczciwy-test'. Format: docs/LEKCJE.md
 * Treści oparte na dziale z js/dane/swiat/inzynier.js (ścieżka poza podstawą, źródła w polu basis). */
window.LESSONS = window.LESSONS || {};

window.LESSONS['inzynier/uczciwy-test'] = [
  {
    title: 'Kto wygrał? I dlaczego?',
    svg: window.SW_TEST.svg([{ auto: 0, gora: 1, dywan: 0, pchniecie: 0 }, { auto: 1, gora: 0, dywan: 1, pchniecie: 0 }], [180, 60]),
    text: `<p>Czerwone autko zajechało dalej. Czy jest lepsze? <b>Nie wiadomo!</b></p>
      <p>Popatrz: inne było autko, inna górka i inna podłoga. Nie wiemy, co pomogło.</p>
      <p>Dzieci w Anglii w wieku 7–9 lat uczą się, jak sprawdzać <b>uczciwie</b>.</p>`,
    remember: 'Gdy zmienia się wiele rzeczy, nie wiadomo, która zadziałała.',
    hook: 'Jak wyścig, w którym jeden biegnie po trawie, a drugi po błocie. To nie fair!',
    check: { q: 'Ile rzeczy było innych na torze A i na torze B?', options: ['jedna', 'trzy', 'zero'], answer: 1, explain: 'Inne były: autko, górka i podłoga. To trzy rzeczy.' },
  },
  {
    title: 'Zmień tylko jedną rzecz',
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="Trzy pytania badacza. Co zmieniam? Podłogę. Co mierzę? Jak daleko zajechało autko. Co zostaje takie samo? Autko, górka i start">
      <rect x="6" y="6" width="388" height="62" rx="12" class="f2 s2 sw"/><rect x="6" y="78" width="388" height="62" rx="12" class="f3 s3 sw"/><rect x="6" y="150" width="388" height="62" rx="12" class="f1 s1 sw"/>
      <g class="tx-b"><text x="20" y="33">🔄 Co zmieniam?</text><text x="20" y="105">📏 Co mierzę?</text><text x="20" y="177">🔒 Co zostaje takie samo?</text></g>
      <g class="tx"><text x="48" y="57">podłogę – tylko ją!</text><text x="48" y="129">jak daleko zajechało autko</text><text x="48" y="201">autko, górka, start</text></g>
    </svg>`,
    text: `<p><b>Uczciwy test</b>: zmieniasz <b>jedną rzecz</b>. Reszta zostaje taka sama.</p>
      <p>Pytasz: „Czy autko zajedzie dalej na gładkiej podłodze niż na dywanie?”. Zmieniasz więc podłogę. Autko, górka i start są te same.</p>`,
    remember: 'Zmieniam jedno. Mierzę. Resztę zostawiam.',
    hook: 'Jedna zmiana – jedna odpowiedź.',
    check: { q: 'Pytasz, czy wyższa górka pomaga. Co zmieniasz?', options: ['górkę i autko', 'tylko podłogę', 'tylko górkę'], answer: 2, explain: 'Pytanie jest o górkę, więc zmieniasz tylko górkę.' },
  },
  {
    title: 'Zaplanuj swój test',
    widget: { type: 'uczciwy' },
    text: `<p>Wybierz pytanie. Potem ustaw tor B i kliknij <b>Start</b>. Tor A się nie zmienia.</p>
      <p>Czy twój test jest uczciwy? Zrób <b>3 próby</b>.</p>`,
    remember: 'Najpierw pytanie, potem jedna zmiana.',
  },
  {
    title: 'Powtórz – raz to za mało',
    svg: `<svg viewBox="0 0 400 196" role="img" aria-label="Cztery próby tego samego autka. Próba 1: 100 cm. Próba 2: 98 cm. Próba 3: 40 cm – dziwny wynik, autko zahaczyło. Próba 4: 101 cm">
      <g class="tx"><text x="6" y="31">Próba 1</text><text x="6" y="75">Próba 2</text><text x="6" y="119">Próba 3</text><text x="6" y="163">Próba 4</text></g>
      <rect x="80" y="12" width="230" height="28" rx="6" class="f1 s1"/><rect x="80" y="56" width="225" height="28" rx="6" class="f1 s1"/><rect x="80" y="100" width="92" height="28" rx="6" class="f2 s2 sw"/><rect x="80" y="144" width="232" height="28" rx="6" class="f1 s1"/>
      <g class="tx-b"><text x="322" y="32">100 cm</text><text x="322" y="76">98 cm</text><text x="184" y="120">40 cm 😮</text><text x="322" y="164">101 cm</text></g>
    </svg>`,
    text: `<p>To samo autko, ta sama górka, ta sama podłoga. A raz wyszło tylko 40 cm. Może autko o coś zahaczyło? To <b>przypadek</b>.</p>
      <p>Po jednej takiej próbie wniosek byłby zły. Dlatego <b>powtarzamy</b>.</p>`,
    remember: 'Powtórz próbę kilka razy. Zapisz wszystkie wyniki – dziwne też.',
    hook: 'Jeden raz to może być przypadek. Kilka razy – już wiadomo więcej.',
    check: { q: 'Po co powtarzasz próbę?', options: ['żeby wybrać najlepszy wynik', 'żeby wynik nie był przypadkiem'], answer: 1, explain: 'Gdy kilka wyników jest podobnych, możesz im bardziej ufać.' },
  },
  {
    title: 'Wniosek, czyli odpowiedź',
    svg: `<svg viewBox="0 0 400 212" role="img" aria-label="Tabela wyników. Gładka podłoga: 90, 95 i 92 centymetry. Dywan: 40, 42 i 38 centymetrów. Wniosek: na gładkiej podłodze autko jechało dalej">
      <rect x="6" y="6" width="388" height="40" class="f4 s4"/><rect x="6" y="46" width="388" height="44" class="bg ln"/><rect x="6" y="90" width="388" height="44" class="bg ln"/>
      <path d="M140,6 V134 M225,6 V134 M310,6 V134" class="ln-thin"/>
      <g class="tx-b"><text x="16" y="32">Podłoga</text><text x="16" y="74">gładka</text><text x="16" y="118">dywan</text></g>
      <g class="tx" text-anchor="middle"><text x="182" y="32">próba 1</text><text x="267" y="32">próba 2</text><text x="352" y="32">próba 3</text><text x="182" y="74">90 cm</text><text x="267" y="74">95 cm</text><text x="352" y="74">92 cm</text><text x="182" y="118">40 cm</text><text x="267" y="118">42 cm</text><text x="352" y="118">38 cm</text></g>
      <rect x="6" y="148" width="388" height="58" rx="12" class="f3 s3 sw"/>
      <text x="200" y="172" class="tx-b" text-anchor="middle">💡 Wniosek</text><text x="200" y="195" class="tx" text-anchor="middle">na gładkiej podłodze jechało dalej</text>
    </svg>`,
    text: `<p>Wyniki wpisujesz do <b>tabeli</b> – od razu po każdej próbie. Potem patrzysz i mówisz <b>wniosek</b>, czyli odpowiedź na swoje pytanie.</p>
      <p>Wyszło inaczej, niż myślisz? Badanie się udało! <b>Powtórz próbę.</b> Znowu tak samo? Masz <b>odkrycie</b>.</p>`,
    remember: 'Wniosek = odpowiedź na moje pytanie.',
    hook: 'Tabela pamięta za ciebie.',
    check: { q: 'Wyszło inaczej, niż przewidujesz. Co robisz?', options: ['zapisuję prawdziwy wynik', 'zmieniam wynik w tabeli'], answer: 0, explain: 'Zapisujesz to, co naprawdę wyszło. Tak się uczysz.' },
  },
  {
    title: 'Badacze na świecie',
    svg: `<svg viewBox="0 0 400 238" role="img" aria-label="Dwa wahadła z takim samym ciężarkiem: krótkie waha się szybko, długie wolno. Inżynier: testuj, popraw, testuj znowu. Astronom: patrz i szukaj wzorów">
      <rect x="6" y="6" width="188" height="226" rx="12" class="bg ln-thin"/>
      <text x="100" y="30" class="tx-b" text-anchor="middle">Wahadło</text>
      <path d="M24,44 H176" class="ln sw"/><path d="M58,44 L78,96" class="ln"/><path d="M130,44 L164,166" class="ln"/>
      <circle cx="80" cy="103" r="9" class="f2 s2 sw"/><circle cx="166" cy="174" r="9" class="f2 s2 sw"/>
      <g class="tx" text-anchor="middle"><text x="62" y="140">szybko</text><text x="120" y="212">wolno</text></g>
      <rect x="204" y="6" width="190" height="108" rx="12" class="f3 s3 sw"/><rect x="204" y="124" width="190" height="108" rx="12" class="f5 s5 sw"/>
      <g class="tx-b"><text x="216" y="34">🛠️ Inżynier</text><text x="216" y="152">🔭 Astronom</text></g>
      <g class="tx"><text x="216" y="62">testuj → popraw</text><text x="216" y="88">→ testuj znowu</text><text x="216" y="180">patrz i szukaj</text><text x="216" y="206">wzorów</text></g>
    </svg>`,
    text: `<p>W <b>Japonii</b> w 5. klasie dzieci badają wahadło. Raz zmieniają tylko ciężar, raz tylko długość nitki. Okazuje się, że liczy się <b>długość</b>, a nie ciężar!</p>
      <p>W części stanów <b>USA</b> dzieci testują swoje modele. Szukają słabego miejsca i je poprawiają. A astronom nie przesunie gwiazdy – on <b>obserwuje</b>. To też badanie.</p>`,
    remember: 'Przewiduj i sprawdzaj. Potem popraw i sprawdź znowu.',
    hook: 'Przewiduj, a potem sprawdź!',
    check: { q: 'Badasz, czy ciężar zmienia czas wahadła. Co zostawiasz takie samo?', options: ['ciężar', 'długość nitki'], answer: 1, explain: 'Zmieniasz tylko ciężar, więc nitka musi być tak samo długa.' },
  },
];
