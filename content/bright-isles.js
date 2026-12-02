/* The Bright Isles — the main voyage: BJU Press Math 3 (5th ed.), one island per chapter.
   Sea 2 holds chapters 1–7. Built so far: M1 Lantern Lagoon (ch. 1) and M2 Million Mesa (ch. 2). */
var CONTENT = window.CONTENT || {};
CONTENT.seas.push({
  id: 'bright', name: 'The Bright Isles',
  islands: [
    { id: 'M1', name: 'Lantern Lagoon', kind: 'sums', x: 170, y: 520, unit: 'Addition and subtraction facts (BJU Math 3, ch. 1)' },
    { id: 'M2', name: 'Million Mesa', kind: 'place', x: 400, y: 590, unit: 'Place value to 1,000,000 (ch. 2)' },
    { id: 'M3', name: 'Carry Cove', kind: 'share', x: 640, y: 540, unit: 'Adding and subtracting 2- and 3-digit numbers (ch. 3)' },
    { id: 'M4', name: 'Chart Rock', kind: 'weather', x: 880, y: 590, unit: 'Data (ch. 4)' },
    { id: 'M5', name: 'Big Number Bay', kind: 'dunes', x: 1040, y: 380, unit: 'Adding and subtracting 4- and 5-digit numbers (ch. 5)' },
    { id: 'M6', name: 'Times Town', kind: 'basket', x: 800, y: 250, unit: 'Multiplication facts to 5 (ch. 6)' },
    { id: 'M7', name: 'Divide Dock', kind: 'compass', x: 520, y: 260, unit: 'Division facts to 5 (ch. 7)' }
  ]
});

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
  var ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function words(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
    if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + words(n % 100) : '');
    if (n < 1000000) return words(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + words(n % 1000) : '');
    return 'one million';
  }
  var PL = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'];
  function digitsOf(n) { return String(n).split('').reverse().map(Number); } // index 0 = ones
  function chart(n, hi) {
    var d = digitsOf(n), cols = Math.max(d.length, 3), heads = ['Hundred<br>thousands', 'Ten<br>thousands', 'Thousands', 'Hundreds', 'Tens', 'Ones'].slice(6 - cols);
    var cells = []; for (var i = cols - 1; i >= 0; i--) cells.push(d[i] === undefined ? '' : d[i]);
    return '<table class="grid pv6" style="margin:6px auto;font-size:1.1rem;text-align:center"><tr>' + heads.map(function (h) { return '<th style="font-size:.7rem;padding:2px 6px">' + h + '</th>'; }).join('') + '</tr><tr>' +
      cells.map(function (c, j) { return '<td style="font-size:1.6rem;font-weight:800;padding:2px 10px;' + (hi !== undefined && cols - 1 - j === hi ? 'background:#fff3c4' : '') + '">' + c + '</td>'; }).join('') + '</tr></table>';
  }
  function expanded(n) { var d = digitsOf(n), out = []; for (var i = d.length - 1; i >= 0; i--) if (d[i]) out.push(C(d[i] * Math.pow(10, i))); return out.join(' + '); }
  function NL(lo, hi, o) { return Models.numberLine(lo, hi, o || {}); }
  /* a simple line from lo to hi with the number marked, and the halfway point */
  function roundLine(lo, hi, n) {
    var x = function (v) { return 30 + (v - lo) / (hi - lo) * 380; };
    return '<svg viewBox="0 0 440 90" width="440" style="max-width:100%;height:auto" aria-hidden="true"><path d="M30 40 H410" stroke="#2b2a3a" stroke-width="3"/>' +
      [lo, hi].map(function (v) { return '<path d="M' + x(v) + ' 30 v20" stroke="#2b2a3a" stroke-width="3"/><text x="' + x(v) + '" y="74" text-anchor="middle" font-size="18" font-weight="800">' + C(v) + '</text>'; }).join('') +
      '<path d="M' + x((lo + hi) / 2) + ' 33 v14" stroke="#9aa1ad" stroke-width="2"/><text x="' + x((lo + hi) / 2) + '" y="74" text-anchor="middle" font-size="13" fill="#7a7a7a">' + C((lo + hi) / 2) + '</text>' +
      '<circle cx="' + x(n) + '" cy="40" r="9" fill="#ffd23f" stroke="#2b2a3a" stroke-width="2.5"/><text x="' + x(n) + '" y="20" text-anchor="middle" font-size="18" font-weight="800" fill="#e5533d">' + C(n) + '</text></svg>';
  }

  /* ======================= M1: LANTERN LAGOON (Math 3, chapter 1: Addition & Subtraction Facts) ======================= */
  var G = {};
  function addStrat(a, b) {
    var big = Math.max(a, b), small = Math.min(a, b);
    if (a === 0 || b === 0) return 'Identity Property: adding 0 does not change the number.';
    if (small <= 2) return 'Count on ' + small + ' from ' + big + '.';
    if (a === b) return 'Doubles: ' + a + ' + ' + a + ' = ' + (a + b) + '.';
    if (big - small === 1) return 'Near doubles: ' + small + ' + ' + small + ' = ' + (small * 2) + ', and 1 more is ' + (a + b) + '.';
    if (a + b > 10 && big >= 7) return 'Make 10: move ' + (10 - big) + ' from the ' + small + ' to the ' + big + ' to make 10, then add the ' + (small - (10 - big)) + ' left over.';
    return 'Count on ' + small + ' from ' + big + '.';
  }
  G.addFact = function (level) {
    var a = R(level === 1 ? 0 : 2, 9), b = R(level === 1 ? 0 : 2, 9), n = a + b;
    return done({ skill: 'addFact', type: 'number', answer: n, data: { a: a, b: b }, prompt: a + ' + ' + b + ' = ?', say: a + ' plus ' + b + ' equals what?', visual: level === 3 ? '' : NL(0, 18, { mark: Math.max(a, b) }),
      hints: [addStrat(a, b), 'Start at ' + Math.max(a, b) + ' and count on ' + Math.min(a, b) + '.', a + ' + ' + b + ' = ' + n + '.'], explain: a + ' + ' + b + ' = ' + n + '. ' + addStrat(a, b) },
      addStrat(a, b), 'Start at the bigger number, ' + Math.max(a, b) + ', and count on.');
  };
  G.doubles = function (level) {
    var a = R(2, 9), near = level > 1 && Math.random() < 0.6, b = near ? a + P([1, -1]) : a; if (b < 1) b = 2;
    var n = a + b;
    return done({ skill: 'doubles', type: 'number', answer: n, data: { a: a, b: b }, prompt: (near ? 'Near doubles: ' : 'Doubles: ') + a + ' + ' + b + ' = ?', say: (near ? 'Near doubles. ' : 'Doubles. ') + a + ' plus ' + b + ' equals what?', visual: '',
      hints: [near ? 'Use the double of the smaller number.' : 'A double is the same number twice.', near ? Math.min(a, b) + ' + ' + Math.min(a, b) + ' = ' + Math.min(a, b) * 2 + ', then add 1.' : a + ' + ' + a + ' = ' + a * 2 + '.', 'The sum is ' + n + '.'],
      explain: near ? Math.min(a, b) + ' + ' + Math.min(a, b) + ' = ' + Math.min(a, b) * 2 + ', and one more is ' + n + '.' : a + ' + ' + a + ' = ' + n + '.' },
      near ? 'Near doubles are one away from a double.' : 'Doubles are the same number added twice.', near ? 'Find the double of the smaller number, then add one more.' : 'Think of the double you know.');
  };
  G.make10 = function (level) {
    var big = R(7, 9), small = R(11 - big, 9), give = 10 - big, left = small - give, n = big + small;
    var tf = '<div class="row" style="justify-content:center;gap:10px">' + Models.tenFrame(10, 'duck') + Models.tenFrame(left, 'duck') + '</div>';
    return done({ skill: 'make10', type: 'number', answer: n, data: { a: big, b: small }, prompt: big + ' + ' + small + ' = ?  (Make 10 first!)', say: big + ' plus ' + small + '. Make ten first. What is the sum?', visual: level === 1 ? tf : '',
      hints: [big + ' needs ' + give + ' more to make 10.', 'Take ' + give + ' from the ' + small + '. That leaves ' + left + '.', '10 + ' + left + ' = ' + n + '.'], explain: big + ' + ' + give + ' = 10, and 10 + ' + left + ' = ' + n + '.' },
      big + ' needs ' + give + ' more to make ten. Take ' + give + ' from the ' + small + '.', 'Ten plus the ' + left + ' left over makes ' + n + '.');
  };
  G.subFact = function (level) {
    var b = R(level === 1 ? 0 : 2, 9), d = R(level === 1 ? 0 : 1, 9), a = b + d;
    var tip = b === 0 ? 'Zero Property: taking away 0 leaves the number the same.' : b <= 2 ? 'Count back ' + b + ' from ' + a + '.' : 'Think addition: ' + b + ' + ? = ' + a + '.';
    return done({ skill: 'subFact', type: 'number', answer: d, data: { a: a, b: b }, prompt: a + ' − ' + b + ' = ?', say: a + ' minus ' + b + ' equals what?', visual: level === 3 ? '' : NL(0, 18, { mark: a }),
      hints: [tip, 'Use the fact family: ' + b + ' + ' + d + ' = ' + a + '.', a + ' − ' + b + ' = ' + d + '.'], explain: a + ' − ' + b + ' = ' + d + ' because ' + b + ' + ' + d + ' = ' + a + '.' },
      tip, 'Think of the addition fact that goes with it.');
  };
  G.subAll = function (level) {
    var a = R(3, 18), kind = P(['all', 'nearly', 'zero', 'ten']), b, ans, tip;
    if (kind === 'all') { b = a; ans = 0; tip = 'Subtracting all leaves zero.'; }
    else if (kind === 'nearly') { b = a - 1; ans = 1; tip = 'Subtracting nearly all leaves one.'; }
    else if (kind === 'zero') { b = 0; ans = a; tip = 'Zero Property: subtracting zero leaves the number the same.'; }
    else { a = 10; b = R(1, 9); ans = 10 - b; tip = 'Use the ten frame: ' + b + ' and ' + ans + ' make 10.'; }
    return done({ skill: 'subAll', type: 'number', answer: ans, data: { a: a, b: b, kind: kind }, prompt: a + ' − ' + b + ' = ?', say: a + ' minus ' + b + ' equals what?', visual: kind === 'ten' ? Models.tenFrame(10 - b, 'duck') : '',
      hints: [tip, a + ' − ' + b + ' = ' + ans + '.'], explain: tip + ' ' + a + ' − ' + b + ' = ' + ans + '.' }, tip);
  };
  /* 3 — Associative Property; 3 and 4 addends */
  G.addends3 = function (level) {
    var n4 = level === 3 && Math.random() < 0.5, nums = [R(1, 9), R(1, 9), R(1, 9)]; if (n4) nums.push(R(1, 9));
    if (Math.random() < 0.6) { var i = R(0, nums.length - 1), j = (i + 1) % nums.length; nums[j] = 10 - nums[i] || 5; }
    var s = nums.reduce(function (a, b) { return a + b; }, 0), pair = null;
    for (var x = 0; x < nums.length && !pair; x++) for (var y = x + 1; y < nums.length && !pair; y++) if (nums[x] + nums[y] === 10 || nums[x] === nums[y]) pair = [nums[x], nums[y]];
    return done({ skill: 'addends3', type: 'number', answer: s, data: { nums: nums }, prompt: nums.join(' + ') + ' = ?', say: nums.join(' plus ') + ' equals what?', visual: '',
      hints: [pair ? 'Look for a 10 or a double: ' + pair[0] + ' + ' + pair[1] + '.' : 'Add two numbers first, then the next.', 'Grouping does not change the sum (Associative Property).', 'The sum is ' + s + '.'], explain: nums.join(' + ') + ' = ' + s + '.' },
      'When you add three or four numbers, you can group any two first. Look for tens or doubles.', pair ? pair[0] + ' plus ' + pair[1] + ' is ' + (pair[0] + pair[1]) + '. Then add the rest.' : 'Add the first two, then add the next number.');
  };
  G.associative = function (level) {
    var a = R(2, 8), b = 10 - a, c = R(2, 9); while (c === a || c === b) c = R(2, 9); var right = '(' + a + ' + ' + b + ') + ' + c;
    var opts = U.shuffle([right, a + ' + (' + b + ' + ' + c + ')', '(' + a + ' + ' + c + ') + ' + b]);
    return done({ skill: 'associative', type: 'choice', data: { a: a, b: b, c: c }, prompt: 'Which grouping makes ' + a + ' + ' + b + ' + ' + c + ' EASIEST to add?', say: 'Which grouping makes ' + a + ' plus ' + b + ' plus ' + c + ' easiest to add?', visual: '',
      choices: opts.map(function (o) { return txt(o, o === right ? null : 'grouping', o.replace(/[()]/g, '').replace(/\+/g, 'plus')); }), answer: right,
      hints: ['Look for two numbers that make 10.', a + ' + ' + b + ' = 10.', 'Group ' + a + ' and ' + b + ' first: 10 + ' + c + ' = ' + (10 + c) + '.'], explain: '(' + a + ' + ' + b + ') makes 10, and 10 + ' + c + ' = ' + (10 + c) + '. Every grouping gives the same sum, but this one is easiest.',
      why: ['Grouping two numbers that make 10 is fastest.', 'The first two numbers must always go together.', 'Grouping changes the sum.'] },
      'The Associative Property says we can group addends any way we like. The sum stays the same.', 'So group the two numbers that make ten.');
  };
  /* 4–6 — fact families, missing addends with a variable, checking */
  G.missingAddend = function (level) {
    var a = R(2, 9), b = R(2, 9), s = a + b, first = Math.random() < 0.5;
    return done({ skill: 'missingAddend', type: 'number', answer: first ? a : b, data: { a: a, b: b, first: first }, prompt: (first ? 'n + ' + b : a + ' + n') + ' = ' + s + '.   n = ?', say: (first ? 'n plus ' + b : a + ' plus n') + ' equals ' + s + '. What number is n?', visual: '',
      hints: ['n stands for the missing number.', 'Use subtraction: ' + s + ' − ' + (first ? b : a) + '.', 'n = ' + (first ? a : b) + '.'], explain: s + ' − ' + (first ? b : a) + ' = ' + (first ? a : b) + ', so n = ' + (first ? a : b) + '.' },
      'A letter like n stands for a missing number.', 'Use the related subtraction fact: ' + s + ' minus ' + (first ? b : a) + '.');
  };
  G.factFamily = function (level) {
    var a = R(4, 9), b = R(4, 9); while (b === a) b = R(4, 9);
    var s = level >= 2 ? Math.max(a + b, 13) : a + b; if (s !== a + b) { b = s - a; if (b < 1 || b > 9 || b === a) { b = R(4, 9); while (b === a) b = R(4, 9); s = a + b; } }
    var fam = [a + ' + ' + b + ' = ' + s, b + ' + ' + a + ' = ' + s, s + ' − ' + a + ' = ' + b, s + ' − ' + b + ' = ' + a], wrong = P([a + ' − ' + b + ' = ' + Math.abs(a - b), s + ' + ' + a + ' = ' + (s + a), b + ' − ' + s + ' = ' + a]);
    var opts = U.shuffle(fam.slice(0, 2).concat([fam[R(2, 3)], wrong]));
    return done({ skill: 'factFamily', type: 'choice', data: { a: a, b: b }, prompt: 'Which one does NOT belong in the fact family for ' + a + ', ' + b + ', and ' + s + '?', say: 'Which one does not belong in the fact family for ' + a + ', ' + b + ', and ' + s + '?', visual: '',
      choices: opts.map(function (o) { return txt(o, o === wrong ? null : 'fact-family', o.replace('−', 'minus').replace('+', 'plus').replace('=', 'equals')); }), answer: wrong,
      hints: ['A fact family uses the same three numbers.', 'The biggest number, ' + s + ', is the sum. You subtract from it.', wrong + ' does not belong.'], explain: 'The fact family is ' + fam.join(', ') + '. ' + wrong + ' is not one of them.',
      why: ['Every fact in a family uses the same three numbers the same way.', 'Any equation with these numbers belongs.', 'Fact families only have addition.'] },
      'A fact family has two addition facts and two subtraction facts, all with the same three numbers.', 'Check each one: does it use ' + a + ', ' + b + ', and ' + s + ' correctly?');
  };
  G.checkSub = function (level) {
    var b = R(3, 9), d = R(3, 9), a = b + d;
    return done({ skill: 'checkSub', type: 'number', answer: a, data: { a: a, b: b }, prompt: 'Check ' + a + ' − ' + b + ' = ' + d + ' by adding: ' + d + ' + ' + b + ' = ?', say: 'Check ' + a + ' minus ' + b + ' equals ' + d + ' by adding. ' + d + ' plus ' + b + ' equals what?', visual: '',
      hints: ['Add the answer and the number you subtracted.', 'If you get the starting number, the subtraction is right.', d + ' + ' + b + ' = ' + a + '.'], explain: d + ' + ' + b + ' = ' + a + ', so ' + a + ' − ' + b + ' = ' + d + ' is correct!' },
      'To check subtraction, add the answer to the number you took away.', 'If you get the number you started with, you are right.');
  };
  var MW = [
    function (a, b, s) { return { t: 'Captain Nico had some lanterns. He got ' + b + ' more. Now he has ' + s + '. How many did he have at first?', ans: a }; },
    function (a, b, s) { return { t: 'The crew needs ' + s + ' ropes. They have ' + a + '. How many more ropes do they need?', ans: b }; },
    function (a, b, s) { return { t: 'There are ' + s + ' fish in two nets. One net has ' + a + ' fish. How many fish are in the other net?', ans: b }; },
    function (a, b, s) { return { t: 'You read ' + a + ' pages on Monday. You read some more on Tuesday. You read ' + s + ' pages in all. How many pages did you read on Tuesday?', ans: b }; }
  ];
  G.wordFact = function (level) {
    var a = R(3, 9), b = R(3, 9), s = a + b, w = P(MW)(a, b, s);
    return done({ skill: 'wordFact', type: 'number', answer: w.ans, data: { a: a, b: b }, prompt: w.t, say: w.t, visual: '',
      hints: ['What do you know? What is missing?', 'Write it with n: one part + n = the whole.', 'Use subtraction: ' + s + ' − ' + (w.ans === a ? b : a) + ' = ' + w.ans + '.'], explain: s + ' − ' + (w.ans === a ? b : a) + ' = ' + w.ans + '.' },
      'Find the whole and the part you know.', 'The missing part is the whole minus the part you know.');
  };

  /* ======================= M2: MILLION MESA (Math 3, chapter 2: Place Value to 1,000,000) ======================= */
  G.forms3 = function (level) {
    var n = R(101, 999), kind = P(level === 1 ? ['std', 'exp'] : ['std', 'exp', 'word']);
    if (kind === 'std') return done({ skill: 'forms3', type: 'number', answer: n, data: { n: n }, prompt: 'Write the standard form: ' + expanded(n) + ' = ?', say: 'Write the standard form. ' + expanded(n).replace(/\+/g, 'plus') + '. What number is it?', visual: Models.pvBlocks(0, Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10, 420),
      hints: ['Put each part in its place: hundreds, tens, ones.', 'Digits: ' + String(n).split('').join(', ') + '.', 'It is ' + n + '.'], explain: expanded(n) + ' = ' + n + '.' }, 'Standard form is the number written the usual way.', 'Put the hundreds, tens, and ones digits in order.');
    var right = kind === 'exp' ? expanded(n) : words(n), d = String(n).split('');
    var w1 = kind === 'exp' ? d[0] + ' + ' + d[1] + ' + ' + d[2] : words(+(d[0] + d[2] + d[1]) === n ? n + 1 : +(d[0] + d[2] + d[1])), w2 = kind === 'exp' ? expanded(+(d[1] === '0' ? n + 10 : d[1] + d[0] + d[2])) : words(n + 10 > 999 ? n - 10 : n + 10);
    return done({ skill: 'forms3', type: 'choice', data: { n: n, kind: kind }, prompt: 'Which is the ' + (kind === 'exp' ? 'EXPANDED' : 'WORD') + ' form of ' + n + '?', say: 'Which is the ' + (kind === 'exp' ? 'expanded' : 'word') + ' form of ' + n + '?', visual: chart(n),
      choices: U.shuffle(U.uniq([right, w1, w2])).map(function (o) { return txt(o, o === right ? null : 'number-forms', o.replace(/\+/g, 'plus')); }), answer: right,
      hints: [kind === 'exp' ? 'Expanded form shows what each digit is worth.' : 'Word form writes the number the way we say it.', kind === 'exp' ? 'The ' + d[0] + ' is ' + d[0] + '00.' : 'Say it out loud: ' + words(n) + '.', right + '.'], explain: n + ' = ' + right + '.',
      why: ['Each form shows the same number in a different way.', 'The longest answer is always right.', 'Word form uses only digits.'] },
      kind === 'exp' ? 'Expanded form adds up the value of each digit.' : 'Word form spells the number the way we read it.', 'Look at the place-value chart.');
  };
  G.moreLess = function (level) {
    var n = R(level === 3 ? 1000 : 120, level === 3 ? 9879 : 979), step = P([1, 10, 100]), more = Math.random() < 0.5, ans = more ? n + step : n - step;
    return done({ skill: 'moreLess', type: 'number', answer: ans, data: { n: n, step: step, more: more }, prompt: 'What is ' + step + ' ' + (more ? 'MORE' : 'LESS') + ' than ' + C(n) + '?', say: 'What is ' + step + ' ' + (more ? 'more' : 'less') + ' than ' + C(n) + '?', visual: chart(n, step === 1 ? 0 : step === 10 ? 1 : 2),
      hints: [step + ' ' + (more ? 'more' : 'less') + ' changes the ' + (step === 1 ? 'ones' : step === 10 ? 'tens' : 'hundreds') + ' digit.', (more ? 'Add ' : 'Take away ') + step + '.', 'It is ' + C(ans) + '.'], explain: C(n) + (more ? ' + ' : ' − ') + step + ' = ' + C(ans) + '.' },
      step + ' ' + (more ? 'more' : 'less') + ' changes the ' + (step === 1 ? 'ones' : step === 10 ? 'tens' : 'hundreds') + ' place.', (more ? 'Add one to' : 'Take one away from') + ' that digit, and watch for renaming.');
  };
  G.evenOdd3 = function (level) {
    var n = R(100, level === 3 ? 99999 : 999), even = n % 2 === 0;
    return done({ skill: 'evenOdd3', type: 'choice', data: { n: n }, prompt: 'Is ' + C(n) + ' EVEN or ODD?', say: 'Is ' + C(n) + ' even or odd?', visual: chart(n, 0),
      choices: [txt('Even', even ? null : 'even-odd'), txt('Odd', even ? 'even-odd' : null)], answer: even ? 'Even' : 'Odd',
      hints: ['Look only at the ones digit.', 'Ones digit ' + n % 10 + ': 0, 2, 4, 6, 8 are even.', C(n) + ' is ' + (even ? 'even' : 'odd') + '.'], explain: 'The ones digit is ' + n % 10 + ', so ' + C(n) + ' is ' + (even ? 'even' : 'odd') + '.',
      why: ['Only the ones digit tells even or odd.', 'Big numbers are always even.', 'The first digit tells even or odd.'] },
      'Only the ones digit decides even or odd.', 'Is the ones digit 0, 2, 4, 6, or 8?');
  };
  G.digitVal = function (level) {
    var len = level === 1 ? 4 : level === 2 ? 5 : 6, d; do { d = []; for (var i = 0; i < len; i++) d.push(R(i === 0 ? 1 : 0, 9)); } while (U.uniq(d).length < len - 1);
    var n = +d.join(''), pos = R(0, len - 1), digit = digitsOf(n)[pos]; if (!digit) { pos = len - 1; digit = digitsOf(n)[pos]; }
    var val = digit * Math.pow(10, pos), opts = U.uniq([val, digit * Math.pow(10, Math.max(0, pos - 1)), digit * Math.pow(10, Math.min(5, pos + 1)), digit]).slice(0, 3);
    if (opts.indexOf(val) < 0) opts[0] = val;
    return done({ skill: 'digitVal', type: 'choice', data: { n: n, pos: pos }, prompt: 'What is the VALUE of the ' + digit + ' in ' + C(n) + '?', say: 'What is the value of the ' + digit + ' in ' + C(n) + '?', visual: chart(n, pos),
      choices: U.shuffle(opts).map(function (v) { return txt(C(v), v === val ? null : 'place-value'); }), answer: C(val),
      hints: ['Find which place the ' + digit + ' is in.', 'It is in the ' + PL[pos] + ' place.', digit + ' ' + PL[pos] + ' = ' + C(val) + '.'], explain: 'The ' + digit + ' is in the ' + PL[pos] + ' place, so it is worth ' + C(val) + '.',
      why: ['A digit\'s value depends on its place.', 'A digit is always worth itself.', 'The left digit is always worth the most.'] },
      'A digit is worth more the farther left it is.', 'The ' + digit + ' is in the ' + PL[pos] + ' place.');
  };
  G.formsBig = function (level) {
    var len = level === 1 ? 4 : level === 2 ? 5 : 6, n = R(Math.pow(10, len - 1), Math.pow(10, len) - 1), kind = P(['exp', 'word', 'std']);
    if (kind === 'std') return done({ skill: 'formsBig', type: 'number', answer: n, data: { n: n }, prompt: 'Write the standard form: ' + expanded(n) + ' = ?', say: 'Write the standard form. ' + expanded(n).replace(/\+/g, 'plus') + '.', visual: '',
      hints: ['Write a digit for every place. Use 0 for an empty place.', 'Start with the biggest place.', 'It is ' + C(n) + '.'], explain: expanded(n) + ' = ' + C(n) + '.' }, 'Write one digit for every place, from the biggest place to the ones.', 'Use a zero to hold any empty place.');
    var right = kind === 'exp' ? expanded(n) : words(n), alt = n + P([1, 10, 100]) * P([1, -1]) * (Math.random() < 0.5 ? 1 : 10), alt2 = +String(n).split('').reverse().join('') || n + 1;
    var opts = U.uniq([right, kind === 'exp' ? expanded(alt) : words(alt), kind === 'exp' ? expanded(alt2) : words(alt2)]);
    return done({ skill: 'formsBig', type: 'choice', data: { n: n, kind: kind }, prompt: 'Which is the ' + (kind === 'exp' ? 'EXPANDED' : 'WORD') + ' form of ' + C(n) + '?', say: 'Which is the ' + (kind === 'exp' ? 'expanded' : 'word') + ' form of ' + C(n) + '?', visual: chart(n),
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === right ? null : 'number-forms', o.replace(/\+/g, 'plus')); }), answer: right,
      hints: ['Read the number in groups: thousands, then the rest.', 'Check every digit\'s place.', right + '.'], explain: C(n) + ' = ' + right + '.',
      why: ['It matches every digit and place.', 'It has the most words.', 'Word form never says thousand.'] },
      'Read the thousands group first, then say thousand, then read the rest.', 'Check each digit\'s place carefully.');
  };
  G.round = function (level) {
    var to = P(level === 1 ? [10] : level === 2 ? [10, 100] : [10, 100, 1000]), n = to === 1000 ? R(1100, 9899) : to === 100 ? R(110, 989) : R(11, 989);
    if (n % to === 0) n += 3;
    var lo = Math.floor(n / to) * to, hi = lo + to, ans = n - lo >= to / 2 ? hi : lo;
    return done({ skill: 'round', type: 'choice', data: { n: n, to: to }, prompt: 'Round ' + C(n) + ' to the nearest ' + C(to) + '.', say: 'Round ' + C(n) + ' to the nearest ' + C(to) + '.', visual: roundLine(lo, hi, n),
      choices: U.uniq([lo, hi, n - n % (to / 10 || 1) === n ? lo + to / 2 : lo + to / 2]).map(function (v) { return txt(C(v), v === ans ? null : 'rounding'); }), answer: C(ans),
      hints: ['Which two ' + (to === 10 ? 'tens' : to === 100 ? 'hundreds' : 'thousands') + ' is it between? ' + C(lo) + ' and ' + C(hi) + '.', 'Halfway is ' + C(lo + to / 2) + '. Halfway or more rounds up.', 'It rounds to ' + C(ans) + '.'],
      explain: C(n) + ' is ' + (ans === hi ? 'halfway or more' : 'less than halfway') + ' from ' + C(lo) + ' to ' + C(hi) + ', so it rounds to ' + C(ans) + '.' },
      C(n) + ' is between ' + C(lo) + ' and ' + C(hi) + '.', 'The halfway number is ' + C(lo + to / 2) + '. Halfway or more rounds up; less rounds down.');
  };
  G.compareBig = function (level) {
    var len = level === 1 ? 4 : level === 2 ? 5 : 6, a = R(Math.pow(10, len - 1), Math.pow(10, len) - 1), b;
    var same = Math.random() < 0.15; if (same) b = a; else { var s = String(a).split(''), i = R(0, len - 1); s[i] = String((+s[i] + R(1, 8)) % 10); if (s[0] === '0') s[0] = '1'; b = +s.join(''); if (b === a) b = a + 1; }
    var right = a > b ? '>' : a < b ? '<' : '=';
    return done({ skill: 'compareBig', type: 'choice', data: { a: a, b: b }, prompt: C(a) + ' ◯ ' + C(b) + '   Which sign goes in the circle?', say: 'Compare ' + C(a) + ' and ' + C(b) + '. Which sign goes in the circle?', visual: chart(a) + chart(b),
      choices: ['>', '<', '='].map(function (o) { return { html: B(o), value: o, err: o === right ? null : 'compare', say: o === '>' ? 'is greater than' : o === '<' ? 'is less than' : 'is equal to' }; }), answer: right,
      hints: ['Line up the places. Start comparing at the biggest place.', 'Find the first place where the digits are different.', C(a) + ' ' + right + ' ' + C(b) + '.'], explain: C(a) + ' ' + right + ' ' + C(b) + '.',
      why: ['The first different digit, from the left, decides.', 'The number with more 9s is bigger.', 'Compare the ones digits first.'] },
      'Start at the biggest place and move right.', 'The first place where the digits are different tells which is greater.');
  };
  G.orderNums = function (level) {
    var base = R(1000, 9000), nums = U.uniq([base, base + R(1, 9) * 100, base - R(1, 9) * 10, base + R(1, 9) * 1000 > 9999 ? base - 1000 : base + R(1, 9) * 1000].filter(function (x) { return x >= 1000 && x <= 9999; })).slice(0, 4);
    var sorted = nums.slice().sort(function (a, b) { return a - b; }), want = P(['least', 'greatest']), ans = want === 'least' ? sorted[0] : sorted[sorted.length - 1];
    return done({ skill: 'orderNums', type: 'choice', data: { nums: nums }, prompt: 'Which number is the ' + want.toUpperCase() + '?', say: 'Which number is the ' + want + '?', visual: '',
      choices: U.shuffle(nums).map(function (v) { return txt(C(v), v === ans ? null : 'ordering'); }), answer: C(ans),
      hints: ['Compare the thousands first, then the hundreds.', 'In order from least to greatest: ' + sorted.map(C).join(', ') + '.', 'The ' + want + ' is ' + C(ans) + '.'], explain: 'From least to greatest: ' + sorted.map(C).join(', ') + '.' },
      'To order numbers, compare the biggest place first.', 'Then the next place, until every number has its spot.');
  };
  G.bigUnits = function (level) {
    var facts = [['10 hundreds', '1 thousand', 1000], ['10 thousands', '1 ten thousand', 10000], ['10 ten thousands', '1 hundred thousand', 100000], ['10 hundred thousands', '1 million', 1000000]];
    var f = P(level === 1 ? facts.slice(0, 2) : facts), right = f[1], opts = U.uniq([right].concat(U.shuffle(facts.map(function (x) { return x[1]; }).filter(function (x) { return x !== right; })).slice(0, 2)));
    return done({ skill: 'bigUnits', type: 'choice', data: { f: f[0] }, prompt: f[0] + ' = ?', say: f[0] + ' equals what?', visual: B(C(f[2])),
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === right ? null : 'place-value'); }), answer: right,
      hints: ['Ten of one place make one of the next place to the left.', f[0] + ' make the next place up.', f[0] + ' = ' + right + ' (' + C(f[2]) + ').'], explain: f[0] + ' = ' + right + ' = ' + C(f[2]) + '.' },
      'Ten of any place make one of the next bigger place.', 'Ten hundreds make one thousand. Ten thousands make one ten thousand.');
  };

  /* spiral review from the end of Math 2 */
  var S20 = CONTENT.islands.P20.generators, S19 = CONTENT.islands.P19.generators, S17 = CONTENT.islands.P17.generators;
  ['div23', 'div45', 'divStory', 'mulFact', 'add4', 'sub4', 'expanded', 'clockTime', 'shadedFraction', 'coordRead', 'perimeterCm', 'add2', 'sub2'].forEach(function (k) { G[k] = S20[k] || S19[k] || S17[k]; });
  G.followCode = S20.followCode; G.binNumber = S20.binNumber;

  Help.extend({
    m3add: { title: 'Addition strategies', steps: [
      ['Count on from the bigger number. Use doubles and near doubles: 6 + 7 is 6 + 6 + 1.', function () { return B('6 + 7 = 13'); }],
      ['Make 10: 8 + 5 → 8 + 2 = 10, then 10 + 3 = 13.', function () { return '<div class="row" style="justify-content:center">' + Models.tenFrame(10, 'duck') + Models.tenFrame(3, 'duck') + '</div>'; }]] },
    m3fam: { title: 'Fact families', steps: [
      ['A fact family uses the same three numbers: 6, 8, and 14.', function () { return B('6 + 8 = 14 · 8 + 6 = 14 · 14 − 6 = 8 · 14 − 8 = 6'); }],
      ['A missing addend: n + 8 = 14. Subtract: 14 − 8 = 6, so n = 6.', function () { return B('n + 8 = 14 → n = 6'); }]] },
    m3pv: { title: 'Place value to a million', steps: [
      ['Each place is worth 10 times the place to its right.', function () { return chart(352614); }],
      ['Standard: 352,614. Expanded: 300,000 + 50,000 + 2,000 + 600 + 10 + 4.', function () { return B('352,614'); }]] },
    m3round: { title: 'Rounding and comparing', steps: [
      ['Round 46 to the nearest ten: 46 is between 40 and 50. Halfway is 45, so 46 rounds up to 50.', function () { return Models.numberLine(40, 50, { mark: 46 }); }],
      ['Compare from the biggest place: 4,582 < 4,620 because 5 hundreds < 6 hundreds.', function () { return B('4,582 < 4,620'); }]] }
  }, { addFact: 'm3add', doubles: 'm3add', make10: 'm3add', subFact: 'm3add', subAll: 'm3add', addends3: 'm3add', associative: 'm3add', missingAddend: 'm3fam', factFamily: 'm3fam', checkSub: 'm3fam', wordFact: 'm3fam',
    forms3: 'm3pv', moreLess: 'm3pv', evenOdd3: 'm3pv', digitVal: 'm3pv', formsBig: 'm3pv', bigUnits: 'm3pv', round: 'm3round', compareBig: 'm3round', orderNums: 'm3round' });

  var SKILLS = { addFact: 'Addition facts with strategies', doubles: 'Doubles and near doubles', make10: 'Make 10 to add', subFact: 'Subtraction facts with strategies', subAll: 'Zero, all, and from 10',
    addends3: 'Adding 3 or 4 numbers', associative: 'The Associative Property', missingAddend: 'Missing addends (n)', factFamily: 'Fact families', checkSub: 'Checking subtraction', wordFact: 'Missing-addend word problems',
    forms3: '3-digit number forms', moreLess: '1, 10, or 100 more or less', evenOdd3: 'Even and odd', digitVal: 'Value of a digit', formsBig: 'Big number forms', round: 'Rounding', compareBig: 'Comparing big numbers',
    orderNums: 'Ordering numbers', bigUnits: 'Ten of one place = one of the next',
    div23: 'Dividing by 2 or 3', div45: 'Dividing by 4 or 5', divStory: 'Division word problems', mulFact: 'Multiplication facts', add4: 'Adding 4-digit numbers', sub4: 'Subtracting 4-digit numbers',
    expanded: 'Standard and expanded form', clockTime: 'Telling time', shadedFraction: 'Writing fractions', coordRead: 'Coordinate graphs', perimeterCm: 'Perimeter (metric)', add2: '2-digit adding', sub2: '2-digit subtracting',
    followCode: 'Following a program', binNumber: 'Binary numbers' };

  CONTENT.islands.M1 = {
    id: 'M1', name: 'Lantern Lagoon', sea: 'bright',
    bju: 'BJU Press Math 3 (5th ed.), Chapter 1: Addition & Subtraction Facts — lessons 1–8',
    keeper: { name: 'Capitán Nico', art: 'nico', voice: 'keeperM',
      greet: [{ t: '¡Bienvenido a las Islas Brillantes!', lang: 'es' }, 'Welcome to the Bright Isles, captain! I am Capitán Nico. I have sailed these waters for fifty years. Here every island is bigger, and so is the math! Let\'s start with the facts every sailor needs.'],
      greetText: '<b>¡Bienvenido a las Islas Brillantes!</b><br><i>(byehn-veh-NEE-doh ah lahs EES-lahs bree-YAHN-tehs!)</i><br>Welcome to the Bright Isles, captain! I am Capitán Nico. I have sailed these waters for fifty years. Here every island is bigger, and so is the math! Let\'s start with the facts every sailor needs.' },
    factSets: ['add', 'sub'],
    missions: [
      { id: 'M1-m1', icon: 'star', title: 'Fact Family Houses', shells: 20, text: 'Draw a house with three numbers on the roof (like 6, 8, 14). Write the four facts in the house. Make three houses.' },
      { id: 'M1-m2', icon: 'book', title: 'Make-10 Cards', shells: 15, text: 'Make cards for 9 + 5, 8 + 6, and 7 + 5. On the back, show how you make 10 first.' },
      { id: 'M1-m3', icon: 'heart', title: 'Serve with Math', shells: 20, text: 'Find a way to use math to help someone this week: count supplies, set the table, or measure for a recipe.' },
      { id: 'M1-m4', icon: 'crate', title: 'Doubles Race', shells: 15, text: 'Say a number to a parent; they say its double. Then switch! Can you go all the way to 9 + 9?' }
    ],
    generators: G,
    skillNames: SKILLS,
    verse: { ref: 'Psalm 100:2', version: 'KJV', text: 'Serve the LORD with gladness: come before his presence with singing.' },
    story: {
      title: 'Everyone Built a Part', ref: 'Nehemiah 4:6 (ESV)',
      panels: [
        { say: 'Here is a true story from the Bible. The wall around Jerusalem was broken down. Nehemiah prayed, and God sent him to rebuild it.' },
        { say: 'Every family worked on one part of the wall, next to their own house. Part by part, the wall grew.', quote: '"So we built the wall. And all the wall was joined together to half its height, for the people had a mind to work."' },
        { say: 'All the parts added up to one strong wall! When we each do our part with a glad heart, we serve God and each other.' }
      ],
      question: { prompt: 'How did the people rebuild the wall?', choices: ['Every family built one part', 'One man built it all', 'They never finished it'], answer: 'Every family built one part',
        right: 'Yes! Every family built a part, and the parts added up to a whole wall.', after: 'Now let\'s help Capitán Nico!', wrong: 'Listen again: every family worked on one part of the wall.' }
    },
    quests: [
      { id: 'M1-1', num: 1, lesson: 1, title: 'Addition Strategies', kind: 'lesson', mastered: ['Use counting on, doubles, near doubles, and make 10'], pre: ['addFact', 'doubles', 'make10'],
        objectives: ['Solve addition facts by counting on and the Identity Property', 'Compose 10 on a ten frame and a number line', 'Apply the doubles strategy to double and near double facts', 'Apply the make 10 strategy to find a sum of more than 10'],
        slides: [
          { say: 'Welcome to Lantern Lagoon! Good sailors know their facts by heart. Here are some tricks to help.', visual: function () { return Art.keeper('nico', 120); } },
          { say: 'Count on: start at the bigger number. Nine plus two: nine… ten, eleven.', visual: function () { return NL(0, 18, { mark: 9, hops: [9, 11] }); } },
          { say: 'Doubles: seven plus seven is fourteen. Near doubles: seven plus eight is fourteen plus one more, fifteen.', visual: function () { return B('7 + 7 = 14') + B('7 + 8 = 15'); } },
          { say: 'Make ten: eight plus five. Move two from the five to the eight to make ten. Ten plus three is thirteen.', visual: function () { return '<div class="row" style="justify-content:center">' + Models.tenFrame(10, 'duck') + Models.tenFrame(3, 'duck') + '</div>' + B('8 + 5 = 13'); } },
          { say: 'And the Identity Property: any number plus zero is that same number.', visual: function () { return B('12 + 0 = 12'); } }
        ],
        practice: ['addFact', 'doubles', 'make10'],
        today: ['addFact', 'doubles', 'make10', 'addFact', 'make10'], review: ['mulFact', 'div23'],
        explain: { q: 'How can you use make 10 to find 9 + 6?', options: ['Move 1 to the 9 to make 10, then 10 + 5 = 15.', 'Count back from 9.', 'Take 6 away from 9.'], answer: 0 },
        worldview: 'God made our minds able to learn and remember. We can use what we know to serve Him.' },
      { id: 'M1-2', num: 2, lesson: 2, title: 'Subtraction Strategies', kind: 'lesson', mastered: ['Count back', 'Use the Zero Property', 'Subtract from 10'], pre: ['subFact', 'subAll', 'subFact'],
        objectives: ['Solve subtraction facts by counting back and the Zero Property', 'Interpret subtracting all and nearly all', 'Subtract from 10'],
        slides: [
          { say: 'Count back for small numbers. Twelve minus two: eleven, ten.', visual: function () { return NL(0, 18, { mark: 12 }) + B('12 − 2 = 10'); } },
          { say: 'Subtract zero, and nothing changes. Subtract all, and zero is left. Subtract nearly all, and one is left.', visual: function () { return B('9 − 0 = 9 · 9 − 9 = 0 · 9 − 8 = 1'); } },
          { say: 'Subtract from ten with a ten frame. Ten minus four leaves six.', visual: function () { return Models.tenFrame(6, 'duck') + B('10 − 4 = 6'); } },
          { say: 'Think addition! Fifteen minus seven: seven plus what makes fifteen? Eight.', visual: function () { return B('7 + 8 = 15 → 15 − 7 = 8'); } }
        ],
        practice: ['subFact', 'subAll', 'subFact'],
        today: ['subFact', 'subAll', 'subFact', 'subAll', 'subFact'], review: ['addFact', 'div45'],
        explain: { q: 'What is 13 − 13?', options: ['0, because you took away all of it.', '13, because nothing changes.', '1, because one is left.'], answer: 0 },
        worldview: 'When we give something away, God can fill us up again. He always provides.' },
      { id: 'M1-3', num: 3, lesson: 3, title: 'Three and Four Addends', kind: 'lesson', mastered: ['Use the Associative Property', 'Add 3 or 4 numbers'], pre: ['addends3', 'associative', 'addends3'],
        objectives: ['Apply the Associative Property of Addition to 3-addend problems', 'Solve 3- and 4-addend problems by using strategies', 'Recall the reason why people can use math (BWS)'],
        slides: [
          { say: 'Here are three numbers: four plus six plus five. We can add any two first.', visual: function () { return B('4 + 6 + 5'); } },
          { say: 'Look for ten! Four plus six is ten. Ten plus five is fifteen.', visual: function () { return B('(4 + 6) + 5 = 15'); } },
          { say: 'The Associative Property says grouping does not change the sum. Four plus, six plus five, is fifteen too.', visual: function () { return B('4 + (6 + 5) = 15'); } },
          { say: 'People can use math because God made the world orderly. Math works the same way every time!', visual: function () { return Art.keeper('nico', 110); } }
        ],
        practice: ['addends3', 'associative', 'addends3'],
        today: ['addends3', 'associative', 'addends3', 'addFact', 'addends3'], review: ['subFact', 'add4'],
        explain: { q: 'Why can we group numbers in any order to add them?', options: ['The Associative Property: grouping does not change the sum.', 'Because the first number is always biggest.', 'Because adding always makes 10.'], answer: 0 },
        worldview: 'God made the world orderly, so math always works. That is why we can trust it to serve others.' },
      { id: 'M1-4', num: 4, lesson: 4, title: 'Missing Addends', kind: 'lesson', mastered: ['Use the Commutative Property', 'Find a missing addend n'], pre: ['missingAddend', 'factFamily', 'wordFact'],
        objectives: ['Apply the Commutative Property of Addition', 'Relate addition and subtraction with fact families', 'Complete a missing-addend equation with a variable', 'Solve a missing-addend word problem'],
        slides: [
          { say: 'The Commutative Property: six plus eight and eight plus six have the same sum, fourteen.', visual: function () { return B('6 + 8 = 8 + 6'); } },
          { say: 'A fact family uses the same three numbers. Six, eight, and fourteen make four facts.', visual: function () { return B('6 + 8 = 14 · 8 + 6 = 14') + B('14 − 6 = 8 · 14 − 8 = 6'); } },
          { say: 'Sometimes a letter stands for a missing number. n plus eight equals fourteen. Fourteen minus eight is six, so n is six.', visual: function () { return B('n + 8 = 14') + B('n = 6'); } }
        ],
        practice: ['missingAddend', 'factFamily', 'wordFact'],
        today: ['missingAddend', 'factFamily', 'wordFact', 'missingAddend', 'addends3'], review: ['subAll', 'divStory'],
        explain: { q: 'How do you find n in n + 7 = 15?', options: ['Subtract: 15 − 7 = 8, so n = 8.', 'Add: 15 + 7 = 22.', 'n is always 1.'], answer: 0 },
        worldview: 'Even when something is missing, God knows the answer. Nothing is hidden from Him.' },
      { id: 'M1-5', num: 5, lesson: 5, title: 'Fact Families for 13 and 14', kind: 'lesson', mastered: ['Use fact families for 13 and 14', 'Solve word problems with a related fact'], pre: ['factFamily', 'missingAddend', 'wordFact'],
        objectives: ['Relate addition and subtraction by using fact families', 'Complete a missing-addend equation that contains a variable', 'Solve a missing-addend word problem by using a related fact', 'Explain what God created people to do with math (BWS)'],
        slides: [
          { say: 'Thirteen has fact families: nine and four, eight and five, seven and six.', visual: function () { return B('9 + 4 · 8 + 5 · 7 + 6 = 13'); } },
          { say: 'Fourteen too: nine and five, eight and six, seven and seven.', visual: function () { return B('9 + 5 · 8 + 6 · 7 + 7 = 14'); } },
          { say: 'God created people to work and to care for His world. Math helps us do that work well.', visual: function () { return '<span style="font-size:3rem">🛠️ 🌍 ❤️</span>'; } }
        ],
        practice: ['factFamily', 'missingAddend', 'wordFact'],
        today: ['factFamily', 'missingAddend', 'wordFact', 'subFact', 'factFamily'], review: ['make10', 'sub4'],
        explain: { q: 'What did God create people to do with math?', options: ['Work and care for His world and others.', 'Only pass tests.', 'Nothing important.'], answer: 0 },
        worldview: 'God gave Adam work to do in the garden. Our work, done well, honors Him.' },
      { id: 'M1-6', num: 6, lesson: 6, title: 'Fact Families to 18', kind: 'lesson', mastered: ['Use fact families to 18', 'Check subtraction with addition'], pre: ['checkSub', 'factFamily', 'wordFact'],
        objectives: ['Relate addition and subtraction by using fact families', 'Check an addition problem by using a related subtraction fact', 'Solve a word problem', 'Give an example of how people use math to accomplish a task (BWS)'],
        slides: [
          { say: 'The biggest facts: nine plus nine is eighteen. Eighteen minus nine is nine.', visual: function () { return B('9 + 9 = 18 · 18 − 9 = 9'); } },
          { say: 'Check subtraction by adding. Sixteen minus seven is nine. Nine plus seven is sixteen. It checks!', visual: function () { return B('16 − 7 = 9 ✓ 9 + 7 = 16'); } },
          { say: 'A ship\'s cook counts food for the crew. A builder counts boards. People use math to get real jobs done!', visual: function () { return '<span style="font-size:3rem">🍲 🪵 ⛵</span>'; } }
        ],
        practice: ['checkSub', 'factFamily', 'wordFact'],
        today: ['checkSub', 'factFamily', 'wordFact', 'missingAddend', 'addFact'], review: ['associative', 'mulFact'],
        explain: { q: 'How can you check 15 − 6 = 9?', options: ['Add 9 + 6 and see if it makes 15.', 'Subtract 9 − 6.', 'Count to 15.'], answer: 0 },
        worldview: 'Checking our work is faithful work. God sees work done with care.' },
      { id: 'M1-7', num: 7, lesson: 7, title: 'Lagoon Review', kind: 'review', mastered: ['Remember everything from Lantern Lagoon', 'Build the memory verse, Psalm 100:2'],
        objectives: ['Apply skills presented in Chapter 1 to prepare for the test'],
        mix: ['addFact', 'doubles', 'make10', 'subFact', 'subAll', 'addends3', 'associative', 'missingAddend', 'factFamily', 'checkSub', 'wordFact'],
        worldview: 'Serve the LORD with gladness! Our math can be a gift to Him.' },
      { id: 'M1-8', num: 8, lesson: 8, title: 'Lighthouse Challenge', kind: 'boss', mastered: ['Show what you know about addition and subtraction facts', 'Relight the Lantern Lagoon lighthouse!'],
        objectives: ['Apply skills presented in Chapter 1 by taking the test'],
        mix: ['addFact', 'doubles', 'make10', 'subFact', 'subAll', 'addends3', 'associative', 'missingAddend', 'factFamily', 'checkSub', 'wordFact'],
        worldview: 'The first light of the Bright Isles shines! Serve the LORD with gladness.' }
    ]
  };

  CONTENT.islands.M2 = {
    id: 'M2', name: 'Million Mesa', sea: 'bright',
    bju: 'BJU Press Math 3 (5th ed.), Chapter 2: Place Value to 1,000,000 — lessons 9–15',
    keeper: { name: 'Profesora Sofía', art: 'sofia', voice: 'keeperF',
      greet: [{ t: '¡Hola, capitán! ¡Los números son maravillosos!', lang: 'es' }, 'Hello, captain! Numbers are marvelous! I am Profesora Sofía. I count the birds that nest on Million Mesa. There are thousands and thousands of them, so I need place value!'],
      greetText: '<b>¡Hola, capitán! ¡Los números son maravillosos!</b><br><i>(OH-lah, kah-pee-TAHN! lohs NOO-meh-rohs sohn mah-rah-bee-YOH-sohs!)</i><br>Hello, captain! Numbers are marvelous! I am Profesora Sofía. I count the birds that nest on Million Mesa. There are thousands and thousands of them, so I need place value!' },
    factSets: ['add', 'sub', 'mul'],
    missions: [
      { id: 'M2-m1', icon: 'book', title: 'Number Detective', shells: 20, text: 'Find a big number in a book, newspaper or map (like a population). Write it in standard, expanded and word form.' },
      { id: 'M2-m2', icon: 'chart', title: 'Rounding Road Trip', shells: 15, text: 'Look at prices or distances. Round each one to the nearest ten and the nearest hundred.' },
      { id: 'M2-m3', icon: 'star', title: 'Order Up!', shells: 15, text: 'Write 5 four-digit numbers on cards. Put them in order from least to greatest. Have a parent check!' },
      { id: 'M2-m4', icon: 'heart', title: 'Count God\'s Creatures', shells: 20, text: 'Look up how many kinds of birds, fish or insects God made. Say the big number out loud and thank Him!' }
    ],
    generators: G,
    skillNames: SKILLS,
    verse: { ref: 'Psalm 147:5', version: 'KJV', text: 'Great is our Lord, and of great power: his understanding is infinite.' },
    story: {
      title: 'Counting God\'s People', ref: 'Numbers 1:46 (ESV)',
      panels: [
        { say: 'Here is a true story from the Bible. God\'s people were traveling through the wilderness. God told Moses to count the men in each family.' },
        { say: 'They counted family by family, tribe by tribe. It was a huge number!', quote: '"All those listed were 603,550."' },
        { say: 'Six hundred three thousand, five hundred fifty! God knew every one of them by name, and He cared for them all.' }
      ],
      question: { prompt: 'How many men were counted?', choices: ['603,550', '35', '1,000'], answer: '603,550',
        right: 'Yes! Six hundred three thousand, five hundred fifty, and God knew every one.', after: 'Now let\'s help Profesora Sofía count!', wrong: 'Listen again: six hundred three thousand, five hundred fifty.' }
    },
    quests: [
      { id: 'M2-1', num: 1, lesson: 9, title: 'Writing 3-Digit Numbers', kind: 'lesson', mastered: ['Write 3-digit numbers in standard, expanded, and word form', 'Find 1, 10, or 100 more or less'], pre: ['forms3', 'moreLess', 'evenOdd3'],
        objectives: ['Determine whether a number is even or odd', 'Represent a 2- or 3-digit number with place value manipulatives', 'Write a 3-digit number in standard, expanded, and word forms', 'Identify the number that is 1, 10, or 100 more or less', 'Recall that God created a world that shows patterns (BWS)'],
        slides: [
          { say: 'Welcome to Million Mesa! This number is three hundred forty-seven.', visual: function () { return Art.keeper('sofia', 110) + Models.pvBlocks(0, 3, 4, 7, 320); } },
          { say: 'Standard form: 347. Expanded form: 300 plus 40 plus 7. Word form: three hundred forty-seven.', visual: function () { return chart(347) + B('300 + 40 + 7'); } },
          { say: 'Ten more changes the tens: 357. One hundred less changes the hundreds: 247.', visual: function () { return B('347 → 357 · 347 → 247'); } },
          { say: 'God made a world full of patterns, like the pattern of place value: each place is ten times the one before.', visual: function () { return B('1 · 10 · 100'); } }
        ],
        practice: ['forms3', 'moreLess', 'evenOdd3'],
        today: ['forms3', 'moreLess', 'evenOdd3', 'forms3', 'moreLess'], review: ['addFact', 'subFact'],
        explain: { q: 'What is 10 more than 395?', options: ['405', '396', '495'], answer: 0 },
        worldview: 'God made a world full of patterns. Patterns show that He is a God of order.' },
      { id: 'M2-2', num: 2, lesson: 10, title: 'Writing 4-Digit Numbers', kind: 'lesson', mastered: ['Know that 10 hundreds = 1 thousand', 'Tell the value of a digit', 'Write 4-digit forms'], pre: ['digitVal', 'formsBig', 'bigUnits'],
        objectives: ['Identify 10 hundreds as 1 thousand', 'Identify the value of a digit in a 4-digit number', 'Write a 4-digit number in standard, expanded, and word forms'],
        slides: [
          { say: 'Ten hundreds make one thousand.', visual: function () { return Models.pvBlocks(0, 10, 0, 0, 380) + '<span class="g1op">=</span>' + Models.pvBlocks(1, 0, 0, 0, 80); } },
          { say: 'In 5,283, the five is worth five thousand. The two is worth two hundred.', visual: function () { return chart(5283, 3); } },
          { say: 'Word form: five thousand, two hundred eighty-three. We say thousand when we reach the comma.', visual: function () { return B('5,283'); } }
        ],
        practice: ['digitVal', 'formsBig', 'bigUnits'],
        today: ['digitVal', 'formsBig', 'bigUnits', 'digitVal', 'formsBig'], review: ['forms3', 'make10'],
        explain: { q: 'In 7,416, what is the 4 worth?', options: ['400', '4', '4,000'], answer: 0 },
        worldview: 'Every digit has a place. In God\'s family, every person has a place too.' },
      { id: 'M2-3', num: 3, lesson: 11, title: 'Rounding Numbers', kind: 'lesson', mastered: ['Round to the nearest ten, hundred, or thousand'], pre: ['round', 'round', 'moreLess'],
        objectives: ['Round numbers to the nearest ten, hundred, or one thousand', 'Explain why people can use numbers to describe patterns (BWS)'],
        slides: [
          { say: 'Rounding gives a number that is close and easy to use. Forty-six is between forty and fifty.', visual: function () { return NL(40, 50, { mark: 46 }); } },
          { say: 'Halfway is forty-five. Forty-six is past halfway, so it rounds up to fifty.', visual: function () { return NL(40, 50, { mark: 46 }) + B('46 → 50'); } },
          { say: 'Round 3,240 to the nearest thousand. It is between 3,000 and 4,000, and less than halfway, so it rounds to 3,000.', visual: function () { return B('3,240 → 3,000'); } }
        ],
        practice: ['round', 'round', 'moreLess'],
        today: ['round', 'round', 'digitVal', 'round', 'formsBig'], review: ['checkSub', 'mulFact'],
        explain: { q: 'Round 65 to the nearest ten.', options: ['70, because halfway rounds up.', '60, because 6 is the tens digit.', '65 stays 65.'], answer: 0 },
        worldview: 'God\'s world is orderly, so numbers can describe it. Rounding helps us talk about big things simply.' },
      { id: 'M2-4', num: 4, lesson: 12, title: 'Comparing Numbers', kind: 'lesson', mastered: ['Know 10 thousands = 1 ten thousand', 'Compare 4- and 5-digit numbers'], pre: ['compareBig', 'digitVal', 'bigUnits'],
        objectives: ['Identify 10 one thousands as 1 ten thousand', 'Identify the value of a digit in a 5-digit number', 'Write a 5-digit number in standard, expanded, and word forms', 'Compare 4- and 5-digit numbers with >, <, or ='],
        slides: [
          { say: 'Ten thousands make one ten thousand: 10,000.', visual: function () { return chart(10000, 4); } },
          { say: 'Compare 45,820 and 45,290. Start at the biggest place. The ten thousands match. The thousands match.', visual: function () { return chart(45820) + chart(45290); } },
          { say: 'The hundreds are different: eight hundreds is more than two hundreds. So 45,820 is greater than 45,290.', visual: function () { return B('45,820 > 45,290'); } }
        ],
        practice: ['compareBig', 'digitVal', 'bigUnits'],
        today: ['compareBig', 'digitVal', 'formsBig', 'compareBig', 'bigUnits'], review: ['round', 'wordFact'],
        explain: { q: 'Where do you start comparing two big numbers?', options: ['At the biggest place, on the left.', 'At the ones place.', 'With the biggest digit anywhere.'], answer: 0 },
        worldview: 'God\'s love is greater than any number we can write.' },
      { id: 'M2-5', num: 5, lesson: 13, title: 'Ordering Numbers', kind: 'lesson', mastered: ['Order numbers from least to greatest', 'Read numbers to a million'], pre: ['orderNums', 'bigUnits', 'compareBig'],
        objectives: ['Order 4-digit numbers from least to greatest', 'Identify 10 ten thousands as 1 hundred thousand', 'Identify 10 hundred thousands as 1 million', 'Write a 6-digit number in standard, expanded, and word forms', 'Compare 6-digit numbers', 'Explain how place value helps people describe patterns in God\'s world (BWS)'],
        slides: [
          { say: 'Put these in order from least to greatest: 4,512, 4,125, 5,214. Compare the thousands, then the hundreds.', visual: function () { return B('4,125 · 4,512 · 5,214'); } },
          { say: 'Ten ten thousands make one hundred thousand. Ten hundred thousands make one million!', visual: function () { return B('100,000') + B('1,000,000'); } },
          { say: 'Six hundred three thousand, five hundred fifty: that is how many men Moses counted. Place value helps us read numbers that big!', visual: function () { return chart(603550); } }
        ],
        practice: ['orderNums', 'bigUnits', 'compareBig'],
        today: ['orderNums', 'compareBig', 'formsBig', 'orderNums', 'digitVal'], review: ['round', 'addends3'],
        explain: { q: 'How many hundred thousands make one million?', options: ['10', '100', '1,000'], answer: 0 },
        worldview: 'God\'s understanding has no limit. Even a million is small to Him.' },
      { id: 'M2-6', num: 6, lesson: 14, title: 'Mesa Review', kind: 'review', mastered: ['Remember everything from Million Mesa', 'Build the memory verse, Psalm 147:5'],
        objectives: ['Apply skills presented in Chapter 2 to prepare for the test'],
        mix: ['forms3', 'moreLess', 'evenOdd3', 'digitVal', 'formsBig', 'bigUnits', 'round', 'compareBig', 'orderNums'],
        worldview: 'Great is our Lord, and of great power. His understanding is infinite!' },
      { id: 'M2-7', num: 7, lesson: 15, title: 'Lighthouse Challenge', kind: 'boss', mastered: ['Show what you know about place value to a million', 'Relight the Million Mesa lighthouse!'],
        objectives: ['Apply skills presented in Chapter 2 by taking the test'],
        mix: ['forms3', 'moreLess', 'evenOdd3', 'digitVal', 'formsBig', 'bigUnits', 'round', 'compareBig', 'orderNums'],
        worldview: 'The light shines over Million Mesa! Great is our Lord.' }
    ]
  };
})();
