/* LANTERN HARBOR, districts H6–H7 (BJU Press Math 1, 5th ed., chapters 6 and 7). */
(function () {
  var M = G1.make, R = U.rand, P = U.pick, W = G1.W;
  function B(t) { return '<span class="g1num">' + t + '</span>'; }
  var A = {
    pennies: function (n) { return function () { return { type: 'catch', n: n || R(5, 9), theme: 'pennies' }; }; },
    join: function (max) { return function () { var a = R(2, max - 2), b = R(1, max - a); return { type: 'join', a: a, b: b }; }; },
    makeTen: function () { return function () { return { type: 'tenframe', mode: 'ten', fill: R(3, 8), kind: 'duck', n: 10 }; }; },
    coins: function () { return function () { var names = ['penny', 'nickel', 'dime'], items = []; names.forEach(function (k) { for (var i = 0; i < 3; i++) items.push({ html: Models.coin(k, 60), key: k, say: k + ', ' + (Models.COINS[k].c === 1 ? 'one cent' : W[Models.COINS[k].c] + ' cents') }); });
      return { type: 'sort', title: 'Sort the coins', bins: names.map(function (k) { return { key: k, label: k, icon: Models.coin(k, 30) }; }), items: U.shuffle(items), say: 'Put each coin in its own jar. Touch a coin to hear its name.', end: 'Pennies, nickels and dimes!' }; }; },
    countBy: function (step, title, end) { return function () { var l = []; for (var i = 1; i <= 6; i++) l.push(i * step);
      return { type: 'sequence', title: title, items: l.map(function (n) { return { html: B(n + '¢'), say: G1.NW(n) + ' cents' }; }), say: 'Put the amounts in order, counting by ' + (step === 5 ? 'fives' : 'tens') + '. Touch a card to hear it.', end: end }; }; },
    doubles: function () { return function () { var items = []; [1, 2, 3, 4, 5, 6].forEach(function (a) { items.push({ html: Models.domino(a, a, 64, true), key: 'd', say: G1.W[a] + ' plus ' + G1.W[a] }); });
      [[1, 2], [2, 4], [3, 5], [1, 4]].forEach(function (p) { items.push({ html: Models.domino(p[0], p[1], 64, true), key: 'n', say: G1.W[p[0]] + ' plus ' + G1.W[p[1]] }); });
      return { type: 'sort', title: 'Find the doubles', bins: [{ key: 'd', label: 'Doubles' }, { key: 'n', label: 'Not doubles' }], items: U.shuffle(items).slice(0, 8), say: 'A double has the same number of dots on both sides. Sort the dominoes!', end: 'Doubles are the same number twice!' }; }; }
  };

  /* ======================= H6: COIN CORNER (Math 1, chapter 6: Counting Coins) ======================= */
  var G6 = {
    coinName: M('coinName'), value3: M('coinValue3'), pennies: M('countCoins', { kind: 'penny' }), nickels: M('countCoins', { kind: 'nickel' }), dimes: M('countCoins', { kind: 'dime' }), sameCoins: M('countCoins', {}),
    enough: M('enoughMoney', {}), enoughDP: M('enoughMoney', { mix: 'dp' }), enoughNP: M('enoughMoney', { mix: 'np' }), dimesCents: M('dimesCents', { maxDimes: 5 }), np: M('nickelsPennies'), likely: M('likely'),
    /* review */
    sub6: M('subTo6', { max: 6 }), subZ: M('subZero'), tensAll: M('tensOnes', { max: 50, ask: 'all' }), skip5: M('skipCount', { by: 5 }), skip10: M('skipCount', { by: 10 })
  };
  CONTENT.islands.H6 = {
    id: 'H6', course: 'harbor', name: 'Coin Corner',
    bju: 'BJU Press Math 1 (5th ed.), Chapter 6: Counting Coins — lessons 42–47',
    keeper: { name: 'Mr. Abe', art: 'abe', voice: 'keeperM',
      greet: ['Welcome to Coin Corner, young helper! I am Mr. Abe. I run the little shop by the harbor. I count every coin carefully, so I can be fair to everyone who shops here.'],
      greetText: 'Welcome to Coin Corner, young helper! I am Mr. Abe. I run the little shop by the harbor. I count every coin carefully, so I can be fair to everyone who shops here.' },
    warmup: ['sub6', 'tensAll', 'skip5', 'skip10'],
    generators: G6,
    skillNames: G1.NAMES,
    missions: [
      { id: 'H6-x1', icon: 'shellcoin', title: 'Coin Sort', shells: 15, text: 'With a parent, sort real pennies, nickels and dimes into cups. Say what each coin is worth.' },
      { id: 'H6-x2', icon: 'star', title: 'Pretend Shop', shells: 20, text: 'Put price tags (like 7¢ or 15¢) on toys. Use real coins to buy them. Do you have enough?' },
      { id: 'H6-x3', icon: 'book', title: 'Coin Jar Guess', shells: 15, text: 'Put 6 nickels and 2 pennies in a cup. Guess which coin you will pull out. Pull 10 times and make tally marks.' },
      { id: 'H6-x4', icon: 'heart', title: 'Give a Coin', shells: 20, text: 'Count some coins to give to church or to someone in need. How many cents are you giving?' }
    ],
    verse: { ref: 'Proverbs 3:9', version: 'KJV', text: 'Honour the LORD with thy substance, and with the firstfruits of all thine increase:' },
    story: {
      title: 'Two Small Coins', ref: 'Mark 12:42 (ESV)',
      panels: [
        { say: 'Here is a true story from the Bible. Jesus sat near the offering box at the temple. Rich people put in lots of money.' },
        { say: 'Then a poor widow came.', quote: '"And a poor widow came and put in two small copper coins, which make a penny."' },
        { say: 'Jesus said she gave more than all the others, because she gave everything she had. God cares about a giving heart more than how much money we have.' }
      ],
      question: { prompt: 'How many coins did the poor widow give?', choices: ['Two small coins', 'One hundred coins', 'No coins'], answer: 'Two small coins',
        right: 'Yes! Two small coins, and Jesus said she gave the most, because she gave with all her heart.', after: 'Now let\'s help Mr. Abe count his coins!', wrong: 'Listen again: she put in two small copper coins.' }
    },
    quests: [
      { id: 'H6-1', num: 1, lesson: 42, title: 'Penny, Nickel, Dime', kind: 'lesson', video: ['coins'],
        mastered: ['Name pennies, nickels, dimes, and quarters', 'Know what a penny, nickel, and dime are worth'], pre: ['coinName', 'value3', 'value3'],
        objectives: ['Identify pennies, nickels, dimes, and quarters', 'Identify the value of a penny, a nickel, and a dime', 'Recall how identifying coins helps others (BWS)'],
        slides: [
          { say: 'Welcome to my shop! These are coins. Each coin has a name and a value.', visual: function () { return Art.keeper('abe', 120) + G1.coinRow(['penny', 'nickel', 'dime', 'quarter'], 60); } },
          { say: 'A penny is brown. It is worth one cent.', visual: function () { return Models.coin('penny', 110) + B('1¢'); } },
          { say: 'A nickel is big and thick. It is worth five cents.', visual: function () { return Models.coin('nickel', 110) + B('5¢'); } },
          { say: 'A dime is the smallest coin, but it is worth ten cents!', visual: function () { return Models.coin('dime', 110) + B('10¢'); } },
          { say: 'Knowing coins helps us care for others. When I give the right change, I am being honest and fair.', visual: function () { return Art.keeper('abe', 110); } }
        ],
        play: [A.coins(), A.pennies()],
        practice: ['coinName', 'value3', 'value3'],
        today: ['coinName', 'value3', 'coinName', 'value3', 'coinName', 'value3'], review: ['sub6', 'tensAll'],
        explain: { q: 'Which coin is the smallest but worth the most of these: penny, nickel, dime?', options: ['The dime.', 'The penny.', 'The nickel.'], answer: 0 },
        worldview: 'God loves honesty. Counting money carefully is one way to be fair to others.' },
      { id: 'H6-2', num: 2, lesson: 43, title: 'Count with Coins', kind: 'lesson', video: ['countCoins', 'enough'],
        mastered: ['Count pennies by 1s, nickels by 5s, and dimes by 10s', 'Tell if there is enough money'], pre: ['pennies', 'nickels', 'dimes'],
        objectives: ['Count by 1s to find the value of pennies', 'Count by 5s to find the value of nickels', 'Count by 10s to find the value of dimes', 'Determine whether there is enough money to purchase an item'],
        slides: [
          { say: 'Count pennies by ones: one, two, three, four cents.', visual: function () { return G1.coinRow(['penny', 'penny', 'penny', 'penny'], 64) + B('4¢'); } },
          { say: 'Count nickels by fives: five, ten, fifteen cents.', visual: function () { return G1.coinRow(['nickel', 'nickel', 'nickel'], 64) + B('15¢'); } },
          { say: 'Count dimes by tens: ten, twenty, thirty, forty cents.', visual: function () { return G1.coinRow(['dime', 'dime', 'dime', 'dime'], 64) + B('40¢'); } },
          { say: 'The kite costs twenty cents. I have thirty cents. That is enough!', visual: function () { return '<span style="font-size:3rem">🪁 20¢</span>' + G1.coinRow(['dime', 'dime', 'dime'], 56); } }
        ],
        play: [A.countBy(5, 'Count nickels', 'Five, ten, fifteen… thirty cents!'), A.countBy(10, 'Count dimes', 'Ten, twenty, thirty… sixty cents!')],
        practice: ['pennies', 'nickels', 'dimes'],
        today: ['pennies', 'nickels', 'dimes', 'sameCoins', 'enough', 'sameCoins'], review: ['coinName', 'skip5'],
        explain: { q: 'How do you count nickels?', options: ['By fives: 5, 10, 15.', 'By ones: 1, 2, 3.', 'By tens: 10, 20, 30.'], answer: 0 },
        worldview: 'God provides for us. We can use money wisely and share it.' },
      { id: 'H6-3', num: 3, lesson: 44, title: 'Dimes and Pennies', kind: 'lesson', video: ['mixCoins', 'enough'],
        mastered: ['Count dimes and pennies together', 'Tell if there is enough money'], pre: ['dimesCents', 'enoughDP', 'dimesCents'],
        objectives: ['Determine the value of a set of dimes and pennies', 'Determine whether there is enough money to purchase an item', 'Identify the number of tens and ones by using dimes and pennies'],
        slides: [
          { say: 'Count the dimes first, by tens: ten, twenty, thirty.', visual: function () { return G1.coinRow(['dime', 'dime', 'dime', 'penny', 'penny'], 60); } },
          { say: 'Then count on the pennies by ones: thirty-one, thirty-two. Thirty-two cents!', visual: function () { return G1.coinRow(['dime', 'dime', 'dime', 'penny', 'penny'], 60) + B('32¢'); } },
          { say: 'Three dimes and two pennies is like three tens and two ones. Thirty-two!', visual: function () { return Models.sticks(3, 2) + B('32'); } }
        ],
        play: [A.coins(), A.countBy(10, 'Count dimes', 'Ten, twenty, thirty… sixty cents!')],
        practice: ['dimesCents', 'enoughDP', 'dimesCents'],
        today: ['dimesCents', 'enoughDP', 'dimesCents', 'dimes', 'enoughDP', 'dimesCents'], review: ['nickels', 'sub6'],
        explain: { q: 'Which coins do you count first?', options: ['The dimes, because they are worth the most.', 'The pennies, because they are brown.', 'It does not matter, count them all by tens.'], answer: 0 },
        worldview: 'Counting carefully helps us be faithful with little things. God trusts faithful helpers with more.' },
      { id: 'H6-4', num: 4, lesson: 45, title: 'Nickels, Pennies, and Chance', kind: 'lesson', video: ['mixCoins', 'likely'],
        mastered: ['Count nickels and pennies together', 'Tell which coin is more likely'], pre: ['np', 'likely', 'enoughNP'],
        objectives: ['Determine the value of a set of nickels and pennies', 'Determine whether there is enough money to purchase a gift', 'Predict the probability of choosing a nickel or a penny', 'Tally the results of a probability activity', 'Explain how you care for others by counting coins (BWS)'],
        slides: [
          { say: 'Count the nickels by fives: five, ten. Then the pennies: eleven, twelve, thirteen cents.', visual: function () { return G1.coinRow(['nickel', 'nickel', 'penny', 'penny', 'penny'], 60) + B('13¢'); } },
          { say: 'This jar has many nickels and only a few pennies. If you pull one out without looking, a nickel is more likely!', visual: function () { return G1.coinRow(['nickel', 'nickel', 'nickel', 'nickel', 'nickel', 'penny', 'penny'], 44); } },
          { say: 'When we count coins to buy a gift for someone, we show we care about them.', visual: function () { return '<span style="font-size:3rem">🎁 ❤️</span>'; } }
        ],
        play: [A.pennies(8), A.coins()],
        practice: ['np', 'likely', 'enoughNP'],
        today: ['np', 'likely', 'enoughNP', 'np', 'likely', 'enough'], review: ['dimesCents', 'subZ'],
        explain: { q: 'A jar has 6 nickels and 2 pennies. Which will you more likely pull out?', options: ['A nickel, because there are more nickels.', 'A penny, because pennies are brown.', 'They are both just as likely.'], answer: 0 },
        worldview: 'A gift given with love is precious to God, no matter how small.' },
      { id: 'H6-5', num: 5, lesson: 46, title: 'Coin Corner Review', kind: 'review', play: [A.coins(), A.countBy(5, 'Count nickels', 'Five, ten, fifteen… thirty cents!')],
        mastered: ['Remember everything from Coin Corner', 'Build the memory verse, Proverbs 3:9'],
        objectives: ['Recall concepts and terms from Chapter 6'],
        mix: ['coinName', 'value3', 'pennies', 'nickels', 'dimes', 'enough', 'dimesCents', 'enoughDP', 'np', 'likely'],
        worldview: 'Honour the LORD with what you have. Give to God first!' },
      { id: 'H6-6', num: 6, lesson: 47, title: 'Chapter Challenge', kind: 'boss', mastered: ['Show what you know about counting coins', 'Earn a new piece for your boat!'],
        objectives: ['Demonstrate knowledge of Chapter 6 (chapter test)'],
        mix: ['coinName', 'value3', 'pennies', 'nickels', 'dimes', 'sameCoins', 'enough', 'dimesCents', 'enoughDP', 'np', 'enoughNP', 'likely'],
        worldview: 'Well done! Like the widow with two small coins, give with your whole heart.' }
    ]
  };

  /* ======================= H7: SLEDDING HILL (Math 1, chapter 7: Addition Facts to 12) ======================= */
  var G7 = {
    countOn: M('countOn', {}), addendSum: M('addendSum'), zeroOrder: M('addZeroOrder'), numLine: M('numberLineAdd'), doubles: M('doubles'), add3: M('add3'), add5: M('add5'), names10: M('names10'), story: M('addStory12'),
    /* review */
    coins: M('countCoins', {}), dimesCents: M('dimesCents', { maxDimes: 5 }), sub6: M('subTo6', { max: 6 }), cmp: M('compare100', { max: 50 }), add6: M('addTo6', { max: 6 })
  };
  CONTENT.islands.H7 = {
    id: 'H7', course: 'harbor', name: 'Sledding Hill',
    bju: 'BJU Press Math 1 (5th ed.), Chapter 7: Addition Facts to 12 — lessons 48–55',
    keeper: { name: 'Coach Lena', art: 'lena', voice: 'keeperF',
      greet: ['Hi there, helper! I am Coach Lena. Winter is here, and the whole harbor comes to Sledding Hill! I keep score for the sled races, so I add numbers all day long.'],
      greetText: 'Hi there, helper! I am Coach Lena. Winter is here, and the whole harbor comes to Sledding Hill! I keep score for the sled races, so I add numbers all day long.' },
    warmup: ['add6', 'coins', 'sub6', 'cmp'],
    generators: G7,
    skillNames: G1.NAMES,
    missions: [
      { id: 'H7-x1', icon: 'star', title: 'Doubles Hunt', shells: 15, text: 'Find doubles around the house: 2 eyes, 2 hands, an egg carton (6 + 6). Say the double fact for each!' },
      { id: 'H7-x2', icon: 'book', title: 'Hop and Add', shells: 20, text: 'Make a number line with tape on the floor from 0 to 12. Start on a number and hop to add. Where do you land?' },
      { id: 'H7-x3', icon: 'heart', title: 'Snack for Three', shells: 15, text: 'Make a snack with 3 kinds of food (like 2 crackers, 3 grapes, 4 cheese bits). How many in all? Share it!' },
      { id: 'H7-x4', icon: 'shellcoin', title: 'Ten Friends', shells: 15, text: 'Put 10 toys in a line. Split them into two groups in different ways. Say each name for 10.' }
    ],
    verse: { ref: 'Psalm 136:1', version: 'KJV', text: 'O give thanks unto the LORD; for he is good: for his mercy endureth for ever.' },
    story: {
      title: 'Two by Two', ref: 'Genesis 7:9 (ESV)',
      panels: [
        { say: 'Here is a true story from the Bible. God told Noah to build a big boat called an ark, and to bring the animals inside.' },
        { say: 'The animals came to the ark in pairs.', quote: '"Two and two, male and female, went into the ark with Noah, as God had commanded Noah."' },
        { say: 'Two by two by two! God kept Noah and the animals safe inside the ark. Then He put a rainbow in the sky to show His promise. God is good, and His love lasts forever.' }
      ],
      question: { prompt: 'How did the animals go into the ark?', choices: ['Two by two', 'One at a time', 'Ten by ten'], answer: 'Two by two',
        right: 'Yes! Two by two. That is like a double: one and one make two!', after: 'Now let\'s go help Coach Lena!', wrong: 'Listen again: two and two, they went into the ark with Noah.' }
    },
    quests: [
      { id: 'H7-1', num: 1, lesson: 48, title: 'Count On 1 or 2', kind: 'lesson', video: ['countOn'],
        mastered: ['Name the addends and the sum', 'Add 1 or 2 by counting on'], pre: ['countOn', 'addendSum', 'countOn'],
        objectives: ['Identify the addends and sum in an addition equation', 'Complete an addition equation', 'Add 1 or 2 by using a counting strategy'],
        slides: [
          { say: 'Welcome to Sledding Hill! Eight sleds are on the hill. Two more come. How many now?', visual: function () { return Art.keeper('lena', 120); } },
          { say: 'Start at the bigger number, eight. Count on two: nine, ten. Ten sleds!', visual: function () { return Models.numberLine(0, 12, { mark: 8, hops: [8, 10] }); } },
          { say: 'Eight and two are the addends. Ten is the sum.', visual: function () { return B('8 + 2 = 10') + '<div>addends · sum</div>'; } }
        ],
        play: [A.join(10), A.join(12)],
        practice: ['countOn', 'addendSum', 'countOn'],
        today: ['countOn', 'addendSum', 'countOn', 'story', 'countOn', 'addendSum'], review: ['coins', 'sub6'],
        explain: { q: 'In 8 + 2 = 10, what is 10 called?', options: ['The sum.', 'An addend.', 'The minus sign.'], answer: 0 },
        worldview: 'God adds blessing after blessing to our lives. Let\'s count them!' },
      { id: 'H7-2', num: 2, lesson: 49, title: 'Zero and Order Rules', kind: 'lesson', video: ['countOn'],
        mastered: ['Add zero', 'Use turn-around facts'], pre: ['zeroOrder', 'countOn', 'zeroOrder'],
        objectives: ['Add by applying the Zero Principle of Addition', 'Add by applying the Order Principle of Addition', 'Add 1 or 2 by counting on', 'Explain how the principles of addition help people explore God\'s world (BWS)'],
        slides: [
          { say: 'Seven sleds plus zero sleds is still seven. Adding zero does not change the number.', visual: function () { return B('7 + 0 = 7'); } },
          { say: 'Four plus six is ten. Six plus four is ten too! Changing the order does not change the sum.', visual: function () { return B('4 + 6 = 10') + B('6 + 4 = 10'); } },
          { say: 'God made math to work the same way every time. That helps us explore His world!', visual: function () { return '<span style="font-size:3rem">🌍 ✨</span>'; } }
        ],
        play: [A.join(12), A.makeTen()],
        practice: ['zeroOrder', 'countOn', 'zeroOrder'],
        today: ['zeroOrder', 'countOn', 'zeroOrder', 'story'], review: ['addendSum', 'dimesCents'],
        explain: { q: 'If 3 + 8 = 11, what is 8 + 3?', options: ['11, the same sum.', '5', '83'], answer: 0 },
        worldview: 'God never changes. He is the same yesterday, today, and forever.' },
      { id: 'H7-3', num: 3, lesson: 50, title: 'Number Line and Doubles', kind: 'lesson', video: ['countOn', 'doubles'],
        mastered: ['Add on a number line', 'Know the doubles facts'], pre: ['numLine', 'doubles', 'doubles'],
        objectives: ['Add by using a number line', 'Write an addition equation by using a number line', 'Solve a word problem by using an addition equation', 'Solve addition facts with doubles'],
        slides: [
          { say: 'Start at five on the number line. Hop three times: six, seven, eight. Five plus three is eight!', visual: function () { return Models.numberLine(0, 12, { mark: 5, hops: [5, 8] }); } },
          { say: 'Doubles are the same number twice. Three plus three is six. Six plus six is twelve!', visual: function () { return Models.domino(3, 3, 100, true) + Models.domino(6, 6, 100, true); } }
        ],
        play: [A.doubles(), A.join(12)],
        practice: ['numLine', 'doubles', 'doubles'],
        today: ['numLine', 'doubles', 'numLine', 'doubles', 'story', 'doubles'], review: ['zeroOrder', 'coins'],
        explain: { q: 'What is a double?', options: ['Adding the same number twice.', 'Adding zero.', 'Taking away two.'], answer: 0 },
        worldview: 'Two by two, God kept every creature safe in the ark.' },
      { id: 'H7-4', num: 4, lesson: 51, title: 'Adding Three Numbers', kind: 'lesson', video: ['add3'],
        mastered: ['Add three numbers'], pre: ['add3', 'add3', 'doubles'],
        objectives: ['Write a 3-addend equation for a word problem', 'Solve a word problem by using a 3-addend equation', 'Add by applying the Grouping Principle of Addition', 'Solve horizontal and vertical 3-addend problems'],
        slides: [
          { say: 'Two red sleds, three blue sleds, and four green sleds. How many sleds in all?', visual: function () { return '<div class="g1row">' + Models.row(2, 'star', '#e5533d', 0, 90) + Models.row(3, 'star', '#3b8fd9', 0, 120) + Models.row(4, 'star', '#36b37e', 0, 160) + '</div>'; } },
          { say: 'Add two numbers first: two plus three is five. Then add four more: nine!', visual: function () { return B('2 + 3 + 4 = 9'); } },
          { say: 'You can group them in any order. Three plus four is seven, plus two is nine. Same sum!', visual: function () { return B('3 + 4 + 2 = 9'); } }
        ],
        play: [A.join(12), A.doubles()],
        practice: ['add3', 'add3', 'doubles'],
        today: ['add3', 'add3', 'doubles', 'add3', 'numLine', 'add3'], review: ['sub6'],
        explain: { q: 'How do you add three numbers?', options: ['Add two first, then add the third.', 'Only add the biggest one.', 'Take away the smallest one.'], answer: 0 },
        worldview: 'Father, Son, and Holy Spirit: one God. We praise Him for His goodness.' },
      { id: 'H7-5', num: 5, lesson: 52, title: 'Adding with 5', kind: 'lesson', video: ['add5'],
        mastered: ['Add with 5', 'Choose the right equation for a story'], pre: ['add5', 'add5', 'story'],
        objectives: ['Add with 5', 'Choose the correct equation for a word problem', 'Compose an addition word problem'],
        slides: [
          { say: 'The top row of a ten-frame holds five. Five plus two: a full row and two more. Seven!', visual: function () { return Models.tenFrame(7, 'duck') + B('5 + 2 = 7'); } },
          { say: 'Five plus four: a full row and four more. Nine!', visual: function () { return Models.tenFrame(9, 'duck') + B('5 + 4 = 9'); } }
        ],
        play: [A.makeTen(), A.join(12)],
        practice: ['add5', 'add5', 'story'],
        today: ['add5', 'story', 'add5', 'doubles', 'add5', 'add3'], review: ['numLine', 'dimesCents'],
        explain: { q: 'Why does the ten-frame help with 5 + 3?', options: ['The top row is already 5, so I count on 3.', 'It has 3 rows.', 'It makes the number smaller.'], answer: 0 },
        worldview: 'Five loaves fed thousands. God can do great things with what we give Him.' },
      { id: 'H7-6', num: 6, lesson: 53, title: 'Names for 10', kind: 'lesson', video: ['add5'],
        mastered: ['Know the names for 10', 'Solve addition stories'], pre: ['names10', 'names10', 'story'],
        objectives: ['Write addition equations for names of 10', 'Solve an addition equation by using a number line', 'Add by applying the Order Principle', 'Compose and solve an addition word problem', 'Use the Order Principle of Addition to explore God\'s world (BWS)'],
        slides: [
          { say: 'Ten has many names! Nine plus one. Eight plus two. Seven plus three.', visual: function () { return Models.tenFrame(10, 'duck') + B('9 + 1 · 8 + 2 · 7 + 3'); } },
          { say: 'Six plus four. And five plus five! Turn them around and they still make ten.', visual: function () { return B('6 + 4 · 5 + 5 · 4 + 6'); } }
        ],
        play: [A.makeTen(), A.makeTen()],
        practice: ['names10', 'names10', 'story'],
        today: ['names10', 'story', 'names10', 'add5', 'names10', 'countOn'], review: ['add3', 'coins'],
        explain: { q: 'Which is a name for 10?', options: ['7 + 3', '7 + 2', '5 + 4'], answer: 0 },
        worldview: 'Give thanks to the LORD, for He is good. Count His blessings!' },
      { id: 'H7-7', num: 7, lesson: 54, title: 'Sledding Hill Review', kind: 'review', play: [A.doubles(), A.makeTen()],
        mastered: ['Remember everything from Sledding Hill', 'Build the memory verse, Psalm 136:1'],
        objectives: ['Recall concepts and terms from Chapter 7'],
        mix: ['countOn', 'addendSum', 'zeroOrder', 'numLine', 'doubles', 'add3', 'add5', 'names10', 'story'],
        worldview: 'O give thanks unto the LORD, for He is good. His mercy lasts forever!' },
      { id: 'H7-8', num: 8, lesson: 55, title: 'Chapter Challenge', kind: 'boss', mastered: ['Show what you know about adding to 12', 'Earn a new piece for your boat!'],
        objectives: ['Demonstrate knowledge of Chapter 7 (chapter test)'],
        mix: ['countOn', 'addendSum', 'zeroOrder', 'numLine', 'doubles', 'add3', 'add5', 'names10', 'story'],
        worldview: 'Well done! God is good, and His love lasts forever.' }
    ]
  };
})();
