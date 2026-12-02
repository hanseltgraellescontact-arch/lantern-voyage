/* LANTERN HARBOR, districts H8–H9 (BJU Press Math 1, 5th ed., chapters 8 and 9). */
(function () {
  var M = G1.make, R = U.rand, P = U.pick, W = G1.W;
  function B(t) { return '<span class="g1num">' + t + '</span>'; }
  function fr(a, b) { return '<span class="frac"><span class="n">' + a + '</span><span class="d">' + b + '</span></span>'; }
  var A = {
    clock: function () { return function () { return { type: 'clock', hours: U.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 3) }; }; },
    months: function () { var Mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], Full = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      return function () { var s = R(0, 6), l = []; for (var i = s; i < s + 6; i++) l.push(i);
        return { type: 'sequence', title: 'Months in order', items: l.map(function (i) { return { html: Mo[i], say: Full[i] }; }), say: 'Put the months in order, starting with ' + Full[s] + '. Touch a card to hear it.', end: 'The months are in order!' }; }; },
    days: function () { var D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      return function () { return { type: 'sequence', title: 'Days of the week', items: D.map(function (d) { return { html: d.slice(0, 3), say: d }; }), say: 'Put the days of the week in order. Start with Sunday.', end: 'Seven days in a week!' }; }; },
    equal: function () { return function () { var items = []; for (var i = 0; i < 3; i++) items.push({ html: Models.shape({ kind: P(['circle', 'rect']), n: P([2, 3, 4]), shaded: 0, size: 70 }), key: 'eq', say: 'equal parts' });
      for (var j = 0; j < 3; j++) items.push({ html: Models.shape({ kind: P(['circle', 'rect']), n: P([2, 3, 4]), shaded: 0, unequal: true, size: 70 }), key: 'un', say: 'not equal' });
      return { type: 'sort', title: 'Equal parts', bins: [{ key: 'eq', label: 'Equal parts' }, { key: 'un', label: 'Not equal' }], items: U.shuffle(items), sayDrop: false, say: 'Are the parts the same size? Put the fair ones in the equal parts box.', end: 'Equal parts are fair shares!',
        hint: function (it) { return it.key === 'eq' ? 'Look again. Are all the parts the same size?' : 'Look again. Is one part bigger than another?'; } }; }; },
    fracSort: function () { return function () { var items = []; [2, 3, 4].forEach(function (b) { for (var i = 0; i < 2; i++) items.push({ html: Models.shape({ kind: P(['circle', 'rect']), n: b, shaded: 1, size: 66 }), key: 'd' + b, say: b === 2 ? 'one half' : b === 3 ? 'one third' : 'one fourth' }); });
      return { type: 'sort', title: 'Halves, thirds, fourths', bins: [{ key: 'd2', label: 'Halves' }, { key: 'd3', label: 'Thirds' }, { key: 'd4', label: 'Fourths' }], items: U.shuffle(items), say: 'Count the equal parts. Two parts: halves. Three parts: thirds. Four parts: fourths.', end: 'You sorted the fractions!' }; }; },
    share: function () { return function () { var a = R(2, 4) * 2; return { type: 'takeaway', a: a, b: a / 2, say: 'Share fairly! Give half of the ' + W[a] + ' to a friend. Take away ' + W[a / 2] + '.' }; }; }
  };

  /* ======================= H8: CLOCK TOWER SQUARE (Math 1, chapter 8: Time & Calendar) ======================= */
  var G8 = {
    hourMin: M('hourOrMinute'), clockHour: M('clockHour'), digital: M('clockDigital', {}), digitalHalf: M('clockDigital', { half: true }), half: M('halfHour'), elapsed: M('elapsed'), schedule: M('schedule'),
    skip5: M('skip5to60'), calendar: M('calendar'), days: M('dayAfter'), loop: M('loopSteps'), code: M('arrowStep', { two: true }),
    /* review */
    add12: M('countOn', {}), doubles: M('doubles'), coins: M('countCoins', {}), names10: M('names10')
  };
  CONTENT.islands.H8 = {
    id: 'H8', course: 'harbor', name: 'Clock Tower Square',
    bju: 'BJU Press Math 1 (5th ed.), Chapter 8: Time & Calendar — lessons 56–66',
    keeper: { name: 'Old Tom', art: 'tom', voice: 'keeperM',
      greet: ['Good day, young helper! I am Old Tom. Every morning I climb the tower and wind the big clock, so the whole harbor knows the time. Boats leave on time, and the bakery opens on time!'],
      greetText: 'Good day, young helper! I am Old Tom. Every morning I climb the tower and wind the big clock, so the whole harbor knows the time. Boats leave on time, and the bakery opens on time!' },
    warmup: ['add12', 'doubles', 'coins', 'names10'],
    generators: G8,
    skillNames: G1.NAMES,
    missions: [
      { id: 'H8-x1', icon: 'clock', title: 'Clock Watch', shells: 15, text: 'Look at a clock at home 3 times today. Say the time to a parent. Was it o\'clock or half past?' },
      { id: 'H8-x2', icon: 'book', title: 'My Schedule', shells: 20, text: 'Help a parent write tomorrow\'s schedule with times: wake up, school, lunch, play, bed.' },
      { id: 'H8-x3', icon: 'star', title: 'One Minute Challenge', shells: 15, text: 'How many jumping jacks can you do in one minute? A parent can time you!' },
      { id: 'H8-x4', icon: 'heart', title: 'Calendar Helper', shells: 15, text: 'Find a family birthday on the calendar. What month is it in? How many months away is it?' }
    ],
    verse: { ref: 'Ecclesiastes 3:1', version: 'KJV', text: 'To every thing there is a season, and a time to every purpose under the heaven:' },
    story: {
      title: 'God Made Day and Night', ref: 'Genesis 1:14 (ESV)',
      panels: [
        { say: 'Here is a true story from the very beginning of the Bible. God made the whole world in six days.' },
        { say: 'On the fourth day, God made the sun, the moon, and the stars.', quote: '"And God said, Let there be lights in the expanse of the heavens to separate the day from the night. And let them be for signs and for seasons, and for days and years…"' },
        { say: 'God made days and nights, weeks and years. Clocks and calendars help us use the time God gives us wisely.' }
      ],
      question: { prompt: 'Why did God make the sun and moon?', choices: ['For days, seasons, and years', 'Only to look pretty', 'To make it rain'], answer: 'For days, seasons, and years',
        right: 'Yes! God made them for days and seasons and years.', after: 'Now let\'s help Old Tom with the big clock!', wrong: 'Listen again: they are for signs and for seasons, and for days and years.' }
    },
    quests: [
      { id: 'H8-1', num: 1, lesson: 56, title: 'Telling Time', kind: 'lesson', video: ['clock', 'timeLong'],
        mastered: ['Tell time to the hour', 'Know if something takes a minute or an hour'], pre: ['clockHour', 'hourMin', 'clockHour'],
        objectives: ['Sequence events', 'Distinguish the parts of an analog clock', 'List activities that take about 1 hour and about 1 minute', 'Tell and write time to the hour', 'Recall that telling time helps people plan their work (BWS)'],
        slides: [
          { say: 'Welcome to Clock Tower Square! This is a clock. It has a short hand and a long hand.', visual: function () { return Art.keeper('tom', 110) + Models.clock(3, 0, 150); } },
          { say: 'The short hand tells the hour. The long hand points to twelve. So it is three o\'clock.', visual: function () { return Models.clock(3, 0, 160) + B('3 o\'clock'); } },
          { say: 'Some things take about a minute, like washing your hands. Some take about an hour, like a church service.', visual: function () { return '<span style="font-size:3rem">🧼 · ⛪</span>'; } },
          { say: 'Telling time helps us plan our work. The fishing boats leave at six o\'clock every morning!', visual: function () { return Models.clock(6, 0, 140); } }
        ],
        play: [A.clock(), A.days()],
        practice: ['clockHour', 'hourMin', 'clockHour'],
        today: ['clockHour', 'hourMin', 'clockHour', 'hourMin', 'clockHour', 'clockHour'], review: ['add12', 'coins'],
        explain: { q: 'How does telling time help people?', options: ['It helps us plan our work and be on time.', 'It makes the day longer.', 'It does not help.'], answer: 0 },
        worldview: 'God gives us time every day. We can use it to work, rest, and love others.' },
      { id: 'H8-2', num: 2, lesson: 57, title: 'Digital Clocks', kind: 'lesson', video: ['digital'],
        mastered: ['Read a digital clock', 'Match a clock to a digital time'], pre: ['digital', 'digital', 'hourMin'],
        objectives: ['Determine whether an activity takes more or less than 1 hour', 'Tell time from a digital clock', 'Write time to the hour in digital form', 'Match an analog clock to the correct digital time'],
        slides: [
          { say: 'A digital clock shows the time with numbers. Five, then two dots, then zero zero. That means five o\'clock.', visual: function () { return B('5:00'); } },
          { say: 'This clock with hands says five o\'clock too. They match!', visual: function () { return Models.clock(5, 0, 140) + B('5:00'); } }
        ],
        play: [A.clock(), A.clock()],
        practice: ['digital', 'digital', 'hourMin'],
        today: ['digital', 'clockHour', 'digital', 'hourMin', 'digital', 'clockHour'], review: ['doubles', 'names10'],
        explain: { q: 'On a digital clock, what does :00 mean?', options: ['O\'clock, exactly on the hour.', 'Half past.', 'Zero hours.'], answer: 0 },
        worldview: 'God is never late. He is always right on time.' },
      { id: 'H8-3', num: 3, lesson: 58, title: 'Using a Schedule', kind: 'lesson', video: ['schedule'],
        mastered: ['Read a schedule', 'Find how many hours passed'], pre: ['schedule', 'elapsed', 'schedule'],
        objectives: ['Demonstrate time to the hour', 'Read a table to use a schedule', 'Determine the elapsed time', 'Explain how using a schedule helps people plan work (BWS)'],
        slides: [
          { say: 'A schedule tells what happens at each time. At nine o\'clock, Bible time. At ten o\'clock, sailing!', visual: function () { return '<table class="grid"><tr><td>9:00</td><td>📖 Bible time</td></tr><tr><td>10:00</td><td>⛵ Sailing</td></tr><tr><td>11:00</td><td>🍎 Snack</td></tr></table>'; } },
          { say: 'The picnic started at two o\'clock and lasted two hours. Move the short hand: three, four. It ended at four o\'clock!', visual: function () { return Models.clock(2, 0, 120) + ' → ' + Models.clock(4, 0, 120); } }
        ],
        play: [A.clock(), A.days()],
        practice: ['schedule', 'elapsed', 'schedule'],
        today: ['schedule', 'elapsed', 'schedule', 'clockHour', 'elapsed', 'digital'], review: ['hourMin', 'add12'],
        explain: { q: 'How does a schedule help people?', options: ['It helps us plan our work and know what comes next.', 'It makes us late.', 'It is only for grown-ups.'], answer: 0 },
        worldview: 'There is a time for everything. A schedule helps us honor God with our time.' },
      { id: 'H8-4', num: 4, lesson: 59, title: 'Half Past the Hour', kind: 'lesson', video: ['halfpast'],
        mastered: ['Tell time to the half hour', 'Count by 5s to 60'], pre: ['half', 'skip5', 'half'],
        objectives: ['Tell time to the hour and the half hour', 'Count by 5s to 60', 'Write time to the hour and the half hour'],
        slides: [
          { say: 'Count the minutes around the clock by fives: five, ten, fifteen… all the way to sixty!', visual: function () { return Models.clock(12, 0, 150); } },
          { say: 'When the long hand points to six, it is thirty. That is half past the hour. Two thirty!', visual: function () { return Models.clock(2, 30, 150) + B('2:30'); } },
          { say: 'At half past, the short hand is between two numbers. It just passed the two, so it is two thirty.', visual: function () { return Models.clock(2, 30, 150); } }
        ],
        play: [A.clock(), A.clock()],
        practice: ['half', 'skip5', 'half'],
        today: ['half', 'skip5', 'half', 'digitalHalf', 'half', 'clockHour'], review: ['schedule', 'doubles'],
        explain: { q: 'The long hand points to 6. What does that mean?', options: ['Thirty: half past the hour.', 'Six o\'clock.', 'O\'clock.'], answer: 0 },
        worldview: 'Every minute is a gift from God.' },
      { id: 'H8-5', num: 5, lesson: 61, title: 'Hour and Half Hour', kind: 'lesson', video: ['halfpast', 'schedule'],
        mastered: ['Tell and write times to the hour and half hour', 'Find elapsed time from a table'], pre: ['digitalHalf', 'half', 'elapsed'],
        objectives: ['Write an addition equation for a word problem', 'Tell time to the hour and the half hour', 'Write time to the hour and the half hour', 'Read a table to determine elapsed time'],
        slides: [
          { say: 'Seven o\'clock, and seven thirty. The short hand moves a little as the long hand goes around.', visual: function () { return Models.clock(7, 0, 120) + Models.clock(7, 30, 120); } },
          { say: 'Digital clocks show it too: seven zero zero, and seven three zero.', visual: function () { return B('7:00 · 7:30'); } }
        ],
        play: [A.clock(), A.days()],
        practice: ['digitalHalf', 'half', 'elapsed'],
        today: ['digitalHalf', 'half', 'elapsed', 'schedule', 'digitalHalf', 'half'], review: ['skip5', 'coins'],
        explain: { q: 'Which digital time means half past 4?', options: ['4:30', '4:00', '3:30'], answer: 0 },
        worldview: 'God is faithful hour after hour, day after day.' },
      { id: 'H8-6', num: 6, lesson: 63, title: 'Using Calendars', kind: 'lesson', video: ['calendar'],
        mastered: ['Name the days and months in order', 'Know a week is 7 days and a year is 12 months'], pre: ['calendar', 'days', 'calendar'],
        objectives: ['Identify the parts of a calendar', 'Name the days of the week and months of the year in order', 'Identify one week as seven days and one year as twelve months', 'Identify yesterday, today, and tomorrow'],
        slides: [
          { say: 'A calendar shows days, weeks, and months. One week has seven days.', visual: function () { return '<div style="font-weight:700;font-size:1.2rem">Sun Mon Tue Wed Thu Fri Sat</div>'; } },
          { say: 'One year has twelve months: January, February, March, April, May, June, July, August, September, October, November, and December.', visual: function () { return B('12 months'); } },
          { say: 'If today is Monday, yesterday was Sunday and tomorrow is Tuesday.', visual: function () { return B('Sun ← Mon → Tue'); } }
        ],
        play: [A.months(), A.days()],
        practice: ['calendar', 'days', 'calendar'],
        today: ['calendar', 'days', 'calendar', 'half', 'calendar', 'digital'], review: ['elapsed', 'add12'],
        explain: { q: 'How many months are in a year?', options: ['12', '7', '30'], answer: 0 },
        worldview: 'God made the seasons and the years. He holds every day of our lives.' },
      { id: 'H8-7', num: 7, lesson: 64, title: 'Clock Tower Review', kind: 'review', play: [A.clock(), A.months()],
        mastered: ['Remember everything from Clock Tower Square', 'Build the memory verse, Ecclesiastes 3:1'],
        objectives: ['Recall concepts and terms from Chapter 8'],
        mix: ['clockHour', 'hourMin', 'digital', 'schedule', 'elapsed', 'half', 'digitalHalf', 'skip5', 'calendar', 'days'],
        worldview: 'To every thing there is a season. God has a good time for everything.' },
      { id: 'H8-8', num: 8, lesson: 65, title: 'Coding: Loops', kind: 'lesson', video: ['loops', 'arrows'],
        mastered: ['Use a loop to repeat steps', 'Fix a mistake in the steps'], pre: ['loop', 'code', 'loop'],
        objectives: ['Follow the Engineering Design Process', 'Write a program', 'Combine repeating steps into a loop', 'Debug a program', 'Explain how loops help people do their work better (BWS)'],
        slides: [
          { say: 'Old Tom winds the clock: turn, turn, turn, turn. That is the same step four times.', visual: function () { return B('🔄🔄🔄🔄'); } },
          { say: 'A loop says it shorter: repeat four times, turn. Loops help people do their work better!', visual: function () { return B('repeat 4 × 🔄'); } }
        ],
        play: [A.clock()],
        practice: ['loop', 'code', 'loop'],
        today: ['loop', 'code', 'loop', 'code', 'loop', 'code'], review: ['half', 'calendar'],
        explain: { q: 'What does a loop do?', options: ['It repeats a step.', 'It stops everything.', 'It makes a sound.'], answer: 0 },
        worldview: 'God made us able to find better ways to do our work.' },
      { id: 'H8-9', num: 9, lesson: 66, title: 'Chapter Challenge', kind: 'boss', mastered: ['Show what you know about time and calendars', 'Earn a new piece for your boat!'],
        objectives: ['Demonstrate knowledge of Chapter 8 (chapter test)'],
        mix: ['clockHour', 'hourMin', 'digital', 'schedule', 'elapsed', 'half', 'digitalHalf', 'skip5', 'calendar', 'days', 'loop'],
        worldview: 'Well done! There is a time for everything, and God holds it all.' }
    ]
  };

  /* ======================= H9: PIE SHOP (Math 1, chapter 9: Fractions) ======================= */
  var G9 = {
    halves: M('fracShape', { dens: [2] }), thirds: M('fracShape', { dens: [3] }), fourths: M('fracShape', { dens: [4] }), anyFrac: M('fracShape', { dens: [2, 3, 4] }), bigDen: M('fracShape', { dens: [6, 8], one: true }),
    equal: M('fracEqual'), whole: M('fracWhole'), set: M('fracSet'), share: M('fairShare'), likely: M('fracLikely'),
    /* review */
    clock: M('clockHour'), half: M('halfHour'), calendar: M('calendar'), add12: M('countOn', {})
  };
  CONTENT.islands.H9 = {
    id: 'H9', course: 'harbor', name: 'Pie Shop',
    bju: 'BJU Press Math 1 (5th ed.), Chapter 9: Fractions — lessons 67–74',
    keeper: { name: 'Granny Mae', art: 'mae', voice: 'keeperF',
      greet: ['Come in out of the cold, sweet helper! I am Granny Mae. I bake warm pies for the whole harbor. Before I share a pie, I cut it into equal pieces, so everyone gets a fair share.'],
      greetText: 'Come in out of the cold, sweet helper! I am Granny Mae. I bake warm pies for the whole harbor. Before I share a pie, I cut it into equal pieces, so everyone gets a fair share.' },
    warmup: ['clock', 'half', 'calendar', 'add12'],
    generators: G9,
    skillNames: G1.NAMES,
    missions: [
      { id: 'H9-x1', icon: 'pie', title: 'Fair Snack', shells: 20, text: 'Help cut a sandwich, pizza or pancake into halves, then fourths. Are the pieces equal? Share them!' },
      { id: 'H9-x2', icon: 'book', title: 'Fold and Color', shells: 15, text: 'Fold paper into 2, 3 or 4 equal parts. Color one part. Write the fraction on it.' },
      { id: 'H9-x3', icon: 'star', title: 'Spinner Game', shells: 15, text: 'Draw a spinner with 4 parts: 3 red, 1 blue. Spin with a paper clip and pencil 10 times. Tally the colors!' },
      { id: 'H9-x4', icon: 'heart', title: 'Share with a Neighbor', shells: 20, text: 'Bake or buy a treat and share half with a neighbor. Tell them God loves them!' }
    ],
    verse: { ref: 'Proverbs 22:9', version: 'KJV', text: 'He that hath a bountiful eye shall be blessed; for he giveth of his bread to the poor.' },
    story: {
      title: 'Abram Shares the Land', ref: 'Genesis 13:9 (ESV)',
      panels: [
        { say: 'Here is a true story from the Bible. Abram and his nephew Lot had so many sheep and cows that there was not enough room for them all.' },
        { say: 'Their helpers started to argue. Abram did not want to fight. He let Lot choose first.', quote: '"Is not the whole land before you? Separate yourself from me. If you take the left hand, then I will go to the right, or if you take the right hand, then I will go to the left."' },
        { say: 'Abram was kind and fair, and God blessed him. When we share fairly and kindly, we show God\'s love.' }
      ],
      question: { prompt: 'What did Abram do so there would be no fighting?', choices: ['He let Lot choose first', 'He kept everything', 'He ran away'], answer: 'He let Lot choose first',
        right: 'Yes! Abram let Lot choose first. That was kind and fair.', after: 'Now let\'s help Granny Mae cut her pies!', wrong: 'Listen again: Abram said, you choose first.' }
    },
    quests: [
      { id: 'H9-1', num: 1, lesson: 67, title: 'Halves', kind: 'lesson', video: ['halves', 'equal'],
        mastered: ['Know equal parts', 'Find one half and two halves'], pre: ['equal', 'halves', 'halves'],
        objectives: ['Identify objects partitioned into equal parts', 'Describe 1/2 as 1 of 2 equal parts', 'Read a fraction with halves', 'Identify 1/2 and 2/2 of an object', 'Identify ways fractions help people care for others (BWS)'],
        slides: [
          { say: 'Welcome to my pie shop! This pie is cut into two equal parts. Each part is one half.', visual: function () { return Art.keeper('mae', 110) + Models.shape({ kind: 'circle', n: 2, shaded: 1, size: 140 }); } },
          { say: 'We write one half like this: a one on top, a line, and a two on the bottom.', visual: function () { return B(fr(1, 2)); } },
          { say: 'Two halves make one whole pie!', visual: function () { return Models.shape({ kind: 'circle', n: 2, shaded: 2, size: 140 }) + B(fr(2, 2)); } },
          { say: 'Fractions help us care for others. When I cut pie into equal parts, everyone gets a fair share.', visual: function () { return '<span style="font-size:3rem">🥧 ❤️</span>'; } }
        ],
        play: [A.equal(), A.share()],
        practice: ['equal', 'halves', 'halves'],
        today: ['equal', 'halves', 'halves', 'equal', 'whole', 'halves'], review: ['clock', 'add12'],
        explain: { q: 'What is one half?', options: ['One of two equal parts.', 'One of two parts of any size.', 'Two whole pies.'], answer: 0 },
        worldview: 'God is fair to everyone. We can be fair too when we share.' },
      { id: 'H9-2', num: 2, lesson: 68, title: 'Thirds', kind: 'lesson', video: ['thirdsFourths'],
        mastered: ['Find thirds of a shape'], pre: ['thirds', 'thirds', 'equal'],
        objectives: ['Identify objects partitioned into 3 equal parts', 'Describe 1/3 as 1 of 3 equal parts', 'Read a fraction with thirds', 'Identify 1/3, 2/3, and 3/3'],
        slides: [
          { say: 'This pie is cut into three equal parts. Each part is one third.', visual: function () { return Models.shape({ kind: 'circle', n: 3, shaded: 1, size: 140 }) + B(fr(1, 3)); } },
          { say: 'Two parts colored is two thirds. All three parts is three thirds, the whole pie!', visual: function () { return Models.shape({ kind: 'circle', n: 3, shaded: 2, size: 120 }) + B(fr(2, 3)) + Models.shape({ kind: 'circle', n: 3, shaded: 3, size: 120 }) + B(fr(3, 3)); } }
        ],
        play: [A.fracSort(), A.equal()],
        practice: ['thirds', 'thirds', 'equal'],
        today: ['thirds', 'equal', 'thirds', 'halves', 'thirds', 'whole'], review: ['half', 'calendar'],
        explain: { q: 'How many thirds make a whole?', options: ['3', '2', '1'], answer: 0 },
        worldview: 'Father, Son, and Holy Spirit: our one God.' },
      { id: 'H9-3', num: 3, lesson: 69, title: 'Fourths', kind: 'lesson', video: ['thirdsFourths'],
        mastered: ['Find fourths of a shape', 'Know sixths and eighths'], pre: ['fourths', 'fourths', 'bigDen'],
        objectives: ['Identify objects partitioned into 4 equal parts', 'Describe 1/4 as 1 of 4 equal parts', 'Identify 1/4, 2/4, 3/4, and 4/4', 'Describe 1 of 6 pieces as 1/6 and 1 of 8 pieces as 1/8'],
        slides: [
          { say: 'Four equal parts are fourths. One part is one fourth.', visual: function () { return Models.shape({ kind: 'rect', n: 4, shaded: 1, size: 140 }) + B(fr(1, 4)); } },
          { say: 'Three parts colored is three fourths.', visual: function () { return Models.shape({ kind: 'circle', n: 4, shaded: 3, size: 140 }) + B(fr(3, 4)); } },
          { say: 'A big pie can be cut into six pieces or eight pieces. One of eight pieces is one eighth!', visual: function () { return Models.shape({ kind: 'circle', n: 8, shaded: 1, size: 140 }) + B(fr(1, 8)); } }
        ],
        play: [A.fracSort(), A.equal()],
        practice: ['fourths', 'fourths', 'bigDen'],
        today: ['fourths', 'bigDen', 'fourths', 'anyFrac', 'fourths', 'whole'], review: ['thirds', 'clock'],
        explain: { q: 'In 3/4, what does the 4 tell you?', options: ['There are 4 equal parts in all.', '4 parts are colored.', 'There are 4 pies.'], answer: 0 },
        worldview: 'Every piece is part of the whole. In God\'s family, every person matters.' },
      { id: 'H9-4', num: 4, lesson: 70, title: 'Part of a Group', kind: 'lesson', video: ['fracSet'],
        mastered: ['Find a fraction of a group'], pre: ['set', 'set', 'anyFrac'],
        objectives: ['Describe 1/2 of a set', 'Identify 1/3 and 2/3 of a set', 'Identify 1/4, 2/4, and 3/4 of a set', 'Match part of a set to the correct fraction'],
        slides: [
          { say: 'Fractions can be part of a group too. Here are four apples. One is red.', visual: function () { return '<div class="g1row">' + Art.icon('apple', 60, '#e5533d') + Art.icon('apple', 60, '#ffd23f') + Art.icon('apple', 60, '#ffd23f') + Art.icon('apple', 60, '#ffd23f') + '</div>'; } },
          { say: 'One of the four apples is red. That is one fourth of the apples.', visual: function () { return B(fr(1, 4)); } }
        ],
        play: [A.fracSort(), A.share()],
        practice: ['set', 'set', 'anyFrac'],
        today: ['set', 'anyFrac', 'set', 'equal', 'set', 'fourths'], review: ['half', 'add12'],
        explain: { q: 'Two of three apples are red. What fraction is red?', options: ['2/3', '1/3', '3/2'], answer: 0 },
        worldview: 'God sees each one in the crowd. No one is just a number to Him.' },
      { id: 'H9-5', num: 5, lesson: 71, title: 'Fair Shares', kind: 'lesson', video: ['fracSet'],
        mastered: ['Share fairly with 2, 3, or 4 people'], pre: ['share', 'share', 'equal'],
        objectives: ['Identify equal parts', 'Determine the fair share for 2, 3, and 4 people', 'Demonstrate fair shares', 'Explain how finding fair shares helps a student care for others (BWS)'],
        slides: [
          { say: 'Six cookies for three friends. Give one to each friend, then another. Each friend gets two!', visual: function () { return B('🍪🍪 · 🍪🍪 · 🍪🍪'); } },
          { say: 'Fair shares are equal shares. Sharing fairly is a way to care for others.', visual: function () { return Art.keeper('mae', 110); } }
        ],
        play: [A.share(), A.equal()],
        practice: ['share', 'share', 'equal'],
        today: ['share', 'equal', 'share', 'set', 'share', 'anyFrac'], review: ['calendar', 'thirds'],
        explain: { q: 'How do you share 8 crackers fairly with 2 friends?', options: ['Give each friend 4.', 'Give one friend 6 and one friend 2.', 'Keep them all.'], answer: 0 },
        worldview: 'He that hath a bountiful eye shall be blessed. Sharing brings joy!' },
      { id: 'H9-6', num: 6, lesson: 72, title: 'Spinners and Chance', kind: 'lesson', video: ['likely'],
        mastered: ['Tell which color is more likely on a spinner'], pre: ['likely', 'likely', 'anyFrac'],
        objectives: ['Predict the probability of an activity by using fractions', 'Tally the results of a probability activity'],
        slides: [
          { say: 'This spinner has four parts. Three are red and one is white.', visual: function () { return Models.shape({ kind: 'circle', n: 4, shaded: 3, size: 140, fill: '#e5533d' }); } },
          { say: 'Red has more parts, so the spinner will more likely land on red. Spin it many times and make tally marks to see!', visual: function () { return Models.tally(7) + ' ' + Models.tally(2); } }
        ],
        play: [A.fracSort()],
        practice: ['likely', 'likely', 'anyFrac'],
        today: ['likely', 'anyFrac', 'likely', 'set', 'likely', 'share'], review: ['fourths', 'clock'],
        explain: { q: 'A spinner is 3/4 red. Which color is more likely?', options: ['Red', 'White', 'They are the same'], answer: 0 },
        worldview: 'Nothing happens by chance to God. He is in control of everything.' },
      { id: 'H9-7', num: 7, lesson: 73, title: 'Pie Shop Review', kind: 'review', play: [A.fracSort(), A.equal()],
        mastered: ['Remember everything from the Pie Shop', 'Build the memory verse, Proverbs 22:9'],
        objectives: ['Recall concepts and terms from Chapter 9'],
        mix: ['equal', 'halves', 'thirds', 'fourths', 'bigDen', 'whole', 'set', 'share', 'likely', 'anyFrac'],
        worldview: 'He that giveth of his bread to the poor shall be blessed.' },
      { id: 'H9-8', num: 8, lesson: 74, title: 'Chapter Challenge', kind: 'boss', mastered: ['Show what you know about fractions', 'Earn a new piece for your boat!'],
        objectives: ['Demonstrate knowledge of Chapter 9 (chapter test)'],
        mix: ['equal', 'halves', 'thirds', 'fourths', 'bigDen', 'whole', 'set', 'share', 'likely', 'anyFrac'],
        worldview: 'Well done! Like Abram, share kindly and fairly.' }
    ]
  };
})();
