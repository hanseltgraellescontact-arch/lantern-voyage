/* LANTERN HARBOR, districts H4–H5 (BJU Press Math 1, 5th ed., chapters 4 and 5). */
(function () {
  var M = G1.make, R = U.rand, P = U.pick, W = G1.W, NW = G1.NW;
  function B(t) { return '<span class="g1num">' + t + '</span>'; }
  /* hands-on activities (same kinds as the earlier districts) */
  var A = {
    take: function (max) { return function () { var a = R(3, max), b = R(1, a - 1); return { type: 'takeaway', a: a, b: b }; }; },
    catchN: function (n, theme) { return function () { return { type: 'catch', n: n || R(6, 10), theme: theme || P(['fish', 'sails', 'apples']) }; }; },
    order: function (list, title, say, end) { return function () { var l = typeof list === 'function' ? list() : list;
      return { type: 'sequence', title: title, items: l.map(function (n) { return { html: B(n), say: NW(n) }; }), say: say, end: end }; }; },
    decades: function () { return A.order([10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 'Count by tens', 'Put the numbers in order, counting by tens. Start with ten. Touch a card to hear it.', 'Ten, twenty, thirty… all the way to one hundred!'); },
    fives: function () { return A.order([5, 10, 15, 20, 25, 30, 35, 40, 45, 50], 'Count by fives', 'Put the numbers in order, counting by fives. Start with five.', 'Five, ten, fifteen, twenty… fifty!'); },
    run: function (lo) { return A.order(function () { var s = R(lo, lo + 30); return [s, s + 1, s + 2, s + 3, s + 4, s + 5]; }, 'Number order', 'Put the numbers in order, from smallest to biggest. Touch a card to hear it.', 'The numbers are in order!'); },
    hundreds: function () { return A.order([100, 200, 300, 400, 500, 600, 700, 800, 900, 1000], 'Count by hundreds', 'Put the numbers in order, counting by hundreds. Start with one hundred. Touch a card to hear it.', 'One hundred, two hundred, three hundred… one thousand!'); },
    tenMore: function () { return A.order(function () { var s = R(1, 9); return [s + 10, s + 20, s + 30, s + 40, s + 50, s + 60]; }, 'Ten more each time', 'Each number is ten more than the one before. Put them in order, smallest first. Touch a card to hear it.', 'Ten more, ten more, ten more!'); },
    big70: function () { return function () { var items = [], hi = U.shuffle([81, 95, 73, 88, 99, 76]).slice(0, 3), lo = U.shuffle([52, 64, 38, 69, 47, 57]).slice(0, 3);
      hi.forEach(function (n) { items.push({ html: B(n), key: 'h', say: NW(n) }); }); lo.forEach(function (n) { items.push({ html: B(n), key: 'l', say: NW(n) }); });
      return { type: 'sort', title: 'Greater or less than 70', bins: [{ key: 'l', label: 'Less than 70' }, { key: 'h', label: 'Greater than 70' }], items: U.shuffle(items),
        say: 'Is each number less than seventy, or greater than seventy? Look at the tens. Touch a number to hear it.', end: 'You compared them all!', hint: function () { return 'Look at the tens digit. Is it more than seven tens?'; } }; }; },
    code: function (len) { return function () { return { type: 'steps', len: len || 3, rounds: 2 }; }; },
    after100: function () { return A.order([100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110], 'After one hundred', 'Put the numbers in order, starting with one hundred.', 'One hundred one, one hundred two… one hundred ten!'); },
    evenOdd: function () { return function () { var items = [], ev = U.shuffle([12, 24, 36, 48, 30, 46, 18]).slice(0, 3), od = U.shuffle([15, 27, 33, 41, 49, 21, 39]).slice(0, 3);
      ev.forEach(function (n) { items.push({ html: B(n), key: 'e', say: NW(n), drop: NW(n) + ' ends in ' + W[n % 10] + '. Even!' }); });
      od.forEach(function (n) { items.push({ html: B(n), key: 'o', say: NW(n), drop: NW(n) + ' ends in ' + W[n % 10] + '. Odd!' }); });
      return { type: 'sort', title: 'Even and odd', bins: [{ key: 'e', label: 'Even' }, { key: 'o', label: 'Odd' }], items: U.shuffle(items),
        say: 'Look at the ones digit of each number. Is it even or odd? Touch a number to hear it.', end: 'Even numbers end in zero, two, four, six or eight!', hint: function () { return 'Look at the last digit. Zero, two, four, six, eight is even.'; } }; }; },
    bigSmall: function () { return function () { var items = [], hi = U.shuffle([61, 75, 88, 52, 94, 70]).slice(0, 3), lo = U.shuffle([12, 25, 38, 44, 19, 31]).slice(0, 3);
      hi.forEach(function (n) { items.push({ html: B(n), key: 'h', say: NW(n) }); }); lo.forEach(function (n) { items.push({ html: B(n), key: 'l', say: NW(n) }); });
      return { type: 'sort', title: 'Greater or less than 50', bins: [{ key: 'l', label: 'Less than 50' }, { key: 'h', label: 'Greater than 50' }], items: U.shuffle(items),
        say: 'Is each number less than fifty, or greater than fifty? Look at the tens. Touch a number to hear it.', end: 'You compared them all!', hint: function (it) { return 'Look at the tens digit. Is it less than five, or more?'; } }; }; },
    subSort: function () { return function () { var items = []; [[[2, 1], [5, 4], [6, 5]], [[3, 1], [6, 4], [4, 2]], [[5, 2], [6, 3], [4, 1]]].forEach(function (g) { U.shuffle(g).slice(0, 2).forEach(function (f) { var d = f[0] - f[1]; items.push({ html: B(f[0] + ' − ' + f[1]), key: 'd' + d, say: W[f[0]] + ' minus ' + W[f[1]], drop: W[f[0]] + ' minus ' + W[f[1]] + ' is ' + W[d] + '.' }); }); });
      return { type: 'sort', title: 'Sort by the answer', bins: [1, 2, 3].map(function (d) { return { key: 'd' + d, label: 'Leaves ' + d }; }), items: U.shuffle(items),
        say: 'Take away! Put each fact in the box for its answer: one, two, or three.', end: 'Lots of facts leave the same answer!', hint: function () { return 'Start with the first number. Take away the second number. How many are left?'; } }; }; }
  };

  /* ======================= H4: NET LOFT (Math 1, chapter 4: Place value, two-digit numbers) ======================= */
  var G4 = {
    tens50: M('tensOnes', { max: 50 }), tensAll50: M('tensOnes', { max: 50, ask: 'all' }), tens100: M('tensOnes', { max: 99 }), num50: M('numeral100', { min: 21, max: 50 }), num100: M('numeral100', { min: 21, max: 99 }),
    ba50: M('beforeAfter100', { min: 21, max: 50 }), ba100: M('beforeAfter100', { min: 21, max: 99 }), decades: M('decades'), exp50: M('expanded2', { max: 50 }), exp100: M('expanded2', { max: 99 }),
    eo50: M('evenOdd100', { min: 11, max: 50 }), eo100: M('evenOdd100', { min: 11, max: 99 }), cmp50: M('compare100', { max: 50 }), cmp100: M('compare100', { max: 99 }), signs100: M('compare100', { max: 99, signs: true }),
    dimes: M('dimesCents', { maxDimes: 9 }), skip1: M('skipCount', { by: 1 }), skip5: M('skipCount', { by: 5 }), skip10: M('skipCount', { by: 10 }), skipAny: M('skipCount', {}),
    after100: M('hundreds', { kinds: ['next', 'tenTens'] }), by100: M('hundreds', { kinds: ['by100', 'tenTens'] }), code1: M('arrowStep', {}), code2: M('arrowStep', { two: true }),
    /* review from Fish Market and before */
    add6: M('addTo6', { max: 6 }), sentence: M('addSentence', { max: 6 }), turn: M('turnAround', { max: 6 }), num20: M('numeral', { min: 11, max: 20 }), evenOdd20: M('evenOdd', { min: 11, max: 20 })
  };
  CONTENT.islands.H4 = {
    id: 'H4', course: 'harbor', name: 'Net Loft',
    bju: 'BJU Press Math 1 (5th ed.), Chapter 4: Place Value: Two-Digit Numbers — lessons 22–33',
    keeper: { name: 'Mr. Kofi', art: 'kofi', voice: 'keeperM',
      greet: ['Hello there, young helper! I am Mr. Kofi. I mend the fishing nets up here in the Net Loft. I tie the floats in bundles of ten, so I can count big numbers fast!'],
      greetText: 'Hello there, young helper! I am Mr. Kofi. I mend the fishing nets up here in the Net Loft. I tie the floats in bundles of ten, so I can count big numbers fast!' },
    warmup: ['add6', 'sentence', 'turn', 'num20'],
    generators: G4,
    skillNames: G1.NAMES,
    missions: [
      { id: 'H4-x1', icon: 'star', title: 'Bundle Sticks', shells: 20, text: 'Get 35 straws, crayons, or sticks. Put rubber bands around groups of 10. How many tens? How many ones?' },
      { id: 'H4-x2', icon: 'shellcoin', title: 'Dimes and Pennies', shells: 20, text: 'With a parent, count real dimes by tens and pennies by ones. Make 23 cents, then 41 cents.' },
      { id: 'H4-x3', icon: 'book', title: 'Hundred Chart Hunt', shells: 15, text: 'Find a number on a hundred chart (or a calendar). Say the number before it and the number after it.' },
      { id: 'H4-x4', icon: 'heart', title: 'Count God\'s Creatures', shells: 15, text: 'Go outside. Count birds, leaves, or rocks by fives or tens. Thank God for making so many!' }
    ],
    verse: { ref: 'Psalm 104:24', version: 'KJV', text: 'O LORD, how manifold are thy works! in wisdom hast thou made them all: the earth is full of thy riches.' },
    story: {
      title: 'A Net Full of Fish', ref: 'John 21:11 (ESV)',
      panels: [
        { say: 'Here is a true story from the Bible. After Jesus rose again, His friends went fishing all night. They caught nothing at all.' },
        { say: 'In the morning Jesus said, put your net on the right side of the boat. They did, and the net was so full they could hardly pull it in!', quote: '"So Simon Peter went aboard and hauled the net ashore, full of large fish, 153 of them."' },
        { say: 'They counted every fish: one hundred fifty-three! And the net did not break. Jesus takes care of His friends.' }
      ],
      question: { prompt: 'How many fish were in the net?', choices: ['153', '5', '12'], answer: '153', right: 'Yes! One hundred fifty-three big fish, and the net did not break!', after: 'Now let\'s help Mr. Kofi count!', wrong: 'Listen again: one hundred fifty-three fish.' }
    },
    quests: [
      { id: 'H4-1', num: 1, lesson: 22, title: 'Tens and Ones to 50', kind: 'lesson', video: ['tens50'],
        mastered: ['Count by tens', 'Tell a number from tens and ones'], pre: ['tensAll50', 'decades', 'ba50'],
        objectives: ['Count 1–50', 'Identify numbers that come before and after', 'Count decade numbers to 100', 'Count on by ones from a decade number', 'Represent tens and ones', 'Recall that counting helps people explore God\'s world (BWS)'],
        slides: [
          { say: 'Welcome to the Net Loft! I tie my floats in bundles of ten. Ten floats in each bundle.', visual: function () { return Art.keeper('kofi', 120); } },
          { say: 'Let\'s count the bundles by tens: ten, twenty, thirty.', visual: function () { return Models.sticks(3, 0) + B('10, 20, 30'); } },
          { say: 'Three bundles and two loose ones. Count on: thirty-one, thirty-two!', visual: function () { return Models.sticks(3, 2) + B('32'); } },
          { say: 'Counting helps us explore God\'s world. There are so many fish and birds and stars to count!', visual: function () { return Art.icon('fish', 60, '#3b8fd9') + Art.icon('gull', 60) + Art.icon('star', 60, '#ffd23f'); } }
        ],
        play: [A.decades(), A.run(21)],
        practice: ['tensAll50', 'decades', 'ba50'],
        today: ['tensAll50', 'decades', 'ba50', 'num50', 'tens50', 'tensAll50'], review: ['add6', 'num20'],
        explain: { q: 'How do you count bundles of ten?', options: ['By tens: 10, 20, 30.', 'By ones, but only the first bundle.', 'By twos: 2, 4, 6.'], answer: 0 },
        worldview: 'God made so many creatures. Counting helps us see how great He is!' },
      { id: 'H4-2', num: 2, lesson: 23, title: 'Tens Plus Ones; Even and Odd', kind: 'lesson', video: ['expanded2', 'evenOdd100'],
        mastered: ['Write a number as tens plus ones', 'Tell even and odd up to 50'], pre: ['exp50', 'eo50', 'tens50'],
        objectives: ['Represent tens and ones', 'Read the expanded form of a number', 'Make sets of up to 50 objects', 'Identify even and odd numbers up to 50'],
        slides: [
          { say: 'Thirty-four is three tens and four ones.', visual: function () { return Models.sticks(3, 4); } },
          { say: 'Three tens is thirty. So thirty-four is thirty plus four.', visual: function () { return B('34 = 30 + 4'); } },
          { say: 'Is thirty-four even or odd? Look at the last digit, four. Four is even, so thirty-four is even!', visual: function () { return B('34 → 4 → even'); } }
        ],
        play: [A.evenOdd(), A.run(21)],
        practice: ['exp50', 'eo50', 'tens50'],
        today: ['exp50', 'eo50', 'tens50', 'exp50', 'eo50', 'tensAll50'], review: ['decades', 'sentence'],
        explain: { q: 'How can you tell if 47 is even or odd?', options: ['Look at the ones digit, 7: odd.', 'Look at the tens digit, 4: even.', 'Count all the way to 47.'], answer: 0 },
        worldview: 'God made numbers with patterns, and patterns show His order.' },
      { id: 'H4-3', num: 3, lesson: 24, title: 'Greater and Less to 50', kind: 'lesson', video: ['compare100'],
        mastered: ['Find the greater number', 'Find the lesser number'], pre: ['cmp50', 'cmp50', 'exp50'],
        objectives: ['Represent tens and ones', 'Write the expanded form of a number', 'Identify the greater of 2 numbers up to 50', 'Identify the lesser of 2 numbers up to 50'],
        slides: [
          { say: 'Which is greater, forty-one or twenty-eight? Look at the tens first.', visual: function () { return '<div>' + Models.sticks(4, 1) + '</div><div>' + Models.sticks(2, 8) + '</div>'; } },
          { say: 'Four tens is more than two tens. Forty-one is greater!', visual: function () { return B('41 is greater'); } },
          { say: 'If the tens are the same, look at the ones. Thirty-six is less than thirty-nine.', visual: function () { return B('36 is less than 39'); } }
        ],
        play: [A.bigSmall(), A.run(21)],
        practice: ['cmp50', 'cmp50', 'exp50'],
        today: ['cmp50', 'exp50', 'cmp50', 'ba50', 'cmp50', 'eo50'], review: ['tensAll50', 'turn'],
        explain: { q: 'Which do you compare first?', options: ['The tens.', 'The ones.', 'The color of the number.'], answer: 0 },
        worldview: 'God never runs out. His love is greater than any number!' },
      { id: 'H4-4', num: 4, lesson: 25, title: 'Tens and Ones to 100', kind: 'lesson', video: ['dimes'],
        mastered: ['Write numbers to 100', 'Count dimes and pennies'], pre: ['dimes', 'tens100', 'num100'],
        objectives: ['Write numbers 1–100', 'Make sets of up to 100 with dimes and pennies', 'Write the expanded form of a number'],
        slides: [
          { say: 'A dime is worth ten cents, like a bundle of ten. A penny is worth one cent.', visual: function () { return Models.coin('dime', 80) + Models.coin('penny', 80); } },
          { say: 'Count the dimes by tens: ten, twenty, thirty, forty. Then the pennies: forty-one, forty-two.', visual: function () { return G1.dimesPennies(4, 2) + B('42¢'); } },
          { say: 'We can count all the way to one hundred: seventy, eighty, ninety, one hundred!', visual: function () { return G1.chart100([70, 80, 90, 100], 61, 100); } }
        ],
        play: [A.tenMore(), A.run(51)],
        practice: ['dimes', 'tens100', 'num100'],
        today: ['dimes', 'tens100', 'num100', 'exp100', 'dimes', 'ba100'], review: ['cmp50', 'add6'],
        explain: { q: 'How much is 3 dimes and 2 pennies?', options: ['32 cents', '5 cents', '23 cents'], answer: 0 },
        worldview: 'God gives us what we need. We can use money wisely and share it.' },
      { id: 'H4-5', num: 5, lesson: 26, title: 'Greater and Less to 100', kind: 'lesson', video: ['compare100', 'evenOdd100'],
        mastered: ['Use the greater-than and less-than signs', 'Tell even and odd up to 100'], pre: ['signs100', 'eo100', 'cmp100'],
        objectives: ['Make sets with dimes and pennies', 'Identify even and odd numbers up to 100', 'Compare numbers using greater-than and less-than signs'],
        slides: [
          { say: 'This sign means greater than. This sign means less than.', visual: function () { return B('>') + B('<'); } },
          { say: 'The sign is like a hungry mouth. It always opens toward the greater number. Seventy-two is greater than forty-five.', visual: function () { return B('72 > 45'); } },
          { say: 'Thirty is less than fifty-three. The mouth still opens to the greater number!', visual: function () { return B('30 < 53'); } }
        ],
        play: [A.big70(), A.evenOdd()],
        practice: ['signs100', 'eo100', 'cmp100'],
        today: ['signs100', 'cmp100', 'eo100', 'signs100', 'dimes', 'signs100'], review: ['exp50', 'num20'],
        explain: { q: 'Which way does the open mouth of the sign face?', options: ['Toward the greater number.', 'Toward the smaller number.', 'Always to the right.'], answer: 0 },
        worldview: 'Jesus said the greatest is the one who serves. Helping others is truly great!' },
      { id: 'H4-6', num: 6, lesson: 27, title: 'Counting by 1s, 5s and 10s', kind: 'lesson', video: ['skip'],
        mastered: ['Count by 1s, 5s, and 10s to 100', 'Finish a number pattern'], pre: ['skip5', 'skip10', 'skip1'],
        objectives: ['Count by 1s, 5s, and 10s to 100', 'Skip count on a number line', 'Complete a number pattern', 'Explain how counting helps people explore God\'s world (BWS)'],
        slides: [
          { say: 'We can count by ones: forty-one, forty-two, forty-three.', visual: function () { return B('41, 42, 43'); } },
          { say: 'Counting by fives is faster: five, ten, fifteen, twenty!', visual: function () { return G1.chart100([5, 10, 15, 20], 1, 30); } },
          { say: 'Counting by tens is fastest: ten, twenty, thirty, forty, fifty!', visual: function () { return G1.chart100([10, 20, 30, 40, 50], 1, 50); } },
          { say: 'Scientists count by fives and tens to learn how many birds and fish God made. Counting helps us explore His world!', visual: function () { return Art.icon('gull', 60) + Art.icon('gull', 60) + Art.icon('fish', 60, '#3b8fd9'); } }
        ],
        play: [A.fives(), A.decades()],
        practice: ['skip5', 'skip10', 'skip1'],
        today: ['skip5', 'skip10', 'skip1', 'skipAny', 'decades', 'skip5'], review: ['signs100', 'sentence'],
        explain: { q: 'Why count by 5s or 10s?', options: ['It is faster for big groups.', 'It makes the numbers smaller.', 'You skip the hard numbers.'], answer: 0 },
        worldview: 'The earth is full of God\'s creatures, more than we can count!' },
      { id: 'H4-7', num: 7, lesson: 28, title: 'Introducing Hundreds', kind: 'lesson', video: ['hundreds'],
        mastered: ['Count past 100', 'Know that 10 tens make 100'], pre: ['after100', 'after100', 'tensAll50'],
        objectives: ['Count numbers 101–110', 'Rename 10 ones as 1 ten', 'Represent numbers 100–130'],
        slides: [
          { say: 'Ten bundles of ten make one hundred!', visual: function () { return Models.sticks(10, 0) + B('100'); } },
          { say: 'After one hundred, keep counting: one hundred one, one hundred two, one hundred three.', visual: function () { return G1.chart100([101, 102, 103], 101, 110); } },
          { say: 'Ten loose ones can be bundled into one ten. Ten ones make one ten!', visual: function () { return Models.sticks(0, 10) + B('10 ones = 1 ten'); } }
        ],
        play: [A.after100(), A.decades()],
        practice: ['after100', 'after100', 'tensAll50'],
        today: ['after100', 'tens100', 'after100', 'decades', 'after100', 'ba100'], review: ['skip5', 'add6'],
        explain: { q: 'How many tens make one hundred?', options: ['Ten tens.', 'Two tens.', 'One hundred tens.'], answer: 0 },
        worldview: 'One hundred fifty-three fish in one net! God gives more than enough.' },
      { id: 'H4-8', num: 8, lesson: 30, title: 'Counting by Hundreds', kind: 'lesson', video: ['hundreds'],
        mastered: ['Count by 100s to 1,000'], pre: ['by100', 'by100', 'after100'],
        objectives: ['Count by 100s to 1,000', 'Represent 3-digit numbers'],
        slides: [
          { say: 'Each flat is one hundred. Let\'s count by hundreds: one hundred, two hundred, three hundred.', visual: function () { return Models.pvBlocks(0, 3, 0, 0, 300) + B('300'); } },
          { say: 'Keep going: four hundred, five hundred… all the way to one thousand!', visual: function () { return Models.pvBlocks(0, 10, 0, 0, 440) + B('1,000'); } }
        ],
        play: [A.hundreds(), A.after100()],
        practice: ['by100', 'by100', 'after100'],
        today: ['by100', 'after100', 'by100', 'tens100', 'by100', 'signs100'], review: ['skip10', 'turn'],
        explain: { q: 'What comes after 300 when you count by hundreds?', options: ['400', '301', '310'], answer: 0 },
        worldview: 'God is never too tired to count. He knows every star by name.' },
      { id: 'H4-9', num: 9, lesson: 31, title: 'Net Loft Review', kind: 'review', play: [A.evenOdd(), A.hundreds()],
        mastered: ['Remember everything from the Net Loft', 'Build the memory verse, Psalm 104:24'],
        objectives: ['Recall concepts and terms from Chapter 4'],
        mix: ['tensAll50', 'tens100', 'exp100', 'eo100', 'cmp100', 'signs100', 'dimes', 'skipAny', 'after100', 'by100'],
        worldview: 'God made so many wonderful things, and He made every one of them with wisdom.' },
      { id: 'H4-10', num: 10, lesson: 32, title: 'Coding: Following Steps', kind: 'lesson', video: ['arrows'],
        mastered: ['Follow arrow steps', 'Find a mistake in the steps'], pre: ['code1', 'code1', 'code2'],
        objectives: ['Identify coding terms', 'Compose an algorithm', 'Write a program', 'Debug a program', 'Explain why a person can solve a problem by thinking like an engineer (BWS)'],
        slides: [
          { say: 'Coding means giving clear steps, one at a time. A computer follows the steps exactly.', visual: function () { return B('→ ↑ →'); } },
          { say: 'Each arrow moves the boat one square: right, left, up, or down.', visual: function () { return B('→ ← ↑ ↓'); } },
          { say: 'If the boat goes the wrong way, there is a bug. Find the wrong step and fix it. Engineers test and fix until it works!', visual: function () { return Art.keeper('kofi', 110); } }
        ],
        play: [A.code(3), A.code(4)],
        practice: ['code1', 'code1', 'code2'],
        today: ['code1', 'code2', 'code1', 'code2', 'code1', 'code2'], review: ['skip10', 'cmp100'],
        explain: { q: 'What do you do when the steps have a mistake?', options: ['Find the wrong step and fix it.', 'Give up.', 'Do the steps faster.'], answer: 0 },
        worldview: 'God made us able to think, plan, and fix problems. That is a gift!' },
      { id: 'H4-11', num: 11, lesson: 33, title: 'Chapter Challenge', kind: 'boss', mastered: ['Show what you know about numbers to 100', 'Earn a new piece for your boat!'],
        objectives: ['Demonstrate knowledge of Chapter 4 (chapter test)'],
        mix: ['tensAll50', 'tens100', 'exp100', 'eo100', 'cmp100', 'signs100', 'dimes', 'skipAny', 'after100', 'by100', 'ba100'],
        worldview: 'Well done! The earth is full of God\'s creatures, and you can count them!' }
    ]
  };

  /* ======================= H5: BAKERY ROW (Math 1, chapter 5: Subtraction facts to 6) ======================= */
  var G5 = {
    minus: M('minusSign'), sub6: M('subTo6', { max: 6 }), sub5: M('subTo6', { max: 5 }), subZ: M('subZero'), sentence: M('subSentence'), story: M('subStory', { max: 6 }), storyZ: M('subStory', { max: 6, zero: true }),
    vertical: M('subVertical'), related: M('relatedSub'), names03: M('subNames', { target: [0, 3] }),
    /* review from earlier districts */
    tensAll50: M('tensOnes', { max: 50, ask: 'all' }), cmp50: M('compare100', { max: 50 }), add6: M('addTo6', { max: 6 }), turn: M('turnAround', { max: 6 }), skip10: M('skipCount', { by: 10 }), dimes: M('dimesCents', { maxDimes: 5 })
  };
  CONTENT.islands.H5 = {
    id: 'H5', course: 'harbor', name: 'Bakery Row',
    bju: 'BJU Press Math 1 (5th ed.), Chapter 5: Subtraction Facts to 6 — lessons 34–41',
    keeper: { name: 'Baker Hannah', art: 'hannah', voice: 'keeperF',
      greet: ['Good morning, helper! I am Baker Hannah. I bake bread for the whole harbor. When I sell a loaf or give one away, I take it away from my shelf. That is subtraction!'],
      greetText: 'Good morning, helper! I am Baker Hannah. I bake bread for the whole harbor. When I sell a loaf or give one away, I take it away from my shelf. That is subtraction!' },
    warmup: ['tensAll50', 'cmp50', 'add6', 'skip10'],
    generators: G5,
    skillNames: G1.NAMES,
    missions: [
      { id: 'H5-x1', icon: 'loaf', title: 'Bake and Share', shells: 20, text: 'Help bake cookies or muffins. Count them. Give some away to a neighbor. How many are left? Say the subtraction sentence.' },
      { id: 'H5-x2', icon: 'apple', title: 'Snack Take-Away', shells: 15, text: 'Put 6 crackers on a plate. Eat some. How many are left? Say it: "6 minus 2 equals 4."' },
      { id: 'H5-x3', icon: 'book', title: 'Draw and Cross Out', shells: 15, text: 'Draw 5 circles. Cross out 3. How many are left? Write the subtraction sentence. Make up your own!' },
      { id: 'H5-x4', icon: 'heart', title: 'Toy Giveaway', shells: 20, text: 'With a parent, choose a toy or book to give to a child who needs one. Count your toys before and after.' }
    ],
    verse: { ref: 'Philippians 4:19', version: 'KJV', text: 'But my God shall supply all your need according to his riches in glory by Christ Jesus.' },
    story: {
      title: 'The Flour That Did Not Run Out', ref: '1 Kings 17:16 (ESV)',
      panels: [
        { say: 'Here is a true story from the Bible. There was no rain, and there was very little food. A poor widow had only a tiny bit of flour and oil left.' },
        { say: 'God\'s prophet Elijah asked her to make him a little cake of bread first. She trusted God, and she shared.' },
        { say: 'Every day she used some flour, but it never ran out!', quote: '"The jar of flour was not spent, neither did the jug of oil become empty."' },
        { say: 'God took care of her and her son. When we trust God and share, He supplies what we need.' }
      ],
      question: { prompt: 'What happened to the widow\'s flour?', choices: ['It never ran out', 'It was all gone', 'It turned into gold'], answer: 'It never ran out', right: 'Yes! God made the flour last, day after day.', after: 'Now let\'s help Baker Hannah!', wrong: 'Listen again: the jar of flour was not spent.' }
    },
    quests: [
      { id: 'H5-1', num: 1, lesson: 34, title: 'Taking Away', kind: 'lesson', video: ['minus'],
        mastered: ['Know the minus sign', 'Take away to find how many are left'], pre: ['minus', 'sub5', 'story'],
        objectives: ['Write a subtraction sentence for a word problem', 'Identify the minus and equals signs', 'Write a subtraction sentence for a set of objects', 'Model subtraction by separating a set', 'Explain how subtraction helps people do work (BWS)'],
        slides: [
          { say: 'Good morning! I baked five loaves of bread today.', visual: function () { return Art.keeper('hannah', 120) + Models.row(5, 'loaf', '#d99a4e', 0, 280); } },
          { say: 'Two loaves were sold. I take them away. One, two, three loaves are left.', visual: function () { return Models.row(5, 'loaf', '#d99a4e', 2, 280); } },
          { say: 'This is the minus sign. Minus means take away. Five minus two equals three.', visual: function () { return B('5 − 2 = 3'); } },
          { say: 'Subtraction helps me do my work. I know how many loaves I still have to sell or give away.', visual: function () { return Art.icon('loaf', 70, '#d99a4e') + '<span style="font-size:3rem">❤️</span>'; } }
        ],
        play: [A.take(5), A.take(6)],
        practice: ['minus', 'sub5', 'story'],
        today: ['minus', 'sub5', 'story', 'sub6', 'minus', 'sub6'], review: ['add6', 'tensAll50'],
        explain: { q: 'What does the minus sign mean?', options: ['Take away.', 'Put together.', 'Is the same as.'], answer: 0 },
        worldview: 'God gives us work to do. Math helps us do it well.' },
      { id: 'H5-2', num: 2, lesson: 35, title: 'Subtraction Sentences', kind: 'lesson', video: ['minus', 'subZero'],
        mastered: ['Write a subtraction sentence', 'Take away zero or all'], pre: ['sentence', 'subZ', 'sub6'],
        objectives: ['Model subtraction by separating a set', 'Compose a subtraction word problem', 'Write a subtraction sentence for a set of objects', 'Subtract by applying the Zero Principle of Subtraction'],
        slides: [
          { say: 'Six muffins. Four were eaten. Six minus four equals two.', visual: function () { return Models.row(6, 'apple', '#e5533d', 4, 420) + B('6 − 4 = 2'); } },
          { say: 'Four muffins, and none were eaten. Four minus zero is still four. Taking away zero changes nothing!', visual: function () { return Models.row(4, 'apple', '#e5533d', 0, 220) + B('4 − 0 = 4'); } },
          { say: 'Four muffins, and all four were eaten. Four minus four is zero!', visual: function () { return Models.row(4, 'apple', '#e5533d', 4, 220) + B('4 − 4 = 0'); } }
        ],
        play: [A.take(6), A.subSort()],
        practice: ['sentence', 'subZ', 'sub6'],
        today: ['sentence', 'subZ', 'sub6', 'sentence', 'subZ', 'storyZ'], review: ['minus', 'cmp50'],
        explain: { q: 'What is 5 − 0?', options: ['5, because nothing was taken away.', '0, because zero is small.', '50'], answer: 0 },
        worldview: 'God never takes away His love. It stays the same forever.' },
      { id: 'H5-3', num: 3, lesson: 36, title: 'Cross Out to Subtract', kind: 'lesson', video: ['minus'],
        mastered: ['Draw and cross out to subtract', 'Solve subtraction stories'], pre: ['story', 'storyZ', 'sentence'],
        objectives: ['Write a subtraction sentence for a set of objects', 'Write a subtraction sentence for a word problem', 'Solve a word problem by drawing pictures'],
        slides: [
          { say: 'Here is a story. There were six ducks on the pond. Three flew away. How many are left?', visual: function () { return Models.row(6, 'duck', '#ffd23f', 0, 420); } },
          { say: 'Draw six circles. Cross out three. Count the ones that are left: three!', visual: function () { return Models.dots(6, 90) + Models.row(6, 'duck', '#ffd23f', 3, 420) + B('6 − 3 = 3'); } }
        ],
        play: [A.take(6), A.take(6)],
        practice: ['story', 'storyZ', 'sentence'],
        today: ['story', 'storyZ', 'sentence', 'story', 'sub6', 'story'], review: ['subZ', 'turn'],
        explain: { q: 'How can a picture help you subtract?', options: ['Draw them all, cross out some, count what is left.', 'Draw only the ones that went away.', 'Pictures do not help.'], answer: 0 },
        worldview: 'Jesus told stories to help people understand. Stories help us learn.' },
      { id: 'H5-4', num: 4, lesson: 37, title: 'Subtracting Up and Down', kind: 'lesson', video: ['subVert'],
        mastered: ['Subtract up and down (vertical form)'], pre: ['vertical', 'vertical', 'sub6'],
        objectives: ['Complete a subtraction problem in vertical form', 'Subtract by using dot patterns 1–6'],
        slides: [
          { say: 'We can write subtraction up and down. Five on top. Minus two under it.', visual: function () { return Models.vertical(5, 2, undefined, '−'); } },
          { say: 'Five dots. Take away two. Three are left. The answer goes under the line.', visual: function () { return Models.vertical(5, 2, 3, '−') + Models.dots(5, 90); } }
        ],
        play: [A.subSort(), A.take(6)],
        practice: ['vertical', 'vertical', 'sub6'],
        today: ['vertical', 'sub6', 'vertical', 'sentence', 'vertical', 'story'], review: ['minus', 'skip10'],
        explain: { q: 'When you subtract up and down, which number do you start with?', options: ['The top number.', 'The bottom number.', 'The answer.'], answer: 0 },
        worldview: 'Little by little we learn. God is patient with us as we grow.' },
      { id: 'H5-5', num: 5, lesson: 38, title: 'Subtraction Partners', kind: 'lesson', video: ['subFamily'],
        mastered: ['Use related subtraction facts'], pre: ['related', 'related', 'sentence'],
        objectives: ['Model subtraction by separating a set', 'Relate various subtraction facts', 'Write a subtraction sentence for a word problem'],
        slides: [
          { say: 'Six ducks. Two fly away. Four are left. Six minus two equals four.', visual: function () { return Models.row(6, 'duck', '#ffd23f', 2, 420) + B('6 − 2 = 4'); } },
          { say: 'Now four fly away. Two are left. Six minus four equals two.', visual: function () { return Models.row(6, 'duck', '#ffd23f', 4, 420) + B('6 − 4 = 2'); } },
          { say: 'These facts are partners. They use the same three numbers: six, two, and four.', visual: function () { return B('6 − 2 = 4') + B('6 − 4 = 2'); } }
        ],
        play: [A.subSort(), A.take(6)],
        practice: ['related', 'related', 'sentence'],
        today: ['related', 'sentence', 'related', 'story', 'related', 'vertical'], review: ['subZ', 'dimes'],
        explain: { q: 'If 5 − 2 = 3, what is 5 − 3?', options: ['2', '3', '8'], answer: 0 },
        worldview: 'In God\'s family, we work together like partners.' },
      { id: 'H5-6', num: 6, lesson: 39, title: 'Names for 0 and 3', kind: 'lesson', video: ['subNames'],
        mastered: ['Find subtraction names for 0 and 3', 'Solve subtraction stories'], pre: ['names03', 'names03', 'story'],
        objectives: ['Solve subtraction problems by using strategies', 'Separate a set to model names for 0 and 3', 'Solve a word problem by drawing pictures', 'Explain how subtraction helps people work (BWS)'],
        slides: [
          { say: 'Three has many names. Five minus two is three. Four minus one is three. Six minus three is three!', visual: function () { return B('5 − 2 · 4 − 1 · 6 − 3'); } },
          { say: 'Zero has names too. Two minus two is zero. Six minus six is zero.', visual: function () { return B('2 − 2 = 0') + B('6 − 6 = 0'); } },
          { say: 'When I know how many loaves are left, I know how many more to bake. Subtraction helps me work well!', visual: function () { return Art.keeper('hannah', 110); } }
        ],
        play: [A.subSort(), A.take(6)],
        practice: ['names03', 'names03', 'story'],
        today: ['names03', 'story', 'names03', 'related', 'names03', 'sub6'], review: ['vertical', 'cmp50'],
        explain: { q: 'Which is a name for 3?', options: ['5 − 2', '5 − 3', '6 − 1'], answer: 0 },
        worldview: 'God supplies every need. He always knows what we need before we ask.' },
      { id: 'H5-7', num: 7, lesson: 40, title: 'Bakery Review', kind: 'review', play: [A.subSort(), A.take(6)],
        mastered: ['Remember everything from Bakery Row', 'Build the memory verse, Philippians 4:19'],
        objectives: ['Recall concepts and terms from Chapter 5'],
        mix: ['minus', 'sub6', 'subZ', 'sentence', 'story', 'storyZ', 'vertical', 'related', 'names03'],
        worldview: 'God gives us everything we need. We can trust Him!' },
      { id: 'H5-8', num: 8, lesson: 41, title: 'Chapter Challenge', kind: 'boss', mastered: ['Show what you know about subtraction to 6', 'Earn a new piece for your boat!'],
        objectives: ['Demonstrate knowledge of Chapter 5 (chapter test)'],
        mix: ['minus', 'sub6', 'sub5', 'subZ', 'sentence', 'story', 'storyZ', 'vertical', 'related', 'names03'],
        worldview: 'Well done! Like the widow\'s flour, God\'s care for you never runs out.' }
    ]
  };
})();
