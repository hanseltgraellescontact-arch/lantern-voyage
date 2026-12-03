/* Sharing Shore — Prelude unit P18: Introduction to Division.
   Matches BJU Press Math 2, 5th edition, Chapter 18, lessons 165–170 (Lesson Plan Overview):
   165–166 making equal sets (sets of 2 and 3), 167 exploring division (the division sign, related equations,
   missing factors), 168 relating multiplication and division, 169 review, 170 test.
   Keeper: Tía Carmen, who shares the day's catch fairly among the families of the shore. */
(function () {
  var R = U.rand, P = U.pick;
  var KINDS = [['fish', 'fish', '#3b8fd9'], ['shell', 'shells', '#ff9f8a'], ['apple', 'apples', '#e5533d'], ['star', 'starfish', '#ffb020'], ['crate', 'crates', '#c98a3a']];
  function txt(t, err, say) { return { html: '<span style="font-size:1.25rem">' + t + '</span>', value: t, err: err, say: say || t }; }
  function walk(prob, tip, tip2) {
    var s = [{ say: tip, show: prob.visual || '' }];
    if (tip2) s.push({ say: tip2, show: prob.visual || '' });
    s.push({ say: 'Now you try it.', show: prob.visual || '', ask: prob.type === 'number' ? { type: 'number', answer: prob.answer } : { type: 'choice', options: prob.choices, answer: prob.answer }, final: true });
    return s;
  }
  function done(prob, tip, tip2) { prob.walk = walk(prob, tip, tip2); return prob; }
  function B(t) { return '<span class="g1num">' + t + '</span>'; }
  /* a picture of equal sets: each set is a rounded box of icons */
  function groupsPic(sets, each, k, sz) {
    k = k || KINDS[0]; sz = sz || (each > 4 ? 24 : 30);
    var out = '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:6px 0">';
    for (var g = 0; g < sets; g++) {
      out += '<div style="background:#fff;border:3px solid #e3d8bd;border-radius:18px;padding:6px;display:flex;flex-wrap:wrap;justify-content:center;max-width:' + (Math.min(each, 3) * (sz + 4) + 16) + 'px">';
      for (var i = 0; i < each; i++) out += Art.icon(k[0], sz, k[2]);
      out += '</div>';
    }
    return out + '</div>';
  }
  /* a loose pile (not grouped yet) */
  function pilePic(n, k) {
    k = k || KINDS[0];
    var out = '<div style="display:flex;gap:2px;flex-wrap:wrap;justify-content:center;max-width:430px;margin:6px auto">';
    for (var i = 0; i < n; i++) out += Art.icon(k[0], 30, k[2]);
    return out + '</div>';
  }
  /* sets that are NOT all the same size */
  function unevenPic(counts, k) {
    var out = '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:6px 0">';
    counts.forEach(function (c) { out += '<div style="background:#fff;border:3px solid #e3d8bd;border-radius:18px;padding:6px;display:flex;flex-wrap:wrap;justify-content:center;max-width:' + (Math.min(c, 3) * 34 + 16) + 'px">'; for (var i = 0; i < c; i++) out += Art.icon(k[0], 30, k[2]); out += '</div>'; });
    return out + '</div>';
  }
  function sizes(level, only) { return only || (level === 1 ? [2] : level === 2 ? [2, 3] : [2, 3, 4, 5]); }

  var G = {};
  /* 165–166 — make equal sets; how many sets of 2 (or 3) are in a group? */
  function setsOf(skill, only) {
    return function (level) {
      var e = P(sizes(level, only)), s = R(2, level === 1 ? 4 : 6), n = e * s, k = P(KINDS);
      return done({ skill: skill, type: 'number', answer: s, data: { n: n, e: e }, prompt: 'There are ' + n + ' ' + k[1] + '. Make sets of ' + e + '. How many sets?', say: 'There are ' + n + ' ' + k[1] + '. Make sets of ' + e + '. How many sets can you make?',
        visual: level === 3 ? pilePic(n, k) : groupsPic(s, e, k),
        hints: ['Circle ' + e + ' at a time. Count the circles.', 'Count by ' + e + 's until you reach ' + n + '.', n + ' ' + k[1] + ' make ' + s + ' sets of ' + e + '.'], explain: n + ' ' + k[1] + ' in sets of ' + e + ' make ' + s + ' sets.' },
        'Make a set of ' + e + '. Then make another set of ' + e + '. Keep going until none are left.', 'Count the sets: count by ' + e + 's until you reach ' + n + '.');
    };
  }
  G.setsOf2 = setsOf('setsOf2', [2]);
  G.setsOf3 = setsOf('setsOf3', [3]);
  G.equalSets = function (level) {
    var e = P([2, 3, 4]), s = R(2, 4), k = P(KINDS), equal = Math.random() < 0.5, counts = [];
    for (var i = 0; i < s; i++) counts.push(e);
    if (!equal) { var j = R(0, s - 1); counts[j] = counts[j] + P([-1, 1]); }
    return done({ skill: 'equalSets', type: 'choice', data: { counts: counts }, prompt: 'Are these EQUAL sets?', say: 'Look at each set. Are these equal sets?', visual: unevenPic(counts, k),
      choices: [txt('Yes, every set is the same', equal ? null : 'equal-sets', 'Yes, every set has the same number.'), txt('No, the sets are different', equal ? 'equal-sets' : null, 'No, the sets are different.')], answer: equal ? 'Yes, every set is the same' : 'No, the sets are different',
      hints: ['Count each set.', 'Equal sets all have the same number.', equal ? 'Every set has ' + e + '.' : 'One set has a different number.'], explain: equal ? 'Every set has ' + e + ', so they are equal sets.' : 'The sets have ' + counts.join(', ') + '. They are not all the same, so they are not equal sets.',
      why: ['Equal sets have the same number in each set.', 'Equal sets must have the same color.', 'Any sets are equal sets.'] },
      'Equal sets all have the same number in them.', 'Count every set. Do they all match?');
  };
  /* 167 — the division sign, and what each number means */
  G.divSign = function (level) {
    var signs = [['÷', 'division sign', 'divided by'], ['×', 'multiplication sign', 'times'], ['+', 'plus sign', 'plus'], ['−', 'minus sign', 'minus']], want = level === 1 ? signs[0] : P(signs.slice(0, 2).concat([signs[0]]));
    return done({ skill: 'divSign', type: 'choice', data: { s: want[0] }, prompt: 'Which one is the ' + want[1].toUpperCase() + '?', say: 'Which one is the ' + want[1] + '?', visual: '',
      choices: U.shuffle(signs).map(function (s) { return { html: B(s[0]), value: s[0], err: s[0] === want[0] ? null : 'signs', say: 'the ' + s[1] }; }), answer: want[0],
      hints: [want[0] === '÷' ? 'The division sign is a line with a dot above and a dot below.' : 'The times sign looks like a tipped-over plus sign.', 'It is ' + want[0] + '.'], explain: 'The ' + want[1] + ' is ' + want[0] + '. We read it "' + want[2] + '."' },
      'The division sign has a dot on top, a line, and a dot on the bottom. We read it divided by.', 'Look for the line with two dots.');
  };
  G.divMeaning = function (level) {
    var e = P([2, 3, 4, 5]), s = R(2, 5), n = e * s, which = P(level === 1 ? ['total', 'each'] : ['total', 'each', 'sets']);
    var ask = { total: 'the ' + n, each: 'the ' + e, sets: 'the ' + s }[which];
    var opts = [['How many in all', 'total'], ['How many in each set', 'each'], ['How many sets', 'sets']];
    var right = opts.filter(function (o) { return o[1] === which; })[0][0];
    return done({ skill: 'divMeaning', type: 'choice', data: { n: n, e: e, which: which }, prompt: n + ' ÷ ' + e + ' = ' + s + '. What does ' + ask.toUpperCase() + ' tell us?', say: n + ' divided by ' + e + ' equals ' + s + '. What does ' + ask + ' tell us?',
      visual: groupsPic(s, e, P(KINDS)) + B(n + ' ÷ ' + e + ' = ' + s),
      choices: opts.map(function (o) { return txt(o[0], o[1] === which ? null : 'div-meaning'); }), answer: right,
      hints: ['The first number is how many in all.', 'The number after ÷ is how many in each set. The answer is how many sets.', 'It tells ' + right.toLowerCase() + '.'], explain: n + ' is how many in all. ' + e + ' is how many in each set. ' + s + ' is how many sets.',
      why: ['Each number in a division equation has a job.', 'All the numbers mean the same thing.', 'The biggest number is the answer.'] },
      'In ' + n + ' divided by ' + e + ' equals ' + s + ', ' + n + ' is how many in all.', e + ' is how many in each set, and ' + s + ' is how many sets.');
  };
  /* 167–168 — related multiplication and division equations */
  G.picToDiv = function (level) {
    var e = P(sizes(level)), s = R(2, 5), n = e * s, k = P(KINDS), right = n + ' ÷ ' + e + ' = ' + s;
    var opts = U.uniq([right, n + ' ÷ ' + s + ' = ' + (e + 1), (n + e) + ' ÷ ' + e + ' = ' + s, n + ' − ' + e + ' = ' + (n - e)]).slice(0, 3);
    if (opts.indexOf(right) < 0) opts[0] = right;
    return done({ skill: 'picToDiv', type: 'choice', data: { n: n, e: e }, prompt: 'Which division equation matches the picture?', say: 'There are ' + s + ' sets of ' + e + '. Which division equation matches the picture?', visual: groupsPic(s, e, k),
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === right ? null : 'div-equation', o.replace('÷', 'divided by').replace('−', 'minus').replace('=', 'equals')); }), answer: right,
      hints: ['First count how many in all.', 'There are ' + n + ' in all, in sets of ' + e + '.', n + ' ÷ ' + e + ' = ' + s + '.'], explain: n + ' in all, sets of ' + e + ', makes ' + s + ' sets: ' + right + '.',
      why: ['All, divided by how many in each set, equals the number of sets.', 'You always divide by the biggest number.', 'Division means take away one.'] },
      'Count how many in all. Then see how many are in each set.', 'In all, divided by how many in each set, equals how many sets.');
  };
  G.relatedDiv = function (level) {
    var a = R(2, 5), b = P(sizes(level).concat([2, 3])), n = a * b, right = n + ' ÷ ' + b + ' = ' + a;
    var opts = U.uniq([right, n + ' ÷ ' + (b + 1) + ' = ' + a, (n + 1) + ' ÷ ' + b + ' = ' + a, n + ' + ' + b + ' = ' + (n + b)]).slice(0, 3);
    if (opts.indexOf(right) < 0) opts[0] = right;
    return done({ skill: 'relatedDiv', type: 'choice', data: { a: a, b: b }, prompt: a + ' × ' + b + ' = ' + n + '. Which division equation goes with it?', say: a + ' times ' + b + ' equals ' + n + '. Which division equation goes with it?', visual: groupsPic(a, b, P(KINDS)),
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === right ? null : 'related-equations', o.replace('÷', 'divided by').replace('+', 'plus').replace('=', 'equals')); }), answer: right,
      hints: ['The two equations use the same three numbers.', a + ' sets of ' + b + ' make ' + n + '. So ' + n + ' in sets of ' + b + ' make ' + a + ' sets.', right + '.'], explain: a + ' × ' + b + ' = ' + n + ' and ' + right + ' use the same numbers. They are related.',
      why: ['Related equations use the same three numbers.', 'Related equations always use the number 1.', 'Any equation with a ' + n + ' is related.'] },
      a + ' times ' + b + ' is ' + n + '. That means ' + a + ' sets of ' + b + '.', 'So if we start with ' + n + ' and make sets of ' + b + ', we get ' + a + ' sets.');
  };
  G.relatedMul = function (level) {
    var a = R(2, 5), b = P([2, 3, 4, 5]), n = a * b;
    return done({ skill: 'relatedMul', type: 'number', answer: n, data: { a: a, b: b }, prompt: n + ' ÷ ' + b + ' = ' + a + ', so ' + a + ' × ' + b + ' = ___', say: n + ' divided by ' + b + ' equals ' + a + '. So ' + a + ' times ' + b + ' equals what?', visual: groupsPic(a, b, P(KINDS)),
      hints: ['Division and multiplication are related.', a + ' sets of ' + b + ' make how many in all?', a + ' × ' + b + ' = ' + n + '.'], explain: a + ' × ' + b + ' = ' + n + '. It goes with ' + n + ' ÷ ' + b + ' = ' + a + '.' },
      'These equations are a family. They use the same three numbers.', a + ' sets of ' + b + ' make how many in all?');
  };
  G.missingFactor = function (level) {
    var a = R(2, level === 1 ? 4 : 6), b = P(sizes(level).concat([2])), n = a * b, first = Math.random() < 0.5;
    return done({ skill: 'missingFactor', type: 'number', answer: first ? a : b, data: { a: a, b: b, first: first }, prompt: (first ? '___ × ' + b : a + ' × ___') + ' = ' + n, say: first ? 'What number times ' + b + ' equals ' + n + '?' : a + ' times what number equals ' + n + '?',
      visual: level === 3 ? '' : (first ? groupsPic(a, b, P(KINDS)) : groupsPic(a, b, P(KINDS))),
      hints: ['Think: how many ' + (first ? 'sets of ' + b : 'in each of the ' + a + ' sets') + ' make ' + n + '?', first ? 'Count by ' + b + 's to ' + n + '. How many counts?' : 'Use division: ' + n + ' ÷ ' + a + '.', 'The missing number is ' + (first ? a : b) + '.'],
      explain: a + ' × ' + b + ' = ' + n + ', so the missing number is ' + (first ? a : b) + '.' },
      'A missing factor is a hidden number in a times equation.', first ? 'Count by ' + b + 's until you reach ' + n + '. How many times did you count?' : 'Share ' + n + ' into ' + a + ' equal sets. How many in each?');
  };
  /* 165, 168 — word problems: equal sets help people finish a job */
  var STORIES = [
    function (n, e) { return 'Tía Carmen has ' + n + ' fish. She puts ' + e + ' fish in each bag for the families. How many bags does she fill?'; },
    function (n, e) { return 'The church has ' + n + ' chairs to set up. Each row has ' + e + ' chairs. How many rows?'; },
    function (n, e) { return 'You have ' + n + ' shells. Each friend gets ' + e + ' shells. How many friends get shells?'; },
    function (n, e) { return 'The crew has ' + n + ' oars. Each boat needs ' + e + ' oars. How many boats can row out?'; }
  ];
  G.divWord = function (level) {
    var e = P(sizes(level).concat([2, 3])), s = R(2, 5), n = e * s, si = R(0, STORIES.length - 1), text = STORIES[si](n, e), kind = [KINDS[0], null, KINDS[1], null][si]; // picture only when it shows the story's things
    return done({ skill: 'divWord', type: 'number', answer: s, data: { n: n, e: e }, prompt: text, say: text, visual: level === 3 || !kind ? '' : pilePic(n, kind),
      hints: ['Make sets of ' + e + '. Count the sets.', n + ' ÷ ' + e + ' = ?', 'The answer is ' + s + '.'], explain: n + ' ÷ ' + e + ' = ' + s + '.' },
      'This story makes equal sets of ' + e + '.', 'Count by ' + e + 's to ' + n + ', or write ' + n + ' divided by ' + e + '.');
  };

  /* spiral review from Thousand Dunes and earlier islands */
  var S17 = CONTENT.islands.P17.generators;
  ['countBy100', 'pvRead', 'pvCount', 'digitValue', 'expanded', 'add4', 'add4R', 'sub4', 'subCompare', 'perimeterCm', 'thermoRead', 'coordRead', 'mulFact', 'add2', 'sub2', 'clockTime', 'shadedFraction', 'solidName'].forEach(function (k) { if (S17[k]) G[k] = S17[k]; });

  Help.extend({
    divSets: { title: 'Making equal sets', steps: [
      ['Start with all of them. Make a set of 2, then another set of 2, until none are left.', function () { return pilePic(8, KINDS[1]); }],
      ['Count the sets: 4 sets of 2. All the sets are the same size. They are equal sets!', function () { return groupsPic(4, 2, KINDS[1]); }]] },
    divEq: { title: 'Division equations', steps: [
      ['12 in all, in sets of 3. How many sets? Count: 3, 6, 9, 12. Four sets!', function () { return groupsPic(4, 3, KINDS[0]); }],
      ['We write it 12 ÷ 3 = 4. Say: twelve divided by three equals four.', function () { return B('12 ÷ 3 = 4'); }],
      ['Multiplication goes the other way: 4 sets of 3 make 12. 4 × 3 = 12.', function () { return B('4 × 3 = 12') + B('12 ÷ 3 = 4'); }]] }
  }, { setsOf2: 'divSets', setsOf3: 'divSets', equalSets: 'divSets', divWord: 'divSets', divSign: 'divEq', divMeaning: 'divEq', picToDiv: 'divEq', relatedDiv: 'divEq', relatedMul: 'divEq', missingFactor: 'divEq' });

  CONTENT.islands.P18 = {
    id: 'P18', name: 'Sharing Shore', sea: 'home',
    bju: 'BJU Press Math 2 (5th ed.), Chapter 18: Introduction to Division — lessons 165–170',
    keeper: { name: 'Tía Carmen', art: 'carmen', voice: 'keeperF',
      greet: [{ t: '¡Hola, capitán! ¡Vamos a compartir!', lang: 'es' }, 'Hello, captain! Let\'s share! I am Tía Carmen. Every evening the boats bring in fish, and I share them fairly with every family on the shore. Equal sets help me do it!'],
      greetText: '<b>¡Hola, capitán! ¡Vamos a compartir!</b><br><i>(OH-lah, kah-pee-TAHN! BAH-mohs ah kohm-pahr-TEER!)</i><br>Hello, captain! Let\'s share! I am Tía Carmen. Every evening the boats bring in fish, and I share them fairly with every family on the shore. Equal sets help me do it!' },
    factSets: ['add', 'sub', 'mul'],
    missions: [
      { id: 'P18-m1', icon: 'shell', title: 'Snack Sets', shells: 15, text: 'Get 12 crackers or raisins. Make sets of 2. How many sets? Now make sets of 3. How many sets now?' },
      { id: 'P18-m2', icon: 'heart', title: 'Fair Share', shells: 20, text: 'Help a parent share out something for the family: fruit, cookies or crayons. Make sure every set is equal!' },
      { id: 'P18-m3', icon: 'book', title: 'Fact Family Cards', shells: 15, text: 'Write a fact family on a card: 3 × 4 = 12, 4 × 3 = 12, 12 ÷ 3 = 4, 12 ÷ 4 = 3. Make two more cards.' },
      { id: 'P18-m4', icon: 'crate', title: 'Sock Sort', shells: 15, text: 'Help sort clean socks into pairs (sets of 2). Count the pairs, then write the division equation.' }
    ],
    generators: G,
    skillNames: { setsOf2: 'Making sets of 2', setsOf3: 'Making sets of 3', equalSets: 'Equal sets', divSign: 'The division sign', divMeaning: 'What each number means', picToDiv: 'Division from a picture',
      relatedDiv: 'Related multiplication and division', relatedMul: 'Related equations', missingFactor: 'Missing factors', divWord: 'Division word problems',
      countBy100: 'Counting by hundreds', pvRead: 'Reading place-value blocks', pvCount: 'Thousands, hundreds, tens, ones', digitValue: 'Value of a digit', expanded: 'Standard and expanded form',
      add4: 'Adding 4-digit numbers', add4R: 'Adding with renaming', sub4: 'Subtracting 4-digit numbers', subCompare: 'Comparison word problems', perimeterCm: 'Perimeter (metric)', thermoRead: 'Reading a thermometer',
      coordRead: 'Coordinate graphs', mulFact: 'Multiplication facts', add2: '2-digit adding', sub2: '2-digit subtracting', clockTime: 'Telling time', shadedFraction: 'Writing fractions', solidName: 'Naming solid figures' },
    verse: { ref: '2 Corinthians 9:7', version: 'KJV', text: 'Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.' },
    story: {
      title: 'Everyone Shared', ref: 'Acts 4:34–35 (ESV)',
      panels: [
        { say: 'Here is a true story from the Bible. After Jesus went back to heaven, the first believers loved God and loved each other very much.' },
        { say: 'They shared what they had, so that nobody went without.', quote: '"There was not a needy person among them… and it was distributed to each as any had need."' },
        { say: 'They shared fairly and gladly. When we share, we show God\'s love, and God loves a cheerful giver!' }
      ],
      question: { prompt: 'What did the first believers do with what they had?', choices: ['They shared it', 'They hid it', 'They threw it away'], answer: 'They shared it', right: 'Yes! They shared, so everyone had what they needed.', after: 'Now let\'s help Tía Carmen share!', wrong: 'Listen again: it was given out to each one who had a need.' }
    },
    quests: [
      { id: 'P18-1', num: 1, lesson: 165, title: 'Making Equal Sets', kind: 'lesson', song: 'share', mastered: ['Make equal sets', 'Find how many sets of 2 or 3'], pre: ['equalSets', 'setsOf2', 'setsOf3'],
        objectives: ['Make equal sets within a total set of objects', 'Determine the number of sets of 2 or 3 in a total set', 'Explain how making equal sets helps people complete their tasks (BWS)'],
        slides: [
          { say: 'Welcome to Sharing Shore! The boats brought in twelve fish. I want to put them in bags for the families.', visual: function () { return Art.keeper('carmen', 120) + pilePic(12, KINDS[0]); } },
          { say: 'Each bag gets two fish. Two, and two, and two… Every bag is the same. These are equal sets.', visual: function () { return groupsPic(6, 2, KINDS[0]); } },
          { say: 'Let\'s count the bags: two, four, six, eight, ten, twelve. Six bags! Twelve fish make six sets of two.', visual: function () { return groupsPic(6, 2, KINDS[0]) + B('6 sets of 2'); } },
          { say: 'What if each bag gets three fish? Three, six, nine, twelve. Four bags! Twelve fish make four sets of three.', visual: function () { return groupsPic(4, 3, KINDS[0]) + B('4 sets of 3'); } },
          { say: 'Equal sets help us finish a big job. When every bag is the same, every family gets a fair share!', visual: function () { return '<span style="font-size:3rem">🛍️ 🛍️ 🛍️ 🛍️ ❤️</span>'; } }
        ],
        practice: ['setsOf2', 'equalSets', 'setsOf3'],
        today: ['setsOf2', 'setsOf3', 'equalSets', 'setsOf2', 'divWord'], review: ['add4', 'mulFact'],
        explain: { q: 'How do equal sets help people finish a job?', options: ['Everyone gets the same fair share.', 'Equal sets make the job take longer.', 'Some people get more than others.'], answer: 0 },
        worldview: 'God is fair, and He cares for everyone. Sharing equally is one way to show His love.' },
      { id: 'P18-2', num: 2, lesson: 166, title: 'Reviewing Equal Sets', kind: 'lesson', mastered: ['Make sets of 2 and 3', 'Solve sharing stories'], pre: ['setsOf3', 'setsOf2', 'divWord'],
        objectives: ['Make equal sets within a total set of objects', 'Determine the number of sets of 2 or 3 in a total set'],
        slides: [
          { say: 'Here are fifteen shells. Let\'s make sets of three.', visual: function () { return pilePic(15, KINDS[1]); } },
          { say: 'Circle three at a time: three, six, nine, twelve, fifteen. Five sets of three!', visual: function () { return groupsPic(5, 3, KINDS[1]); } },
          { say: 'Counting by threes is a quick way to count the sets. Count by twos for sets of two.', visual: function () { return B('3, 6, 9, 12, 15'); } },
          { say: 'Make sets until none are left over. Then count how many sets you made.', visual: function () { return groupsPic(5, 3, KINDS[1]) + B('5 sets'); } }
        ],
        practice: ['setsOf3', 'setsOf2', 'divWord'],
        today: ['setsOf3', 'divWord', 'setsOf2', 'equalSets', 'setsOf3'], review: ['sub4', 'pvRead', 'clockTime'],
        explain: { q: 'How can you quickly count sets of 3?', options: ['Count by threes: 3, 6, 9…', 'Count every one by ones, twice.', 'Guess a number.'], answer: 0 },
        worldview: 'Many hands make light work. When we each do our part, the job gets done.' },
      { id: 'P18-3', num: 3, lesson: 167, title: 'Exploring Division', kind: 'lesson', song: 'share', mastered: ['Know the division sign', 'Tell what each number in a division equation means', 'Find a missing factor'], pre: ['divSign', 'divMeaning', 'missingFactor'],
        objectives: ['Identify the division sign', 'Associate the numerals in a division equation with what each represents', 'Relate a division equation to a multiplication equation', 'Complete a missing-factor equation', 'Defend the idea that perseverance in a difficult task honors God'],
        slides: [
          { say: 'Making equal sets has a math name: division! This is the division sign. We read it divided by.', visual: function () { return B('÷'); } },
          { say: 'Twelve fish in sets of three make four sets. We write twelve divided by three equals four.', visual: function () { return groupsPic(4, 3, KINDS[0]) + B('12 ÷ 3 = 4'); } },
          { say: 'Twelve is how many in all. Three is how many in each set. Four is how many sets.', visual: function () { return B('12 ÷ 3 = 4') + '<div class="muted" style="font-size:1.1rem">in all ÷ in each set = how many sets</div>'; } },
          { say: 'Multiplication goes the other way. Four sets of three make twelve: four times three equals twelve.', visual: function () { return B('4 × 3 = 12') + B('12 ÷ 3 = 4'); } },
          { say: 'Sometimes a number is missing: what times three equals twelve? Count by threes: three, six, nine, twelve. Four! If it feels hard, keep trying. God helps us keep going.', visual: function () { return B('___ × 3 = 12'); } }
        ],
        practice: ['divSign', 'divMeaning', 'missingFactor'],
        today: ['divSign', 'picToDiv', 'divMeaning', 'missingFactor', 'picToDiv'], review: ['setsOf2', 'digitValue', 'perimeterCm'],
        explain: { q: 'In 12 ÷ 3 = 4, what does the 4 tell us?', options: ['How many sets there are.', 'How many in all.', 'How many in each set.'], answer: 0 },
        worldview: 'When a problem is hard, we do not give up. Working hard and keeping on honors God.' },
      { id: 'P18-4', num: 4, lesson: 168, title: 'Multiplication & Division', kind: 'lesson', mastered: ['Write related multiplication and division equations', 'Find missing factors'], pre: ['relatedDiv', 'relatedMul', 'missingFactor'],
        objectives: ['Relate a division equation to a multiplication equation by using pictures', 'Write related multiplication and division equations', 'Complete a missing-factor equation'],
        slides: [
          { say: 'Here are three sets of five starfish. Three times five equals fifteen.', visual: function () { return groupsPic(3, 5, KINDS[3]) + B('3 × 5 = 15'); } },
          { say: 'Now start with fifteen and make sets of five. You get three sets. Fifteen divided by five equals three.', visual: function () { return groupsPic(3, 5, KINDS[3]) + B('15 ÷ 5 = 3'); } },
          { say: 'These equations are a family. They use the same three numbers: three, five, and fifteen.', visual: function () { return B('3 × 5 = 15') + B('15 ÷ 5 = 3'); } },
          { say: 'If you know a times fact, you know a division fact too!', visual: function () { return B('4 × 2 = 8') + B('8 ÷ 2 = 4'); } }
        ],
        practice: ['relatedDiv', 'relatedMul', 'missingFactor'],
        today: ['relatedDiv', 'relatedMul', 'missingFactor', 'picToDiv', 'divWord'], review: ['divSign', 'expanded', 'thermoRead'],
        explain: { q: 'Why do 3 × 5 = 15 and 15 ÷ 5 = 3 go together?', options: ['They use the same three numbers.', 'They both have a plus sign.', 'They have the same answer.'], answer: 0 },
        worldview: 'God made math to fit together. Multiplication and division are a family, just like His people.' },
      { id: 'P18-5', num: 5, lesson: 169, title: 'Sharing Review', kind: 'review', mastered: ['Remember everything from Sharing Shore', 'Build the memory verse, 2 Corinthians 9:7'],
        objectives: ['Recall concepts and terms from Chapter 18'],
        mix: ['setsOf2', 'setsOf3', 'equalSets', 'divSign', 'divMeaning', 'picToDiv', 'relatedDiv', 'relatedMul', 'missingFactor', 'divWord'],
        worldview: 'God loveth a cheerful giver. Sharing with a glad heart pleases Him.' },
      { id: 'P18-6', num: 6, lesson: 170, title: 'Lighthouse Challenge', kind: 'boss', mastered: ['Show what you know about division', 'Relight the Sharing Shore lighthouse!'],
        objectives: ['Demonstrate knowledge of Chapter 18 (chapter test)'],
        mix: ['setsOf2', 'setsOf3', 'equalSets', 'divSign', 'divMeaning', 'picToDiv', 'relatedDiv', 'relatedMul', 'missingFactor', 'divWord'],
        worldview: 'The light shines over Sharing Shore! Everything we have is a gift from God to share.' }
    ]
  };
})();
