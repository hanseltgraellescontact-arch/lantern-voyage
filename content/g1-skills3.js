/* Grade 1 skill bank, part 3 (Lantern Harbor): counting coins (BJU Math 1 chapter 6) and addition facts to 12 (chapter 7). */
(function () {
  var S = G1.S, W = G1.W, NW = G1.NW, R = U.rand, P = U.pick;
  function big(t) { return '<span class="g1num">' + t + '</span>'; }
  function cents(n) { return n === 1 ? 'one cent' : NW(n) + ' cents'; }
  function numCh(n, lo, hi, count, err, step, unit) {
    step = step || 1; var opts = [n], t = 0, d = step === 1 ? [-2, -1, 1, 2, 3] : [-step, step, 2 * step, 1, -1];
    while (opts.length < (count || 3) && t++ < 80) { var x = n + P(d); if (x >= lo && x <= hi && opts.indexOf(x) < 0) opts.push(x); }
    for (var y = lo; opts.length < (count || 3) && y <= hi; y++) if (opts.indexOf(y) < 0) opts.push(y);
    return U.shuffle(opts).map(function (x) { return { html: big(x + (unit || '')), value: String(x), err: x === n ? null : (err || 'count'), say: unit ? cents(x) : NW(x) }; });
  }
  function coinRow(list, size) { return '<div class="g1row" style="flex-wrap:wrap;justify-content:center">' + list.map(function (k) { return '<span class="g1item">' + Models.coin(k, size || 48) + '</span>'; }).join('') + '</div>'; }
  function rep(k, n) { var a = []; for (var i = 0; i < n; i++) a.push(k); return a; }
  var TOYS = [['a toy boat', '🚤'], ['a kite', '🪁'], ['a ball', '⚽'], ['a book', '📖'], ['a yo-yo', '🪀'], ['an apple', '🍎'], ['a pencil', '✏️']];
  G1.coinRow = coinRow;

  /* ---------- chapter 6: counting coins ---------- */
  S.countCoins = function (o, l) {
    var k = o.kind || P(['penny', 'nickel', 'dime']), c = Models.COINS[k].c, n = R(2, k === 'penny' ? 9 : k === 'nickel' ? 8 : 9), tot = n * c, by = c === 1 ? 'ones' : c === 5 ? 'fives' : 'tens';
    return { readOut: true, skill: 'countCoins', type: 'choice', data: { k: k, n: n }, prompt: 'How many cents? Count by ' + by + '.', say: 'How many cents? Count the ' + (k === 'penny' ? 'pennies' : k + 's') + ' by ' + by + '.', visual: coinRow(rep(k, n)),
      choices: numCh(tot, 1, 99, 3, 'count-coins', c, '¢'), answer: String(tot), key: 'countCoins', hints: ['A ' + k + ' is ' + cents(c) + '.', 'Count by ' + by + ': ' + Array.from({ length: Math.min(n, 4) }, function (_, i) { return (i + 1) * c; }).join(', ') + '…'],
      explain: n + ' ' + (k === 'penny' ? 'pennies' : k + 's') + ' make ' + tot + ' cents.',
      walk: [{ say: 'Touch each ' + k + ' and count by ' + by + '.', show: coinRow(rep(k, n)) }, { say: 'How many cents in all?', show: coinRow(rep(k, n)), ask: { type: 'number', answer: tot }, final: true }] };
  };
  S.nickelsPennies = function (o, l) {
    var nk = R(1, 5), pn = R(1, 4), tot = nk * 5 + pn, list = rep('nickel', nk).concat(rep('penny', pn));
    return { readOut: true, skill: 'nickelsPennies', type: 'choice', data: { nk: nk, pn: pn }, prompt: 'How many cents? Count the nickels by fives, then the pennies by ones.', say: 'How many cents? Count the nickels by fives. Then count on the pennies by ones.', visual: coinRow(list),
      choices: numCh(tot, 1, 40, 3, 'count-coins', 1, '¢'), answer: String(tot), key: 'countCoins', hints: ['Nickels first: 5, 10, 15…', 'Then count on 1 for each penny.'], explain: nk + ' nickels and ' + pn + ' pennies make ' + tot + ' cents.',
      walk: [{ say: 'Count the nickels by fives.', show: coinRow(rep('nickel', nk)), ask: { type: 'number', answer: nk * 5 } }, { say: 'Now count on the pennies. How many cents in all?', show: coinRow(list), ask: { type: 'number', answer: tot }, final: true }] };
  };
  S.enoughMoney = function (o, l) {
    var mix = o.mix || 'same', list, have;
    if (mix === 'dp') { var d = R(1, 4), p = R(0, 6); list = rep('dime', d).concat(rep('penny', p)); have = d * 10 + p; }
    else if (mix === 'np') { var nk = R(1, 4), pn = R(0, 4); list = rep('nickel', nk).concat(rep('penny', pn)); have = nk * 5 + pn; }
    else { var k = P(['penny', 'nickel', 'dime']), n = R(2, k === 'penny' ? 9 : 5); list = rep(k, n); have = n * Models.COINS[k].c; }
    var yes = Math.random() < 0.5, price = yes ? R(Math.max(1, have - 8), have) : R(have + 1, have + 9), toy = P(TOYS);
    return { readOut: true, skill: 'enoughMoney', type: 'choice', data: { have: have, price: price }, prompt: toy[1] + ' costs ' + price + '¢. Is there enough money?', say: toy[0] + ' costs ' + cents(price) + '. Is there enough money to buy it?', visual: coinRow(list),
      choices: [{ html: big('Yes'), value: 'yes', err: yes ? null : 'enough-money', say: 'yes' }, { html: big('No'), value: 'no', err: yes ? 'enough-money' : null, say: 'no' }], answer: yes ? 'yes' : 'no', key: 'countCoins',
      hints: ['First count the coins: how many cents?', 'Is that the same as or more than ' + price + '¢?'], explain: 'The coins make ' + have + '¢. ' + (yes ? have + ' is enough for ' + price + '¢.' : have + '¢ is less than ' + price + '¢, so it is not enough.') };
  };
  S.coinValue3 = function (o, l) {
    var k = P(['penny', 'nickel', 'dime']), c = Models.COINS[k].c;
    return { readOut: true, skill: 'coinValue3', type: 'choice', data: { k: k }, prompt: 'A ' + k.toUpperCase() + ' is worth how many cents?', say: 'A ' + k + ' is worth how many cents?', visual: Models.coin(k, 110, true),
      choices: [1, 5, 10].map(function (x) { return { html: big(x + '¢'), value: String(x), err: x === c ? null : 'coin-value', say: cents(x) }; }), answer: String(c), key: 'countCoins',
      hints: ['Penny 1¢. Nickel 5¢. Dime 10¢.', 'The dime is the smallest coin, but it is worth the most of these three!'], explain: 'A ' + k + ' is worth ' + cents(c) + '.' };
  };
  S.likely = function (o, l) {
    var a = R(5, 8), b = R(1, 3), more = Math.random() < 0.5 ? 'nickel' : 'penny', nk = more === 'nickel' ? a : b, pn = more === 'nickel' ? b : a;
    var jar = '<div class="g1row" style="flex-wrap:wrap;justify-content:center;max-width:300px;margin:auto;background:#eaf6ff;border:3px solid #7fb6d8;border-radius:0 0 30px 30px;padding:10px">' + U.shuffle(rep('nickel', nk).concat(rep('penny', pn))).map(function (k) { return Models.coin(k, 38); }).join('') + '</div>';
    return { readOut: true, skill: 'likely', type: 'choice', data: { nk: nk, pn: pn }, prompt: 'Reach in without looking. Which coin will you MORE LIKELY pull out?', say: 'There are ' + W[nk] + ' nickels and ' + W[pn] + ' pennies in the jar. Reach in without looking. Which coin will you more likely pull out?', visual: jar,
      choices: ['nickel', 'penny'].map(function (k) { return { html: Models.coin(k, 80), value: k, err: k === more ? null : 'probability', say: k === 'penny' ? 'a penny' : 'a nickel' }; }), answer: more,
      hints: ['Count the nickels. Count the pennies.', 'The coin there is MORE of is more likely.'], explain: 'There are more ' + (more === 'penny' ? 'pennies' : 'nickels') + ', so a ' + more + ' is more likely.' };
  };

  /* ---------- chapter 7: addition facts to 12 ---------- */
  function NL(lo, hi, o) { return Models.numberLine(lo, hi, o || {}); }
  S.countOn = function (o, l) {
    var b = P(o.by || [1, 2]), a = R(o.min || 3, (o.max || 12) - b), n = a + b, swap = Math.random() < 0.4;
    var x = swap ? b : a, y = swap ? a : b;
    return { readOut: true, skill: 'countOn', type: 'choice', data: { a: x, b: y }, prompt: big(x + ' + ' + y + ' = ?'), say: W[x] + ' plus ' + W[y] + ' equals what? Start at the bigger number and count on.', visual: NL(0, 12, { mark: a, hops: [a, n] }),
      choices: numCh(n, 0, 12, 3, 'count-on'), answer: String(n), key: 'countOn', hints: ['Start at the bigger number, ' + a + '.', 'Count on ' + b + ': ' + (b === 1 ? (a + 1) : (a + 1) + ', ' + (a + 2)) + '.'], explain: x + ' + ' + y + ' = ' + n + '.',
      walk: [{ say: 'Put your finger on the bigger number, ' + W[a] + '.', show: NL(0, 12, { mark: a }) }, { say: 'Now hop ' + W[b] + ' more. Where do you land?', show: NL(0, 12, { mark: a, hops: [a, n] }), ask: { type: 'number', answer: n }, final: true }] };
  };
  S.addendSum = function (o, l) {
    var a = R(1, 6), b = R(1, 6), n = a + b, which = P(['sum', 'addend']);
    var opts = [String(a), String(b), String(n)].filter(function (x, i, arr) { return arr.indexOf(x) === i; }), right = which === 'sum' ? String(n) : String(a);
    return { readOut: true, skill: 'addendSum', type: 'choice', data: { a: a, b: b, which: which }, prompt: big(a + ' + ' + b + ' = ' + n) + ' Tap ' + (which === 'sum' ? 'the SUM.' : 'the FIRST ADDEND.'), say: W[a] + ' plus ' + W[b] + ' equals ' + W[n] + '. Tap ' + (which === 'sum' ? 'the sum.' : 'the first addend.'), visual: '',
      choices: opts.map(function (x) { return { html: big(x), value: x, err: x === right ? null : 'addend-sum', say: NW(+x) }; }), answer: right, key: 'addendSum',
      hints: ['The numbers we add are the addends.', 'The answer is the sum.'], explain: 'In ' + a + ' + ' + b + ' = ' + n + ', ' + a + ' and ' + b + ' are addends, and ' + n + ' is the sum.' };
  };
  S.addZeroOrder = function (o, l) {
    if (Math.random() < 0.45) { var a = R(1, 12), z = Math.random() < 0.5;
      return { readOut: true, skill: 'addZeroOrder', type: 'choice', data: { a: a, zero: true }, prompt: big((z ? a + ' + 0' : '0 + ' + a) + ' = ?'), say: (z ? W[a] + ' plus zero' : 'zero plus ' + W[a]) + ' equals what?', visual: Models.row(a, 'star', '#ffd23f', 0, 420),
        choices: numCh(a, 0, 12, 3, 'zero'), answer: String(a), key: 'zeroPrinciple', hints: ['Adding zero adds nothing.', 'The number stays the same.'], explain: (z ? a + ' + 0' : '0 + ' + a) + ' = ' + a + '.' }; }
    var x = R(2, 8), y = R(1, 12 - x); if (x === y) y = Math.max(1, y - 1); var n = x + y;
    return { readOut: true, skill: 'addZeroOrder', type: 'choice', data: { a: x, b: y }, prompt: big(x + ' + ' + y + ' = ' + n) + ' So, ' + big(y + ' + ' + x + ' = ?'), say: W[x] + ' plus ' + W[y] + ' equals ' + W[n] + '. So, ' + W[y] + ' plus ' + W[x] + ' equals what?', visual: '',
      choices: numCh(n, 0, 12, 3, 'order'), answer: String(n), key: 'turnAround', hints: ['Changing the order does not change the sum.'], explain: y + ' + ' + x + ' = ' + n + ', the same as ' + x + ' + ' + y + '.' };
  };
  S.numberLineAdd = function (o, l) {
    var a = R(2, 9), b = R(1, 12 - a), n = a + b;
    return { readOut: true, skill: 'numberLineAdd', type: 'choice', data: { a: a, b: b }, prompt: 'Start at ' + a + '. Hop ' + b + '. Where do you land? ' + big(a + ' + ' + b + ' = ?'), say: 'Start at ' + W[a] + '. Hop ' + W[b] + ' times. Where do you land?', visual: NL(0, 12, { mark: a, hops: [a, n] }),
      choices: numCh(n, 0, 12, 3, 'number-line'), answer: String(n), key: 'countOn', hints: ['Count each hop: one, two…', 'You land on ' + n + '.'], explain: a + ' + ' + b + ' = ' + n + '.' };
  };
  S.doubles = function (o, l) {
    var a = R(1, 6), n = a + a;
    return { readOut: true, skill: 'doubles', type: 'choice', data: { a: a, b: a }, prompt: 'Doubles! ' + big(a + ' + ' + a + ' = ?'), say: 'Doubles! ' + W[a] + ' plus ' + W[a] + ' equals what?', visual: Models.domino(a, a, 110, true),
      choices: numCh(n, 0, 12, 3, 'doubles'), answer: String(n), key: 'doubles', hints: ['Doubles are the same number twice.', 'Count all the dots on the domino.'], explain: a + ' + ' + a + ' = ' + n + '.' };
  };
  S.add3 = function (o, l) {
    var a = R(1, 4), b = R(1, 4), c = R(1, Math.min(4, 12 - a - b)), n = a + b + c, story = Math.random() < 0.4;
    var text = story ? 'Coach Lena counted sleds: ' + W[a] + ' red, ' + W[b] + ' blue, and ' + W[c] + ' green. How many sleds in all?' : W[a] + ' plus ' + W[b] + ' plus ' + W[c] + ' equals what?';
    text = text.charAt(0).toUpperCase() + text.slice(1);
    return { readOut: true, skill: 'add3', type: 'choice', data: { a: a, b: b, c: c }, prompt: (story ? text + ' ' : '') + big(a + ' + ' + b + ' + ' + c + ' = ?'), say: text + (story ? '' : ' Add two numbers first, then add the third.'), visual: '<div class="g1row">' + Models.row(a, 'star', '#e5533d', 0, 130) + '<span class="g1op">+</span>' + Models.row(b, 'star', '#3b8fd9', 0, 130) + '<span class="g1op">+</span>' + Models.row(c, 'star', '#36b37e', 0, 130) + '</div>',
      choices: numCh(n, 0, 12, 3, 'three-addends'), answer: String(n), key: 'add3', hints: ['Add the first two: ' + a + ' + ' + b + ' = ' + (a + b) + '.', 'Then add ' + c + ' more.'], explain: a + ' + ' + b + ' = ' + (a + b) + ', and ' + (a + b) + ' + ' + c + ' = ' + n + '.' };
  };
  S.add5 = function (o, l) {
    var b = R(1, 5), n = 5 + b, swap = Math.random() < 0.4;
    return { readOut: true, skill: 'add5', type: 'choice', data: { a: 5, b: b }, prompt: big((swap ? b + ' + 5' : '5 + ' + b) + ' = ?'), say: (swap ? W[b] + ' plus five' : 'five plus ' + W[b]) + ' equals what?', visual: Models.tenFrame(n, 'duck'),
      choices: numCh(n, 0, 12, 3, 'add-five'), answer: String(n), key: 'add5', hints: ['A full row of the ten-frame is 5.', 'Start at 5 and count on ' + b + '.'], explain: (swap ? b + ' + 5' : '5 + ' + b) + ' = ' + n + '.' };
  };
  S.names10 = function (o, l) {
    var a = R(1, 9), right = a + ' + ' + (10 - a), opts = [right], t = 0;
    while (opts.length < 3 && t++ < 40) { var x = R(1, 9), y = R(1, 9); if (x + y !== 10 && opts.indexOf(x + ' + ' + y) < 0) opts.push(x + ' + ' + y); }
    return { readOut: true, skill: 'names10', type: 'choice', data: { a: a }, prompt: 'Which one is a name for 10?', say: 'Which one is a name for ten? Which one makes ten?', visual: Models.tenFrame(10, 'duck'),
      choices: U.shuffle(opts).map(function (s) { return { html: big(s), value: s, err: s === right ? null : 'names-ten', say: s.replace('+', 'plus') }; }), answer: right, key: 'names10',
      hints: ['Add each one. Which one makes 10?', right + ' = 10.'], explain: right + ' = 10, so it is a name for 10.' };
  };
  S.addStory12 = function (o, l) {
    var a = R(2, 8), b = R(2, 12 - a), n = a + b, T = [
      ['Coach Lena saw ' + W[a] + ' sleds on the hill. ' + W[b] + ' more sleds came. How many sleds in all?', 'boat'],
      [W[a] + ' children made snowmen. ' + W[b] + ' more children joined them. How many children in all?', 'star'],
      ['There were ' + W[a] + ' mittens on the line. Mom hung ' + W[b] + ' more. How many mittens in all?', 'heart']], s = P(T);
    var text = s[0].charAt(0).toUpperCase() + s[0].slice(1);
    return { tapCount: true, readOut: true, skill: 'addStory12', type: 'choice', data: { a: a, b: b }, prompt: text, say: text, visual: '<div class="g1row">' + Models.row(a, s[1], '#e5533d', 0, 250) + '<span class="g1op">+</span>' + Models.row(b, s[1], '#3b8fd9', 0, 250) + '</div>',
      choices: numCh(n, 0, 12, 3, 'add-story'), answer: String(n), key: 'countOn', hints: ['"In all" means put them together: add.', 'Start at ' + Math.max(a, b) + ' and count on.'], explain: a + ' + ' + b + ' = ' + n + '.' };
  };

  /* number words at the start of a sentence get a capital letter ("Two went away.") */
  function capS(t) { return typeof t === 'string' ? t.replace(/(^|[.!?]\s+)([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }) : t; }
  ['subTo6', 'subSentence', 'subStory', 'subVertical', 'subZero', 'relatedSub', 'subNames', 'tensOnes', 'expanded2', 'decades', 'skipCount', 'hundreds', 'beforeAfter100', 'compare100',
    'countCoins', 'nickelsPennies', 'enoughMoney', 'likely', 'countOn', 'addendSum', 'addZeroOrder', 'numberLineAdd', 'doubles', 'add3', 'add5', 'names10', 'addStory12'].forEach(function (k) {
    var f = S[k]; if (!f) return;
    S[k] = function (o, l) { var pr = f(o, l); pr.say = capS(pr.say); if (pr.prompt && pr.prompt.indexOf('<') !== 0) pr.prompt = capS(pr.prompt); if (pr.walk) pr.walk.forEach(function (w) { w.say = capS(w.say); }); return pr; };
  });
  Object.assign(G1.NAMES, { countCoins: 'Counting coins', nickelsPennies: 'Nickels and pennies', enoughMoney: 'Enough money?', coinValue3: 'Coin values', likely: 'More likely, less likely',
    countOn: 'Counting on 1 or 2', addendSum: 'Addends and sum', addZeroOrder: 'Zero and order rules', numberLineAdd: 'Adding on a number line', doubles: 'Doubles', add3: 'Adding three numbers',
    add5: 'Adding with 5', names10: 'Names for 10', addStory12: 'Addition stories to 12' });
  var K = G1.KEYS;
  K.countCoins = { say: 'A penny is one cent. A nickel is five cents. A dime is ten cents. Count the biggest coins first.', html: function () { return coinRow(['dime', 'nickel', 'penny'], 40) + '<div>10¢ · 5¢ · 1¢</div>'; } };
  K.countOn = { say: 'Start at the bigger number. Then count on, one hop at a time.', html: function () { return Models.numberLine(5, 10, { mark: 7, hops: [7, 9] }); } };
  K.addendSum = { say: 'The numbers you add are the addends. The answer is the sum.', html: function () { return big('3 + 4 = 7') + '<div>addends · sum</div>'; } };
  K.doubles = { say: 'Doubles are the same number twice: one plus one, two plus two, three plus three.', html: function () { return Models.domino(3, 3, 70, true) + '<div>3 + 3 = 6</div>'; } };
  K.add3 = { say: 'To add three numbers, add two of them first. Then add the third.', html: function () { return big('2 + 3 + 4') + '<div>5 + 4 = 9</div>'; } };
  K.add5 = { say: 'A full row of the ten-frame is five. Start at five and count on.', html: function () { return Models.tenFrame(7, 'duck'); } };
  K.names10 = { say: 'Ten has many names: nine plus one, eight plus two, seven plus three, six plus four, five plus five.', html: function () { return '<div>9+1 · 8+2 · 7+3 · 6+4 · 5+5</div>'; } };

  Help.extend({
    g1coins2: { title: 'Counting coins', video: { label: 'The Money Song (Scratch Garden)', url: 'https://www.youtube.com/watch?v=7QW5Qw81yIY' }, steps: [
      ['Penny 1¢, nickel 5¢, dime 10¢.', function () { return coinRow(['penny', 'nickel', 'dime'], 60); }],
      ['Count dimes by tens, nickels by fives, then pennies by ones: 10, 20, 25, 26, 27.', function () { return coinRow(['dime', 'dime', 'nickel', 'penny', 'penny'], 50) + big('27¢'); }]] },
    g1add12: { title: 'Adding to 12', video: { label: 'Adding & Subtracting! (Scratch Garden)', url: 'https://www.youtube.com/watch?v=7J1OkxuyLD0' }, steps: [
      ['Start at the bigger number and count on: 8… 9, 10.', function () { return Models.numberLine(0, 12, { mark: 8, hops: [8, 10] }); }],
      ['Doubles help too: 6 + 6 = 12. And 5 + 5 = 10.', function () { return Models.domino(6, 6, 90, true); }]] }
  }, { countCoins: 'g1coins2', nickelsPennies: 'g1coins2', enoughMoney: 'g1coins2', coinValue3: 'g1coins2', likely: 'g1coins2',
    countOn: 'g1add12', addendSum: 'g1add12', addZeroOrder: 'g1add12', numberLineAdd: 'g1add12', doubles: 'g1add12', add3: 'g1add12', add5: 'g1add12', names10: 'g1add12', addStory12: 'g1add12' });

  var V = Video.add, MS = [{ id: '7QW5Qw81yIY', label: 'The Money Song (Scratch Garden)' }], SG = [{ id: '7J1OkxuyLD0', label: 'Adding & Subtracting! (Scratch Garden)' }];
  V('countCoins', { title: 'Counting coins', tube: MS, scenes: [
    { say: 'A penny is worth one cent. Count pennies by ones: one, two, three.', show: function () { return coinRow(['penny', 'penny', 'penny'], 70); } },
    { say: 'A nickel is worth five cents. Count nickels by fives: five, ten, fifteen.', show: function () { return coinRow(['nickel', 'nickel', 'nickel'], 70); } },
    { say: 'A dime is worth ten cents. Count dimes by tens: ten, twenty, thirty.', show: function () { return coinRow(['dime', 'dime', 'dime'], 70); } }
  ] });
  V('mixCoins', { title: 'Counting different coins', tube: MS, scenes: [
    { say: 'Start with the coins worth the most. Two dimes: ten, twenty.', show: function () { return coinRow(['dime', 'dime', 'penny', 'penny'], 64); } },
    { say: 'Then count on the pennies: twenty-one, twenty-two. Twenty-two cents!', show: function () { return coinRow(['dime', 'dime', 'penny', 'penny'], 64) + big('22¢'); } },
    { say: 'Nickels and pennies: five, ten, eleven, twelve. Twelve cents!', show: function () { return coinRow(['nickel', 'nickel', 'penny', 'penny'], 64) + big('12¢'); } }
  ] });
  V('enough', { title: 'Is there enough?', tube: MS, scenes: [
    { say: 'The ball costs fifteen cents. Count your coins: ten, twenty. Twenty cents.', show: function () { return '<span style="font-size:3rem">⚽ 15¢</span>' + coinRow(['dime', 'dime'], 64); } },
    { say: 'Twenty cents is more than fifteen cents. You have enough! If you have less than the price, you do not have enough.', show: function () { return big('20¢ > 15¢ ✓'); } }
  ] });
  V('likely', { title: 'More likely', tube: [], scenes: [
    { say: 'This jar has six nickels and two pennies. Reach in without looking.', show: function () { return coinRow(['nickel', 'nickel', 'nickel', 'nickel', 'nickel', 'nickel', 'penny', 'penny'], 48); } },
    { say: 'There are more nickels, so you will more likely pull out a nickel. We can make a tally to see what happens!', show: function () { return Models.tally(5) + ' ' + Models.tally(2); } }
  ] });
  V('countOn', { title: 'Counting on', tube: SG, scenes: [
    { say: 'Eight plus two. Start at the bigger number, eight.', show: function () { return Models.numberLine(0, 12, { mark: 8 }); } },
    { say: 'Count on two: nine, ten. Eight plus two equals ten!', show: function () { return Models.numberLine(0, 12, { mark: 8, hops: [8, 10] }) + big('8 + 2 = 10'); } },
    { say: 'The numbers we add are called addends. The answer is called the sum.', show: function () { return big('8 + 2 = 10') + '<div>addends · sum</div>'; } }
  ] });
  V('doubles', { title: 'Doubles', tube: SG, scenes: [
    { beat: ['One plus one is two', 'two plus two is four', 'three plus three is six', 'four plus four is eight', 'five plus five is ten', 'six plus six is twelve!'], kind: 'star', color: '#ffd23f', labels: ['2', '4', '6', '8', '10', '12'], say: 'Sing the doubles with me!' },
    { say: 'Noah\'s animals came two by two. Doubles are the same number twice!', show: function () { return Models.domino(4, 4, 110, true) + big('4 + 4 = 8'); } }
  ] });
  V('add3', { title: 'Adding three numbers', tube: SG, scenes: [
    { say: 'Two red sleds, three blue sleds, and four green sleds. Add two numbers first: two plus three is five.', show: function () { return big('2 + 3 + 4'); } },
    { say: 'Then add the third: five plus four is nine. You can add in any order, and the sum is the same!', show: function () { return big('5 + 4 = 9'); } }
  ] });
  V('add5', { title: 'Adding with five', tube: SG, scenes: [
    { say: 'A ten-frame has a top row of five. Five plus three: the top row is full, then three more. Eight!', show: function () { return Models.tenFrame(8, 'duck') + big('5 + 3 = 8'); } },
    { say: 'Ten has many names: nine plus one, eight plus two, seven plus three, six plus four, and five plus five.', show: function () { return Models.tenFrame(10, 'duck') + big('5 + 5 = 10'); } }
  ] });
})();
