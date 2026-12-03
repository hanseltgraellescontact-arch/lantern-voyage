/* Basket Bay — Prelude unit P19: Division Facts.
   Matches BJU Press Math 2, 5th edition, Chapter 19, lessons 171–176 (Lesson Plan Overview):
   171 dividing by 2 or 3, 172 dividing by 4 or 5, 173 dividing by 1, 174 problem solving with division, 175 review, 176 test.
   Keeper: Señor Mateo, the basket weaver, who packs baskets of food for families who need help. */
(function () {
  var R = U.rand, P = U.pick;
  var KINDS = [['apple', 'apples', '#e5533d'], ['fish', 'fish', '#3b8fd9'], ['loaf', 'loaves', '#d99a4e'], ['egg', 'eggs', '#fff6e0'], ['shell', 'shells', '#ff9f8a']];
  function walk(prob, tip, tip2) {
    var s = [{ say: tip, show: prob.visual || '' }];
    if (tip2) s.push({ say: tip2, show: prob.visual || '' });
    s.push({ say: 'Now you try it.', show: prob.visual || '', ask: prob.type === 'number' ? { type: 'number', answer: prob.answer } : { type: 'choice', options: prob.choices, answer: prob.answer }, final: true });
    return s;
  }
  function done(prob, tip, tip2) { prob.walk = walk(prob, tip, tip2); return prob; }
  function txt(t, err, say) { return { html: '<span style="font-size:1.25rem">' + t + '</span>', value: t, err: err, say: say || t }; }
  function B(t) { return '<span class="g1num">' + t + '</span>'; }
  /* baskets: each basket holds an equal set */
  function baskets(sets, each, k, sz) {
    k = k || KINDS[0]; sz = sz || (each > 4 ? 22 : 28);
    var out = '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:6px 0">';
    for (var g = 0; g < sets; g++) {
      out += '<div style="display:flex;flex-direction:column;align-items:center"><div style="display:flex;flex-wrap:wrap;justify-content:center;max-width:' + (Math.min(each, 3) * (sz + 2) + 6) + 'px;min-height:' + sz + 'px">';
      for (var i = 0; i < each; i++) out += Art.icon(k[0], sz, k[2]);
      out += '</div>' + Art.icon('basket', 56) + '</div>';
    }
    return out + '</div>';
  }
  function pile(n, k) {
    k = k || KINDS[0];
    var out = '<div style="display:flex;gap:2px;flex-wrap:wrap;justify-content:center;max-width:430px;margin:6px auto">';
    for (var i = 0; i < n; i++) out += Art.icon(k[0], 28, k[2]);
    return out + '</div>';
  }
  function say(n, d, q) { return n + ' divided by ' + d + (q === undefined ? '' : ' equals ' + q); }

  var G = {};
  /* a division fact with the divisor chosen from a list; pictures at the easier levels */
  function divFact(skill, divisors, tipFor) {
    return function (level) {
      var d = P(divisors), q = R(level === 1 ? 1 : 0, level === 1 ? 5 : 10), n = d * q, k = P(KINDS);
      if (q === 0 && d === 1) q = R(1, 5), n = q;
      return done({ skill: skill, type: 'number', answer: q, data: { n: n, d: d }, prompt: n + ' ÷ ' + d + ' = ?', say: say(n, d) + ' equals what?',
        visual: level === 3 || n > 30 ? '' : (q === 0 ? '<span class="muted">0 ' + k[1] + ' to share</span>' : baskets(q, d, k)),
        hints: [tipFor(n, d), 'Think: ' + d + ' × what = ' + n + '?', d + ' × ' + q + ' = ' + n + ', so ' + n + ' ÷ ' + d + ' = ' + q + '.'], explain: n + ' ÷ ' + d + ' = ' + q + ' because ' + d + ' × ' + q + ' = ' + n + '.', review: false },
        tipFor(n, d), 'Think of the times fact. ' + d + ' times what equals ' + n + '?');
    };
  }
  G.div2 = divFact('div2', [2], function (n) { return 'Make sets of 2. Count by twos to ' + n + ' and count how many twos.'; });
  G.div3 = divFact('div3', [3], function (n) { return 'Make sets of 3. Count by threes to ' + n + '.'; });
  G.div23 = divFact('div23', [2, 3], function (n, d) { return 'Make sets of ' + d + '. Count by ' + d + 's to ' + n + '.'; });
  G.div4 = divFact('div4', [4], function (n) { return 'Make sets of 4. Count by fours to ' + n + '.'; });
  G.div5 = divFact('div5', [5], function (n) { return 'Make sets of 5. Count by fives to ' + n + ', like counting nickels.'; });
  G.div45 = divFact('div45', [4, 5], function (n, d) { return 'Make sets of ' + d + '. Count by ' + d + 's to ' + n + '.'; });
  G.div1 = function (level) {
    var n = R(1, level === 1 ? 6 : 10), kind = P(['one', 'one', 'self']), k = P(KINDS);
    if (kind === 'self') {
      return done({ skill: 'div1', type: 'number', answer: 1, data: { n: n, self: true }, prompt: n + ' ÷ ' + n + ' = ?', say: say(n, n) + ' equals what?', visual: n <= 8 ? baskets(1, n, k) : '',
        hints: ['Make sets of ' + n + ' from ' + n + ' things.', 'How many sets can you make?', 'Any number divided by itself is 1.'], explain: n + ' ÷ ' + n + ' = 1. There is one set of ' + n + '.' },
        'If you have ' + n + ' things and each set has ' + n + ', you can make only one set.', 'Any number divided by itself equals one.');
    }
    return done({ skill: 'div1', type: 'number', answer: n, data: { n: n }, prompt: n + ' ÷ 1 = ?', say: say(n, 1) + ' equals what?', visual: baskets(n, 1, k, 26),
      hints: ['Sets of 1: each thing is its own set.', 'How many sets of 1 are in ' + n + '?', n + ' ÷ 1 = ' + n + '.'], explain: n + ' ÷ 1 = ' + n + '. Each one is its own set, so there are ' + n + ' sets.' },
      'Sets of one: every single thing is its own set.', 'So the number of sets is the same as how many there are.');
  };
  G.divMix = divFact('divMix', [1, 2, 3, 4, 5], function (n, d) { return d === 1 ? 'Sets of 1: the answer is the same number.' : 'Make sets of ' + d + '. Count by ' + d + 's to ' + n + '.'; });
  G.divEquation = function (level) {
    var d = P([2, 3, 4, 5]), q = R(2, 5), n = d * q, k = P(KINDS), right = n + ' ÷ ' + d + ' = ' + q;
    var opts = U.uniq([right, n + ' ÷ ' + q + ' = ' + (d + 1), (n - 1) + ' ÷ ' + d + ' = ' + q, d + ' ÷ ' + n + ' = ' + q]).slice(0, 3);
    if (opts.indexOf(right) < 0) opts[0] = right;
    return done({ skill: 'divEquation', type: 'choice', data: { n: n, d: d }, prompt: 'Señor Mateo put ' + n + ' ' + k[1] + ' into baskets, ' + d + ' in each. Which equation shows it?', say: 'Señor Mateo put ' + n + ' ' + k[1] + ' into baskets, ' + d + ' in each basket. Which equation shows it?',
      visual: baskets(q, d, k),
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === right ? null : 'div-equation', o.replace('÷', 'divided by').replace('=', 'equals')); }), answer: right,
      hints: ['Start with how many in all.', 'Divide by how many in each basket.', right + '.'], explain: n + ' in all ÷ ' + d + ' in each basket = ' + q + ' baskets.',
      why: ['In all, divided by how many in each set, equals the number of sets.', 'The small number always goes first.', 'Division always makes 1.'] },
      'Start with how many in all: ' + n + '.', 'Divide by how many in each basket: ' + d + '.');
  };
  /* 172–174 — word problems, including caring for others */
  var STORY = [
    function (n, d) { return 'Señor Mateo has ' + n + ' apples. He puts ' + d + ' apples in each basket for families who need food. How many baskets can he fill?'; },
    function (n, d) { return 'The church made ' + n + ' sandwiches. Each family at the shelter gets ' + d + '. How many families get sandwiches?'; },
    function (n, d) { return 'You have ' + n + ' get-well cards. You put ' + d + ' cards in each envelope. How many envelopes do you need?'; },
    function (n, d) { return 'There are ' + n + ' children going on a boat ride. Each little boat holds ' + d + ' children. How many boats are needed?'; },
    function (n, d) { return 'Grandma baked ' + n + ' muffins. She puts ' + d + ' muffins on each plate for the neighbors. How many plates?'; }
  ];
  G.divStory = function (level) {
    var d = P(level === 1 ? [2, 3] : [2, 3, 4, 5]), q = R(2, level === 3 ? 9 : 6), n = d * q, text = P(STORY)(n, d);
    return done({ skill: 'divStory', type: 'number', answer: q, data: { n: n, d: d }, prompt: text, say: text, visual: level === 3 ? '' : pile(n, P(KINDS)),
      hints: ['How many in all? How many in each set?', 'Write it: ' + n + ' ÷ ' + d + ' = ?', 'The answer is ' + q + '.'], explain: n + ' ÷ ' + d + ' = ' + q + '.' },
      'Find how many in all, and how many go in each set.', 'Then divide: ' + n + ' divided by ' + d + '.');
  };
  G.divStory1 = function (level) {
    var n = R(2, 9), text = P([
      'Señor Mateo has ' + n + ' baskets. He gives 1 basket to each family. How many families get a basket?',
      'There are ' + n + ' warm blankets. Each person at the shelter gets 1 blanket. How many people get a blanket?',
      'You have ' + n + ' stickers. You give 1 sticker to each friend. How many friends get a sticker?']);
    return done({ skill: 'divStory1', type: 'number', answer: n, data: { n: n }, prompt: text, say: text, visual: baskets(n, 1, KINDS[0], 24),
      hints: ['Each one gets 1.', n + ' ÷ 1 = ?', 'Dividing by 1 gives the same number: ' + n + '.'], explain: n + ' ÷ 1 = ' + n + '.' },
      'Each one gets just one.', 'So ' + n + ' things go to ' + n + ' people. ' + n + ' divided by 1 equals ' + n + '.');
  };
  G.whichOp = function (level) {
    var d = P([2, 3, 4, 5]), q = R(2, 6), n = d * q, kind = P(['div', 'div', 'mul', 'add']);
    var text = kind === 'div' ? 'There are ' + n + ' fish. ' + d + ' fish go in each bag. How many bags?' :
      kind === 'mul' ? 'There are ' + q + ' bags with ' + d + ' fish in each bag. How many fish in all?' : 'There are ' + n + ' fish in one boat and ' + d + ' fish in another. How many fish in all?';
    var right = kind === 'div' ? 'Divide' : kind === 'mul' ? 'Multiply' : 'Add';
    return done({ skill: 'whichOp', type: 'choice', data: { kind: kind }, prompt: text + ' Which should you do?', say: text + ' Which should you do?', visual: '',
      choices: ['Add', 'Multiply', 'Divide'].map(function (o) { return txt(o, o === right ? null : 'operation'); }), answer: right,
      hints: ['Are you joining groups, joining equal groups, or making equal sets?', kind === 'div' ? 'You start with all of them and make equal sets: divide.' : kind === 'mul' ? 'You join equal groups: multiply.' : 'You join two groups that are not equal: add.', right + '.'],
      explain: kind === 'div' ? 'Making equal sets from a total is division: ' + n + ' ÷ ' + d + ' = ' + q + '.' : kind === 'mul' ? 'Joining equal groups is multiplication: ' + q + ' × ' + d + ' = ' + n + '.' : 'Joining two groups is addition: ' + n + ' + ' + d + ' = ' + (n + d) + '.',
      why: ['The story tells what is happening to the groups.', 'Always pick the biggest number.', 'Every story is a division story.'] },
      'Listen to what happens in the story.', 'Making equal sets from a total means divide. Joining equal groups means multiply.');
  };

  /* spiral review: Sharing Shore and earlier islands */
  var S18 = CONTENT.islands.P18.generators;
  ['setsOf2', 'setsOf3', 'divSign', 'divMeaning', 'relatedDiv', 'missingFactor', 'add4', 'sub4', 'digitValue', 'expanded', 'perimeterCm', 'coordRead', 'mulFact', 'add2', 'sub2', 'clockTime', 'shadedFraction', 'thermoRead'].forEach(function (k) { if (S18[k]) G[k] = S18[k]; });

  Help.extend({
    divFacts: { title: 'Division facts', steps: [
      ['Make equal sets. 10 apples in sets of 2: 2, 4, 6, 8, 10. Five sets!', function () { return baskets(5, 2, KINDS[0]); }],
      ['Or think of the times fact: 2 × 5 = 10, so 10 ÷ 2 = 5.', function () { return B('2 × 5 = 10') + B('10 ÷ 2 = 5'); }]] },
    div1: { title: 'Dividing by 1', steps: [
      ['Sets of 1: every thing is its own set. 6 ÷ 1 = 6.', function () { return baskets(6, 1, KINDS[1], 24); }],
      ['A number divided by itself is 1: 6 ÷ 6 = 1. One set of 6.', function () { return baskets(1, 6, KINDS[1]); }]] },
    divWords: { title: 'Division stories', steps: [
      ['Find how many in all, and how many go in each set.', function () { return pile(12, KINDS[2]); }],
      ['Make the equal sets and count them: 12 ÷ 4 = 3.', function () { return baskets(3, 4, KINDS[2]); }]] }
  }, { div2: 'divFacts', div3: 'divFacts', div23: 'divFacts', div4: 'divFacts', div5: 'divFacts', div45: 'divFacts', divMix: 'divFacts', divEquation: 'divFacts', div1: 'div1', divStory1: 'div1', divStory: 'divWords', whichOp: 'divWords' });

  CONTENT.islands.P19 = {
    id: 'P19', name: 'Basket Bay', sea: 'home',
    bju: 'BJU Press Math 2 (5th ed.), Chapter 19: Division Facts — lessons 171–176',
    keeper: { name: 'Señor Mateo', art: 'mateo', voice: 'keeperM',
      greet: [{ t: '¡Buenos días, capitán!', lang: 'es' }, 'Good morning, captain! I am Señor Mateo. I weave baskets and fill them with food for families who need help. Division tells me how many baskets I can fill!'],
      greetText: '<b>¡Buenos días, capitán!</b><br><i>(BWEH-nohs DEE-ahs, kah-pee-TAHN!)</i><br>Good morning, captain! I am Señor Mateo. I weave baskets and fill them with food for families who need help. Division tells me how many baskets I can fill!' },
    factSets: ['add', 'mul', 'div'],
    missions: [
      { id: 'P19-m1', icon: 'basket', title: 'Fill the Baskets', shells: 20, text: 'With a parent, fill bags or baskets for a food drive or a neighbor. Put the same number in each. Write the division equation.' },
      { id: 'P19-m2', icon: 'shellcoin', title: 'Nickel Shares', shells: 15, text: 'Get 20 pennies. Make sets of 5 (one nickel each). How many sets? Now try sets of 4.' },
      { id: 'P19-m3', icon: 'book', title: 'Division Flash Cards', shells: 15, text: 'Make flash cards for dividing by 2, 3, 4 and 5. Put the times fact on the back to help you check.' },
      { id: 'P19-m4', icon: 'heart', title: 'Care Cards', shells: 20, text: 'Make get-well or thank-you cards for people at church. Decide how many cards each person gets, and how many people you can give to.' }
    ],
    generators: G,
    skillNames: { div2: 'Dividing by 2', div3: 'Dividing by 3', div23: 'Dividing by 2 or 3', div4: 'Dividing by 4', div5: 'Dividing by 5', div45: 'Dividing by 4 or 5', div1: 'Dividing by 1',
      divMix: 'Division facts (1–5)', divEquation: 'Writing division equations', divStory: 'Division word problems', divStory1: 'Sharing one each', whichOp: 'Choosing the operation',
      setsOf2: 'Making sets of 2', setsOf3: 'Making sets of 3', divSign: 'The division sign', divMeaning: 'What each number means', relatedDiv: 'Related multiplication and division', missingFactor: 'Missing factors',
      add4: 'Adding 4-digit numbers', sub4: 'Subtracting 4-digit numbers', digitValue: 'Value of a digit', expanded: 'Standard and expanded form', perimeterCm: 'Perimeter (metric)', coordRead: 'Coordinate graphs',
      mulFact: 'Multiplication facts', add2: '2-digit adding', sub2: '2-digit subtracting', clockTime: 'Telling time', shadedFraction: 'Writing fractions', thermoRead: 'Reading a thermometer' },
    verse: { ref: 'Galatians 6:2', version: 'KJV', text: 'Bear ye one another\'s burdens, and so fulfil the law of Christ.' },
    story: {
      title: 'Moses Shares the Work', ref: 'Exodus 18:21 (ESV)',
      panels: [
        { say: 'Here is a true story from the Bible. Moses led all of God\'s people. Every day, from morning until evening, people lined up to ask Moses for help.' },
        { say: 'Moses was very tired. His father-in-law Jethro said, "This is too much for one man." Then he gave Moses wise advice:', quote: '"Place such men over the people as chiefs of thousands, of hundreds, of fifties, and of tens."' },
        { say: 'Moses divided the people into groups, and good helpers took care of each group. Now everyone got help, and Moses did not carry the load alone. When we help carry one another\'s loads, we obey Jesus.' }
      ],
      question: { prompt: 'How did Jethro help Moses?', choices: ['He said to divide the people into groups with helpers', 'He said to send everyone home', 'He said to work even longer'], answer: 'He said to divide the people into groups with helpers',
        right: 'Yes! Dividing the people into groups meant everyone got help.', after: 'Now let\'s help Señor Mateo fill his baskets!', wrong: 'Listen again: leaders of thousands, of hundreds, of fifties, and of tens.' }
    },
    quests: [
      { id: 'P19-1', num: 1, lesson: 171, title: 'Dividing by 2 or 3', kind: 'lesson', song: 'share', mastered: ['Divide by 2', 'Divide by 3', 'Write a division equation'], pre: ['div2', 'div3', 'divEquation'],
        objectives: ['Make equal sets of 2 or 3 within a total set', 'Write a division equation', 'Complete a division fact with 2 or 3 as the divisor', 'Explain how division helps people care for others (BWS)'],
        slides: [
          { say: 'Welcome to Basket Bay! I have eight apples. I will put two apples in each basket for families who need food.', visual: function () { return Art.keeper('mateo', 120) + pile(8, KINDS[0]); } },
          { say: 'Two, four, six, eight. Four baskets! Eight divided by two equals four.', visual: function () { return baskets(4, 2, KINDS[0]) + B('8 ÷ 2 = 4'); } },
          { say: 'Now nine fish, three in each basket. Three, six, nine. Three baskets! Nine divided by three equals three.', visual: function () { return baskets(3, 3, KINDS[1]) + B('9 ÷ 3 = 3'); } },
          { say: 'A quick trick: think of the times fact. Two times four is eight, so eight divided by two is four.', visual: function () { return B('2 × 4 = 8') + B('8 ÷ 2 = 4'); } },
          { say: 'Division helps us care for others. It tells us how many families we can help!', visual: function () { return '<span style="font-size:3rem">🧺 🧺 🧺 ❤️</span>'; } }
        ],
        practice: ['div2', 'div3', 'divEquation'],
        today: ['div2', 'div3', 'div23', 'divEquation', 'div23'], review: ['setsOf2', 'mulFact'],
        explain: { q: 'How can division help people care for others?', options: ['It shows how many people we can help.', 'It helps us keep the most for ourselves.', 'It makes food disappear.'], answer: 0 },
        worldview: 'Jesus said to love our neighbors. Sharing what we have is one way to love them.' },
      { id: 'P19-2', num: 2, lesson: 172, title: 'Dividing by 4 or 5', kind: 'lesson', mastered: ['Divide by 4', 'Divide by 5', 'Solve a division story'], pre: ['div4', 'div5', 'divStory'],
        objectives: ['Make equal sets of 4 or 5', 'Write a division equation', 'Complete a division fact with 4 or 5 as the divisor', 'Solve a division equation for a word problem'],
        slides: [
          { say: 'Twelve loaves of bread, four in each basket. Count by fours: four, eight, twelve. Three baskets!', visual: function () { return baskets(3, 4, KINDS[2]) + B('12 ÷ 4 = 3'); } },
          { say: 'Fifteen eggs, five in each basket. Count by fives: five, ten, fifteen. Three baskets!', visual: function () { return baskets(3, 5, KINDS[3]) + B('15 ÷ 5 = 3'); } },
          { say: 'Counting by fives is like counting nickels: five, ten, fifteen, twenty.', visual: function () { return B('5, 10, 15, 20'); } },
          { say: 'In a story, find how many in all and how many in each set. Then divide.', visual: function () { return B('in all ÷ in each = how many sets'); } }
        ],
        practice: ['div4', 'div5', 'divStory'],
        today: ['div4', 'div5', 'div45', 'divStory', 'div45'], review: ['div23', 'add4', 'clockTime'],
        explain: { q: 'How can you find 20 ÷ 5?', options: ['Count by fives to 20: four fives.', 'Take 5 away one time.', 'Add 20 and 5.'], answer: 0 },
        worldview: 'God gives us enough to share. Every basket can bless someone.' },
      { id: 'P19-3', num: 3, lesson: 173, title: 'Dividing by 1', kind: 'lesson', mastered: ['Divide by 1', 'Divide a number by itself'], pre: ['div1', 'div1', 'divStory1'],
        objectives: ['Make sets of 1 within a total set', 'Complete a division fact with 1 as the divisor', 'Solve a division equation for a word problem', 'Apply knowledge of division to care for others (BWS)'],
        slides: [
          { say: 'What if each basket gets just one apple? Six apples make six baskets. Six divided by one equals six.', visual: function () { return baskets(6, 1, KINDS[0], 26) + B('6 ÷ 1 = 6'); } },
          { say: 'Any number divided by one stays the same.', visual: function () { return B('7 ÷ 1 = 7') + B('9 ÷ 1 = 9'); } },
          { say: 'And six apples in sets of six make just one basket. A number divided by itself equals one.', visual: function () { return baskets(1, 6, KINDS[0]) + B('6 ÷ 6 = 1'); } },
          { say: 'When everyone gets one, nobody is left out. That is a good way to care for people!', visual: function () { return '<span style="font-size:3rem">🙂 🙂 🙂 🙂</span>'; } }
        ],
        practice: ['div1', 'div1', 'divStory1'],
        today: ['div1', 'divStory1', 'div1', 'div23', 'div45'], review: ['relatedDiv', 'sub4', 'coordRead'],
        explain: { q: 'Why does 8 ÷ 1 = 8?', options: ['Each set has 1, so there are 8 sets.', 'Dividing always makes 1.', 'Dividing by 1 makes the number bigger.'], answer: 0 },
        worldview: 'Each person matters to God. When everyone gets one, nobody is forgotten.' },
      { id: 'P19-4', num: 4, lesson: 174, title: 'Solving with Division', kind: 'lesson', mastered: ['Use division facts 1–5', 'Solve word problems with pictures'], pre: ['divMix', 'divStory', 'whichOp'],
        objectives: ['Complete a division fact with 1, 2, 3, 4, or 5 as the divisor', 'Solve a word problem by using representations'],
        slides: [
          { say: 'Here is a story. Twenty children are going on a boat ride. Each little boat holds four children. How many boats?', visual: function () { return '<span style="font-size:2.6rem">⛵ 🧒🧒🧒🧒</span>'; } },
          { say: 'Draw it! Make sets of four until all twenty children are in a boat.', visual: function () { return baskets(5, 4, KINDS[4]); } },
          { say: 'Five boats! Twenty divided by four equals five.', visual: function () { return B('20 ÷ 4 = 5'); } },
          { say: 'Listen to what happens in the story. Making equal sets from a total means divide. Joining equal groups means multiply.', visual: function () { return B('÷ make equal sets') + B('× join equal groups'); } }
        ],
        practice: ['divMix', 'divStory', 'whichOp'],
        today: ['divMix', 'divStory', 'whichOp', 'divMix', 'divStory'], review: ['div1', 'missingFactor', 'expanded'],
        explain: { q: 'How can a picture help with a division story?', options: ['I can draw the equal sets and count them.', 'Pictures make the numbers bigger.', 'I do not need to read the story.'], answer: 0 },
        worldview: 'God gives us wisdom to solve problems, and to use what we know to help others.' },
      { id: 'P19-5', num: 5, lesson: 175, title: 'Basket Review', kind: 'review', mastered: ['Remember everything from Basket Bay', 'Build the memory verse, Galatians 6:2'],
        objectives: ['Recall concepts and terms from Chapter 19'],
        mix: ['div2', 'div3', 'div4', 'div5', 'div1', 'divMix', 'divEquation', 'divStory', 'divStory1', 'whichOp'],
        worldview: 'Bear ye one another\'s burdens. Helping carry a load is how we love like Jesus.' },
      { id: 'P19-6', num: 6, lesson: 176, title: 'Lighthouse Challenge', kind: 'boss', mastered: ['Show what you know about division facts', 'Relight the Basket Bay lighthouse!'],
        objectives: ['Demonstrate knowledge of Chapter 19 (chapter test)'],
        mix: ['div2', 'div3', 'div4', 'div5', 'div1', 'divMix', 'divEquation', 'divStory', 'divStory1', 'whichOp'],
        worldview: 'The light shines over Basket Bay! God gives us enough to share.' }
    ]
  };
})();
