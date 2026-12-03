/* The Bright Isles, islands M3–M4: BJU Press Math 3 (5th ed.), chapters 3 and 4. */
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
  function digs(n) { return String(n).split('').reverse().map(Number); } // ones first
  var V4 = function (a, b, op, ans) { return Models.vertical4(a, b, op, ans); };
  function round(n, to) { return Math.round(n / to) * to; }

  var G = {};
  /* ======================= M3: CARRY COVE (ch. 3: adding and subtracting 2- and 3-digit numbers) ======================= */
  function addPair(rule, three) {
    var a, b, t = 0, ok;
    do {
      a = three ? R(100, 899) : R(10, 89); b = three ? R(10, 999 - a) : R(10, 99 - a);
      var A = digs(a), Bd = digs(b), c1 = (A[0] || 0) + (Bd[0] || 0) >= 10, c2 = (A[1] || 0) + (Bd[1] || 0) + (c1 ? 1 : 0) >= 10;
      ok = rule === 'none' ? !c1 && !c2 : rule === 'one' ? (c1 !== c2) : (c1 || c2);
      if (a + b > (three ? 999 : 99)) ok = false;
    } while (!ok && ++t < 500);
    return [a, b];
  }
  function addGen(skill, rule, tip) {
    return function (level) {
      var p = addPair(rule, level >= 2 || Math.random() < 0.5), a = p[0], b = p[1], s = a + b;
      return done({ skill: skill, type: 'number', answer: s, data: { a: a, b: b }, prompt: 'Add: ' + a + ' + ' + b + ' = ?', say: 'Add. ' + a + ' plus ' + b + '.', visual: V4(a, b, '+'),
        hints: ['Line up the places. Start with the ones.', tip, a + ' + ' + b + ' = ' + s + '.'], explain: a + ' + ' + b + ' = ' + s + '.' }, 'Line up the places and add the ones first.', tip);
    };
  }
  G.add3d = addGen('add3d', 'none', 'No place makes 10 or more, so no renaming.');
  G.add3dR = addGen('add3dR', 'any', 'If a place makes 10 or more, rename 10 as 1 in the next place.');
  G.estSum = function (level) {
    var to = level === 1 ? 10 : P([10, 100]), a = to === 10 ? R(12, 88) : R(110, 480), b = to === 10 ? R(12, 88) : R(110, 480), est = round(a, to) + round(b, to);
    var opts = U.uniq([est, est + to, est - to, a + b === est ? est + 2 * to : est + 2 * to]).slice(0, 3);
    return done({ skill: 'estSum', type: 'choice', data: { a: a, b: b, to: to }, prompt: 'Estimate ' + a + ' + ' + b + ' by rounding each number to the nearest ' + to + '.', say: 'Estimate ' + a + ' plus ' + b + ' by rounding each number to the nearest ' + to + '.', visual: '',
      choices: U.shuffle(opts).map(function (v) { return txt(C(v), v === est ? null : 'estimate'); }), answer: C(est),
      hints: ['Round each number first.', a + ' → ' + round(a, to) + ' and ' + b + ' → ' + round(b, to) + '.', round(a, to) + ' + ' + round(b, to) + ' = ' + est + '.'], explain: round(a, to) + ' + ' + round(b, to) + ' = ' + est + '. The exact sum, ' + (a + b) + ', is close.',
      why: ['Rounded numbers are easy to add in your head.', 'An estimate must be exact.', 'Always round down.'] },
      'Round each number to the nearest ' + to + '.', 'Then add the rounded numbers.');
  };
  G.compare3d = function (level) {
    var a = R(100, 999), b = Math.random() < 0.2 ? a : a + P([-1, 1]) * P([1, 10, 100, 9, 90]); if (b < 100 || b > 999) b = a + 1;
    var r = a > b ? '>' : a < b ? '<' : '=';
    return done({ skill: 'compare3d', type: 'choice', data: { a: a, b: b }, prompt: a + ' ◯ ' + b + '   Which sign?', say: 'Compare ' + a + ' and ' + b + '. Which sign goes in the circle?', visual: '',
      choices: ['>', '<', '='].map(function (o) { return { html: B(o), value: o, err: o === r ? null : 'compare', say: o === '>' ? 'is greater than' : o === '<' ? 'is less than' : 'is equal to' }; }), answer: r,
      hints: ['Compare the hundreds, then the tens, then the ones.', 'Find the first place that is different.', a + ' ' + r + ' ' + b + '.'], explain: a + ' ' + r + ' ' + b + '.' },
      'Compare from the biggest place.', 'The first place with different digits decides.');
  };
  G.add3nums = function (level) {
    var a = R(12, 99), b = R(12, 99), c = R(12, 99), s = a + b + c, story = Math.random() < 0.4;
    var t = story ? 'Capitán Nico\'s crew caught ' + a + ' fish on Monday, ' + b + ' on Tuesday, and ' + c + ' on Wednesday. How many fish in all?' : 'Add: ' + a + ' + ' + b + ' + ' + c + ' = ?';
    return done({ skill: 'add3nums', type: 'number', answer: s, data: { a: a, b: b, c: c }, prompt: t, say: story ? t : 'Add. ' + a + ' plus ' + b + ' plus ' + c + '.', visual: '<div class="vprob"><span></span><span>' + a + '</span><span></span><span>' + b + '</span><span class="vop">+</span><span>' + c + '</span><span class="vline"></span><span class="vline">?</span></div>',
      hints: ['Add the ones column first: ' + (a % 10) + ' + ' + (b % 10) + ' + ' + (c % 10) + '.', 'Rename tens if the ones make 10 or more.', 'The sum is ' + s + '.'], explain: a + ' + ' + b + ' + ' + c + ' = ' + s + '.' },
      'Stack all three numbers and add each column, starting with the ones.', 'Carry any extra tens or hundreds to the next column.');
  };
  function subPair(rule) {
    var a, b, t = 0, ok;
    do {
      a = R(120, 999); b = R(10, a - 10);
      var A = digs(a), Bd = digs(b), r1 = (A[0]) < (Bd[0] || 0), r2 = (A[1] - (r1 ? 1 : 0)) < (Bd[1] || 0);
      ok = rule === 'none' ? !r1 && !r2 : rule === 'tens' ? r1 && !r2 : rule === 'hund' ? !r1 && r2 : (r1 || r2);
    } while (!ok && ++t < 500);
    return [a, b];
  }
  function subGen(skill, rule, tip) {
    return function (level) {
      var p = subPair(rule), a = p[0], b = p[1], d = a - b;
      return done({ skill: skill, type: 'number', answer: d, data: { a: a, b: b }, prompt: 'Subtract: ' + a + ' − ' + b + ' = ?', say: 'Subtract. ' + a + ' minus ' + b + '.', visual: V4(a, b, '−'),
        hints: ['Start with the ones.', tip, a + ' − ' + b + ' = ' + d + '.'], explain: a + ' − ' + b + ' = ' + d + '. Check: ' + d + ' + ' + b + ' = ' + a + '.' }, 'Line up the places and subtract the ones first.', tip);
    };
  }
  G.sub3d = subGen('sub3d', 'none', 'Every top digit is big enough: no renaming.');
  G.sub3dT = subGen('sub3dT', 'tens', 'Not enough ones? Rename 1 ten as 10 ones.');
  G.sub3dH = subGen('sub3dH', 'hund', 'Not enough tens? Rename 1 hundred as 10 tens.');
  G.sub3dR = subGen('sub3dR', 'any', 'Rename when the top digit is too small.');
  G.estDiff = function (level) {
    var to = P([10, 100]), a = to === 10 ? R(50, 98) : R(500, 980), b = to === 10 ? R(12, a - 20) : R(110, a - 150), est = round(a, to) - round(b, to);
    var opts = U.uniq([est, est + to, est - to]).filter(function (v) { return v >= 0; });
    while (opts.length < 3) opts.push(est + to * (opts.length + 1));
    return done({ skill: 'estDiff', type: 'choice', data: { a: a, b: b, to: to }, prompt: 'Estimate ' + a + ' − ' + b + ' by rounding to the nearest ' + to + '.', say: 'Estimate ' + a + ' minus ' + b + ' by rounding each number to the nearest ' + to + '.', visual: '',
      choices: U.shuffle(opts).map(function (v) { return txt(C(v), v === est ? null : 'estimate'); }), answer: C(est),
      hints: ['Round each number first.', a + ' → ' + round(a, to) + ', ' + b + ' → ' + round(b, to) + '.', round(a, to) + ' − ' + round(b, to) + ' = ' + est + '.'], explain: round(a, to) + ' − ' + round(b, to) + ' = ' + est + '.' },
      'Round both numbers.', 'Then subtract the rounded numbers.');
  };
  G.checkAdd = function (level) {
    var p = subPair('any'), a = p[0], b = p[1], d = a - b, wrong = Math.random() < 0.4, shown = wrong ? d + P([10, -10, 1, 100]) : d;
    var ok = shown === d;
    return done({ skill: 'checkAdd', type: 'choice', data: { a: a, b: b, shown: shown }, prompt: 'Check by adding: is ' + a + ' − ' + b + ' = ' + shown + ' correct?', say: 'Check by adding. Is ' + a + ' minus ' + b + ' equals ' + shown + ' correct?', visual: V4(shown, b, '+'),
      choices: [txt('Yes, it checks', ok ? null : 'check', 'Yes, it checks.'), txt('No, it does not check', ok ? 'check' : null, 'No, it does not check.')], answer: ok ? 'Yes, it checks' : 'No, it does not check',
      hints: ['Add the answer and the number subtracted.', shown + ' + ' + b + ' = ' + (shown + b) + '.', (shown + b === a ? 'That is ' + a + ', so it checks.' : 'That is not ' + a + ', so it does not check.')], explain: shown + ' + ' + b + ' = ' + (shown + b) + '. ' + (ok ? 'It matches ' + a + '.' : 'It should be ' + a + ', so the right answer is ' + d + '.'),
      why: ['If answer + number taken away = the top number, it is right.', 'If the answer looks big, it is right.', 'You check subtraction by subtracting again.'] },
      'To check subtraction, add the answer to the number you subtracted.', 'If the sum is the starting number, the answer is right.');
  };
  var WS = [
    function (a, b) { return { t: 'The cove market sold ' + a + ' fish on Saturday and ' + b + ' fish on Monday. How many fish were sold in all?', ans: a + b, op: '+' }; },
    function (a, b) { return { t: 'The church needs ' + a + ' cans for the food pantry. They have ' + b + ' cans. How many more cans do they need?', ans: a - b, op: '−' }; },
    function (a, b) { return { t: 'Señora Elena had ' + a + ' shells. She gave ' + b + ' shells to children at the hospital. How many shells does she have left?', ans: a - b, op: '−' }; },
    function (a, b) { return { t: 'A ship sailed ' + a + ' miles one week and ' + b + ' miles the next week. How many miles did it sail in all?', ans: a + b, op: '+' }; }
  ];
  G.word3d = function (level) {
    var a = R(250, 900), b = R(100, a - 50), w = P(WS)(a, b);
    return done({ skill: 'word3d', type: 'number', answer: w.ans, data: { a: a, b: b, op: w.op }, prompt: w.t, say: w.t, visual: level === 3 ? '' : V4(a, b, w.op),
      hints: [w.op === '+' ? '"In all" means add.' : '"How many more" or "left" means subtract.', 'Write it: ' + a + ' ' + w.op + ' ' + b + '.', 'The answer is ' + w.ans + '.'], explain: a + ' ' + w.op + ' ' + b + ' = ' + w.ans + '.' },
      'Decide: are you joining or taking away?', 'Then line up the numbers and solve.');
  };
  G.multiStep = function (level) {
    var a = R(100, 300), b = R(50, 200), c = R(20, Math.min(a + b - 10, 150)), ans = a + b - c;
    var t = 'Señora Elena had ' + a + ' crackers and baked ' + b + ' more. She gave ' + c + ' to the neighbors. How many crackers does she have now?';
    return done({ skill: 'multiStep', type: 'number', answer: ans, data: { a: a, b: b, c: c }, prompt: t, say: t, visual: '',
      hints: ['This story has two steps.', 'First add: ' + a + ' + ' + b + ' = ' + (a + b) + '.', 'Then subtract: ' + (a + b) + ' − ' + c + ' = ' + ans + '.'], explain: a + ' + ' + b + ' = ' + (a + b) + ', then ' + (a + b) + ' − ' + c + ' = ' + ans + '.' },
      'Two-step stories need two equations.', 'First add what she had and what she baked. Then subtract what she gave away.');
  };
  G.order3d = function (level) {
    var base = R(150, 850), nums = U.uniq([base, base + R(1, 9) * 10, base - R(1, 9), base + 100 > 999 ? base - 100 : base + 100]).slice(0, 4), sorted = nums.slice().sort(function (x, y) { return x - y; }), want = P(['least', 'greatest']), ans = want === 'least' ? sorted[0] : sorted[3];
    return done({ skill: 'order3d', type: 'choice', data: { nums: nums }, prompt: 'Which number is the ' + want.toUpperCase() + '?', say: 'Which number is the ' + want + '?', visual: '',
      choices: U.shuffle(nums).map(function (v) { return txt(String(v), v === ans ? null : 'ordering'); }), answer: String(ans),
      hints: ['Compare the hundreds first.', 'From least to greatest: ' + sorted.join(', ') + '.', 'The ' + want + ' is ' + ans + '.'], explain: 'From least to greatest: ' + sorted.join(', ') + '.' },
      'Compare the hundreds, then the tens, then the ones.', 'Put them in order to find the ' + want + '.');
  };

  /* ======================= M4: CHART ROCK (ch. 4: data) ======================= */
  var CATS = [['🐟', 'Fish'], ['🦀', 'Crabs'], ['🐚', 'Shells'], ['⭐', 'Starfish'], ['🐢', 'Turtles']];
  function data4(maxv, step) { var c = U.shuffle(CATS).slice(0, 4); return c.map(function (x) { return { k: x, v: R(1, maxv / step) * step }; }); }
  function uniqMax(d) { var m = Math.max.apply(null, d.map(function (x) { return x.v; })); return d.filter(function (x) { return x.v === m; }).length === 1; }
  function uniqMin(d) { var m = Math.min.apply(null, d.map(function (x) { return x.v; })); return d.filter(function (x) { return x.v === m; }).length === 1; }
  function goodData(maxv, step) { var d, t = 0; do { d = data4(maxv, step); } while ((!uniqMax(d) || !uniqMin(d)) && ++t < 50); return d; }
  function table(d, head) {
    return '<table class="grid" style="margin:6px auto;font-size:1.15rem"><tr><th>' + (head || 'Sea creature') + '</th><th>How many</th></tr>' + d.map(function (x) { return '<tr><td>' + x.k[0] + ' ' + x.k[1] + '</td><td style="text-align:center;font-weight:800">' + x.v + '</td></tr>'; }).join('') + '</table>';
  }
  function smallTally(n) { return Models.tally(n).replace(/width="[\d.]+" height="112"/, 'width="' + (Math.ceil(n / 5) * 70 + 10) * 0.45 + '" height="36"'); }
  function tallyT(d) { return '<table class="grid" style="margin:6px auto"><tr><th>Creature</th><th>Tally</th></tr>' + d.map(function (x) { return '<tr><td>' + x.k[0] + ' ' + x.k[1] + '</td><td>' + smallTally(x.v) + '</td></tr>'; }).join('') + '</table>'; }
  function picto(d, per) {
    return '<table class="grid" style="margin:6px auto"><tr><th colspan="2">Creatures seen (each 🔵 = ' + per + ')</th></tr>' + d.map(function (x) {
      var full = Math.floor(x.v / per), half = x.v % per;
      return '<tr><td>' + x.k[0] + ' ' + x.k[1] + '</td><td style="font-size:1.4rem;letter-spacing:2px">' + new Array(full + 1).join('🔵') + (half ? '<span style="display:inline-block;width:.55em;overflow:hidden;vertical-align:bottom">🔵</span>' : '') + '</td></tr>'; }).join('') + '</table>';
  }
  function barG(d, step, max) {
    var W = 420, H = 230, L = 46, bw = 60, gap = 30, top = 14, h = H - 54, y = function (v) { return top + h - v / max * h; };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" style="max-width:100%;height:auto" aria-hidden="true">';
    for (var v = 0; v <= max; v += step) s += '<path d="M' + L + ' ' + y(v) + ' H' + (W - 10) + '" stroke="#dde3ea" stroke-width="1.5"/><text x="' + (L - 8) + '" y="' + (y(v) + 5) + '" text-anchor="end" font-size="13">' + v + '</text>';
    d.forEach(function (x, i) { var bx = L + 20 + i * (bw + gap); s += '<rect x="' + bx + '" y="' + y(x.v) + '" width="' + bw + '" height="' + (top + h - y(x.v)) + '" fill="' + ['#3b8fd9', '#e5533d', '#ffb020', '#36b37e'][i] + '" stroke="#2b2a3a" stroke-width="2"/><text x="' + (bx + bw / 2) + '" y="' + (H - 18) + '" text-anchor="middle" font-size="20">' + x.k[0] + '</text><text x="' + (bx + bw / 2) + '" y="' + (H - 2) + '" text-anchor="middle" font-size="11">' + x.k[1] + '</text>'; });
    return s + '<path d="M' + L + ' ' + top + ' V' + (top + h) + ' H' + (W - 10) + '" stroke="#2b2a3a" stroke-width="2.5" fill="none"/></svg>';
  }
  function linePlot(vals, lo, hi, label) {
    var W = 420, u = (W - 60) / (hi - lo), s = '<svg viewBox="0 0 ' + W + ' 190" width="' + W + '" style="max-width:100%;height:auto" aria-hidden="true"><path d="M20 150 H' + (W - 20) + '" stroke="#2b2a3a" stroke-width="2.5"/>';
    for (var v = lo; v <= hi; v++) { var x = 30 + (v - lo) * u, n = vals.filter(function (z) { return z === v; }).length; s += '<path d="M' + x + ' 144 v12" stroke="#2b2a3a" stroke-width="2"/><text x="' + x + '" y="174" text-anchor="middle" font-size="15" font-weight="700">' + v + '</text>'; for (var k = 0; k < n; k++) s += '<text x="' + x + '" y="' + (136 - k * 20) + '" text-anchor="middle" font-size="20" font-weight="800" fill="#e5533d">✕</text>'; }
    return s + '<text x="' + (W / 2) + '" y="188" text-anchor="middle" font-size="12">' + label + '</text></svg>';
  }
  function pie(d) {
    var tot = d.reduce(function (a, x) { return a + x.v; }, 0), a0 = -Math.PI / 2, s = '<svg viewBox="0 0 200 200" width="190" height="190" aria-hidden="true">', cols = ['#3b8fd9', '#e5533d', '#ffb020', '#36b37e'];
    d.forEach(function (x, i) { var a1 = a0 + x.v / tot * 2 * Math.PI, big = a1 - a0 > Math.PI ? 1 : 0; s += '<path d="M100 100 L' + (100 + 90 * Math.cos(a0)) + ' ' + (100 + 90 * Math.sin(a0)) + ' A90 90 0 ' + big + ' 1 ' + (100 + 90 * Math.cos(a1)) + ' ' + (100 + 90 * Math.sin(a1)) + 'Z" fill="' + cols[i] + '" stroke="#2b2a3a" stroke-width="2.5"/>'; var am = (a0 + a1) / 2; s += '<text x="' + (100 + 55 * Math.cos(am)) + '" y="' + (106 + 55 * Math.sin(am)) + '" text-anchor="middle" font-size="22">' + x.k[0] + '</text>'; a0 = a1; });
    return '<div class="row" style="justify-content:center;gap:14px">' + s + '</svg><div>' + d.map(function (x, i) { return '<div><span style="display:inline-block;width:14px;height:14px;background:' + cols[i] + ';border:2px solid #2b2a3a"></span> ' + x.k[1] + '</div>'; }).join('') + '</div></div>';
  }
  function askData(d, visual, skill, kindWord, level) {
    var q = P(level === 1 ? ['most', 'least', 'howMany'] : ['most', 'least', 'howMany', 'more', 'total']);
    var mx = d.reduce(function (a, x) { return x.v > a.v ? x : a; }), mn = d.reduce(function (a, x) { return x.v < a.v ? x : a; }), pick = P(d), other = P(d.filter(function (x) { return x !== pick; }));
    if (q === 'most' || q === 'least') { var ans = q === 'most' ? mx : mn;
      return done({ skill: skill, type: 'choice', data: { q: q }, prompt: 'Look at the ' + kindWord + '. Which was seen the ' + q.toUpperCase() + '?', say: 'Look at the ' + kindWord + '. Which was seen the ' + q + '?', visual: visual,
        choices: d.map(function (x) { return txt(x.k[0] + ' ' + x.k[1], x === ans ? null : 'read-data', x.k[1]); }), answer: ans.k[0] + ' ' + ans.k[1],
        hints: ['Compare the amounts.', 'The ' + q + ' has the ' + (q === 'most' ? 'biggest' : 'smallest') + ' number.', ans.k[1] + ': ' + ans.v + '.'], explain: ans.k[1] + ' were seen the ' + q + ' (' + ans.v + ').' }, 'Read the ' + kindWord + ' carefully.', 'Find the ' + (q === 'most' ? 'biggest' : 'smallest') + ' amount.'); }
    var val = q === 'howMany' ? pick.v : q === 'more' ? Math.abs(pick.v - other.v) : d.reduce(function (a, x) { return a + x.v; }, 0);
    var big = pick.v >= other.v ? pick : other, small = big === pick ? other : pick;
    var t = q === 'howMany' ? 'How many ' + pick.k[1].toLowerCase() + ' were seen?' : q === 'more' ? 'How many more ' + big.k[1].toLowerCase() + ' than ' + small.k[1].toLowerCase() + ' were seen?' : 'How many creatures were seen in all?';
    if (q === 'more') val = big.v - small.v;
    return done({ skill: skill, type: 'number', answer: val, data: { q: q }, prompt: 'Look at the ' + kindWord + '. ' + t, say: 'Look at the ' + kindWord + '. ' + t, visual: visual,
      hints: [q === 'howMany' ? 'Find the ' + pick.k[1].toLowerCase() + ' row.' : q === 'more' ? 'Subtract: ' + big.v + ' − ' + small.v + '.' : 'Add all the amounts.', q === 'total' ? d.map(function (x) { return x.v; }).join(' + ') + '.' : 'Read the amount carefully.', 'The answer is ' + val + '.'], explain: 'The answer is ' + val + '.' },
      'Read the ' + kindWord + ' carefully.', q === 'more' ? 'Find both amounts and subtract.' : q === 'total' ? 'Add all the amounts.' : 'Find the right row and read the number.');
  }
  G.tableRead = function (level) { var d = goodData(20, 1); return askData(d, table(d), 'tableRead', 'data table', level); };
  G.tablePattern = function (level) {
    var per = P([2, 3, 4, 5]), thing = P([['boats', 'oars'], ['crabs', 'claws (2 each)'], ['tricycles', 'wheels']]), n = R(4, 6);
    if (thing[0] === 'crabs') per = 2; if (thing[0] === 'tricycles') per = 3;
    var rows = []; for (var i = 1; i <= n; i++) rows.push(i);
    var miss = n, ans = miss * per;
    var tb = '<table class="grid" style="margin:6px auto;font-size:1.15rem"><tr><th>' + thing[0] + '</th>' + rows.map(function (r) { return '<td>' + r + '</td>'; }).join('') + '</tr><tr><th>' + thing[1] + '</th>' + rows.map(function (r) { return '<td style="font-weight:800">' + (r === miss ? '?' : r * per) + '</td>'; }).join('') + '</tr></table>';
    return done({ skill: 'tablePattern', type: 'number', answer: ans, data: { per: per, n: n }, prompt: 'Find the pattern. What number goes in the empty box?', say: 'Look at the table. Find the pattern. What number goes in the empty box?', visual: tb,
      hints: ['How much does the bottom row grow each time?', 'It grows by ' + per + ' each time.', (miss - 1) * per + ' + ' + per + ' = ' + ans + '.'], explain: 'Each step adds ' + per + ', so the missing number is ' + ans + '.' },
      'A data table can show a pattern.', 'See how much the bottom row grows each time.');
  };
  G.tallyRead = function (level) { var d = goodData(12, 1); return askData(d, tallyT(d), 'tallyRead', 'tally chart', level); };
  G.pictoRead = function (level) { var per = P([2, 2, 5]), d = goodData(per * 6, per); if (per === 2 && level >= 2) d.forEach(function (x) { if (Math.random() < 0.4) x.v -= 1; if (x.v < 1) x.v = 1; }); return askData(d, picto(d, per), 'pictoRead', 'pictograph', level); };
  G.barRead = function (level) { var step = P([1, 2, 5]), d = goodData(step * 10, step); return askData(d, barG(d, step, step * 10), 'barRead', 'bar graph', level); };
  G.linePlotRead = function (level) {
    var lo = R(1, 4), hi = lo + 5, vals = []; for (var i = 0; i < R(8, 12); i++) vals.push(R(lo, hi));
    var counts = {}; vals.forEach(function (v) { counts[v] = (counts[v] || 0) + 1; });
    var kind = P(['most', 'count', 'total']), mx = 0, mode = lo; Object.keys(counts).forEach(function (k) { if (counts[k] > mx) { mx = counts[k]; mode = +k; } });
    var tie = Object.keys(counts).filter(function (k) { return counts[k] === mx; }).length > 1; if (kind === 'most' && tie) kind = 'count';
    var pickV = P(vals), lbl = 'Inches of rain each week';
    if (kind === 'most') return done({ skill: 'linePlotRead', type: 'number', answer: mode, data: { vals: vals }, prompt: 'Look at the line plot. Which amount happened the MOST times?', say: 'Look at the line plot. Which number has the most X marks?', visual: linePlot(vals, lo, hi, lbl),
      hints: ['Each X is one week.', 'Find the tallest stack of X marks.', 'It is ' + mode + '.'], explain: mode + ' has the most X marks (' + mx + ').' }, 'Each X stands for one week.', 'Find the tallest stack.');
    if (kind === 'count') return done({ skill: 'linePlotRead', type: 'number', answer: counts[pickV], data: { vals: vals }, prompt: 'Look at the line plot. How many weeks had ' + pickV + ' inches of rain?', say: 'Look at the line plot. How many weeks had ' + pickV + ' inches of rain?', visual: linePlot(vals, lo, hi, lbl),
      hints: ['Find ' + pickV + ' on the line.', 'Count the X marks above it.', 'There are ' + counts[pickV] + '.'], explain: 'There are ' + counts[pickV] + ' X marks above ' + pickV + '.' }, 'Find the number on the line.', 'Count the X marks above it.');
    return done({ skill: 'linePlotRead', type: 'number', answer: vals.length, data: { vals: vals }, prompt: 'Look at the line plot. How many weeks are shown in all?', say: 'Look at the line plot. How many weeks are shown in all?', visual: linePlot(vals, lo, hi, lbl),
      hints: ['Each X is one week.', 'Count every X.', 'There are ' + vals.length + '.'], explain: 'There are ' + vals.length + ' X marks, so ' + vals.length + ' weeks.' }, 'Each X is one week.', 'Count all the X marks.');
  };
  G.circleRead = function (level) {
    var d = goodData(8, 1);
    var mx = d.reduce(function (a, x) { return x.v > a.v ? x : a; }), mn = d.reduce(function (a, x) { return x.v < a.v ? x : a; }), q = P(['most', 'least']), ans = q === 'most' ? mx : mn;
    return done({ skill: 'circleRead', type: 'choice', data: { q: q }, prompt: 'Look at the circle graph. Which creature was seen the ' + q.toUpperCase() + '?', say: 'Look at the circle graph. Which creature was seen the ' + q + '?', visual: pie(d),
      choices: d.map(function (x) { return txt(x.k[0] + ' ' + x.k[1], x === ans ? null : 'read-data', x.k[1]); }), answer: ans.k[0] + ' ' + ans.k[1],
      hints: ['A circle graph shows parts of a whole.', 'The ' + (q === 'most' ? 'biggest' : 'smallest') + ' slice is the ' + q + '.', ans.k[1] + '.'], explain: ans.k[1] + ' has the ' + (q === 'most' ? 'biggest' : 'smallest') + ' slice.' },
      'A circle graph shows how a whole is split up.', 'The biggest slice is the most; the smallest slice is the least.');
  };
  G.whichGraph = function (level) {
    var c = P([['Show how many of each kind of fish were caught.', 'Bar graph'], ['Show how one whole pizza was shared among friends.', 'Circle graph'], ['Show where the treasure is with ordered pairs.', 'Coordinate graph'], ['Show how many weeks had 1, 2, 3, or 4 inches of rain, with an X for each week.', 'Line plot']]);
    return done({ skill: 'whichGraph', type: 'choice', data: { c: c[1] }, prompt: 'Which graph is best? ' + c[0], say: 'Which graph is best? ' + c[0], visual: '',
      choices: ['Bar graph', 'Circle graph', 'Coordinate graph', 'Line plot'].map(function (o) { return txt(o, o === c[1] ? null : 'graph-choice'); }), answer: c[1],
      hints: ['Bar graphs compare groups. Circle graphs show parts of a whole.', 'Line plots use X marks on a number line. Coordinate graphs show locations.', 'Use a ' + c[1].toLowerCase() + '.'], explain: 'A ' + c[1].toLowerCase() + ' is best for this.' },
      'Different graphs show data in different ways.', 'Think about what you want to show.');
  };
  G.coordPlot = function (level) {
    var x = R(0, 6), y = R(0, 6), pts = [[x, y]];
    while (pts.length < 3) { var p = [R(0, 6), R(0, 6)]; if (!pts.some(function (q) { return q[0] === p[0] && q[1] === p[1]; })) pts.push(p); }
    var marks = ['🐢', '⭐', '🐚'], i = R(0, 2), right = '(' + pts[i][0] + ', ' + pts[i][1] + ')', sw = '(' + pts[i][1] + ', ' + pts[i][0] + ')';
    var opts = U.uniq([right, sw, '(' + pts[(i + 1) % 3][0] + ', ' + pts[(i + 1) % 3][1] + ')', '(' + pts[(i + 2) % 3][0] + ', ' + pts[(i + 2) % 3][1] + ')', '(' + (pts[i][0] + 1) + ', ' + pts[i][1] + ')', '(' + pts[i][0] + ', ' + (pts[i][1] + 1) + ')']).slice(0, 3);
    var W = 300, c = 40, s = '<svg viewBox="0 0 ' + W + ' ' + W + '" width="280" aria-hidden="true">';
    for (var k = 0; k <= 6; k++) s += '<path d="M' + (30 + k * c) + ' 10 V' + (30 + 6 * c - 20 + 20) + ' M30 ' + (10 + k * c) + ' H' + (30 + 6 * c) + '" stroke="#dde3ea"/><text x="' + (30 + k * c) + '" y="' + (W - 2) + '" text-anchor="middle" font-size="13" fill="#e5533d">' + k + '</text><text x="16" y="' + (10 + (6 - k) * c + 5) + '" text-anchor="middle" font-size="13" fill="#3b6bd9">' + k + '</text>';
    s += '<path d="M30 10 V' + (10 + 6 * c) + ' H' + (30 + 6 * c) + '" stroke="#2b2a3a" stroke-width="2.5" fill="none"/>';
    pts.forEach(function (p, j) { s += '<text x="' + (30 + p[0] * c) + '" y="' + (10 + (6 - p[1]) * c + 8) + '" text-anchor="middle" font-size="24">' + marks[j] + '</text>'; });
    s += '</svg>';
    return done({ skill: 'coordPlot', type: 'choice', data: { p: pts[i] }, prompt: 'What is the ordered pair for the ' + marks[i] + '?', say: 'What is the ordered pair for the ' + ['turtle', 'star', 'shell'][i] + '?', visual: s,
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === right ? null : 'ordered-pair', o.replace(/[()]/g, '').replace(',', ' comma')); }), answer: right,
      hints: ['Go ACROSS first, then UP.', 'Across ' + pts[i][0] + ', up ' + pts[i][1] + '.', right + '.'], explain: 'Across ' + pts[i][0] + ' and up ' + pts[i][1] + ': ' + right + '.' },
      'An ordered pair tells across first, then up.', 'Count across to the ' + ['turtle', 'star', 'shell'][i] + ', then count up.');
  };

  /* spiral review */
  var M1 = CONTENT.islands.M1.generators;
  ['addFact', 'subFact', 'make10', 'missingAddend', 'factFamily', 'forms3', 'moreLess', 'digitVal', 'round', 'compareBig', 'orderNums', 'formsBig', 'mulFact', 'div23', 'div45'].forEach(function (k) { G[k] = M1[k]; });

  Help.extend({
    m3add3: { title: 'Adding with renaming', steps: [
      ['Line up the places. Add the ones: 8 + 5 = 13. Write 3, rename 10 ones as 1 ten.', function () { return Models.vertical4(358, 245, '+'); }],
      ['Add the tens with the renamed ten, then the hundreds: 358 + 245 = 603.', function () { return Models.vertical4(358, 245, '+', 603); }]] },
    m3sub3: { title: 'Subtracting with renaming', steps: [
      ['Not enough ones? Rename 1 ten as 10 ones.', function () { return Models.vertical4(452, 127, '−'); }],
      ['Subtract each place. Check by adding: 325 + 127 = 452.', function () { return Models.vertical4(452, 127, '−', 325); }]] },
    m3est: { title: 'Estimating', steps: [['Round each number, then add or subtract: 48 + 31 → 50 + 30 = 80.', function () { return B('48 + 31 ≈ 80'); }]] },
    m3data: { title: 'Reading data', steps: [
      ['Tables, tally charts, pictographs, bar graphs and line plots all show data.', function () { return barG([{ k: CATS[0], v: 6 }, { k: CATS[1], v: 3 }, { k: CATS[2], v: 8 }, { k: CATS[3], v: 4 }], 1, 10); }],
      ['Read the key or scale first. In a pictograph, one picture may stand for 2 or 5!', function () { return picto([{ k: CATS[0], v: 6 }, { k: CATS[1], v: 3 }], 2); }]] }
  }, { add3d: 'm3add3', add3dR: 'm3add3', add3nums: 'm3add3', compare3d: 'm3add3', order3d: 'm3add3', estSum: 'm3est', estDiff: 'm3est', sub3d: 'm3sub3', sub3dT: 'm3sub3', sub3dH: 'm3sub3', sub3dR: 'm3sub3', checkAdd: 'm3sub3', word3d: 'm3sub3', multiStep: 'm3sub3',
    tableRead: 'm3data', tablePattern: 'm3data', tallyRead: 'm3data', pictoRead: 'm3data', barRead: 'm3data', linePlotRead: 'm3data', circleRead: 'm3data', whichGraph: 'm3data', coordPlot: 'm3data' });

  var SK = Object.assign({}, CONTENT.islands.M1.skillNames, { add3d: 'Adding 2- and 3-digit numbers', add3dR: 'Adding with renaming', estSum: 'Estimating sums', compare3d: 'Comparing 3-digit numbers', add3nums: 'Adding 3 numbers',
    sub3d: 'Subtracting 2- and 3-digit numbers', sub3dT: 'Renaming a ten to subtract', sub3dH: 'Renaming a hundred to subtract', sub3dR: 'Subtracting with renaming', estDiff: 'Estimating differences', checkAdd: 'Checking subtraction',
    word3d: 'Word problems', multiStep: 'Two-step word problems', order3d: 'Ordering numbers', tableRead: 'Data tables', tablePattern: 'Table patterns', tallyRead: 'Tally charts', pictoRead: 'Pictographs', barRead: 'Bar graphs',
    linePlotRead: 'Line plots', circleRead: 'Circle graphs', whichGraph: 'Choosing a graph', coordPlot: 'Ordered pairs' });

  CONTENT.islands.M3 = {
    id: 'M3', name: 'Carry Cove', sea: 'bright',
    bju: 'BJU Press Math 3 (5th ed.), Chapter 3: Addition & Subtraction of 2- & 3-Digit Numbers — lessons 16–25',
    keeper: { name: 'Señora Elena', art: 'elena', voice: 'keeperF',
      greet: [{ t: '¡Hola, capitán! ¡Bienvenido al mercado!', lang: 'es' }, 'Hello, captain! Welcome to the market! I am Señora Elena. Ships bring hundreds of things to Carry Cove every day. I add and subtract to make sure every family gets what they need.'],
      greetText: '<b>¡Hola, capitán! ¡Bienvenido al mercado!</b><br><i>(OH-lah, kah-pee-TAHN! byehn-veh-NEE-doh ahl mehr-KAH-doh!)</i><br>Hello, captain! Welcome to the market! I am Señora Elena. Ships bring hundreds of things to Carry Cove every day. I add and subtract to make sure every family gets what they need.' },
    factSets: ['add', 'sub', 'mul'],
    missions: [
      { id: 'M3-m1', icon: 'book', title: 'Grocery Math', shells: 20, text: 'At the store, round two prices to the nearest ten and estimate the total. Then check the real total!' },
      { id: 'M3-m2', icon: 'heart', title: 'Pantry Helper', shells: 20, text: 'Help count cans for a food pantry. How many more do you need to reach 100? Subtract to find out.' },
      { id: 'M3-m3', icon: 'star', title: 'Check It!', shells: 15, text: 'Do 3 subtraction problems, then check each one by adding. Show a parent your checks.' }
    ],
    generators: G, skillNames: SK,
    verse: { ref: 'Galatians 6:10', version: 'KJV', text: 'As we have therefore opportunity, let us do good unto all men, especially unto them who are of the household of faith.' },
    story: {
      title: 'Gideon\'s Small Army', ref: 'Judges 7:3 (ESV)',
      panels: [
        { say: 'Here is a true story from the Bible. Gideon had a big army of thirty-two thousand men. But God said, "You have too many."' },
        { say: 'Gideon told the afraid ones they could go home.', quote: '"Then 22,000 of the people returned, and 10,000 remained."' },
        { say: 'God took the army down again, to only three hundred men! With just three hundred, God won the battle, so everyone knew the victory came from Him.' }
      ],
      question: { prompt: 'How many men stayed after 22,000 went home?', choices: ['10,000', '32,000', '300'], answer: '10,000', right: 'Yes! 32,000 minus 22,000 leaves 10,000.', after: 'Now let\'s help Señora Elena!', wrong: 'Listen again: 22,000 returned, and 10,000 remained.' }
    },
    quests: [
      { id: 'M3-1', num: 1, lesson: 16, title: 'Estimating and Adding', kind: 'lesson', mastered: ['Add without renaming', 'Estimate a sum by rounding'], pre: ['add3d', 'estSum', 'word3d'],
        objectives: ['Add 2- and 3-digit numbers without renaming', 'Estimate a sum by rounding to the nearest ten or hundred', 'Write an equation for a word problem'],
        slides: [
          { say: 'Welcome to Carry Cove! Today the ships brought 243 crates and 135 crates. About how many? Round and add: 240 plus 140 is about 380.', visual: function () { return Art.keeper('elena', 110) + B('243 + 135 ≈ 380'); } },
          { say: 'Now add exactly. Line up the places and start with the ones: 3 plus 5 is 8. Tens: 4 plus 3 is 7. Hundreds: 2 plus 1 is 3.', visual: function () { return V4(243, 135, '+', 378); } },
          { say: 'The exact answer, 378, is close to our estimate. Estimating helps us check that an answer makes sense!', visual: function () { return B('378 ≈ 380 ✓'); } }
        ],
        practice: ['add3d', 'estSum', 'word3d'], today: ['add3d', 'estSum', 'add3d', 'word3d', 'estSum'], review: ['round', 'factFamily'],
        explain: { q: 'Why estimate before adding?', options: ['To see if the exact answer makes sense.', 'Because estimates are always exact.', 'So we never need to add.'], answer: 0 },
        worldview: 'God gave us minds that can plan and check. Wise people think before they act.' },
      { id: 'M3-2', num: 2, lesson: 17, title: 'Renaming to Add', kind: 'lesson', mastered: ['Rename 10 ones as a ten or 10 tens as a hundred', 'Add with renaming'], pre: ['add3dR', 'add3dR', 'add3d'],
        objectives: ['Rename 10 ones as 1 ten or 10 tens as 1 hundred', 'Add 2- and 3-digit numbers with renaming', 'Recall that people are made in the image of God (BWS)'],
        slides: [
          { say: 'Add 358 plus 245. Ones: 8 plus 5 is 13. Write 3 and rename 10 ones as 1 ten.', visual: function () { return V4(358, 245, '+'); } },
          { say: 'Tens: 5 plus 4 plus the 1 renamed ten is 10 tens. Write 0 and rename 10 tens as 1 hundred.', visual: function () { return B('10 tens = 1 hundred'); } },
          { say: 'Hundreds: 3 plus 2 plus 1 is 6. The sum is 603. God made people in His image, able to think and solve problems like this!', visual: function () { return V4(358, 245, '+', 603); } }
        ],
        practice: ['add3dR', 'add3dR', 'add3d'], today: ['add3dR', 'add3dR', 'estSum', 'add3dR', 'word3d'], review: ['digitVal', 'missingAddend'],
        explain: { q: 'The ones add up to 14. What do you do?', options: ['Write 4 and rename 1 ten.', 'Write 14 in the ones place.', 'Write 1 and rename 4 tens.'], answer: 0 },
        worldview: 'People are made in the image of God. Our ability to think and solve problems reflects Him.' },
      { id: 'M3-3', num: 3, lesson: 18, title: 'Comparing and Adding', kind: 'lesson', mastered: ['Compare 3-digit numbers', 'Solve addition word problems'], pre: ['compare3d', 'add3dR', 'word3d'],
        objectives: ['Compare 2- and 3-digit numbers with >, <, or =', 'Add 2- and 3-digit numbers with renaming', 'Solve addition word problems and interpret the solution'],
        slides: [
          { say: 'Compare 482 and 428. The hundreds match. In the tens, 8 is greater than 2. So 482 is greater than 428.', visual: function () { return B('482 > 428'); } },
          { say: 'In a word problem, find what you know, then decide what to do. In all means add.', visual: function () { return B('in all → add'); } }
        ],
        practice: ['compare3d', 'add3dR', 'word3d'], today: ['compare3d', 'add3dR', 'word3d', 'compare3d', 'add3dR'], review: ['estSum', 'subFact'],
        explain: { q: 'Which is greater, 639 or 693?', options: ['693, because 9 tens is more than 3 tens.', '639, because it ends in 9.', 'They are equal.'], answer: 0 },
        worldview: 'God sees each person, big or small. Every number matters, and so does every person.' },
      { id: 'M3-4', num: 4, lesson: 19, title: 'Ordering; Three Addends', kind: 'lesson', mastered: ['Order 3-digit numbers', 'Add three numbers'], pre: ['order3d', 'add3nums', 'add3dR'],
        objectives: ['Order 2- and 3-digit numbers from least to greatest', 'Add 2- and 3-digit numbers with renaming', 'Add with 3 addends', 'Solve a word problem with 3 addends'],
        slides: [
          { say: 'Order 512, 125, and 251 from least to greatest: 125, 251, 512. Compare the hundreds first.', visual: function () { return B('125 < 251 < 512'); } },
          { say: 'Add three numbers: stack them and add each column. 24 plus 35 plus 18 is 77.', visual: function () { return '<div class="vprob"><span></span><span>24</span><span></span><span>35</span><span class="vop">+</span><span>18</span><span class="vline"></span><span class="vline">77</span></div>'; } }
        ],
        practice: ['order3d', 'add3nums', 'add3dR'], today: ['order3d', 'add3nums', 'add3dR', 'add3nums', 'compare3d'], review: ['formsBig', 'mulFact'],
        explain: { q: 'How do you add three 2-digit numbers?', options: ['Stack them and add each column, starting with the ones.', 'Add only the biggest two.', 'Multiply them.'], answer: 0 },
        worldview: 'Order shows God\'s design. He made everything to fit together.' },
      { id: 'M3-5', num: 5, lesson: 20, title: 'Subtracting and Estimating', kind: 'lesson', mastered: ['Subtract without renaming', 'Rename a ten as 10 ones', 'Estimate a difference'], pre: ['sub3d', 'sub3dT', 'estDiff'],
        objectives: ['Subtract 2- and 3-digit numbers without renaming', 'Estimate a difference by rounding', 'Subtract, renaming 1 ten as 10 ones', 'Solve a subtraction word problem'],
        slides: [
          { say: 'Subtract 567 minus 243. Ones: 4. Tens: 2. Hundreds: 3. The difference is 324.', visual: function () { return V4(567, 243, '−', 324); } },
          { say: 'Now 452 minus 127. Not enough ones! Rename 1 ten as 10 ones. Twelve minus seven is five.', visual: function () { return V4(452, 127, '−'); } },
          { say: 'Estimate first: 450 minus 130 is about 320. Our answer, 325, makes sense!', visual: function () { return V4(452, 127, '−', 325); } }
        ],
        practice: ['sub3d', 'sub3dT', 'estDiff'], today: ['sub3d', 'sub3dT', 'estDiff', 'sub3dT', 'word3d'], review: ['add3nums', 'round'],
        explain: { q: 'When do you rename a ten as 10 ones?', options: ['When the top ones digit is too small.', 'Every time you subtract.', 'When the answer is big.'], answer: 0 },
        worldview: 'Knowing what is left helps us share wisely with others.' },
      { id: 'M3-6', num: 6, lesson: 21, title: 'Renaming Tens or Hundreds', kind: 'lesson', mastered: ['Rename a hundred as 10 tens', 'Subtract with renaming'], pre: ['sub3dH', 'sub3dR', 'sub3dT'],
        objectives: ['Rename 1 ten as 10 ones or 1 hundred as 10 tens', 'Subtract 2- and 3-digit numbers with renaming', 'Explain how subtraction can be used to care for others (BWS)'],
        slides: [
          { say: 'Subtract 528 minus 274. Ones: 4. Tens: 2 minus 7? Not enough tens! Rename 1 hundred as 10 tens.', visual: function () { return V4(528, 274, '−'); } },
          { say: 'Now 12 tens minus 7 tens is 5 tens. Hundreds: 4 minus 2 is 2. The answer is 254.', visual: function () { return V4(528, 274, '−', 254); } },
          { say: 'Subtraction helps us care for others. It tells us how much more someone needs.', visual: function () { return '<span style="font-size:3rem">🥫 ❤️</span>'; } }
        ],
        practice: ['sub3dH', 'sub3dR', 'sub3dT'], today: ['sub3dH', 'sub3dR', 'sub3dT', 'sub3dR', 'word3d'], review: ['estDiff', 'digitVal'],
        explain: { q: 'How can subtraction help us care for others?', options: ['It shows how much more someone needs.', 'It helps us keep everything.', 'It is only for school.'], answer: 0 },
        worldview: 'Do good to all people. Subtraction helps us see who still has a need.' },
      { id: 'M3-7', num: 7, lesson: 22, title: 'Subtracting with Renaming', kind: 'lesson', mastered: ['Subtract with renaming', 'Solve subtraction word problems'], pre: ['sub3dR', 'word3d', 'sub3dR'],
        objectives: ['Subtract 2- and 3-digit numbers with renaming', 'Solve a subtraction word problem and interpret the solution'],
        slides: [
          { say: 'Some problems need renaming twice. 432 minus 158: rename a ten for the ones, then a hundred for the tens.', visual: function () { return V4(432, 158, '−', 274); } },
          { say: 'In a word problem, how many more and how many are left both mean subtract.', visual: function () { return B('more / left → subtract'); } }
        ],
        practice: ['sub3dR', 'word3d', 'sub3dR'], today: ['sub3dR', 'word3d', 'sub3dR', 'estDiff', 'word3d'], review: ['add3dR', 'compareBig'],
        explain: { q: 'Which words often mean subtract?', options: ['How many more, how many are left.', 'In all, altogether.', 'Each, every.'], answer: 0 },
        worldview: 'When we work carefully, step by step, we honor God with our work.' },
      { id: 'M3-8', num: 8, lesson: 23, title: 'Checking Subtraction', kind: 'lesson', mastered: ['Check subtraction with addition', 'Solve two-step problems'], pre: ['checkAdd', 'multiStep', 'sub3dR'],
        objectives: ['Subtract 2- and 3-digit numbers with renaming', 'Check a subtraction problem with addition', 'Solve a multistep word problem', 'Explain how math can be used to serve others (BWS)'],
        slides: [
          { say: 'Check subtraction by adding. 452 minus 127 is 325. Add 325 plus 127: 452. It checks!', visual: function () { return V4(325, 127, '+', 452); } },
          { say: 'Two-step problem: Señora Elena had 120 crackers and baked 80 more. She gave 50 away. First add, then subtract: 150 crackers.', visual: function () { return B('120 + 80 = 200 · 200 − 50 = 150'); } },
          { say: 'Careful math helps us serve others well, like sharing food fairly with neighbors.', visual: function () { return Art.keeper('elena', 110); } }
        ],
        practice: ['checkAdd', 'multiStep', 'sub3dR'], today: ['checkAdd', 'multiStep', 'sub3dR', 'checkAdd', 'word3d'], review: ['order3d', 'factFamily'],
        explain: { q: 'How do you check 600 − 245 = 355?', options: ['Add 355 + 245 and see if it is 600.', 'Subtract 355 − 245.', 'Round 600.'], answer: 0 },
        worldview: 'As we have opportunity, let us do good to everyone.' },
      { id: 'M3-9', num: 9, lesson: 24, title: 'Cove Review', kind: 'review', mastered: ['Remember everything from Carry Cove', 'Build the memory verse, Galatians 6:10'],
        objectives: ['Apply skills presented in Chapter 3 to prepare for the test'],
        mix: ['add3d', 'add3dR', 'estSum', 'compare3d', 'add3nums', 'order3d', 'sub3d', 'sub3dT', 'sub3dH', 'sub3dR', 'estDiff', 'checkAdd', 'word3d', 'multiStep'],
        worldview: 'Let us do good unto all men. Math is one way we can serve.' },
      { id: 'M3-10', num: 10, lesson: 25, title: 'Lighthouse Challenge', kind: 'boss', mastered: ['Show what you know about adding and subtracting', 'Relight the Carry Cove lighthouse!'],
        objectives: ['Apply skills presented in Chapter 3 by taking the test'],
        mix: ['add3d', 'add3dR', 'estSum', 'compare3d', 'add3nums', 'order3d', 'sub3d', 'sub3dT', 'sub3dH', 'sub3dR', 'estDiff', 'checkAdd', 'word3d', 'multiStep'],
        worldview: 'The light shines over Carry Cove! God won with three hundred, so all could see His power.' }
    ]
  };

  CONTENT.islands.M4 = {
    id: 'M4', name: 'Chart Rock', sea: 'bright',
    bju: 'BJU Press Math 3 (5th ed.), Chapter 4: Data — lessons 26–35',
    keeper: { name: 'Don Felipe', art: 'felipe', voice: 'keeperM',
      greet: [{ t: '¡Buenas tardes, capitán!', lang: 'es' }, 'Good afternoon, captain! I am Don Felipe. I count the sea creatures around Chart Rock and keep records in charts and graphs. Data helps us take good care of God\'s creatures!'],
      greetText: '<b>¡Buenas tardes, capitán!</b><br><i>(BWEH-nahs TAHR-dehs, kah-pee-TAHN!)</i><br>Good afternoon, captain! I am Don Felipe. I count the sea creatures around Chart Rock and keep records in charts and graphs. Data helps us take good care of God\'s creatures!' },
    factSets: ['add', 'sub', 'mul'],
    missions: [
      { id: 'M4-m1', icon: 'chart', title: 'Family Survey', shells: 20, text: 'Ask your family a question (favorite fruit?). Make a tally chart, then draw a bar graph.' },
      { id: 'M4-m2', icon: 'star', title: 'Bird Watch', shells: 20, text: 'Watch out a window for 10 minutes. Tally the birds or cars you see. Which kind did you see most?' },
      { id: 'M4-m3', icon: 'book', title: 'Paper Rocket', shells: 25, text: 'Make a paper rocket (lessons 33–34). Launch it 5 times and record the distance in feet. Graph your results, then improve your design!' }
    ],
    generators: G, skillNames: SK,
    verse: { ref: 'Proverbs 27:23', version: 'KJV', text: 'Be thou diligent to know the state of thy flocks, and look well to thy herds.' },
    story: {
      title: 'Count the Cost', ref: 'Luke 14:28 (ESV)',
      panels: [
        { say: 'Here is a teaching from Jesus. He said that a wise builder plans ahead.' },
        { say: 'Jesus said:', quote: '"For which of you, desiring to build a tower, does not first sit down and count the cost, whether he has enough to complete it?"' },
        { say: 'A wise builder gathers the facts first. Data helps us plan wisely and finish what we start.' }
      ],
      question: { prompt: 'What does a wise builder do first?', choices: ['Sits down and counts the cost', 'Starts building right away', 'Asks someone else to pay'], answer: 'Sits down and counts the cost', right: 'Yes! A wise builder counts the cost first.', after: 'Now let\'s help Don Felipe with his charts!', wrong: 'Listen again: he first sits down and counts the cost.' }
    },
    quests: [
      { id: 'M4-1', num: 1, lesson: 26, title: 'Data Tables', kind: 'lesson', mastered: ['Read a data table', 'Complete a table pattern'], pre: ['tableRead', 'tablePattern', 'tableRead'],
        objectives: ['Analyze a data table', 'Solve a problem with data in a table', 'Complete a table by using a math pattern', 'Explain how data tables help people solve problems (BWS)'],
        slides: [
          { say: 'Welcome to Chart Rock! Data is information we collect, like how many crabs we see.', visual: function () { return Art.keeper('felipe', 120); } },
          { say: 'A data table puts the information in rows and columns, so it is easy to read.', visual: function () { return table([{ k: CATS[0], v: 12 }, { k: CATS[1], v: 7 }, { k: CATS[2], v: 15 }]); } },
          { say: 'Some tables show a pattern. One boat has 2 oars, two boats have 4, three boats have 6. The pattern grows by 2.', visual: function () { return B('1→2 · 2→4 · 3→6'); } }
        ],
        practice: ['tableRead', 'tablePattern', 'tableRead'], today: ['tableRead', 'tablePattern', 'tableRead', 'tablePattern', 'tableRead'], review: ['add3dR', 'sub3dR'],
        explain: { q: 'How do data tables help people?', options: ['They organize information so we can solve problems.', 'They make numbers disappear.', 'They are only for decoration.'], answer: 0 },
        worldview: 'God gave Adam the job of naming and caring for the animals. Keeping records helps us care for them too.' },
      { id: 'M4-2', num: 2, lesson: 27, title: 'Tallies and Pictographs', kind: 'lesson', mastered: ['Read tally charts', 'Read scaled pictographs'], pre: ['tallyRead', 'pictoRead', 'pictoRead'],
        objectives: ['Summarize a dataset with a tally chart', 'Solve a problem with a tally chart', 'Analyze a pictograph', 'Draw a scaled pictograph'],
        slides: [
          { say: 'A tally chart uses marks. Every fifth mark crosses the other four, so we can count by fives.', visual: function () { return Models.tally(7); } },
          { say: 'In a pictograph, each picture can stand for more than one. Here each circle stands for 2. A half circle stands for 1.', visual: function () { return picto([{ k: CATS[0], v: 6 }, { k: CATS[1], v: 5 }], 2); } }
        ],
        practice: ['tallyRead', 'pictoRead', 'pictoRead'], today: ['tallyRead', 'pictoRead', 'tallyRead', 'pictoRead', 'tableRead'], review: ['estSum', 'round'],
        explain: { q: 'In a pictograph where each 🔵 = 5, how many do 3 circles show?', options: ['15', '3', '8'], answer: 0 },
        worldview: 'Careful records help us be good stewards of what God has given us.' },
      { id: 'M4-3', num: 3, lesson: 28, title: 'Line Plots and Bar Graphs', kind: 'lesson', mastered: ['Read a line plot', 'Read a bar graph'], pre: ['linePlotRead', 'barRead', 'linePlotRead'],
        objectives: ['Organize data with a tally chart', 'Represent data with a line plot and a bar graph', 'Analyze a line plot and a bar graph'],
        slides: [
          { say: 'A line plot puts an X above a number line for each piece of data. The tallest stack is the most common.', visual: function () { return linePlot([2, 3, 3, 4, 3, 2, 5, 4, 3], 1, 6, 'Inches of rain each week'); } },
          { say: 'A bar graph uses bars. Read the top of each bar across to the scale.', visual: function () { return barG([{ k: CATS[0], v: 6 }, { k: CATS[1], v: 3 }, { k: CATS[2], v: 8 }, { k: CATS[3], v: 4 }], 1, 10); } }
        ],
        practice: ['linePlotRead', 'barRead', 'linePlotRead'], today: ['linePlotRead', 'barRead', 'linePlotRead', 'barRead', 'tallyRead'], review: ['add3nums', 'checkAdd'],
        explain: { q: 'On a line plot, what does each X stand for?', options: ['One piece of data.', 'Ten pieces of data.', 'Nothing; X means wrong.'], answer: 0 },
        worldview: 'God knows every sparrow and every hair on our heads. He keeps perfect records!' },
      { id: 'M4-4', num: 4, lesson: 29, title: 'Using Bar Graphs', kind: 'lesson', mastered: ['Read scaled bar graphs', 'Solve problems with bar graphs'], pre: ['barRead', 'barRead', 'pictoRead'],
        objectives: ['Analyze a pictograph to gather data', 'Draw a scaled bar graph', 'Analyze a bar graph', 'Solve a problem with a bar graph', 'Explain how different representations describe the same data (BWS)'],
        slides: [
          { say: 'Some bar graphs count by twos or fives. Look at the scale on the side before you read the bars!', visual: function () { return barG([{ k: CATS[0], v: 20 }, { k: CATS[1], v: 35 }, { k: CATS[2], v: 15 }, { k: CATS[3], v: 40 }], 5, 50); } },
          { say: 'The same data can be shown in a table, a pictograph, or a bar graph. Each one tells the same story in a different way.', visual: function () { return B('table · pictograph · bar graph'); } }
        ],
        practice: ['barRead', 'barRead', 'pictoRead'], today: ['barRead', 'pictoRead', 'barRead', 'tableRead', 'barRead'], review: ['sub3dR', 'compare3d'],
        explain: { q: 'What should you look at before reading a bar graph?', options: ['The scale on the side.', 'The color of the bars only.', 'Nothing.'], answer: 0 },
        worldview: 'There are many ways to tell the truth clearly. God\'s Word tells His story in many ways too.' },
      { id: 'M4-5', num: 5, lesson: 30, title: 'Circle Graphs', kind: 'lesson', mastered: ['Read a circle graph', 'Choose the best graph'], pre: ['circleRead', 'whichGraph', 'circleRead'],
        objectives: ['Analyze a circle graph', 'Represent data with a circle graph', 'Explain how data representations help people understand the world (BWS)'],
        slides: [
          { say: 'A circle graph shows how one whole is split into parts. The biggest slice is the biggest part.', visual: function () { return pie([{ k: CATS[0], v: 4 }, { k: CATS[1], v: 2 }, { k: CATS[2], v: 1 }, { k: CATS[3], v: 1 }]); } },
          { say: 'Choose a graph that fits: bar graphs compare groups, circle graphs show parts of a whole, line plots show how often numbers happen.', visual: function () { return B('bar · circle · line plot'); } }
        ],
        practice: ['circleRead', 'whichGraph', 'circleRead'], today: ['circleRead', 'whichGraph', 'barRead', 'circleRead', 'linePlotRead'], review: ['order3d', 'word3d'],
        explain: { q: 'What does a circle graph show?', options: ['How one whole is split into parts.', 'Points on a map.', 'Only one number.'], answer: 0 },
        worldview: 'Graphs help us see and understand God\'s world, so we can care for it well.' },
      { id: 'M4-6', num: 6, lesson: 31, title: 'Coordinate Graphs', kind: 'lesson', mastered: ['Name points with ordered pairs'], pre: ['coordPlot', 'coordPlot', 'whichGraph'],
        objectives: ['Identify points on a coordinate graph with ordered pairs', 'Locate a point on a coordinate graph', 'Plot a point on a coordinate graph'],
        slides: [
          { say: 'A coordinate graph is like a treasure map. An ordered pair tells how far across, then how far up.', visual: function () { return B('(across, up)'); } },
          { say: 'The turtle is at three across and two up. Its ordered pair is three, two. Remember: across first, then up!', visual: function () { return B('(3, 2) 🐢'); } }
        ],
        practice: ['coordPlot', 'coordPlot', 'whichGraph'], today: ['coordPlot', 'coordPlot', 'barRead', 'coordPlot', 'circleRead'], review: ['multiStep', 'estDiff'],
        explain: { q: 'In the ordered pair (4, 1), which number do you go first?', options: ['4 across, then 1 up.', '1 across, then 4 up.', 'Either way is the same.'], answer: 0 },
        worldview: 'God knows exactly where we are, every moment. We are never lost to Him.' },
      { id: 'M4-7', num: 7, lesson: 32, title: 'Chart Rock Review', kind: 'review', mastered: ['Remember everything from Chart Rock', 'Build the memory verse, Proverbs 27:23'],
        objectives: ['Apply skills presented in Chapter 4 to prepare for the test'],
        mix: ['tableRead', 'tablePattern', 'tallyRead', 'pictoRead', 'barRead', 'linePlotRead', 'circleRead', 'whichGraph', 'coordPlot'],
        worldview: 'Be thou diligent to know the state of thy flocks. Good records help us care well.' },
      { id: 'M4-8', num: 8, lesson: 35, title: 'Lighthouse Challenge', kind: 'boss', mastered: ['Show what you know about data and graphs', 'Relight the Chart Rock lighthouse!'],
        objectives: ['Apply skills presented in Chapter 4 by taking the test'],
        mix: ['tableRead', 'tablePattern', 'tallyRead', 'pictoRead', 'barRead', 'linePlotRead', 'circleRead', 'whichGraph', 'coordPlot'],
        worldview: 'The light shines over Chart Rock! Count the cost, plan wisely, and finish well.' }
    ]
  };
})();
