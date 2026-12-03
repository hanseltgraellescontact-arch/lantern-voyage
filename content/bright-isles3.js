/* The Bright Isles, islands M5–M7: BJU Press Math 3 (5th ed.), chapters 5, 6 and 7. */
(function () {
  var R = U.rand, P = U.pick;
  function C(n) { return Number(n).toLocaleString('en-US'); }
  function txt(t, err, say) { return { html: '<span style="font-size:1.25rem">' + t + '</span>', value: t, err: err, say: say || t }; }
  function B(t) { return '<span class="g1num">' + t + '</span>'; }
  function walk(prob, tip, tip2) {
    var s = [{ say: tip, show: prob.visual || '' }];
    if (tip2) s.push({ say: tip2, show: prob.visual || '' });
    s.push({ say: 'Now you try it.', show: prob.visual || '', ask: prob.type === 'number' ? { type: 'number', answer: prob.answer } : { type: 'choice', options: prob.choices, answer: prob.answer }, final: true });
    return s;
  }
  function done(prob, tip, tip2) { prob.walk = walk(prob, tip, tip2); return prob; }
  var V4 = function (a, b, op, ans) { return Models.vertical4(a, b, op, ans); };
  function rnd(n, to) { return Math.round(n / to) * to; }
  function digs(n) { return String(n).split('').reverse().map(Number); }
  var KINDS = [['🐟', 'fish'], ['🐚', 'shells'], ['⭐', 'starfish'], ['🍎', 'apples'], ['🪨', 'stones']];
  function arrayPic(r, c, e) { e = e || '🔵'; var s = '<div style="display:inline-grid;grid-template-columns:repeat(' + c + ',auto);gap:4px;font-size:1.5rem;margin:6px auto">'; for (var i = 0; i < r * c; i++) s += '<span>' + e + '</span>'; return '<div class="center">' + s + '</div></div>'; }
  function groupsPic(s, e, k) { var out = '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:6px 0">'; for (var g = 0; g < s; g++) out += '<div style="background:#fff;border:3px solid #e3d8bd;border-radius:16px;padding:4px 8px;font-size:1.4rem">' + new Array(e + 1).join(k[0]) + '</div>'; return out + '</div>'; }

  var G = {};
  /* ======================= M5: BIG NUMBER BAY (ch. 5: adding and subtracting 4- and 5-digit numbers) ======================= */
  G.add4R = function (level) {
    var five = level === 3 && Math.random() < 0.5, a = five ? R(10000, 59999) : R(1000, 5999), b = five ? R(1000, 39999) : R(1000, 3999), s = a + b;
    return done({ skill: 'add4R', type: 'number', answer: s, data: { a: a, b: b }, prompt: 'Add: ' + C(a) + ' + ' + C(b) + ' = ?', say: 'Add. ' + C(a) + ' plus ' + C(b) + '.', visual: V4(a, b, '+'),
      hints: ['Line up the places. Add the ones first.', 'If a place makes 10 or more, rename to the next place (10 hundreds = 1 thousand).', 'The sum is ' + C(s) + '.'], explain: C(a) + ' + ' + C(b) + ' = ' + C(s) + '.' },
      'Line up every place and add from the ones to the left.', 'Rename whenever a place makes ten or more.');
  };
  G.estThousand = function (level) {
    var sub = Math.random() < 0.5, a = R(2100, 8900), b = R(1100, sub ? a - 600 : 9800 - a), to = level === 1 ? 1000 : P([100, 1000]);
    if (!sub && a + b > 9999) b = 9999 - a;
    var est = sub ? rnd(a, to) - rnd(b, to) : rnd(a, to) + rnd(b, to), opts = U.uniq([est, est + to, est - to > 0 ? est - to : est + 2 * to]);
    return done({ skill: 'estThousand', type: 'choice', data: { a: a, b: b, to: to, sub: sub }, prompt: 'Estimate ' + C(a) + (sub ? ' − ' : ' + ') + C(b) + ' by rounding to the nearest ' + C(to) + '.', say: 'Estimate ' + C(a) + (sub ? ' minus ' : ' plus ') + C(b) + ' by rounding to the nearest ' + C(to) + '.', visual: '',
      choices: U.shuffle(opts).map(function (v) { return txt(C(v), v === est ? null : 'estimate'); }), answer: C(est),
      hints: ['Round each number first.', C(a) + ' → ' + C(rnd(a, to)) + ', ' + C(b) + ' → ' + C(rnd(b, to)) + '.', C(rnd(a, to)) + (sub ? ' − ' : ' + ') + C(rnd(b, to)) + ' = ' + C(est) + '.'], explain: 'Rounded: ' + C(rnd(a, to)) + (sub ? ' − ' : ' + ') + C(rnd(b, to)) + ' = ' + C(est) + '.' },
      'Round each number to the nearest ' + C(to) + '.', 'Then ' + (sub ? 'subtract' : 'add') + ' the rounded numbers.');
  };
  G.compare4 = function (level) {
    var a = R(level === 1 ? 100 : 1000, 9999), b = Math.random() < 0.15 ? a : a + P([-1, 1]) * P([1, 10, 100, 1000, 90, 900]); if (b < 100 || b > 9999) b = a + 1;
    var r = a > b ? '>' : a < b ? '<' : '=';
    return done({ skill: 'compare4', type: 'choice', data: { a: a, b: b }, prompt: C(a) + ' ◯ ' + C(b) + '   Which sign?', say: 'Compare ' + C(a) + ' and ' + C(b) + '. Which sign goes in the circle?', visual: '',
      choices: ['>', '<', '='].map(function (o) { return { html: B(o), value: o, err: o === r ? null : 'compare', say: o === '>' ? 'is greater than' : o === '<' ? 'is less than' : 'is equal to' }; }), answer: r,
      hints: ['A number with more digits is greater.', 'Same number of digits? Compare from the left.', C(a) + ' ' + r + ' ' + C(b) + '.'], explain: C(a) + ' ' + r + ' ' + C(b) + '.' },
      'Compare from the biggest place.', 'The first place that is different decides.');
  };
  G.add3big = function (level) {
    var a = R(1000, 4999), b = R(100, 2999), c = R(100, 1999), s = a + b + c;
    return done({ skill: 'add3big', type: 'number', answer: s, data: { a: a, b: b, c: c }, prompt: 'Add: ' + C(a) + ' + ' + C(b) + ' + ' + C(c) + ' = ?', say: 'Add. ' + C(a) + ' plus ' + C(b) + ' plus ' + C(c) + '.', visual: '<div class="vprob big4"><span></span><span>' + C(a) + '</span><span></span><span>' + C(b) + '</span><span class="vop">+</span><span>' + C(c) + '</span><span class="vline"></span><span class="vline">?</span></div>',
      hints: ['Stack all three and add the ones column first.', 'Rename as you go.', 'The sum is ' + C(s) + '.'], explain: C(a) + ' + ' + C(b) + ' + ' + C(c) + ' = ' + C(s) + '.' },
      'Stack the three numbers and add each column.', 'Carry to the next place whenever a column makes ten or more.');
  };
  G.sub4R = function (level) {
    var five = level === 3 && Math.random() < 0.5, a = five ? R(20000, 98999) : R(2000, 9899), b = R(five ? 1000 : 500, a - 300), d = a - b;
    return done({ skill: 'sub4R', type: 'number', answer: d, data: { a: a, b: b }, prompt: 'Subtract: ' + C(a) + ' − ' + C(b) + ' = ?', say: 'Subtract. ' + C(a) + ' minus ' + C(b) + '.', visual: V4(a, b, '−'),
      hints: ['Start with the ones. Rename if the top digit is too small.', 'You may need to rename 1 thousand as 10 hundreds.', 'The difference is ' + C(d) + '.'], explain: C(a) + ' − ' + C(b) + ' = ' + C(d) + '. Check: ' + C(d) + ' + ' + C(b) + ' = ' + C(a) + '.' },
      'Line up the places and subtract from the ones.', 'If the top digit is too small, rename from the next place to the left.');
  };
  G.subZeros = function (level) {
    var a = level === 1 ? R(2, 9) * 100 : level === 2 ? R(2, 9) * 1000 + R(1, 9) * 100 : R(2, 9) * 1000, b = R(Math.floor(a / 10), a - 11), d = a - b;
    if (digs(a)[0] !== 0) a = a - (a % 10);
    d = a - b;
    return done({ skill: 'subZeros', type: 'number', answer: d, data: { a: a, b: b }, prompt: 'Subtract across zeros: ' + C(a) + ' − ' + C(b) + ' = ?', say: 'Subtract across zeros. ' + C(a) + ' minus ' + C(b) + '.', visual: V4(a, b, '−'),
      hints: ['You cannot take from a zero. Go left until you find a digit to rename.', 'Rename it, and the zeros become 9s with 10 in the ones place.', 'The difference is ' + C(d) + '.'], explain: C(a) + ' − ' + C(b) + ' = ' + C(d) + '.' },
      'When the top has zeros, look left for a place you can rename from.', 'Each zero you pass becomes a nine, and the ones place gets ten.');
  };
  G.checkSub4 = function (level) {
    var a = R(2000, 9899), b = R(500, a - 300), d = a - b, wrong = Math.random() < 0.45, shown = wrong ? d + P([100, -100, 10, 1000]) : d, ok = shown === d;
    return done({ skill: 'checkSub4', type: 'choice', data: { a: a, b: b, shown: shown }, prompt: 'Check by adding: is ' + C(a) + ' − ' + C(b) + ' = ' + C(shown) + ' correct?', say: 'Check by adding. Is ' + C(a) + ' minus ' + C(b) + ' equals ' + C(shown) + ' correct?', visual: V4(shown, b, '+'),
      choices: [txt('Yes, it checks', ok ? null : 'check', 'Yes, it checks.'), txt('No, it does not check', ok ? 'check' : null, 'No, it does not check.')], answer: ok ? 'Yes, it checks' : 'No, it does not check',
      hints: ['Add the answer and the number subtracted.', C(shown) + ' + ' + C(b) + ' = ' + C(shown + b) + '.', shown + b === a ? 'It matches, so it checks.' : 'It does not match ' + C(a) + '.'], explain: C(shown) + ' + ' + C(b) + ' = ' + C(shown + b) + (ok ? ', which matches.' : ', not ' + C(a) + '. The right answer is ' + C(d) + '.') },
      'Add the answer to the number you subtracted.', 'If you get the top number, the subtraction is right.');
  };
  var BW = [
    function (a, b) { return { t: 'The church hoped to raise $' + C(a) + ' for a well. They have $' + C(b) + ' so far. How many more dollars do they need?', ans: a - b }; },
    function (a, b) { return { t: 'A ship carried ' + C(a) + ' pounds of rice and ' + C(b) + ' pounds of beans to a village. How many pounds in all?', ans: a + b }; },
    function (a, b) { return { t: 'The town needs ' + C(a) + ' bricks to build a school. It has ' + C(b) + ' bricks. How many more bricks does it need?', ans: a - b }; },
    function (a, b) { return { t: 'Volunteers packed ' + C(a) + ' meals on Friday and ' + C(b) + ' meals on Saturday. How many meals did they pack?', ans: a + b }; }
  ];
  G.wordBig = function (level) {
    var a = R(2500, 9000), b = R(800, a - 500), w = P(BW)(a, b);
    return done({ skill: 'wordBig', type: 'number', answer: w.ans, data: { a: a, b: b }, prompt: w.t, say: w.t, visual: '',
      hints: ['In all: add. How many more: subtract.', 'Line up the places carefully.', 'The answer is ' + C(w.ans) + '.'], explain: 'The answer is ' + C(w.ans) + '.' },
      'Decide: are you joining or finding a difference?', 'Then line up the numbers and solve.');
  };
  G.missingBig = function (level) {
    var a = R(1200, 5000), n = R(500, 4000), s = a + n;
    return done({ skill: 'missingBig', type: 'number', answer: n, data: { a: a, n: n }, prompt: 'Captain Iris sailed ' + C(a) + ' miles. She needs to sail ' + C(s) + ' miles in all. ' + C(a) + ' + n = ' + C(s) + '. What is n?', say: 'Captain Iris sailed ' + C(a) + ' miles. She needs to sail ' + C(s) + ' miles in all. ' + C(a) + ' plus n equals ' + C(s) + '. What is n?', visual: '',
      hints: ['n is the missing part.', 'Subtract: ' + C(s) + ' − ' + C(a) + '.', 'n = ' + C(n) + '.'], explain: C(s) + ' − ' + C(a) + ' = ' + C(n) + ', so n = ' + C(n) + '.' },
      'The letter n stands for the miles still to sail.', 'Subtract the part you know from the whole.');
  };

  /* ======================= M6: TIMES TOWN (ch. 6: multiplication facts to 5) ======================= */
  G.repeatedAdd = function (level) {
    var s = R(2, 5), e = R(2, 5), k = P(KINDS), right = s + ' × ' + e + ' = ' + s * e, add = new Array(s + 1).join(e + ' + ').slice(0, -3) + ' = ' + s * e;
    var opts = U.uniq([right, e + ' + ' + s + ' = ' + (e + s), (s + 1) + ' × ' + e + ' = ' + (s + 1) * e]);
    return done({ skill: 'repeatedAdd', type: 'choice', data: { s: s, e: e }, prompt: s + ' sets of ' + e + ': ' + add + '. Which multiplication equation matches?', say: s + ' sets of ' + e + '. Which multiplication equation matches?', visual: groupsPic(s, e, k),
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === right ? null : 'repeated-add', o.replace(/×/g, 'times').replace(/\+/g, 'plus')); }), answer: right,
      hints: ['Count the sets: ' + s + '. Count in each set: ' + e + '.', 'Sets × in each set = in all.', right + '.'], explain: add + ', which is ' + right + '.' },
      'Multiplication is a fast way to add equal sets.', s + ' sets of ' + e + ' is ' + s + ' times ' + e + '.');
  };
  function mulGen(skill, fs) {
    return function (level) {
      var f = P(fs), o = R(0, level === 1 ? 5 : 10), swap = Math.random() < 0.5, a = swap ? o : f, b = swap ? f : o, n = a * b;
      return done({ skill: skill, type: 'number', answer: n, data: { a: a, b: b }, prompt: a + ' × ' + b + ' = ?', say: a + ' times ' + b + ' equals what?', visual: level === 3 || n === 0 || n > 30 ? '' : arrayPic(a, b),
        hints: ['Count by ' + f + 's ' + o + ' times.', 'Use the turn-around fact: ' + b + ' × ' + a + '.', a + ' × ' + b + ' = ' + n + '.'], explain: a + ' × ' + b + ' = ' + n + '.' },
        'Skip count by ' + f + 's.', 'Count ' + o + ' times: ' + Array.from({ length: Math.min(o, 5) }, function (_, i) { return f * (i + 1); }).join(', ') + (o > 5 ? '…' : '') + '.');
    };
  }
  G.mul25 = mulGen('mul25', [2, 5]);
  G.mul3 = mulGen('mul3', [3]);
  G.mul4 = mulGen('mul4', [4]);
  G.mul1to5 = mulGen('mul1to5', [1, 2, 3, 4, 5]);
  G.commute = function (level) {
    var a = R(2, 5), b = R(2, 9); if (a === b) b++;
    return done({ skill: 'commute', type: 'number', answer: a * b, data: { a: a, b: b }, prompt: b + ' × ' + a + ' = ' + a * b + ', so ' + a + ' × ' + b + ' = ?', say: b + ' times ' + a + ' equals ' + a * b + '. So ' + a + ' times ' + b + ' equals what?', visual: arrayPic(a, b) ,
      hints: ['Turn the array: rows become columns.', 'The Commutative Property: the order of factors does not change the product.', a * b + '.'], explain: a + ' × ' + b + ' = ' + b + ' × ' + a + ' = ' + a * b + '.' },
      'Changing the order of the factors does not change the product.', 'So the answer is the same: ' + a * b + '.');
  };
  G.arrayEq = function (level) {
    var r = R(2, 5), c = R(2, 6), right = r + ' × ' + c + ' = ' + r * c, opts = U.uniq([right, r + ' + ' + c + ' = ' + (r + c), r + ' × ' + (c + 1) + ' = ' + r * (c + 1)]);
    return done({ skill: 'arrayEq', type: 'choice', data: { r: r, c: c }, prompt: 'This array has ' + r + ' rows of ' + c + '. Which equation matches it?', say: 'This array has ' + r + ' rows of ' + c + '. Which equation matches it?', visual: arrayPic(r, c, P(['⭐', '🔵', '🐚'])),
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === right ? null : 'array', o.replace(/×/g, 'times').replace(/\+/g, 'plus')); }), answer: right,
      hints: ['Rows × in each row = in all.', r + ' rows, ' + c + ' in each row.', right + '.'], explain: r + ' rows of ' + c + ' is ' + right + '.' },
      'An array is objects in equal rows.', 'Rows times the number in each row gives the total.');
  };
  G.missingFactorN = function (level) {
    var a = R(2, 5), b = R(2, 9), n = a * b, first = Math.random() < 0.5;
    return done({ skill: 'missingFactorN', type: 'number', answer: first ? a : b, data: { a: a, b: b, first: first }, prompt: (first ? 'n × ' + b : a + ' × n') + ' = ' + n + '.   n = ?', say: (first ? 'n times ' + b : a + ' times n') + ' equals ' + n + '. What is n?', visual: '',
      hints: ['What number times ' + (first ? b : a) + ' makes ' + n + '?', 'Count by ' + (first ? b : a) + 's to ' + n + '.', 'n = ' + (first ? a : b) + '.'], explain: a + ' × ' + b + ' = ' + n + ', so n = ' + (first ? a : b) + '.' },
      'n is the missing factor.', 'Skip count by ' + (first ? b : a) + ' until you reach ' + n + ', and count how many times.');
  };
  G.zeroOne = function (level) {
    var n = R(2, 9), z = Math.random() < 0.5, swap = Math.random() < 0.5, a = swap ? (z ? 0 : 1) : n, b = swap ? n : (z ? 0 : 1), ans = a * b;
    return done({ skill: 'zeroOne', type: 'number', answer: ans, data: { a: a, b: b }, prompt: a + ' × ' + b + ' = ?', say: a + ' times ' + b + ' equals what?', visual: '',
      hints: [z ? 'Zero Property: any number times 0 is 0.' : 'Identity Property: any number times 1 is that number.', z ? 'Zero sets of anything is nothing.' : 'One set of ' + n + ' is ' + n + '.', a + ' × ' + b + ' = ' + ans + '.'], explain: a + ' × ' + b + ' = ' + ans + '.' },
      z ? 'Any number times zero equals zero.' : 'Any number times one stays the same.', z ? 'Zero sets have nothing in them.' : 'One set of a number is just that number.');
  };
  var MS = [
    function (a, b) { return 'Each boat has ' + b + ' sails. How many sails are on ' + a + ' boats?'; },
    function (a, b) { return 'There are ' + a + ' baskets with ' + b + ' oranges in each basket. How many oranges in all?'; },
    function (a, b) { return 'A starfish has 5 arms. How many arms do ' + a + ' starfish have?'; },
    function (a, b) { return 'You put ' + b + ' cookies on each of ' + a + ' plates for the neighbors. How many cookies is that?'; }
  ];
  G.mulWord = function (level) {
    var i = R(0, MS.length - 1), a = R(2, 5), b = i === 2 ? 5 : R(2, 5), t = MS[i](a, b), n = a * b;
    return done({ skill: 'mulWord', type: 'number', answer: n, data: { a: a, b: b }, prompt: t, say: t, visual: '',
      hints: ['How many sets? How many in each set?', a + ' sets of ' + b + ': ' + a + ' × ' + b + '.', 'The answer is ' + n + '.'], explain: a + ' × ' + b + ' = ' + n + '.' },
      'Find the number of sets and how many are in each.', 'Then multiply.');
  };

  /* ======================= M7: DIVIDE DOCK (ch. 7: division facts to 5) ======================= */
  G.repeatedSub = function (level) {
    var d = R(2, 5), q = R(2, 6), n = d * q, steps = []; for (var x = n; x > 0; x -= d) steps.push(x + ' − ' + d + ' = ' + (x - d));
    return done({ skill: 'repeatedSub', type: 'number', answer: q, data: { n: n, d: d }, prompt: 'Start at ' + n + '. Subtract ' + d + ' again and again until you reach 0. How many times did you subtract?', say: 'Start at ' + n + '. Subtract ' + d + ' again and again until you reach zero. How many times did you subtract?', visual: level === 3 ? '' : '<div class="muted" style="font-size:1rem">' + steps.slice(0, 2).join(' · ') + ' …</div>',
      hints: ['Count each time you take away ' + d + '.', n + ' ÷ ' + d + ' asks the same thing.', 'You subtracted ' + q + ' times.'], explain: 'Subtracting ' + d + ' from ' + n + ' takes ' + q + ' times, so ' + n + ' ÷ ' + d + ' = ' + q + '.' },
      'Division is like subtracting the same number again and again.', 'Count how many times you subtract ' + d + ' to reach zero.');
  };
  G.divParts = function (level) {
    var d = R(2, 5), q = R(2, 9), n = d * q, part = P(['dividend', 'divisor', 'quotient']), val = { dividend: n, divisor: d, quotient: q }[part];
    var opts = U.uniq([n, d, q].map(String)); while (opts.length < 3) opts.push(String(n + d));
    return done({ skill: 'divParts', type: 'choice', data: { n: n, d: d, part: part }, prompt: n + ' ÷ ' + d + ' = ' + q + '. Which number is the ' + part.toUpperCase() + '?', say: n + ' divided by ' + d + ' equals ' + q + '. Which number is the ' + part + '?', visual: '',
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === String(val) ? null : 'division-terms'); }), answer: String(val),
      hints: ['Dividend ÷ divisor = quotient.', 'The dividend is the number being divided. The quotient is the answer.', 'The ' + part + ' is ' + val + '.'], explain: n + ' is the dividend, ' + d + ' is the divisor, and ' + q + ' is the quotient.' },
      'Dividend divided by divisor equals quotient.', 'The quotient is the answer.');
  };
  function divGen(skill, ds) {
    return function (level) {
      var d = P(ds), q = R(level === 1 ? 1 : 0, level === 1 ? 5 : 10), n = d * q, frame = level >= 2 && Math.random() < 0.4;
      return done({ skill: skill, type: 'number', answer: q, data: { n: n, d: d }, prompt: frame ? 'Divide: ' + d + ' ⟌ ' + n + ' (how many ' + d + 's in ' + n + '?)' : n + ' ÷ ' + d + ' = ?', say: n + ' divided by ' + d + ' equals what?', visual: level === 1 && n > 0 && n <= 25 ? arrayPic(q, d) : '',
        hints: ['Think: ' + d + ' × what = ' + n + '?', 'Skip count by ' + d + 's to ' + n + '.', d + ' × ' + q + ' = ' + n + ', so the quotient is ' + q + '.'], explain: n + ' ÷ ' + d + ' = ' + q + ' because ' + d + ' × ' + q + ' = ' + n + '.' },
        'Use the related multiplication fact.', d + ' times what equals ' + n + '?');
    };
  }
  G.div2f = divGen('div2f', [2]); G.div5f = divGen('div5f', [5]); G.div3f = divGen('div3f', [3]); G.div4f = divGen('div4f', [4]); G.div1to5 = divGen('div1to5', [1, 2, 3, 4, 5]);
  G.divRelated = function (level) {
    var a = R(2, 5), b = R(2, 9), n = a * b, right = n + ' ÷ ' + a + ' = ' + b, opts = U.uniq([right, n + ' ÷ ' + b + ' = ' + (a + 1), a + ' ÷ ' + n + ' = ' + b, (n + a) + ' ÷ ' + a + ' = ' + b]).slice(0, 3);
    if (opts.indexOf(right) < 0) opts[0] = right;
    return done({ skill: 'divRelated', type: 'choice', data: { a: a, b: b }, prompt: a + ' × ' + b + ' = ' + n + '. Which division fact is related?', say: a + ' times ' + b + ' equals ' + n + '. Which division fact is related?', visual: arrayPic(a, b),
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === right ? null : 'related-facts', o.replace('÷', 'divided by')); }), answer: right,
      hints: ['Related facts use the same three numbers.', 'Start with the product, ' + n + '.', right + '.'], explain: a + ' × ' + b + ' = ' + n + ' and ' + right + ' are related.' },
      'Multiplication and division facts come in families.', 'Start with the biggest number and divide by one of the factors.');
  };
  G.div0 = function (level) {
    var d = R(1, 9), kind = P(['zero', 'zero', 'one', 'self']), n = kind === 'zero' ? 0 : kind === 'one' ? R(2, 9) : d, dv = kind === 'one' ? 1 : d, q = n / dv;
    return done({ skill: 'div0', type: 'number', answer: q, data: { n: n, d: dv }, prompt: n + ' ÷ ' + dv + ' = ?', say: n + ' divided by ' + dv + ' equals what?', visual: '',
      hints: [kind === 'zero' ? 'Zero divided by any number is zero.' : kind === 'one' ? 'Any number divided by 1 is itself.' : 'Any number divided by itself is 1.', 'Check with multiplication: ' + dv + ' × ' + q + ' = ' + n + '.', 'The quotient is ' + q + '.'], explain: n + ' ÷ ' + dv + ' = ' + q + '.' },
      kind === 'zero' ? 'If there is nothing to share, everyone gets zero.' : kind === 'one' ? 'Dividing into sets of one gives the same number.' : 'A number divided by itself makes one set.', 'Check it with multiplication.');
  };
  G.shareEach = function (level) {
    var groups = R(2, 5), each = R(2, 6), n = groups * each, k = P(KINDS), t = 'Share ' + n + ' ' + k[1] + ' equally among ' + groups + ' friends. How many does each friend get?';
    return done({ skill: 'shareEach', type: 'number', answer: each, data: { n: n, g: groups }, prompt: t, say: t, visual: level === 3 ? '' : groupsPic(groups, each, k),
      hints: ['Deal them out one at a time to each friend.', n + ' ÷ ' + groups + ' = ?', 'Each friend gets ' + each + '.'], explain: n + ' ÷ ' + groups + ' = ' + each + ' each.' },
      'This time we know how many groups, and we find how many in each.', 'Deal them out one by one until they are all shared.');
  };
  var DW = [
    function (n, d) { return { t: 'Jesus\' disciples seated ' + n + ' people in groups of ' + d + '. How many groups were there?' }; },
    function (n, d) { return { t: 'There are ' + n + ' life jackets. Each boat needs ' + d + '. How many boats can get life jackets?' }; },
    function (n, d) { return { t: 'The crew packed ' + n + ' cans into boxes of ' + d + ' for the food pantry. How many boxes did they fill?' }; }
  ];
  G.divWordF = function (level) {
    var d = R(2, 5), q = R(2, 9), n = d * q, w = P(DW)(n, d);
    return done({ skill: 'divWordF', type: 'number', answer: q, data: { n: n, d: d }, prompt: w.t, say: w.t, visual: '',
      hints: ['How many in all? How many in each group?', n + ' ÷ ' + d + ' = ?', 'The answer is ' + q + '.'], explain: n + ' ÷ ' + d + ' = ' + q + '.' },
      'Find the total and the size of each group.', 'Divide the total by the group size.');
  };
  G.checkDiv = function (level) {
    var d = R(2, 5), q = R(2, 9), n = d * q;
    return done({ skill: 'checkDiv', type: 'number', answer: n, data: { n: n, d: d }, prompt: 'Check ' + n + ' ÷ ' + d + ' = ' + q + ' by multiplying: ' + q + ' × ' + d + ' = ?', say: 'Check ' + n + ' divided by ' + d + ' equals ' + q + ' by multiplying. ' + q + ' times ' + d + ' equals what?', visual: '',
      hints: ['Multiply the quotient by the divisor.', 'If you get the dividend, the division is right.', q + ' × ' + d + ' = ' + n + '.'], explain: q + ' × ' + d + ' = ' + n + ', so the division checks.' },
      'To check division, multiply the answer by the divisor.', 'You should get the number you started with.');
  };

  var M1 = CONTENT.islands.M1.generators, M3 = CONTENT.islands.M3.generators;
  /* every earlier Bright Isles skill stays available for spiral review */
  ['M1', 'M2', 'M3', 'M4'].forEach(function (id) { var g = CONTENT.islands[id].generators; Object.keys(g).forEach(function (k) { if (!G[k]) G[k] = g[k]; }); });

  Help.extend({
    m5big: { title: 'Big numbers: add and subtract', steps: [
      ['Line up every place. Add or subtract from the ones to the left.', function () { return V4(4578, 2865, '+', 7443); }],
      ['10 hundreds = 1 thousand. Rename 1 thousand as 10 hundreds when you need to subtract.', function () { return V4(6205, 3478, '−', 2727); }]] },
    m5zeros: { title: 'Subtracting across zeros', steps: [['In 400 − 168, go left to the 4. Rename: 4 hundreds become 3 hundreds, 9 tens, 10 ones.', function () { return V4(400, 168, '−', 232); }]] },
    m6mul: { title: 'Multiplication', steps: [
      ['Equal sets: 3 sets of 4 is 4 + 4 + 4 = 12, or 3 × 4 = 12.', function () { return groupsPic(3, 4, KINDS[0]); }],
      ['An array has equal rows. 3 rows of 4 = 12. Turn it: 4 rows of 3 = 12 too!', function () { return arrayPic(3, 4); }]] },
    m7div: { title: 'Division', steps: [
      ['Dividend ÷ divisor = quotient. 15 ÷ 5 = 3.', function () { return B('15 ÷ 5 = 3'); }],
      ['Use the fact family: 5 × 3 = 15, so 15 ÷ 5 = 3. Check by multiplying!', function () { return arrayPic(3, 5); }]] }
  }, { add4R: 'm5big', estThousand: 'm5big', compare4: 'm5big', add3big: 'm5big', sub4R: 'm5big', checkSub4: 'm5big', wordBig: 'm5big', missingBig: 'm5big', subZeros: 'm5zeros',
    repeatedAdd: 'm6mul', mul25: 'm6mul', mul3: 'm6mul', mul4: 'm6mul', mul1to5: 'm6mul', commute: 'm6mul', arrayEq: 'm6mul', missingFactorN: 'm6mul', zeroOne: 'm6mul', mulWord: 'm6mul',
    repeatedSub: 'm7div', divParts: 'm7div', div2f: 'm7div', div5f: 'm7div', div3f: 'm7div', div4f: 'm7div', div1to5: 'm7div', divRelated: 'm7div', div0: 'm7div', shareEach: 'm7div', divWordF: 'm7div', checkDiv: 'm7div' });

  var SK = Object.assign({}, CONTENT.islands.M3.skillNames, { add4R: 'Adding 4- and 5-digit numbers', estThousand: 'Estimating with big numbers', compare4: 'Comparing 4-digit numbers', add3big: 'Adding 3 big numbers', sub4R: 'Subtracting 4- and 5-digit numbers',
    subZeros: 'Subtracting across zeros', checkSub4: 'Checking big subtraction', wordBig: 'Big-number word problems', missingBig: 'Missing addends (n)', repeatedAdd: 'Repeated addition', mul25: 'Multiplying by 2 and 5', mul3: 'Multiplying by 3',
    mul4: 'Multiplying by 4', mul1to5: 'Multiplication facts to 5', commute: 'The Commutative Property', arrayEq: 'Arrays', missingFactorN: 'Missing factors (n)', zeroOne: 'Zero and Identity Properties', mulWord: 'Multiplication word problems',
    repeatedSub: 'Repeated subtraction', divParts: 'Dividend, divisor, quotient', div2f: 'Dividing by 2', div5f: 'Dividing by 5', div3f: 'Dividing by 3', div4f: 'Dividing by 4', div1to5: 'Division facts to 5', divRelated: 'Related facts',
    div0: 'Dividing with 0 and 1', shareEach: 'How many in each group', divWordF: 'Division word problems', checkDiv: 'Checking division' });

  function isl(id, name, ch, lessons, keeper, verse, story, quests, missions, facts) {
    CONTENT.islands[id] = { id: id, name: name, sea: 'bright', bju: 'BJU Press Math 3 (5th ed.), Chapter ' + ch + ' — lessons ' + lessons, keeper: keeper, factSets: facts, missions: missions, generators: G, skillNames: SK, verse: verse, story: story, quests: quests };
  }
  function K(name, art, voice, es, tr, en) { return { name: name, art: art, voice: voice, greet: [{ t: es, lang: 'es' }, en], greetText: '<b>' + es + '</b><br><i>(' + tr + ')</i><br>' + en }; }
  function Q(id, num, lesson, title, kind, o) { o.id = id; o.num = num; o.lesson = lesson; o.title = title; o.kind = kind; return o; }

  /* --- M5 --- */
  var m5mix = ['add4R', 'estThousand', 'compare4', 'add3big', 'sub4R', 'subZeros', 'checkSub4', 'wordBig', 'missingBig'];
  isl('M5', 'Big Number Bay', 5, '36–46', K('Capitán Rafael', 'rafael', 'keeperM', '¡Ahoy, capitán! ¡Números grandes!', 'ah-HOY, kah-pee-TAHN! NOO-meh-rohs GRAHN-dehs!', 'Ahoy, captain! Big numbers! I am Capitán Rafael. My cargo ships carry thousands of pounds of food to islands in need. I add and subtract big numbers every day.'),
    { ref: 'Proverbs 16:3', version: 'KJV', text: 'Commit thy works unto the LORD, and thy thoughts shall be established.' },
    { title: 'Coming Home Together', ref: 'Ezra 2:64 (ESV)', panels: [
      { say: 'Here is a true story from the Bible. After many years far away, God brought His people home to Jerusalem. Families came back, group by group.' },
      { say: 'Ezra wrote down every family and added them all up. It was a very big number!', quote: '"The whole assembly together was 42,360."' },
      { say: 'Forty-two thousand, three hundred sixty! God kept His promise and brought every one of them home.' }],
      question: { prompt: 'How many people came home together?', choices: ['42,360', '360', '42'], answer: '42,360', right: 'Yes! Forty-two thousand, three hundred sixty.', after: 'Now let\'s help Capitán Rafael with his cargo!', wrong: 'Listen again: the whole assembly was 42,360.' } },
    [
      Q('M5-1', 1, 36, 'Renaming Hundreds to Add', 'lesson', { mastered: ['Rename 10 hundreds as 1 thousand', 'Estimate a sum'], pre: ['add4R', 'estThousand', 'wordBig'],
        objectives: ['Rename 10 hundreds as 1 one thousand', 'Add 4-digit numbers, renaming 10 hundreds as 1 one thousand', 'Estimate the sum by rounding to the nearest one thousand', 'Explain how equations help people solve real-world problems (BWS)'],
        slides: [
          { say: 'Welcome to Big Number Bay! My ship carries 2,650 pounds of rice and 1,820 pounds of beans. How many pounds in all?', visual: function () { return Art.keeper('rafael', 110); } },
          { say: 'Add the ones, tens, then hundreds: 6 hundreds plus 8 hundreds is 14 hundreds. Rename 10 hundreds as 1 thousand!', visual: function () { return V4(2650, 1820, '+'); } },
          { say: 'Two thousand plus one thousand plus the renamed thousand is four thousand. The sum is 4,470 pounds. An equation helped us solve a real problem!', visual: function () { return V4(2650, 1820, '+', 4470); } }
        ], practice: ['add4R', 'estThousand', 'wordBig'], today: ['add4R', 'estThousand', 'add4R', 'wordBig', 'add4R'], review: ['add3dR', 'round'],
        explain: { q: 'The hundreds add up to 12. What do you write?', options: ['Write 2 hundreds and rename 1 thousand.', 'Write 12 in the hundreds place.', 'Write 1 and rename 2.'], answer: 0 },
        worldview: 'God helps us solve real problems so we can help others.' }),
      Q('M5-2', 2, 38, 'Comparing; Adding with Renaming', 'lesson', { mastered: ['Compare 4-digit numbers', 'Add with several renamings'], pre: ['compare4', 'add4R', 'add4R'],
        objectives: ['Compare 3- and 4-digit numbers by using >, <, or =', 'Add 4-digit numbers, renaming hundreds, tens, and ones', 'Explain how comparing numbers helps people make decisions (BWS)'],
        slides: [
          { say: 'Compare 4,582 and 4,620. The thousands match. Six hundreds is more than five hundreds, so 4,620 is greater.', visual: function () { return B('4,582 < 4,620'); } },
          { say: 'Comparing helps us decide. Which island needs more food? Compare the numbers, then send the most where it is needed.', visual: function () { return '<span style="font-size:3rem">⛵ ⚖️</span>'; } }
        ], practice: ['compare4', 'add4R', 'add4R'], today: ['compare4', 'add4R', 'compare4', 'add4R', 'estThousand'], review: ['sub3dR', 'barRead'],
        explain: { q: 'How does comparing numbers help people?', options: ['It helps us make wise decisions.', 'It makes numbers bigger.', 'It is never useful.'], answer: 0 },
        worldview: 'Wise choices come from careful thinking and from God\'s Word.' }),
      Q('M5-3', 3, 39, 'Ordering; Adding 5-Digit Numbers', 'lesson', { mastered: ['Add 4- and 5-digit numbers', 'Add three addends'], pre: ['add4R', 'add3big', 'compare4'],
        objectives: ['Order 3- and 4-digit numbers from least to greatest', 'Add 4- and 5-digit numbers with renaming', 'Solve addition problems with 3 addends'],
        slides: [
          { say: 'Five-digit numbers work the same way. Line up ten thousands, thousands, hundreds, tens and ones.', visual: function () { return V4(23456, 18719, '+', 42175); } },
          { say: 'Three addends? Stack them all and add column by column.', visual: function () { return B('2,340 + 1,205 + 875 = 4,420'); } }
        ], practice: ['add4R', 'add3big', 'compare4'], today: ['add4R', 'add3big', 'compare4', 'add4R', 'wordBig'], review: ['estSum', 'digitVal'],
        explain: { q: 'Why line up the places carefully?', options: ['So we add ones to ones, tens to tens, and so on.', 'To make it look neat only.', 'It does not matter.'], answer: 0 },
        worldview: 'God brought His people home family by family. Every one was counted.' }),
      Q('M5-4', 4, 40, 'Renaming Thousands to Subtract', 'lesson', { mastered: ['Rename 1 thousand as 10 hundreds', 'Subtract 4-digit numbers'], pre: ['sub4R', 'estThousand', 'sub4R'],
        objectives: ['Rename 1 one thousand as 10 hundreds', 'Subtract 4-digit numbers', 'Estimate the difference by rounding to the nearest one thousand'],
        slides: [
          { say: 'Subtract 6,205 minus 3,478. Not enough ones, tens, or hundreds! Rename from the left, one place at a time.', visual: function () { return V4(6205, 3478, '−'); } },
          { say: 'Rename 1 thousand as 10 hundreds. Keep going, and the difference is 2,727. Estimate: 6,000 minus 3,000 is about 3,000. Close!', visual: function () { return V4(6205, 3478, '−', 2727); } }
        ], practice: ['sub4R', 'estThousand', 'sub4R'], today: ['sub4R', 'estThousand', 'sub4R', 'wordBig', 'sub4R'], review: ['add4R', 'tableRead'],
        explain: { q: 'What does 1 thousand rename as?', options: ['10 hundreds', '100 ones', '10 tens'], answer: 0 },
        worldview: 'Commit your work to the Lord, and He will establish your plans.' }),
      Q('M5-5', 5, 42, 'Subtracting and Checking', 'lesson', { mastered: ['Subtract 5-digit numbers', 'Check with addition', 'Find a missing addend'], pre: ['checkSub4', 'missingBig', 'sub4R'],
        objectives: ['Subtract 4- and 5-digit numbers with renaming', 'Check a subtraction problem by using addition', 'Solve a missing-addend word problem containing a variable', 'Solve a multistep word problem'],
        slides: [
          { say: 'Check subtraction by adding the answer and the number you took away. You should get the top number.', visual: function () { return V4(2727, 3478, '+', 6205); } },
          { say: 'Captain Iris sailed 2,400 miles. She needs 5,000 miles in all. 2,400 plus n equals 5,000. Subtract: n is 2,600.', visual: function () { return B('2,400 + n = 5,000 → n = 2,600'); } }
        ], practice: ['checkSub4', 'missingBig', 'sub4R'], today: ['checkSub4', 'missingBig', 'sub4R', 'wordBig', 'checkSub4'], review: ['compare4', 'factFamily'],
        explain: { q: 'How do you find n in 3,200 + n = 5,000?', options: ['Subtract 5,000 − 3,200.', 'Add 5,000 + 3,200.', 'n is always 0.'], answer: 0 },
        worldview: 'Faithful workers check their work. God sees work done with care.' }),
      Q('M5-6', 6, 43, 'Subtracting Across Zeros', 'lesson', { mastered: ['Subtract across zeros'], pre: ['subZeros', 'subZeros', 'checkSub4'],
        objectives: ['Subtract 3- and 4-digit numbers with 0s in the tens and ones places', 'Subtract 4-digit numbers with 0s in the hundreds, tens, and ones places', 'Check a subtraction problem by using addition', 'Explain how math can help people make wise decisions (BWS)'],
        slides: [
          { say: 'Subtract 400 minus 168. You cannot take from zero! Look left to the 4 hundreds.', visual: function () { return V4(400, 168, '−'); } },
          { say: 'Rename: 4 hundreds become 3 hundreds, 9 tens, and 10 ones. Now subtract: 232.', visual: function () { return V4(400, 168, '−', 232); } },
          { say: 'The same works for 5,000 minus 1,234: the zeros become nines, and the ones get ten.', visual: function () { return V4(5000, 1234, '−', 3766); } }
        ], practice: ['subZeros', 'subZeros', 'checkSub4'], today: ['subZeros', 'checkSub4', 'subZeros', 'sub4R', 'subZeros'], review: ['add3big', 'coordPlot'],
        explain: { q: 'When you rename across zeros, what do the zeros become?', options: ['Nines, and the ones place gets 10.', 'They stay zeros.', 'Ones.'], answer: 0 },
        worldview: 'Math helps us make wise decisions, like how to spend and how to give.' }),
      Q('M5-7', 7, 45, 'Bay Review', 'review', { mastered: ['Remember everything from Big Number Bay', 'Build the memory verse, Proverbs 16:3'], objectives: ['Apply skills presented in Chapter 5 to prepare for the test'], mix: m5mix,
        worldview: 'Commit thy works unto the LORD. Do your work for Him!' }),
      Q('M5-8', 8, 46, 'Lighthouse Challenge', 'boss', { mastered: ['Show what you know about big numbers', 'Relight the Big Number Bay lighthouse!'], objectives: ['Apply skills presented in Chapter 5 by taking the test'], mix: m5mix,
        worldview: 'The light shines over Big Number Bay! God keeps His promises, every single one.' })
    ],
    [{ id: 'M5-m1', icon: 'book', title: 'Big Number Hunt', shells: 20, text: 'Find two 4-digit numbers in real life (prices of a car, miles on a map). Add them and subtract them.' },
     { id: 'M5-m2', icon: 'heart', title: 'Giving Goal', shells: 20, text: 'With a parent, look at a giving goal (a mission or church project). How much is raised? How much more is needed?' }], ['add', 'sub', 'mul']);

  /* --- M6 --- */
  var m6mix = ['repeatedAdd', 'mul25', 'mul3', 'mul4', 'commute', 'arrayEq', 'missingFactorN', 'zeroOne', 'mulWord'];
  isl('M6', 'Times Town', 6, '47–54', K('Doña Isabel', 'isabel', 'keeperF', '¡Bienvenido a Times Town!', 'byehn-veh-NEE-doh ah TAIMS TAUN!', 'Welcome to Times Town! I am Doña Isabel, the gardener. I plant my seeds in neat rows, the same number in each row. Multiplication tells me how many plants I will have!'),
    { ref: 'Psalm 19:1', version: 'KJV', text: 'The heavens declare the glory of God; and the firmament sheweth his handywork.' },
    { title: 'Twelve Oxen', ref: '1 Kings 7:25 (ESV)', panels: [
      { say: 'Here is a true story from the Bible. King Solomon built a beautiful temple for God. In front stood a giant bronze bowl of water called the Sea.' },
      { say: 'It sat on the backs of bronze oxen, in four equal groups.', quote: '"It stood on twelve oxen, three facing north, three facing west, three facing south, and three facing east."' },
      { say: 'Four groups of three: four times three is twelve! Equal groups show order and beauty, just like God\'s creation.' }],
      question: { prompt: 'How many oxen held up the Sea?', choices: ['12, four groups of three', '3', '4'], answer: '12, four groups of three', right: 'Yes! Four groups of three make twelve.', after: 'Now let\'s visit Doña Isabel\'s garden!', wrong: 'Listen again: twelve oxen, three facing each way.' } },
    [
      Q('M6-1', 1, 47, 'Repeated Addition', 'lesson', { mastered: ['Write repeated addition as multiplication'], pre: ['repeatedAdd', 'repeatedAdd', 'mulWord'],
        objectives: ['Write a repeated-addition equation that represents equal sets', 'Write a multiplication equation that represents equal sets', 'Interpret each factor in a multiplication equation', 'Identify patterns in God\'s creation that multiplication describes (BWS)'],
        slides: [
          { say: 'Welcome to my garden! Three rows of four flowers. Four plus four plus four is twelve.', visual: function () { return Art.keeper('isabel', 110) + groupsPic(3, 4, ['🌷', 'flowers']); } },
          { say: 'Multiplication says it faster: three times four equals twelve. Three is the number of sets. Four is how many in each set.', visual: function () { return B('3 × 4 = 12'); } },
          { say: 'God\'s creation is full of multiplication patterns: a starfish has five arms, a clover has three leaves.', visual: function () { return '<span style="font-size:3rem">⭐ ☘️ 🐞</span>'; } }
        ], practice: ['repeatedAdd', 'repeatedAdd', 'mulWord'], today: ['repeatedAdd', 'mulWord', 'repeatedAdd', 'mul25', 'repeatedAdd'], review: ['add4R', 'sub4R'],
        explain: { q: 'In 3 × 4, what does the 3 mean?', options: ['There are 3 equal sets.', 'There are 3 in all.', 'Add 3 one time.'], answer: 0 },
        worldview: 'The heavens declare the glory of God. His creation is full of patterns!' }),
      Q('M6-2', 2, 48, 'Multiplying by 2 and 5', 'lesson', { mastered: ['Multiply by 2 and 5', 'Use the Commutative Property'], pre: ['mul25', 'commute', 'mul25'],
        objectives: ['Represent related multiplication equations using the Commutative Property', 'Complete multiplication equations with 2 or 5 as a factor', 'Solve a multiplication word problem with 2 or 5'],
        slides: [
          { say: 'Multiply by two: count by twos. Six times two is twelve.', visual: function () { return B('2, 4, 6, 8, 10, 12'); } },
          { say: 'Multiply by five: count by fives. Four times five is twenty.', visual: function () { return B('5, 10, 15, 20'); } },
          { say: 'Turn an array, and the product stays the same! Two times five equals five times two.', visual: function () { return arrayPic(2, 5) + arrayPic(5, 2); } }
        ], practice: ['mul25', 'commute', 'mul25'], today: ['mul25', 'commute', 'mul25', 'mulWord', 'mul25'], review: ['repeatedAdd', 'compare4'],
        explain: { q: 'Why is 2 × 7 the same as 7 × 2?', options: ['The order of factors does not change the product.', 'Because 7 is bigger.', 'They are not the same.'], answer: 0 },
        worldview: 'God\'s math is faithful. It works the same every time.' }),
      Q('M6-3', 3, 49, 'Multiplying by 3', 'lesson', { mastered: ['Multiply by 3', 'Read arrays'], pre: ['mul3', 'arrayEq', 'commute'],
        objectives: ['Solve a multiplication equation with 3 as a factor', 'Use the Commutative Property to identify related facts', 'Relate the labels of an array to vertical form', 'Solve a multiplication word problem with 3'],
        slides: [
          { say: 'Count by threes: three, six, nine, twelve, fifteen. Five times three is fifteen.', visual: function () { return B('3, 6, 9, 12, 15'); } },
          { say: 'An array has equal rows. Three rows of six is three times six, eighteen.', visual: function () { return arrayPic(3, 6, '🌷'); } }
        ], practice: ['mul3', 'arrayEq', 'commute'], today: ['mul3', 'arrayEq', 'mul3', 'commute', 'mulWord'], review: ['mul25', 'subZeros'],
        explain: { q: 'An array has 3 rows of 7. What is the product?', options: ['21', '10', '37'], answer: 0 },
        worldview: 'Father, Son, and Holy Spirit: our God is three in one.' }),
      Q('M6-4', 4, 50, 'Multiplying by 4', 'lesson', { mastered: ['Multiply by 4', 'Find a missing factor'], pre: ['mul4', 'missingFactorN', 'arrayEq'],
        objectives: ['Solve a multiplication equation with 4 as a factor', 'Represent related multiplication facts by using arrays', 'Complete a missing-factor equation containing a variable', 'Explain how multiplication patterns show the world is designed (BWS)'],
        slides: [
          { say: 'Four is double two! Four times six: two times six is twelve, double it, twenty-four.', visual: function () { return B('4 × 6 = 24'); } },
          { say: 'A missing factor: n times four equals twenty. Count by fours to twenty: five times. So n is five.', visual: function () { return B('n × 4 = 20 → n = 5'); } },
          { say: 'Four seasons, four directions, four legs on a horse. Patterns in creation show a wise Designer!', visual: function () { return '<span style="font-size:3rem">🌸☀️🍂❄️</span>'; } }
        ], practice: ['mul4', 'missingFactorN', 'arrayEq'], today: ['mul4', 'missingFactorN', 'mul4', 'mul3', 'mulWord'], review: ['commute', 'wordBig'],
        explain: { q: 'How can you find 4 × 7 if you know 2 × 7 = 14?', options: ['Double it: 28.', 'Add 4: 18.', 'Halve it: 7.'], answer: 0 },
        worldview: 'Patterns in creation show that the world was designed by a wise God.' }),
      Q('M6-5', 5, 52, 'Zero and One', 'lesson', { mastered: ['Use the Zero and Identity Properties', 'Solve multiplication word problems'], pre: ['zeroOne', 'mulWord', 'mul1to5'],
        objectives: ['Solve using the Identity Property of Multiplication', 'Solve using the Zero Property of Multiplication', 'Solve a multiplication word problem by using the Problem-Solving Plan'],
        slides: [
          { say: 'One times any number is that number. One basket of seven apples is seven apples.', visual: function () { return B('1 × 7 = 7'); } },
          { say: 'Zero times any number is zero. Zero baskets have no apples at all!', visual: function () { return B('0 × 7 = 0'); } }
        ], practice: ['zeroOne', 'mulWord', 'mul1to5'], today: ['zeroOne', 'mul1to5', 'mulWord', 'zeroOne', 'mul1to5'], review: ['mul4', 'add3big'],
        explain: { q: 'What is 0 × 9?', options: ['0', '9', '1'], answer: 0 },
        worldview: 'Without God we can do nothing, but with Him our small gifts multiply.' }),
      Q('M6-6', 6, 53, 'Times Town Review', 'review', { mastered: ['Remember everything from Times Town', 'Build the memory verse, Psalm 19:1'], objectives: ['Apply skills presented in Chapter 6 to prepare for the test'], mix: m6mix,
        worldview: 'The heavens declare the glory of God, and the firmament shows His handiwork.' }),
      Q('M6-7', 7, 54, 'Lighthouse Challenge', 'boss', { mastered: ['Show what you know about multiplication to 5', 'Relight the Times Town lighthouse!'], objectives: ['Apply skills presented in Chapter 6 by taking the test'], mix: m6mix,
        worldview: 'The light shines over Times Town! God\'s design is everywhere.' })
    ],
    [{ id: 'M6-m1', icon: 'star', title: 'Array Hunt', shells: 20, text: 'Find 3 arrays at home (egg carton, muffin pan, window panes). Write the multiplication fact for each.' },
     { id: 'M6-m2', icon: 'heart', title: 'Garden Rows', shells: 20, text: 'Plant seeds (or draw a garden) in rows. How many rows? How many in each? Multiply to find the total.' }], ['add', 'mul']);

  /* --- M7 --- */
  var m7mix = ['repeatedSub', 'divParts', 'div2f', 'div5f', 'div3f', 'div4f', 'divRelated', 'div0', 'shareEach', 'divWordF', 'checkDiv'];
  isl('M7', 'Divide Dock', 7, '55–63', K('Hermano Lucas', 'lucas', 'keeperM', '¡Hola, capitán! ¡Vamos a servir!', 'OH-lah, kah-pee-TAHN! BAH-mohs ah sehr-VEER!', 'Hello, captain! Let\'s serve! I am Hermano Lucas. I run the mission boat at Divide Dock. We divide food, books, and blankets into equal packs, so we can serve many people well.'),
    { ref: '1 Peter 4:10', version: 'KJV', text: 'As every man hath received the gift, even so minister the same one to another, as good stewards of the manifold grace of God.' },
    { title: 'Groups of Fifty', ref: 'Luke 9:14 (ESV)', panels: [
      { say: 'Here is a true story from the Bible. A huge crowd followed Jesus. Evening came, and the people were hungry.' },
      { say: 'Jesus told His disciples how to serve such a big crowd.', quote: '"For there were about five thousand men. And he said to his disciples, Have them sit down in groups of about fifty each."' },
      { say: 'Dividing the crowd into equal groups helped the disciples serve everyone. Jesus fed them all with five loaves and two fish!' }],
      question: { prompt: 'How did the disciples seat the crowd?', choices: ['In groups of about fifty', 'All in one line', 'One at a time'], answer: 'In groups of about fifty', right: 'Yes! Equal groups helped them serve everyone.', after: 'Now let\'s help Hermano Lucas pack the mission boat!', wrong: 'Listen again: have them sit down in groups of about fifty each.' } },
    [
      Q('M7-1', 1, 55, 'Repeated Subtraction', 'lesson', { mastered: ['Divide into equal sets', 'Relate division to repeated subtraction'], pre: ['repeatedSub', 'shareEach', 'repeatedSub'],
        objectives: ['Model multiplication and its relationship to addition', 'Divide a set of objects into equal sets', 'Relate division to repeated subtraction', 'Explain how division helps people work efficiently (BWS)'],
        slides: [
          { say: 'Welcome to Divide Dock! Twelve blankets, three in each pack. Take away three, again and again: twelve, nine, six, three, zero.', visual: function () { return Art.keeper('lucas', 110) + B('12 − 3 − 3 − 3 − 3 = 0'); } },
          { say: 'We took away three four times. Twelve divided by three equals four packs!', visual: function () { return groupsPic(4, 3, ['🧺', 'packs']) + B('12 ÷ 3 = 4'); } },
          { say: 'Division helps us work fast and fair, so we can serve more people.', visual: function () { return '<span style="font-size:3rem">📦📦📦📦 ❤️</span>'; } }
        ], practice: ['repeatedSub', 'shareEach', 'repeatedSub'], today: ['repeatedSub', 'shareEach', 'repeatedSub', 'divWordF', 'repeatedSub'], review: ['mul1to5', 'add4R'],
        explain: { q: 'How is division like subtraction?', options: ['It subtracts the same number again and again.', 'It adds numbers together.', 'It is not like subtraction.'], answer: 0 },
        worldview: 'Equal groups helped the disciples serve a crowd. Division helps us serve too.' }),
      Q('M7-2', 2, 56, 'Dividing by 2 and 5', 'lesson', { mastered: ['Name dividend, divisor, quotient', 'Divide by 2 and 5'], pre: ['divParts', 'div2f', 'div5f'],
        objectives: ['Identify the dividend, divisor, and quotient', 'Divide into sets of 2 or 5 by skip counting', 'Complete a missing-factor equation to find a quotient', 'Solve a division word problem'],
        slides: [
          { say: 'Ten divided by two equals five. Ten is the dividend. Two is the divisor. Five is the quotient, the answer.', visual: function () { return B('10 ÷ 2 = 5') + '<div>dividend ÷ divisor = quotient</div>'; } },
          { say: 'Divide by five: count by fives. Twenty divided by five: five, ten, fifteen, twenty. Four!', visual: function () { return B('20 ÷ 5 = 4'); } }
        ], practice: ['divParts', 'div2f', 'div5f'], today: ['divParts', 'div2f', 'div5f', 'divWordF', 'div5f'], review: ['repeatedSub', 'mul25'],
        explain: { q: 'In 15 ÷ 5 = 3, which number is the quotient?', options: ['3', '5', '15'], answer: 0 },
        worldview: 'God gives each of us gifts to share with others.' }),
      Q('M7-3', 3, 58, 'Dividing by 3 and 4', 'lesson', { mastered: ['Divide by 3 and 4', 'Write related facts'], pre: ['div3f', 'div4f', 'divRelated'],
        objectives: ['Divide into sets of 3 or 4', 'Complete a division equation using the division sign and a division frame', 'Write related division and multiplication equations for a picture', 'Solve a word problem'],
        slides: [
          { say: 'Eighteen divided by three: think, three times what is eighteen? Six!', visual: function () { return arrayPic(6, 3) + B('18 ÷ 3 = 6'); } },
          { say: 'We can also write division in a division frame. Four, then the frame, then twenty-eight inside. Twenty-eight divided by four is seven.', visual: function () { return B('4 ⟌ 28 = 7'); } }
        ], practice: ['div3f', 'div4f', 'divRelated'], today: ['div3f', 'div4f', 'divRelated', 'div3f', 'div4f'], review: ['div2f', 'mul3'],
        explain: { q: 'How can multiplication help you find 24 ÷ 4?', options: ['Think: 4 × 6 = 24, so the answer is 6.', 'Add 24 + 4.', 'Subtract 4 once.'], answer: 0 },
        worldview: 'Fact families remind us that God made math to fit together.' }),
      Q('M7-4', 4, 60, 'Dividing by 1; Zero', 'lesson', { mastered: ['Divide by 1 and with 0', 'Check division with multiplication', 'Find how many in each group'], pre: ['div0', 'checkDiv', 'shareEach'],
        objectives: ['Divide a set of objects into sets of 1', 'Check a division fact with multiplication', 'Complete a division fact with 0 as the dividend', 'Divide to find the number in each set', 'Explain why people should love others with their use of division (BWS)'],
        slides: [
          { say: 'Any number divided by one is itself. Seven divided by one is seven.', visual: function () { return B('7 ÷ 1 = 7'); } },
          { say: 'Zero divided by any number is zero. If there is nothing to share, everyone gets nothing.', visual: function () { return B('0 ÷ 4 = 0'); } },
          { say: 'Share fifteen books with five families. Each family gets three. Check: three times five is fifteen!', visual: function () { return groupsPic(5, 3, ['📘', 'books']) + B('15 ÷ 5 = 3 ✓ 3 × 5 = 15'); } }
        ], practice: ['div0', 'checkDiv', 'shareEach'], today: ['div0', 'checkDiv', 'shareEach', 'div1to5', 'divWordF'], review: ['div3f', 'missingFactorN'],
        explain: { q: 'Why should we share fairly?', options: ['Because we love others as God loves us.', 'So we can keep the most.', 'It does not matter.'], answer: 0 },
        worldview: 'As every one has received a gift, use it to serve one another.' }),
      Q('M7-5', 5, 62, 'Dock Review', 'review', { mastered: ['Remember everything from Divide Dock', 'Build the memory verse, 1 Peter 4:10'], objectives: ['Apply skills presented in Chapter 7 to prepare for the test'], mix: m7mix,
        worldview: 'Be good stewards of God\'s grace. Share your gifts!' }),
      Q('M7-6', 6, 63, 'Lighthouse Challenge', 'boss', { mastered: ['Show what you know about division to 5', 'Relight the Divide Dock lighthouse!'], objectives: ['Apply skills presented in Chapter 7 by taking the test'], mix: m7mix,
        worldview: 'The light shines over Divide Dock, the last light of the Bright Isles! Jesus fed them all.' })
    ],
    [{ id: 'M7-m1', icon: 'heart', title: 'Care Packs', shells: 25, text: 'Make care packs for someone in need (snacks, socks, a note). Divide the items equally. Write the division facts.' },
     { id: 'M7-m2', icon: 'book', title: 'Fact Family Triangles', shells: 15, text: 'Make triangle flash cards with three numbers (like 4, 5, 20). Cover one corner and say the multiplication or division fact.' }], ['mul', 'div']);
})();
