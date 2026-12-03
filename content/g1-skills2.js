/* Grade 1 skill bank, part 2 (Lantern Harbor): numbers to 100 (BJU Math 1 chapter 4) and subtraction facts to 6 (chapter 5).
   Adds skills to G1.S so G1.make works the same way, plus number names past twenty, picture keys, guides and "Watch & learn" videos. */
(function () {
  var S = G1.S, W = G1.W, R = U.rand, P = U.pick;
  var TENS = ['', 'ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  /* number names for 0–130 ("thirty-four", "one hundred five") */
  function NW(n) {
    if (n <= 20) return W[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + W[n % 10] : '');
    if (n >= 1000) return 'one thousand' + (n > 1000 ? ' ' + NW(n - 1000) : '');
    var h = Math.floor(n / 100), r = n % 100;
    return W[h] + ' hundred' + (r ? ' ' + NW(r) : '');
  }
  G1.NW = NW;
  function big(t) { return '<span class="g1num">' + t + '</span>'; }
  function numCh(n, lo, hi, count, err, step) {
    step = step || 1; var opts = [n], tries = 0, deltas = step === 1 ? [-10, -1, 1, 10, 2, -2] : [-step, step, 2 * step, -2 * step, 1, -1];
    while (opts.length < (count || 3) && tries++ < 80) { var x = n + P(deltas); if (x >= lo && x <= hi && opts.indexOf(x) < 0) opts.push(x); }
    for (var y = lo; opts.length < (count || 3) && y <= hi; y++) if (opts.indexOf(y) < 0) opts.push(y);
    return U.shuffle(opts).map(function (x) { return { html: big(x), value: String(x), err: x === n ? null : (err || 'place-value'), say: NW(x) }; });
  }
  function dimesPennies(d, p) {
    var out = '<div class="g1row" style="flex-wrap:wrap;justify-content:center">';
    for (var i = 0; i < d; i++) out += '<span class="g1item">' + Models.coin('dime', 44) + '</span>';
    out += '<span style="width:14px"></span>';
    for (var j = 0; j < p; j++) out += '<span class="g1item">' + Models.coin('penny', 44) + '</span>';
    return out + '</div>';
  }
  function chart100(mark, lo, hi) {
    lo = lo || 1; hi = hi || 100;
    var out = '<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:2px;max-width:360px;margin:6px auto;font-weight:700;font-size:.85rem">';
    for (var n = lo; n <= hi; n++) out += '<span style="border:1px solid #c9bfa5;border-radius:4px;padding:3px 0;text-align:center;background:' + (mark && mark.indexOf(n) >= 0 ? '#ffd23f' : '#fff') + '">' + n + '</span>';
    return out + '</div>';
  }
  G1.chart100 = chart100; G1.dimesPennies = dimesPennies;

  /* ---------- chapter 4: numbers to 100 ---------- */
  S.tensOnes = function (o, l) {
    var max = o.max || 50, t = R(1, Math.floor((max - 1) / 10)), ones = R(0, 9), n = t * 10 + ones, ask = o.ask || P(['tens', 'ones', 'all']);
    if (n > max) { ones = max - t * 10; n = max; }
    var v = Models.sticks(t, ones);
    if (ask === 'all') return { readOut: true, skill: 'tensOnes', type: 'choice', data: { t: t, ones: ones, n: n }, prompt: t + ' tens and ' + ones + ' ones. What number is it?', say: W[t] + ' tens and ' + W[ones] + ' ones. What number is it?', visual: v,
      choices: numCh(n, 10, max + 9), answer: String(n), key: 'tensOnes', hints: ['Count the bundles by tens: ten, twenty, thirty.', 'Then count on the loose sticks.'], explain: t + ' tens and ' + ones + ' ones make ' + n + '.',
      walk: [{ say: 'Count the bundles by tens.', show: v, ask: { type: 'number', answer: t * 10 } }, { say: 'Now count on the loose sticks. What number is it?', show: v, ask: { type: 'number', answer: n }, final: true }] };
    var ans = ask === 'tens' ? t : ones;
    return { readOut: true, skill: 'tensOnes', type: 'choice', data: { t: t, ones: ones, n: n, ask: ask }, prompt: 'How many ' + ask.toUpperCase() + ' are in ' + n + '?', say: 'How many ' + ask + ' are in ' + NW(n) + '?', visual: v + big(n),
      choices: numCh(ans, 0, 9, 3, 'tens-ones'), answer: String(ans), key: 'tensOnes', hints: ['The bundles are the tens. The loose sticks are the ones.', 'In ' + n + ', the ' + (ask === 'tens' ? 'first' : 'second') + ' digit tells the ' + ask + '.'],
      explain: n + ' is ' + t + ' tens and ' + ones + ' ones.' };
  };
  S.expanded2 = function (o, l) {
    var max = o.max || 50, t = R(1, Math.floor((max - 1) / 10)), ones = R(1, 9), n = t * 10 + ones;
    if (Math.random() < 0.5) {
      return { readOut: true, skill: 'expanded2', type: 'choice', data: { n: n }, prompt: big(t * 10 + ' + ' + ones + ' = ?'), say: NW(t * 10) + ' plus ' + W[ones] + ' equals what number?', visual: Models.sticks(t, ones),
        choices: numCh(n, 10, max + 9), answer: String(n), key: 'tensOnes', hints: [t * 10 + ' is ' + t + ' tens. ' + ones + ' is ' + ones + ' ones.', 'Put them together: ' + NW(n) + '.'], explain: t * 10 + ' + ' + ones + ' = ' + n + '.' };
    }
    var right = t * 10 + ' + ' + ones, w1 = t + ' + ' + ones, w2 = ones * 10 + ' + ' + t;
    return { readOut: true, skill: 'expanded2', type: 'choice', data: { n: n }, prompt: 'Which one shows ' + big(n) + ' in tens and ones?', say: 'Which one shows ' + NW(n) + ' as tens plus ones?', visual: Models.sticks(t, ones),
      choices: U.shuffle(U.uniq([right, w1, w2])).map(function (s) { return { html: big(s), value: s, err: s === right ? null : 'expanded-form', say: s.replace('+', 'plus') }; }), answer: right, key: 'tensOnes',
      hints: ['The ' + t + ' in ' + n + ' means ' + t + ' tens, which is ' + t * 10 + '.', n + ' = ' + right + '.'], explain: n + ' is ' + t * 10 + ' and ' + ones + ': ' + right + '.' };
  };
  S.numeral100 = function (o, l) {
    var lo = o.min || 21, hi = o.max || 50, n = R(lo, hi), rev = (n % 10) * 10 + Math.floor(n / 10), opts = [n];
    if (n % 10 && rev !== n) opts.push(rev);
    while (opts.length < 3) { var x = n + P([1, -1, 10, -10]); if (x > 0 && opts.indexOf(x) < 0) opts.push(x); }
    return { readOut: true, skill: 'numeral100', type: 'choice', data: { n: n }, prompt: 'Tap the number ' + NW(n) + '.', say: 'Tap the number ' + NW(n) + '.', visual: '',
      choices: U.shuffle(opts).map(function (x) { return { html: big(x), value: String(x), err: x === n ? null : 'number-name', say: NW(x) }; }),
      answer: String(n), key: 'tensOnes', hints: ['Listen: ' + NW(n) + '.', 'The first part, ' + TENS[Math.floor(n / 10)] + ', tells the tens digit: ' + Math.floor(n / 10) + '.'], explain: NW(n) + ' is written ' + n + '.' };
  };
  S.beforeAfter100 = function (o, l) {
    var lo = o.min || 21, hi = o.max || 50, after = Math.random() < 0.55, n = after ? R(lo, hi - 1) : R(lo + 1, hi), ans = after ? n + 1 : n - 1;
    return { readOut: true, skill: 'beforeAfter100', type: 'choice', data: { n: n, after: after }, prompt: 'What number comes ' + (after ? 'AFTER' : 'BEFORE') + ' ' + n + '?', say: 'What number comes ' + (after ? 'after' : 'before') + ' ' + NW(n) + '?',
      visual: chart100([n], Math.floor((n - 1) / 10) * 10 + 1, Math.floor((n - 1) / 10) * 10 + 10), choices: numCh(ans, 1, 100, 3, 'before-after'), answer: String(ans), key: 'tensOnes',
      hints: [after ? 'Count up one from ' + n + '.' : 'Count back one from ' + n + '.', after ? n + ', then ' + ans + '.' : ans + ', then ' + n + '.'], explain: after ? ans + ' comes after ' + n + '.' : ans + ' comes before ' + n + '.' };
  };
  S.decades = function (o, l) {
    var t = R(1, 7), seq = [t * 10, t * 10 + 10, t * 10 + 20], ans = t * 10 + 30;
    return { readOut: true, skill: 'decades', type: 'choice', data: { seq: seq }, prompt: 'Count by tens: ' + big(seq.join(', ') + ', ?'), say: 'Count by tens. ' + seq.map(NW).join(', ') + '. What comes next?', visual: Models.sticks(Math.min(ans / 10, 9), 0),
      choices: numCh(ans, 10, 100, 3, 'skip-count', 10), answer: String(ans), key: 'skip10', hints: ['Each bundle is ten more.', seq[2] + ' and ten more is ' + ans + '.'], explain: seq[2] + ' + 10 = ' + ans + '.' };
  };
  S.evenOdd100 = function (o, l) {
    var n = R(o.min || 11, o.max || 50), even = n % 2 === 0;
    return { readOut: true, skill: 'evenOdd100', type: 'choice', data: { n: n }, prompt: 'Is ' + n + ' EVEN or ODD?', say: 'Is ' + NW(n) + ' even or odd? Look at the ones digit.', visual: '<span class="g1num">' + Math.floor(n / 10) + '<span style="background:#ffd23f;border-radius:8px;padding:0 6px">' + (n % 10) + '</span></span>',
      choices: [{ html: big('Even'), value: 'even', err: even ? null : 'even-odd', say: 'even' }, { html: big('Odd'), value: 'odd', err: even ? 'even-odd' : null, say: 'odd' }], answer: even ? 'even' : 'odd', key: 'evenOdd100',
      hints: ['Look only at the ones digit: ' + (n % 10) + '.', 'If the ones digit is 0, 2, 4, 6 or 8, the number is even. If it is 1, 3, 5, 7 or 9, it is odd.'], explain: 'The ones digit is ' + (n % 10) + ', so ' + n + ' is ' + (even ? 'even' : 'odd') + '.' };
  };
  S.compare100 = function (o, l) {
    var hi = o.max || 50, a = R(10, hi), b = R(10, hi); while (b === a) b = R(10, hi);
    if (Math.random() < 0.4) { var t = Math.floor(a / 10); b = t * 10 + R(0, 9); if (b === a) b = a < hi ? a + 1 : a - 1; }
    if (o.signs) {
      var right = a > b ? '>' : '<';
      return { readOut: true, skill: 'compare100', type: 'choice', data: { a: a, b: b, signs: true }, prompt: big(a + ' ◯ ' + b) + ' Which sign goes in the circle?', say: NW(a) + ', and ' + NW(b) + '. Which sign goes in the circle?', visual: '',
        choices: [{ html: big('>'), value: '>', err: right === '>' ? null : 'compare-sign', say: 'is greater than' }, { html: big('<'), value: '<', err: right === '<' ? null : 'compare-sign', say: 'is less than' }], answer: right, key: 'compareSigns',
        hints: ['Compare the tens first. If the tens are the same, compare the ones.', 'The open mouth eats the bigger number.'], explain: a + ' ' + right + ' ' + b + ': ' + NW(a) + ' is ' + (right === '>' ? 'greater' : 'less') + ' than ' + NW(b) + '.' };
    }
    var more = Math.random() < 0.6, ans = more ? Math.max(a, b) : Math.min(a, b);
    return { readOut: true, skill: 'compare100', type: 'choice', data: { a: a, b: b }, prompt: 'Which number is ' + (more ? 'GREATER' : 'LESS') + '?', say: 'Which number is ' + (more ? 'greater' : 'less') + '? ' + NW(a) + ' or ' + NW(b) + '?', visual: '<div class="g1row">' + Models.sticks(Math.floor(a / 10), a % 10) + '</div><div class="g1row">' + Models.sticks(Math.floor(b / 10), b % 10) + '</div>',
      choices: [a, b].map(function (x) { return { html: big(x), value: String(x), err: x === ans ? null : 'compare', say: NW(x) }; }), answer: String(ans), key: 'compareSigns',
      hints: ['Compare the tens first: more tens means greater.', 'If the tens are the same, the one with more ones is greater.'], explain: ans + ' is ' + (more ? 'greater' : 'less') + '.' };
  };
  S.skipCount = function (o, l) {
    var by = o.by || P([1, 5, 10]), maxStart = by === 1 ? 95 : by === 5 ? 80 : 70, start = by === 1 ? R(21, maxStart) : by * R(1, maxStart / by), seq = [start, start + by, start + 2 * by], ans = start + 3 * by;
    return { readOut: true, skill: 'skipCount', type: 'choice', data: { by: by, seq: seq }, prompt: 'Count by ' + by + (by === 1 ? 's' : 's') + ': ' + big(seq.join(', ') + ', ?'), say: 'Count by ' + (by === 1 ? 'ones' : by === 5 ? 'fives' : 'tens') + '. ' + seq.map(NW).join(', ') + '. What comes next?', visual: chart100(seq, Math.floor((start - 1) / 10) * 10 + 1, Math.ceil(ans / 10) * 10),
      choices: numCh(ans, 1, 100, 3, 'skip-count', by), answer: String(ans), key: by === 10 ? 'skip10' : by === 5 ? 'skip5' : undefined,
      hints: ['Each number is ' + by + ' more.', seq[2] + ' and ' + by + ' more is ' + ans + '.'], explain: 'Counting by ' + by + 's: ' + seq.concat([ans]).join(', ') + '.' };
  };
  S.dimesCents = function (o, l) {
    var d = R(1, o.maxDimes || 5), p = R(0, 9), n = d * 10 + p;
    return { readOut: true, skill: 'dimesCents', type: 'choice', data: { d: d, p: p }, prompt: 'How many cents? Count the dimes by tens, then the pennies by ones.', say: 'How many cents? Count the dimes by tens. Then count on the pennies by ones.', visual: dimesPennies(d, p),
      choices: numCh(n, 1, 99), answer: String(n), key: 'dimesPennies', hints: ['Each dime is 10 cents: count ten, twenty, thirty…', 'Then count on 1 cent for each penny.'], explain: d + ' dimes and ' + p + ' pennies make ' + n + ' cents.',
      walk: [{ say: 'Count the dimes by tens.', show: dimesPennies(d, 0), ask: { type: 'number', answer: d * 10 } }, { say: 'Now count on the pennies. How many cents in all?', show: dimesPennies(d, p), ask: { type: 'number', answer: n }, final: true }] };
  };
  S.hundreds = function (o, l) {
    var kind = P(o.kinds || ['next', 'by100', 'tenTens']);
    if (kind === 'tenTens') return { readOut: true, skill: 'hundreds', type: 'choice', data: { kind: kind }, prompt: '10 tens make how many?', say: 'Ten tens make how many?', visual: Models.sticks(10, 0),
      choices: numCh(100, 10, 110, 3, 'hundreds', 10), answer: '100', key: 'tensOnes', hints: ['Count the bundles by tens: ten, twenty, thirty…', '…eighty, ninety, one hundred!'], explain: 'Ten tens make one hundred.' };
    if (kind === 'by100') { var s = R(1, 6) * 100, seq = [s, s + 100, s + 200], ans = s + 300;
      return { readOut: true, skill: 'hundreds', type: 'choice', data: { kind: kind, seq: seq }, prompt: 'Count by hundreds: ' + big(seq.join(', ') + ', ?'), say: 'Count by hundreds. ' + seq.map(NW).join(', ') + '. What comes next?', visual: Models.pvBlocks(0, Math.min(ans / 100, 10), 0, 0, 420),
        choices: numCh(ans, 100, 1000, 3, 'hundreds', 100), answer: String(ans), hints: ['Each number is one hundred more.', seq[2] + ' and one hundred more is ' + ans + '.'], explain: 'Counting by hundreds: ' + seq.concat([ans]).join(', ') + '.' }; }
    var n = R(100, 128), seq2 = [n, n + 1, n + 2], ans2 = n + 3;
    return { readOut: true, skill: 'hundreds', type: 'choice', data: { kind: kind, seq: seq2 }, prompt: 'What comes next? ' + big(seq2.join(', ') + ', ?'), say: seq2.map(NW).join(', ') + '. What comes next?', visual: chart100(seq2, 101, 130),
      choices: numCh(ans2, 100, 140, 3, 'before-after'), answer: String(ans2), hints: ['Count up by one.', 'After ' + NW(seq2[2]) + ' comes ' + NW(ans2) + '.'], explain: seq2.concat([ans2]).join(', ') + '.' };
  };
  /* coding (lesson 32): one or two arrow steps on a small grid */
  var ARROW = { R: '→', L: '←', U: '↑', D: '↓' }, WRD = { R: 'right', L: 'left', U: 'up', D: 'down' };
  function miniGrid(boat, fish) {
    var c = 60, out = '<svg viewBox="0 0 248 248" width="220" height="220" aria-hidden="true"><rect x="4" y="4" width="240" height="240" rx="8" fill="#bfe6ff" stroke="#22335e" stroke-width="3"/>';
    for (var i = 1; i < 4; i++) out += '<path d="M' + (4 + i * c) + ' 4 V244 M4 ' + (4 + i * c) + ' H244" stroke="#7fb6d8" stroke-width="2"/>';
    out += '<g transform="translate(' + (4 + fish[0] * c + 8) + ',' + (4 + fish[1] * c + 8) + ')">' + Art.icon('fish', 44, '#ff9f1c') + '</g>';
    out += '<g transform="translate(' + (4 + boat[0] * c + 6) + ',' + (4 + boat[1] * c + 6) + ')">' + Art.icon('boat', 48, '#e5533d') + '</g>';
    return out + '</svg>';
  }
  S.arrowStep = function (o, l) {
    var two = (o.two || l >= 3) && Math.random() < 0.6, b = [R(0, 3), R(0, 3)], m1, m2, f, t = 0;
    do {
      m1 = P(['R', 'L', 'U', 'D']); m2 = P(['R', 'L', 'U', 'D']);
      var d = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
      f = [b[0] + d[m1][0] + (two ? d[m2][0] : 0), b[1] + d[m1][1] + (two ? d[m2][1] : 0)];
    } while ((f[0] < 0 || f[0] > 3 || f[1] < 0 || f[1] > 3 || (f[0] === b[0] && f[1] === b[1]) || (two && m1 !== m2 && d[m1][0] === -d[m2][0] && d[m1][1] === -d[m2][1])) && ++t < 100);
    var right = two ? ARROW[m1] + ' ' + ARROW[m2] : ARROW[m1], all = two ? U.uniq([right, ARROW[m2] + ' ' + ARROW[m1] === right ? ARROW[{ R: 'L', L: 'R', U: 'D', D: 'U' }[m1]] + ' ' + ARROW[m2] : ARROW[m1] + ' ' + ARROW[{ R: 'L', L: 'R', U: 'D', D: 'U' }[m2]], ARROW[{ R: 'L', L: 'R', U: 'D', D: 'U' }[m1]] + ' ' + ARROW[{ R: 'L', L: 'R', U: 'D', D: 'U' }[m2]]]) : ['→', '←', '↑', '↓'];
    var sayOf = function (s) { return s.split(' ').map(function (a) { return { '→': 'right', '←': 'left', '↑': 'up', '↓': 'down' }[a]; }).join(', then '); };
    return { readOut: true, skill: 'arrowStep', type: 'choice', data: { m1: m1, two: two }, prompt: 'Which ' + (two ? 'steps move' : 'arrow moves') + ' the boat to the fish?', say: 'Which ' + (two ? 'steps move' : 'arrow moves') + ' the boat to the fish? Each arrow moves one square.', visual: miniGrid(b, f),
      choices: U.shuffle(all.slice(0, two ? 3 : 4)).map(function (s) { return { html: big(s), value: s, err: s === right ? null : 'coding', say: sayOf(s) }; }), answer: right, key: 'arrows',
      hints: ['Put your finger on the boat.', 'Which way is the fish? ' + sayOf(right) + '.'], explain: 'The boat moves ' + sayOf(right) + ' to reach the fish.' };
  };

  /* ---------- chapter 5: subtraction facts to 6 ---------- */
  var THINGS = [['apple', 'apples', '#e5533d'], ['fish', 'fish', '#3b8fd9'], ['duck', 'ducks', '#ffd23f'], ['loaf', 'loaves', '#d99a4e'], ['star', 'stars', '#ffd23f']];
  S.minusSign = function (o, l) {
    var want = P(['minus', 'minus', 'plus', 'equals']), signs = [['−', 'minus'], ['+', 'plus'], ['=', 'equals']], right = signs.filter(function (s) { return s[1] === want; })[0][0];
    return { readOut: true, skill: 'minusSign', type: 'choice', big: true, data: { want: want }, prompt: 'Tap the ' + want.toUpperCase() + ' sign.', say: 'Tap the ' + want + ' sign.' + (want === 'minus' ? ' Minus means take away.' : ''), visual: '',
      choices: U.shuffle(signs).map(function (s) { return { html: big(s[0]), value: s[0], err: s[0] === right ? null : 'signs', say: 'the ' + s[1] + ' sign' }; }), answer: right, key: 'minusSign',
      hints: ['The minus sign is one short line.', 'The plus sign is a cross. The equals sign is two lines.'], explain: 'This is the ' + want + ' sign: ' + right + '.' };
  };
  function crossRow(a, b, t) { return Models.row(a, t[0], t[2], b, 420); }
  S.subTo6 = function (o, l) {
    var hi = o.max || 6, a = R(o.zero ? 1 : 2, hi), b = o.zero ? P([0, a]) : R(1, a - 1), t = P(THINGS), n = a - b;
    return { tapCount: true, readOut: true, skill: 'subTo6', type: 'choice', data: { a: a, b: b }, prompt: 'There were ' + a + '. ' + b + ' went away. How many are left? ' + big(a + ' − ' + b + ' = ?'), say: 'There were ' + W[a] + '. ' + (b === 0 ? 'None went away. Zero!' : W[b] + ' went away.') + ' How many are left?', visual: crossRow(a, b, t),
      choices: numCh(n, 0, 6, 3, 'subtract'), answer: String(n), key: 'subTo6', hints: ['The crossed-out ones are gone.', 'Count only the ones that are NOT crossed out.'], explain: a + ' − ' + b + ' = ' + n + '.',
      walk: [{ say: 'How many were there at the start?', show: Models.row(a, t[0], t[2], 0, 360), ask: { type: 'number', answer: a } }, { say: 'Cross out the ones that went away. How many are left?', show: crossRow(a, b, t), ask: { type: 'number', answer: n }, final: true }] };
  };
  S.subSentence = function (o, l) {
    var a = R(2, 6), b = R(1, a - 1), n = a - b, t = P(THINGS), right = a + ' − ' + b + ' = ' + n;
    var opts = U.uniq([right, a + ' + ' + b + ' = ' + (a + b), a + ' − ' + n + ' = ' + (b === n ? b + 1 : b), (a + 1) + ' − ' + b + ' = ' + (n + 1)]).slice(0, 3);
    if (opts.indexOf(right) < 0) opts[0] = right;
    return { readOut: true, skill: 'subSentence', type: 'choice', data: { a: a, b: b }, prompt: 'Which subtraction sentence matches the picture?', say: 'There were ' + W[a] + ' ' + t[1] + '. ' + W[b] + ' went away. Which subtraction sentence matches the picture?', visual: crossRow(a, b, t),
      choices: U.shuffle(opts).map(function (s) { return { html: big(s), value: s, err: s === right ? null : 'sub-sentence', say: s.replace('−', 'minus').replace('+', 'plus').replace('=', 'equals') }; }), answer: right, key: 'subTo6',
      hints: ['Start with how many there were in all: ' + a + '.', 'Take away the crossed-out ones: ' + b + '.'], explain: a + ' take away ' + b + ' leaves ' + n + ': ' + right + '.' };
  };
  var STORY = [
    function (a, b, t) { return 'Baker Hannah baked ' + W[a] + ' loaves. She gave ' + W[b] + ' to a neighbor. How many loaves are left?'; },
    function (a, b) { return 'There were ' + W[a] + ' ducks on the pond. ' + W[b] + ' flew away. How many ducks are left?'; },
    function (a, b) { return 'Grandpa had ' + W[a] + ' apples. He ate ' + W[b] + '. How many apples are left?'; },
    function (a, b) { return W[a] + ' boats were at the dock. ' + W[b] + ' sailed away. How many boats are left?'; }
  ];
  S.subStory = function (o, l) {
    var a = R(2, o.max || 6), b = R(o.zero ? 0 : 1, a - 1), n = a - b, i = R(0, STORY.length - 1), text = STORY[i](a, b), k0 = [['loaf', '#d99a4e'], ['duck', '#ffd23f'], ['apple', '#e5533d'], ['boat', '#e5533d']][i], k = k0;
    text = text.charAt(0).toUpperCase() + text.slice(1);
    return { tapCount: true, readOut: true, skill: 'subStory', type: 'choice', data: { a: a, b: b }, prompt: text, say: text, visual: Models.row(a, k[0], k[1], b, 360),
      choices: numCh(n, 0, 6, 3, 'subtract'), answer: String(n), key: 'subTo6', hints: ['Draw ' + a + ' circles. Cross out ' + b + '.', 'Count the ones that are left.'], explain: a + ' − ' + b + ' = ' + n + '.' };
  };
  S.subVertical = function (o, l) {
    var a = R(2, 6), b = R(0, a), n = a - b, dots = Models.dots(a, 80);
    return { readOut: true, skill: 'subVertical', type: 'choice', data: { a: a, b: b }, prompt: 'Subtract up and down.', say: W[a] + ' minus ' + W[b] + '. Subtract up and down.', visual: Models.vertical(a, b, undefined, '−') + Models.row(a, 'star', '#ffd23f', b, 420),
      choices: numCh(n, 0, 6, 3, 'subtract'), answer: String(n), key: 'subTo6', hints: ['Start with the top number, ' + a + '.', 'Take away the bottom number, ' + b + '. What is left?'], explain: a + ' − ' + b + ' = ' + n + '.' };
  };
  S.subZero = function (o, l) {
    var a = R(1, 6), all = Math.random() < 0.5, b = all ? a : 0, n = a - b;
    return { readOut: true, skill: 'subZero', type: 'choice', data: { a: a, b: b }, prompt: big(a + ' − ' + b + ' = ?'), say: W[a] + ' minus ' + W[b] + ' equals what?', visual: Models.row(a, 'fish', '#3b8fd9', b, 300),
      choices: numCh(n, 0, 6, 3, 'zero'), answer: String(n), key: 'subZero', hints: [all ? 'Take away all of them. How many are left?' : 'Take away zero means take away nothing.', all ? 'None are left: zero.' : 'The number stays the same.'], explain: a + ' − ' + b + ' = ' + n + '.' };
  };
  S.relatedSub = function (o, l) {
    var a = R(3, 6), b = R(1, a - 1), n = a - b;
    return { readOut: true, skill: 'relatedSub', type: 'choice', data: { a: a, b: b }, prompt: big(a + ' − ' + b + ' = ' + n) + ' So, ' + big(a + ' − ' + n + ' = ?'), say: W[a] + ' minus ' + W[b] + ' equals ' + W[n] + '. So, ' + W[a] + ' minus ' + W[n] + ' equals what?',
      visual: Models.row(a, 'apple', '#e5533d', b, 420) + Models.row(a, 'apple', '#e5533d', n, 420), choices: numCh(b, 0, 6, 3, 'related-facts'), answer: String(b), key: 'subTo6',
      hints: ['Both facts use the same three numbers: ' + a + ', ' + b + ', ' + n + '.', 'Take away ' + n + ' from ' + a + '. ' + b + ' are left.'], explain: a + ' − ' + n + ' = ' + b + '. It goes with ' + a + ' − ' + b + ' = ' + n + '.' };
  };
  S.subNames = function (o, l) {
    var target = P(o.target || [0, 3]), right, opts = [], t = 0;
    var a = R(target === 0 ? 1 : target + 1, 6); right = a + ' − ' + (a - target);
    while (opts.length < 2 && t++ < 50) { var x = R(1, 6), y = R(0, x), s = x + ' − ' + y; if (x - y !== target && opts.indexOf(s) < 0) opts.push(s); }
    var all = U.shuffle([right].concat(opts));
    return { readOut: true, skill: 'subNames', type: 'choice', data: { target: target }, prompt: 'Which one is another name for ' + target + '?', say: 'Which one is another name for ' + W[target] + '?', visual: target ? Models.dots(target, 70) : '<span class="g1num">0</span>',
      choices: all.map(function (s) { return { html: big(s), value: s, err: s === right ? null : 'sub-names', say: s.replace('−', 'minus') }; }), answer: right, key: 'subTo6',
      hints: ['Subtract each one. Which one leaves ' + target + '?', right + ' = ' + target + '.'], explain: right + ' = ' + target + ', so it is a name for ' + target + '.' };
  };

  Object.assign(G1.NAMES, { tensOnes: 'Tens and ones', expanded2: 'Tens plus ones', numeral100: 'Numbers to 100', beforeAfter100: 'Before and after (to 100)', decades: 'Counting by tens',
    evenOdd100: 'Even and odd to 100', compare100: 'Greater and less', skipCount: 'Counting by 1s, 5s and 10s', dimesCents: 'Dimes and pennies', hundreds: 'Hundreds', arrowStep: 'Coding: following steps',
    minusSign: 'The minus sign', subTo6: 'Subtracting to 6', subSentence: 'Subtraction sentences', subStory: 'Subtraction stories', subVertical: 'Subtracting up and down', subZero: 'Taking away zero or all',
    relatedSub: 'Related subtraction facts', subNames: 'Names for 0 and 3' });

  var K = G1.KEYS;
  K.tensOnes = { say: 'A bundle is ten. A loose stick is one. Count the bundles by tens, then count on the ones.', html: function () { return Models.sticks(2, 3) + '<div>2 tens and 3 ones = 23</div>'; } };
  K.skip10 = { say: 'Counting by tens: ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred.', html: function () { return big('10, 20, 30, 40, 50…'); } };
  K.skip5 = { say: 'Counting by fives: five, ten, fifteen, twenty, twenty-five, thirty.', html: function () { return big('5, 10, 15, 20, 25…'); } };
  K.evenOdd100 = { say: 'Look at the ones digit. Zero, two, four, six, eight: even. One, three, five, seven, nine: odd.', html: function () { return '<div>even: 0 2 4 6 8</div><div>odd: 1 3 5 7 9</div>'; } };
  K.compareSigns = { say: 'Compare the tens first. The open mouth of the sign always faces the greater number.', html: function () { return big('34 > 21') + big('15 < 51'); } };
  K.dimesPennies = { say: 'A dime is ten cents. A penny is one cent. Count the dimes by tens, then the pennies by ones.', html: function () { return dimesPennies(2, 3) + '<div>10, 20, 21, 22, 23¢</div>'; } };
  K.arrows = { say: 'Each arrow moves the boat one square: right, left, up, or down.', html: function () { return big('→ ← ↑ ↓'); } };
  K.minusSign = { say: 'The minus sign means take away. The equals sign means is the same as.', html: function () { return big('5 − 2 = 3'); } };
  K.subTo6 = { say: 'Start with all of them. Take away some. Count how many are left.', html: function () { return Models.row(5, 'apple', '#e5533d', 2, 180) + '<div>5 − 2 = 3</div>'; } };
  K.subZero = { say: 'Take away zero, and nothing changes. Take away all of them, and zero are left.', html: function () { return big('4 − 0 = 4') + big('4 − 4 = 0'); } };

  Help.extend({
    g1tens100: { title: 'Tens and ones', video: { label: 'I Can Show Numbers in Different Ways (NUMBEROCK)', url: 'https://www.youtube.com/watch?v=twqFHfIjPP4' }, steps: [
      ['Each bundle has 10 sticks. Count the bundles by tens: 10, 20, 30.', function () { return Models.sticks(3, 0); }],
      ['Then count on the loose sticks by ones: 31, 32, 33, 34. Three tens and four ones is 34.', function () { return Models.sticks(3, 4) + big('34 = 30 + 4'); }]] },
    g1compare100: { title: 'Greater and less', steps: [
      ['Compare the tens first. 4 tens is more than 2 tens, so 41 is greater than 28.', function () { return big('41 > 28'); }],
      ['If the tens are the same, compare the ones: 36 is less than 39.', function () { return big('36 < 39'); }]] },
    g1skip: { title: 'Counting by 5s and 10s', steps: [
      ['Counting by tens: 10, 20, 30, 40…', function () { return chart100([10, 20, 30, 40, 50], 1, 50); }],
      ['Counting by fives: 5, 10, 15, 20…', function () { return chart100([5, 10, 15, 20, 25, 30, 35, 40, 45, 50], 1, 50); }]] },
    g1sub6: { title: 'Subtracting', video: { label: 'Adding & Subtracting! (Scratch Garden)', url: 'https://www.youtube.com/watch?v=7J1OkxuyLD0' }, steps: [
      ['Start with all of them: 5 apples.', function () { return Models.row(5, 'apple', '#e5533d', 0, 260); }],
      ['Cross out the ones that go away. Count the ones that are left: 5 − 2 = 3.', function () { return Models.row(5, 'apple', '#e5533d', 2, 260) + big('5 − 2 = 3'); }]] },
    g1code: { title: 'Following steps', steps: [['Each arrow moves the boat one square. Do the arrows in order, one at a time.', function () { return big('→ ↑'); }]] }
  }, { tensOnes: 'g1tens100', expanded2: 'g1tens100', numeral100: 'g1tens100', beforeAfter100: 'g1tens100', hundreds: 'g1tens100', dimesCents: 'g1tens100', evenOdd100: 'g1even',
    compare100: 'g1compare100', decades: 'g1skip', skipCount: 'g1skip', arrowStep: 'g1code',
    minusSign: 'g1sub6', subTo6: 'g1sub6', subSentence: 'g1sub6', subStory: 'g1sub6', subVertical: 'g1sub6', subZero: 'g1sub6', relatedSub: 'g1sub6', subNames: 'g1sub6' });

  /* ---------- "Watch & learn" videos ---------- */
  var V = Video.add, NR = [{ id: 'twqFHfIjPP4', label: 'I Can Show Numbers in Different Ways (NUMBEROCK)' }], SG = [{ id: '7J1OkxuyLD0', label: 'Adding & Subtracting! (Scratch Garden)' }];
  V('tens50', { title: 'Tens and ones', tube: NR, scenes: [
    { say: 'When we have lots of sticks, we bundle them in tens. Each bundle has ten sticks.', show: function () { return Models.sticks(1, 0); } },
    { beat: ['Ten', 'twenty', 'thirty', 'forty', 'fifty!'], kind: 'star', color: '#ffd23f', say: 'Count the bundles by tens with me!' },
    { say: 'Two bundles and three loose sticks. Two tens and three ones. Twenty, twenty-one, twenty-two, twenty-three!', show: function () { return Models.sticks(2, 3) + big('23'); } },
    { say: 'In twenty-three, the two tells the tens, and the three tells the ones.', show: function () { return big('2 tens · 3 ones'); } }
  ] });
  V('expanded2', { title: 'Tens plus ones', tube: NR, scenes: [
    { say: 'Thirty-four is three tens and four ones.', show: function () { return Models.sticks(3, 4); } },
    { say: 'Three tens is thirty. Four ones is four. Thirty plus four equals thirty-four!', show: function () { return big('30 + 4 = 34'); } }
  ] });
  V('evenOdd100', { title: 'Even and odd big numbers', tube: [], scenes: [
    { say: 'To tell if a big number is even or odd, look only at the ones digit, the last one.', show: function () { return '<span class="g1num">3<span style="background:#ffd23f;border-radius:8px;padding:0 6px">4</span></span>'; } },
    { say: 'If it ends in zero, two, four, six, or eight, it is even. Thirty-four is even!', show: function () { return big('0 2 4 6 8 = even'); } },
    { say: 'If it ends in one, three, five, seven, or nine, it is odd. Twenty-seven is odd!', show: function () { return big('1 3 5 7 9 = odd'); } }
  ] });
  V('compare100', { title: 'Greater and less', tube: [], scenes: [
    { say: 'Which is greater, forty-one or twenty-eight? Look at the tens first.', show: function () { return '<div>' + Models.sticks(4, 1) + '</div><div>' + Models.sticks(2, 8) + '</div>'; } },
    { say: 'Four tens is more than two tens. So forty-one is greater than twenty-eight.', show: function () { return big('41 > 28'); } },
    { say: 'This sign is like a hungry mouth. It always opens toward the greater number.', show: function () { return big('41 > 28') + big('28 < 41'); } }
  ] });
  V('dimes', { title: 'Dimes and pennies', tube: [{ id: '7QW5Qw81yIY', label: 'The Money Song (Scratch Garden)' }], scenes: [
    { say: 'A dime is worth ten cents. A penny is worth one cent.', show: function () { return Models.coin('dime', 80) + Models.coin('penny', 80); } },
    { say: 'Count the dimes by tens: ten, twenty, thirty. Then count on the pennies: thirty-one, thirty-two. Thirty-two cents!', show: function () { return dimesPennies(3, 2) + big('32¢'); } }
  ] });
  V('skip', { title: 'Counting by 1s, 5s and 10s', tube: [], scenes: [
    { beat: ['Five', 'ten', 'fifteen', 'twenty', 'twenty-five', 'thirty!'], kind: 'star', color: '#ffd23f', say: 'Count by fives with me!' },
    { beat: ['Ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety', 'one hundred!'], kind: 'fish', color: '#3b8fd9', say: 'Now count by tens!' },
    { say: 'Counting by fives and tens is fast! It helps us count big groups of God\'s creatures, like fish in the sea.', show: function () { return chart100([10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 1, 100); } }
  ] });
  V('hundreds', { title: 'One hundred and more', tube: NR, scenes: [
    { say: 'Ten bundles of ten make one hundred!', show: function () { return Models.sticks(10, 0) + big('100'); } },
    { say: 'After one hundred we keep counting: one hundred one, one hundred two, one hundred three.', show: function () { return chart100([101, 102, 103], 101, 110); } },
    { say: 'We can count by hundreds too: one hundred, two hundred, three hundred… all the way to one thousand!', show: function () { return Models.pvBlocks(0, 3, 0, 0, 300) + big('100, 200, 300'); } }
  ] });
  V('arrows', { title: 'Coding: following steps', tube: [], scenes: [
    { say: 'Coding means giving clear steps, one at a time. Each arrow moves the boat one square.', show: function () { return big('→ ← ↑ ↓'); } },
    { say: 'To get to the fish, the boat goes right, then up. Right, up!', show: function () { return miniGrid([1, 2], [2, 1]) + big('→ ↑'); } },
    { say: 'If the boat goes the wrong way, that is a bug. Find the wrong step and fix it!', show: function () { return big('→ ↓ ✗'); } }
  ] });
  V('minus', { title: 'Taking away', tube: SG, scenes: [
    { say: 'Five apples are on the table. Two apples rolled away. How many are left?', show: function () { return Models.row(5, 'apple', '#e5533d', 0, 300); } },
    { say: 'Cross out the two that rolled away. Count the rest: one, two, three. Three are left!', show: function () { return Models.row(5, 'apple', '#e5533d', 2, 300); } },
    { say: 'This is the minus sign. Minus means take away. Five minus two equals three.', show: function () { return big('5 − 2 = 3'); } }
  ] });
  V('subZero', { title: 'Taking away zero', tube: SG, scenes: [
    { say: 'Four fish, and zero swim away. Still four! Taking away zero changes nothing.', show: function () { return Models.row(4, 'fish', '#3b8fd9', 0, 240) + big('4 − 0 = 4'); } },
    { say: 'Four fish, and all four swim away. Zero are left!', show: function () { return Models.row(4, 'fish', '#3b8fd9', 4, 240) + big('4 − 4 = 0'); } }
  ] });
  V('subVert', { title: 'Subtracting up and down', tube: SG, scenes: [
    { say: 'We can write subtraction up and down. Five on top. Minus two under it. The answer goes under the line.', show: function () { return Models.vertical(5, 2, undefined, '−'); } },
    { say: 'Five take away two leaves three.', show: function () { return Models.vertical(5, 2, 3, '−') + Models.row(5, 'star', '#ffd23f', 2, 240); } }
  ] });
  V('subFamily', { title: 'Subtraction partners', tube: SG, scenes: [
    { say: 'Six ducks. Two fly away. Four are left. Six minus two equals four.', show: function () { return Models.row(6, 'duck', '#ffd23f', 2, 300) + big('6 − 2 = 4'); } },
    { say: 'Six ducks. Four fly away. Two are left. Six minus four equals two. They use the same numbers!', show: function () { return Models.row(6, 'duck', '#ffd23f', 4, 300) + big('6 − 4 = 2'); } }
  ] });
  V('subNames', { title: 'Many names for a number', tube: SG, scenes: [
    { say: 'Three has many names. Five minus two is three. Four minus one is three. Six minus three is three!', show: function () { return big('5 − 2 · 4 − 1 · 6 − 3'); } },
    { say: 'Zero has names too. Two minus two is zero. Five minus five is zero.', show: function () { return big('2 − 2 = 0') + big('5 − 5 = 0'); } }
  ] });
})();
