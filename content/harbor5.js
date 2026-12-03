/* LANTERN HARBOR, district H10: Ice Pond (BJU Press Math 1, 5th ed., chapter 10: Subtraction Facts to 12, lessons 75–83). */
(function () {
  var S = G1.S, M = G1.make, R = U.rand, P = U.pick, W = G1.W, NW = G1.NW;
  function big(t) { return '<span class="g1num">' + t + '</span>'; }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function numCh(n, lo, hi, err) { var o = [n], t = 0; while (o.length < 3 && t++ < 60) { var x = n + P([-2, -1, 1, 2]); if (x >= lo && x <= hi && o.indexOf(x) < 0) o.push(x); }
    return U.shuffle(o).map(function (x) { return { html: big(x), value: String(x), err: x === n ? null : err, say: NW(x) }; }); }
  function NL(o) { return Models.numberLine(0, 12, o || {}); }

  S.countBack = function (o, l) {
    var b = P([1, 2]), a = R(b + 1, 12), n = a - b;
    return { readOut: true, skill: 'countBack', type: 'choice', data: { a: a, b: b }, prompt: big(a + ' − ' + b + ' = ?'), say: W[a] + ' minus ' + W[b] + ' equals what? Count back.', visual: NL({ mark: a }),
      choices: numCh(n, 0, 12, 'count-back'), answer: String(n), key: 'countBack', hints: ['Start at ' + a + ' and hop back ' + b + '.', 'Count back: ' + (b === 1 ? (a - 1) : (a - 1) + ', ' + (a - 2)) + '.'], explain: a + ' − ' + b + ' = ' + n + '.',
      walk: [{ say: 'Put your finger on ' + W[a] + '.', show: NL({ mark: a }) }, { say: 'Hop back ' + W[b] + '. Where do you land?', show: NL({ mark: a }), ask: { type: 'number', answer: n }, final: true }] };
  };
  S.subAllNone = function (o, l) {
    var a = R(2, 12), k = P(['zero', 'all', 'nearly']), b = k === 'zero' ? 0 : k === 'all' ? a : a - 1, n = a - b;
    return { readOut: true, skill: 'subAllNone', type: 'choice', data: { a: a, b: b }, prompt: big(a + ' − ' + b + ' = ?'), say: W[a] + ' minus ' + W[b] + ' equals what?', visual: Models.row(a, 'fish', '#3b8fd9', b, 420),
      choices: numCh(n, 0, 12, 'zero'), answer: String(n), key: 'subZero', hints: [k === 'zero' ? 'Take away zero: nothing changes.' : k === 'all' ? 'Take away all of them: zero are left.' : 'Take away all but one: one is left.'], explain: a + ' − ' + b + ' = ' + n + '.' };
  };
  S.compareSub = function (o, l) {
    var a = R(5, 12), b = R(1, a - 1), n = a - b, t = P([['Tim has ' + W[a] + ' skates. Ann has ' + W[b] + ' skates. How many more skates does Tim have?', 'star'],
      ['There are ' + W[a] + ' ducks and ' + W[b] + ' geese on the pond. How many more ducks than geese?', 'duck'], ['Mia made ' + W[a] + ' snowballs. Sam made ' + W[b] + '. How many more did Mia make?', 'star']]);
    var text = cap(t[0]);
    return { readOut: true, skill: 'compareSub', type: 'choice', data: { a: a, b: b }, prompt: text, say: text, visual: '<div>' + Models.row(a, t[1], '#3b8fd9', 0, 600) + '</div><div>' + Models.row(b, t[1], '#e5533d', 0, 600) + '</div>',
      choices: numCh(n, 0, 12, 'compare-sub'), answer: String(n), key: 'compareSub', hints: ['Line them up and match them one to one.', 'Count the extra ones. Or subtract: ' + a + ' − ' + b + '.'], explain: a + ' − ' + b + ' = ' + n + ' more.' };
  };
  S.doubleSub = function (o, l) {
    var d = R(1, 6), a = d * 2;
    return { readOut: true, skill: 'doubleSub', type: 'choice', data: { a: a, b: d }, prompt: big(d + ' + ' + d + ' = ' + a) + ' So, ' + big(a + ' − ' + d + ' = ?'), say: W[d] + ' plus ' + W[d] + ' equals ' + W[a] + '. So, ' + W[a] + ' minus ' + W[d] + ' equals what?', visual: Models.domino(d, d, 100, true),
      choices: numCh(d, 0, 12, 'doubles'), answer: String(d), key: 'doubles', hints: ['Use the double: ' + d + ' + ' + d + ' = ' + a + '.', 'Take away one side of the domino.'], explain: a + ' − ' + d + ' = ' + d + '.' };
  };
  S.subFrom10 = function (o, l) {
    var b = R(1, 9), n = 10 - b;
    return { readOut: true, skill: 'subFrom10', type: 'choice', data: { a: 10, b: b }, prompt: big('10 − ' + b + ' = ?'), say: 'Ten minus ' + W[b] + ' equals what?', visual: Models.tenFrame(n, 'duck'),
      choices: numCh(n, 0, 10, 'subtract'), answer: String(n), key: 'names10', hints: ['A full ten-frame is 10. Take away ' + b + '.', b + ' and ' + n + ' make ten.'], explain: '10 − ' + b + ' = ' + n + '.' };
  };
  S.missingAdd12 = function (o, l) {
    var a = R(2, 8), b = R(1, 12 - a), s = a + b, first = Math.random() < 0.4;
    return { readOut: true, skill: 'missingAdd12', type: 'choice', data: { a: a, b: b }, prompt: big((first ? '? + ' + b : a + ' + ?') + ' = ' + s), say: (first ? 'What number plus ' + W[b] : W[a] + ' plus what number') + ' equals ' + W[s] + '?', visual: NL({ mark: first ? b : a }),
      choices: numCh(first ? a : b, 0, 12, 'missing-addend'), answer: String(first ? a : b), key: 'countOn', hints: ['Start at ' + (first ? b : a) + ' and count on to ' + s + '.', 'Or subtract: ' + s + ' − ' + (first ? b : a) + '.'], explain: a + ' + ' + b + ' = ' + s + '.' };
  };
  S.factFam12 = function (o, l) {
    var hi = o.max || 12, s = R(o.min || 7, hi), a = R(1, s - 1), b = s - a; if (a === b) { a = Math.max(1, a - 1); b = s - a; }
    var fam = [a + ' + ' + b + ' = ' + s, b + ' + ' + a + ' = ' + s, s + ' − ' + a + ' = ' + b, s + ' − ' + b + ' = ' + a], wrong = P([s + ' + ' + a + ' = ' + (s + a), a + ' − ' + b + ' = ' + Math.abs(a - b), (s + 1) + ' − ' + a + ' = ' + b]);
    var opts = U.shuffle([fam[R(0, 1)], fam[R(2, 3)], wrong]);
    return { readOut: true, skill: 'factFam12', type: 'choice', data: { a: a, b: b }, prompt: 'Fact family: ' + a + ', ' + b + ', ' + s + '. Which one does NOT belong?', say: 'This fact family uses ' + W[a] + ', ' + W[b] + ', and ' + W[s] + '. Which one does not belong?', visual: '',
      choices: opts.map(function (x) { return { html: big(x), value: x, err: x === wrong ? null : 'fact-family', say: x.replace('−', 'minus').replace('+', 'plus').replace('=', 'equals') }; }), answer: wrong, key: 'factFamily',
      hints: ['A fact family uses the same three numbers.', 'The biggest number, ' + s + ', is the sum. Subtract from it.'], explain: 'The family is ' + fam.join(', ') + '.' };
  };
  S.subStory12 = function (o, l) {
    var a = R(6, 12), b = R(1, a - 1), n = a - b, t = P(['There were ' + W[a] + ' skaters on the ice. ' + W[b] + ' went home. How many skaters are left?', 'Coach Lena had ' + W[a] + ' cups of cocoa. She gave ' + W[b] + ' to cold children. How many cups are left?', W[a] + ' ducks sat by the pond. ' + W[b] + ' waddled away. How many ducks are left?']);
    t = t.replace(/(^|[.!?]\s+)([a-z])/g, function (m, x, y) { return x + y.toUpperCase(); });
    return { tapCount: true, readOut: true, skill: 'subStory12', type: 'choice', data: { a: a, b: b }, prompt: t, say: t, visual: Models.row(a, 'star', '#9fd0ff', b, 420),
      choices: numCh(n, 0, 12, 'subtract'), answer: String(n), key: 'subTo6', hints: ['Start with ' + a + '. Take away ' + b + '.', 'Count what is left, or count back.'], explain: a + ' − ' + b + ' = ' + n + '.' };
  };

  Object.assign(G1.NAMES, { countBack: 'Counting back 1 or 2', subAllNone: 'Subtracting 0, all, or nearly all', compareSub: 'How many more', doubleSub: 'Doubles to subtract', subFrom10: 'Subtracting from 10',
    missingAdd12: 'Missing addends to 12', factFam12: 'Fact families to 12', subStory12: 'Subtraction stories to 12' });
  var K = G1.KEYS;
  K.countBack = { say: 'To take away one or two, start at the big number and hop back.', html: function () { return Models.numberLine(0, 12, { mark: 9 }) + '<div>9 → 8 → 7</div>'; } };
  K.compareSub = { say: 'To find how many more, match them up. The extras are the answer. Or subtract.', html: function () { return big('7 − 4 = 3 more'); } };
  K.factFamily = { say: 'A fact family has two adding facts and two subtracting facts, all with the same three numbers.', html: function () { return big('4+7 · 7+4 · 11−4 · 11−7'); } };
  Help.extend({ g1sub12: { title: 'Subtracting to 12', video: { label: 'Adding & Subtracting! (Scratch Garden)', url: 'https://www.youtube.com/watch?v=7J1OkxuyLD0' }, steps: [
    ['Count back for 1 or 2: 11 − 2 → 10, 9.', function () { return Models.numberLine(0, 12, { mark: 11 }); }],
    ['Use what you know about adding: 5 + 7 = 12, so 12 − 7 = 5.', function () { return big('5 + 7 = 12 → 12 − 7 = 5'); }]] } },
    { countBack: 'g1sub12', subAllNone: 'g1sub12', compareSub: 'g1sub12', doubleSub: 'g1sub12', subFrom10: 'g1sub12', missingAdd12: 'g1sub12', factFam12: 'g1sub12', subStory12: 'g1sub12' });

  var V = Video.add, SG = [{ id: '7J1OkxuyLD0', label: 'Adding & Subtracting! (Scratch Garden)' }];
  V('countBack', { title: 'Counting back', tube: SG, scenes: [
    { say: 'Eleven minus two. Start at eleven and hop back two: ten, nine. Nine!', show: function () { return Models.numberLine(0, 12, { mark: 11 }) + big('11 − 2 = 9'); } },
    { say: 'Take away zero and nothing changes. Take away all, and zero are left. Take away all but one, and one is left!', show: function () { return big('8 − 0 = 8 · 8 − 8 = 0 · 8 − 7 = 1'); } }
  ] });
  V('compareSub', { title: 'How many more?', tube: SG, scenes: [
    { say: 'Seven ducks and four geese. Match each goose with a duck. Three ducks have no partner.', show: function () { return '<div>' + Models.row(7, 'duck', '#ffd23f', 0, 420) + '</div><div>' + Models.row(4, 'duck', '#9fd0ff', 0, 420) + '</div>'; } },
    { say: 'There are three more ducks. Seven minus four equals three!', show: function () { return big('7 − 4 = 3'); } }
  ] });
  V('factFamily12', { title: 'Fact families', tube: SG, scenes: [
    { say: 'Five, seven, and twelve are a family. Five plus seven is twelve. Seven plus five is twelve.', show: function () { return big('5 + 7 = 12 · 7 + 5 = 12'); } },
    { say: 'Twelve minus five is seven. Twelve minus seven is five. Four facts, one family!', show: function () { return big('12 − 5 = 7 · 12 − 7 = 5'); } }
  ] });

  var G = {
    countBack: M('countBack'), allNone: M('subAllNone'), compare: M('compareSub'), doubleSub: M('doubleSub'), from10: M('subFrom10'), missing: M('missingAdd12'),
    fam10: M('factFam12', { min: 7, max: 10 }), fam11: M('factFam12', { min: 11, max: 11 }), fam12: M('factFam12', { min: 12, max: 12 }), story: M('subStory12'),
    half: M('halfHour'), frac: M('fracShape', { dens: [2, 3, 4] }), add12: M('countOn', {}), doubles: M('doubles')
  };
  CONTENT.islands.H10 = {
    id: 'H10', course: 'harbor', name: 'Ice Pond',
    bju: 'BJU Press Math 1 (5th ed.), Chapter 10: Subtraction Facts to 12 — lessons 75–83',
    keeper: { name: 'Skater Grace', art: 'grace', voice: 'keeperF',
      greet: ['Hello, helper! I am Skater Grace. When the pond freezes, I teach the harbor children to skate. I keep count of who is on the ice, so nobody gets left behind!'],
      greetText: 'Hello, helper! I am Skater Grace. When the pond freezes, I teach the harbor children to skate. I keep count of who is on the ice, so nobody gets left behind!' },
    warmup: ['add12', 'doubles', 'half', 'frac'],
    generators: G, skillNames: G1.NAMES,
    missions: [
      { id: 'H10-x1', icon: 'star', title: 'Snack Subtract', shells: 15, text: 'Put 12 crackers on a plate. Eat some. Say the subtraction sentence. How many are left?' },
      { id: 'H10-x2', icon: 'book', title: 'Fact Family House', shells: 20, text: 'Draw a house with 3 numbers on the roof (like 4, 7, 11). Write the 4 facts inside.' },
      { id: 'H10-x3', icon: 'heart', title: 'Find the One', shells: 15, text: 'Hide 10 toys. Find 9. Which one is missing? Remember: Jesus always looks for the one!' }
    ],
    verse: { ref: 'Ephesians 4:32', version: 'KJV', text: 'And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ\'s sake hath forgiven you.' },
    story: { title: 'The Lost Sheep', ref: 'Luke 15:4 (ESV)', panels: [
      { say: 'Here is a story Jesus told. A shepherd had one hundred sheep. One day, one sheep wandered away.' },
      { say: 'One hundred take away one leaves ninety-nine. But the shepherd did not say, ninety-nine is enough.', quote: '"What man of you, having a hundred sheep, if he has lost one of them, does not leave the ninety-nine in the open country, and go after the one that is lost, until he finds it?"' },
      { say: 'He searched until he found it, and he carried it home with joy. Jesus cares about every one of us. Nobody is left out!' }],
      question: { prompt: 'What did the shepherd do when one sheep was lost?', choices: ['He searched until he found it', 'He said ninety-nine is enough', 'He went to sleep'], answer: 'He searched until he found it', right: 'Yes! He looked until he found the one.', after: 'Now let\'s help Skater Grace!', wrong: 'Listen again: he goes after the one that is lost, until he finds it.' } },
    quests: [
      { id: 'H10-1', num: 1, lesson: 75, title: 'Counting Back', kind: 'lesson', video: ['countBack'], mastered: ['Count back 1 or 2', 'Subtract 0'], pre: ['countBack', 'allNone', 'countBack'],
        objectives: ['Model subtraction by separating a set', 'Subtract by applying the Zero Principle of Subtraction', 'Subtract 1 or 2 by counting back', 'Explain how subtraction helps people explore the world (BWS)'],
        slides: [
          { say: 'Welcome to the Ice Pond! Nine children are skating. Two go home for cocoa. Count back: eight, seven. Seven are left!', visual: function () { return Art.keeper('grace', 110) + Models.numberLine(0, 12, { mark: 9 }); } },
          { say: 'If nobody leaves, we take away zero. Nine minus zero is still nine.', visual: function () { return big('9 − 0 = 9'); } }
        ],
        play: [function () { return { type: 'takeaway', a: R(6, 12), b: R(1, 3) }; }, function () { return { type: 'takeaway', a: R(8, 12), b: R(1, 3) }; }],
        practice: ['countBack', 'allNone', 'countBack'], today: ['countBack', 'allNone', 'countBack', 'story', 'countBack', 'allNone'], review: ['add12', 'frac'],
        explain: { q: 'How do you find 10 − 2 quickly?', options: ['Start at 10 and count back 2: 9, 8.', 'Count up from 2.', 'Add 10 and 2.'], answer: 0 },
        worldview: 'Subtraction helps us notice what is missing, like the shepherd who noticed one lost sheep.' },
      { id: 'H10-2', num: 2, lesson: 76, title: 'All and Nearly All', kind: 'lesson', video: ['countBack'], mastered: ['Subtract all or nearly all', 'Subtract on a number line'], pre: ['allNone', 'allNone', 'countBack'],
        objectives: ['Solve a subtraction problem by using a number line', 'Solve problems by subtracting all and nearly all'],
        slides: [
          { say: 'Eight fish under the ice. All eight swim away. Eight minus eight is zero!', visual: function () { return Models.row(8, 'fish', '#3b8fd9', 8, 380) + big('8 − 8 = 0'); } },
          { say: 'If seven swim away, one is left. Eight minus seven is one. That is subtracting nearly all.', visual: function () { return Models.row(8, 'fish', '#3b8fd9', 7, 380) + big('8 − 7 = 1'); } }
        ],
        play: [function () { var a = R(5, 12); return { type: 'takeaway', a: a, b: a - 1 }; }, function () { var a = R(4, 12); return { type: 'takeaway', a: a, b: a }; }],
        practice: ['allNone', 'allNone', 'countBack'], today: ['allNone', 'countBack', 'allNone', 'story', 'allNone', 'countBack'], review: ['doubles', 'half'],
        explain: { q: 'What is 11 − 10?', options: ['1, because nearly all were taken.', '0', '11'], answer: 0 },
        worldview: 'Even when almost everything is gone, God is still with us.' },
      { id: 'H10-3', num: 3, lesson: 77, title: 'How Many More? Doubles', kind: 'lesson', video: ['compareSub'], mastered: ['Solve how-many-more stories', 'Use doubles to subtract'], pre: ['compare', 'doubleSub', 'compare'],
        objectives: ['Solve comparison subtraction word problems', 'Relate subtraction to addition', 'Identify double facts'],
        slides: [
          { say: 'Seven ducks and four geese. How many more ducks? Match them up. Three ducks are left over. Three more!', visual: function () { return big('7 − 4 = 3'); } },
          { say: 'Doubles help subtract. Six plus six is twelve, so twelve minus six is six!', visual: function () { return Models.domino(6, 6, 100, true) + big('12 − 6 = 6'); } }
        ],
        play: [function () { return { type: 'takeaway', a: R(6, 12), b: R(2, 5) }; }, function () { return { type: 'join', a: R(2, 6), b: R(2, 5) }; }],
        practice: ['compare', 'doubleSub', 'compare'], today: ['compare', 'doubleSub', 'compare', 'doubleSub', 'story', 'countBack'], review: ['allNone', 'add12'],
        explain: { q: 'Ann has 9 mittens. Tom has 5. How do you find how many more Ann has?', options: ['Subtract: 9 − 5.', 'Add: 9 + 5.', 'Count only Tom\'s.'], answer: 0 },
        worldview: 'Sharing what we have more of is a kind thing to do.' },
      { id: 'H10-4', num: 4, lesson: 78, title: 'Missing Addend; From 10', kind: 'lesson', video: ['factFamily12'], mastered: ['Subtract from 10', 'Find a missing addend'], pre: ['from10', 'missing', 'from10'],
        objectives: ['Model subtraction from 10 by separating a set', 'Relate subtraction to addition', 'Complete missing addend equations'],
        slides: [
          { say: 'A full ten-frame has ten. Take away three, and seven are left. Ten minus three is seven.', visual: function () { return Models.tenFrame(7, 'duck') + big('10 − 3 = 7'); } },
          { say: 'Four plus what makes nine? Count on from four: five, six, seven, eight, nine. Five!', visual: function () { return big('4 + ? = 9 → 5'); } }
        ],
        play: [function () { return { type: 'tenframe', mode: 'ten', fill: R(3, 8), kind: 'duck', n: 10 }; }, function () { return { type: 'takeaway', a: 10, b: R(2, 8) }; }],
        practice: ['from10', 'missing', 'from10'], today: ['from10', 'missing', 'from10', 'missing', 'story', 'compare'], review: ['doubleSub', 'frac'],
        explain: { q: 'How can adding help you find 10 − 4?', options: ['4 + 6 = 10, so 10 − 4 = 6.', '10 + 4 = 14.', 'It cannot help.'], answer: 0 },
        worldview: 'Adding and taking away go together, like friends who help each other.' },
      { id: 'H10-5', num: 5, lesson: 79, title: 'Fact Families', kind: 'lesson', video: ['factFamily12'], mastered: ['Write fact families to 10', 'Find missing addends'], pre: ['fam10', 'missing', 'fam10'],
        objectives: ['Write addition and subtraction equations for a fact family', 'Complete missing addend equations'],
        slides: [
          { say: 'Three, five, and eight are a family. Three plus five is eight. Five plus three is eight.', visual: function () { return big('3 + 5 = 8 · 5 + 3 = 8'); } },
          { say: 'Eight minus three is five. Eight minus five is three. Four facts in one family!', visual: function () { return big('8 − 3 = 5 · 8 − 5 = 3'); } }
        ],
        play: [function () { return { type: 'join', a: R(2, 5), b: R(2, 5) }; }, function () { var a = R(7, 12); return { type: 'takeaway', a: a, b: R(2, 5) }; }],
        practice: ['fam10', 'missing', 'fam10'], today: ['fam10', 'missing', 'fam10', 'from10', 'fam10', 'story'], review: ['compare', 'half'],
        explain: { q: 'Which fact belongs with 2 + 7 = 9?', options: ['9 − 7 = 2', '7 − 2 = 5', '9 + 2 = 11'], answer: 0 },
        worldview: 'God puts us in families to love and help each other.' },
      { id: 'H10-6', num: 6, lesson: 80, title: 'Fact Families for 11', kind: 'lesson', video: ['factFamily12'], mastered: ['Use fact families for 11'], pre: ['fam11', 'missing', 'fam11'],
        objectives: ['Complete missing addend equations', 'Model subtraction from 11 by separating a set', 'Write equations for a fact family'],
        slides: [
          { say: 'Eleven has families too: four and seven, five and six, three and eight, two and nine.', visual: function () { return big('4+7 · 5+6 · 3+8 · 2+9 = 11'); } },
          { say: 'Eleven minus seven is four, because four plus seven is eleven.', visual: function () { return big('11 − 7 = 4'); } }
        ],
        play: [function () { return { type: 'takeaway', a: 11, b: R(2, 9) }; }, function () { return { type: 'join', a: R(3, 6), b: R(3, 5) }; }],
        practice: ['fam11', 'missing', 'fam11'], today: ['fam11', 'missing', 'fam11', 'story', 'fam11', 'countBack'], review: ['fam10', 'doubles'],
        explain: { q: 'If 5 + 6 = 11, what is 11 − 6?', options: ['5', '6', '17'], answer: 0 },
        worldview: 'Be kind to one another, as God is kind to us.' },
      { id: 'H10-7', num: 7, lesson: 81, title: 'Fact Families for 12', kind: 'lesson', video: ['factFamily12'], mastered: ['Use fact families for 12', 'Solve missing-addend stories'], pre: ['fam12', 'missing', 'story'],
        objectives: ['Model subtraction from 12 by separating a set', 'Write equations for a fact family', 'Complete missing addend equations for a word problem', 'Evaluate the idea that subtraction can teach people what is kind (BWS)'],
        slides: [
          { say: 'Twelve: five and seven, four and eight, three and nine, six and six.', visual: function () { return big('5+7 · 4+8 · 3+9 · 6+6 = 12'); } },
          { say: 'Grace had twelve cups of cocoa. She gave five to cold children. Seven are left. Giving away is kind!', visual: function () { return big('12 − 5 = 7') + '<span style="font-size:2.4rem">☕❤️</span>'; } }
        ],
        play: [function () { return { type: 'takeaway', a: 12, b: R(2, 9) }; }, function () { return { type: 'takeaway', a: R(9, 12), b: R(3, 8) }; }],
        practice: ['fam12', 'missing', 'story'], today: ['fam12', 'missing', 'story', 'fam12', 'compare', 'from10'], review: ['fam11', 'add12'],
        explain: { q: 'How can subtraction teach us to be kind?', options: ['When we give some away, others are blessed.', 'It cannot.', 'We should keep everything.'], answer: 0 },
        worldview: 'Giving away what we have is a way to be kind and tenderhearted.' },
      { id: 'H10-8', num: 8, lesson: 82, title: 'Ice Pond Review', kind: 'review', play: [function () { return { type: 'takeaway', a: R(7, 12), b: R(2, 6) }; }],
        mastered: ['Remember everything from the Ice Pond', 'Build the memory verse, Ephesians 4:32'], objectives: ['Recall concepts and terms from Chapter 10'],
        mix: ['countBack', 'allNone', 'compare', 'doubleSub', 'from10', 'missing', 'fam10', 'fam11', 'fam12', 'story'],
        worldview: 'Be ye kind one to another, tenderhearted, forgiving one another.' },
      { id: 'H10-9', num: 9, lesson: 83, title: 'Chapter Challenge', kind: 'boss', mastered: ['Show what you know about subtraction to 12', 'Earn a new piece for your boat!'], objectives: ['Demonstrate knowledge of Chapter 10 (chapter test)'],
        mix: ['countBack', 'allNone', 'compare', 'doubleSub', 'from10', 'missing', 'fam10', 'fam11', 'fam12', 'story'],
        worldview: 'Well done! Jesus never leaves anyone behind.' }
    ]
  };
})();
