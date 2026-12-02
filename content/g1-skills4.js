/* Grade 1 skill bank, part 4 (Lantern Harbor): time and calendar (BJU Math 1 chapter 8) and fractions (chapter 9). */
(function () {
  var S = G1.S, W = G1.W, NW = G1.NW, R = U.rand, P = U.pick;
  function big(t) { return '<span class="g1num">' + t + '</span>'; }
  function fr(a, b) { return '<span class="frac"><span class="n">' + a + '</span><span class="d">' + b + '</span></span>'; }
  var DEN = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'], 6: ['sixth', 'sixths'], 8: ['eighth', 'eighths'] };
  function frWords(a, b) { return W[a] + ' ' + (a === 1 ? DEN[b][0] : DEN[b][1]); }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function hr12(h) { return ((h - 1 + 12) % 12) + 1; }
  function tsay(h, m) { return m === 0 ? W[h] + ' o\'clock' : W[h] + ' thirty'; }
  function tdig(h, m) { return h + ':' + (m === 0 ? '00' : '30'); }

  /* ---------- chapter 8: time and calendar ---------- */
  S.hourOrMinute = function (o, l) {
    var acts = [['brush your teeth', 'minute'], ['wash your hands', 'minute'], ['tie your shoes', 'minute'], ['sneeze', 'minute'], ['blink your eyes', 'minute'],
      ['go to church', 'hour'], ['eat a big family dinner', 'hour'], ['watch a whole movie', 'hour'], ['take a long nap', 'hour'], ['bake bread', 'hour']], a = P(acts);
    return { readOut: true, skill: 'hourOrMinute', type: 'choice', data: { a: a[0] }, prompt: 'About how long does it take to ' + a[0] + '?', say: 'About how long does it take to ' + a[0] + '? About one minute, or about one hour?', visual: '',
      choices: [{ html: big('1 minute'), value: 'minute', err: a[1] === 'minute' ? null : 'time-length', say: 'about one minute' }, { html: big('1 hour'), value: 'hour', err: a[1] === 'hour' ? null : 'time-length', say: 'about one hour' }], answer: a[1], key: 'timeLength',
      hints: ['A minute is very short: count to sixty.', 'An hour is much longer: sixty minutes!'], explain: 'It takes about one ' + a[1] + ' to ' + a[0] + '.' };
  };
  S.clockDigital = function (o, l) {
    var h = R(1, 12), m = o.half ? P([0, 30]) : 0, right = tdig(h, m), opts = U.uniq([right, tdig(hr12(h + 1), m), m ? tdig(h, 0) : tdig(hr12(h + 6), 0), tdig(hr12(h + 11), m)]).slice(0, 3);
    if (opts.indexOf(right) < 0) opts[0] = right;
    return { readOut: true, skill: 'clockDigital', type: 'choice', data: { h: h, m: m }, prompt: 'Which digital time matches the clock?', say: 'Which digital time matches the clock?', visual: Models.clock(h, m, 150),
      choices: U.shuffle(opts).map(function (t) { var hh = +t.split(':')[0], mm = +t.split(':')[1]; return { html: '<span class="g1num" style="font-family:monospace">' + t + '</span>', value: t, err: t === right ? null : 'clock', say: tsay(hh, mm) }; }), answer: right, key: m ? 'halfHour' : 'clockHour',
      hints: ['The short hand tells the hour.', m ? 'The long hand on the 6 means thirty: half past.' : 'The long hand on the 12 means o\'clock: :00.'], explain: 'The clock shows ' + tsay(h, m) + ': ' + right + '.' };
  };
  S.halfHour = function (o, l) {
    var h = R(1, 12), m = P([0, 30]), opts = U.uniq([[h, m], [h, m ? 0 : 30], [hr12(h + 1), m]].map(function (x) { return x.join(':'); })).map(function (s) { var p = s.split(':'); return [+p[0], +p[1]]; });
    return { readOut: true, skill: 'halfHour', type: 'choice', data: { h: h, m: m }, prompt: 'What time is it?', say: 'What time is it?', visual: Models.clock(h, m, 160),
      choices: U.shuffle(opts).map(function (x) { var t = tdig(x[0], x[1]); return { html: big(t), value: t, err: x[0] === h && x[1] === m ? null : 'clock', say: tsay(x[0], x[1]) }; }), answer: tdig(h, m), key: 'halfHour',
      hints: ['Look at the long hand first. On the 12: o\'clock. On the 6: thirty.', 'At half past, the short hand is between two numbers. Use the number it just passed.'], explain: 'It is ' + tsay(h, m) + ', ' + tdig(h, m) + '.' };
  };
  S.elapsed = function (o, l) {
    var h = R(1, 8), add = R(1, 3), end = h + add, act = P(['The boats left at', 'The bake sale started at', 'Church started at', 'The picnic started at']);
    return { readOut: true, skill: 'elapsed', type: 'choice', data: { h: h, add: add }, prompt: act + ' ' + h + ':00. It lasted ' + add + ' hour' + (add > 1 ? 's' : '') + '. When did it end?', say: act + ' ' + W[h] + ' o\'clock. It lasted ' + W[add] + ' hour' + (add > 1 ? 's' : '') + '. When did it end?', visual: Models.clock(h, 0, 140),
      choices: U.shuffle(U.uniq([end, end + 1, end - 1 === h ? end + 2 : end - 1])).map(function (x) { return { html: big(x + ':00'), value: x + ':00', err: x === end ? null : 'elapsed', say: W[x] + ' o\'clock' }; }), answer: end + ':00', key: 'clockHour',
      hints: ['Start at ' + h + ':00.', 'Move the short hand ahead one hour at a time: ' + Array.from({ length: add }, function (_, i) { return (h + i + 1) + ':00'; }).join(', ') + '.'], explain: h + ':00 plus ' + add + ' hour' + (add > 1 ? 's' : '') + ' is ' + end + ':00.' };
  };
  S.schedule = function (o, l) {
    var items = U.shuffle([['🎣', 'Fishing'], ['🥖', 'Bake bread'], ['📖', 'Bible time'], ['⛵', 'Sailing'], ['🍎', 'Snack']]).slice(0, 4), start = R(8, 9), rows = items.map(function (it, i) { return [start + i > 12 ? start + i - 12 : start + i, it]; });
    var ask = R(0, 3), want = P(['when', 'what']);
    var tbl = '<table class="grid" style="margin:6px auto;font-size:1.15rem"><tr><th>Time</th><th>What we do</th></tr>' + rows.map(function (r) { return '<tr><td style="font-weight:800">' + r[0] + ':00</td><td>' + r[1][0] + ' ' + r[1][1] + '</td></tr>'; }).join('') + '</table>';
    if (want === 'when') return { readOut: true, skill: 'schedule', type: 'choice', data: { ask: ask }, prompt: 'Look at the schedule. What time is ' + rows[ask][1][1].toLowerCase() + '?', say: 'Look at the schedule. What time is ' + rows[ask][1][1].toLowerCase() + '?', visual: tbl,
      choices: rows.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 3).concat([rows[ask]]).filter(function (r, i, a) { return a.indexOf(r) === i; }).slice(-3).map(function (r) { return { html: big(r[0] + ':00'), value: r[0] + ':00', err: r === rows[ask] ? null : 'schedule', say: W[r[0]] + ' o\'clock' }; }), answer: rows[ask][0] + ':00', key: 'clockHour',
      hints: ['Find ' + rows[ask][1][1].toLowerCase() + ' in the table.', 'Look at the time in the same row.'], explain: rows[ask][1][1] + ' is at ' + rows[ask][0] + ':00.' };
    return { readOut: true, skill: 'schedule', type: 'choice', data: { ask: ask }, prompt: 'Look at the schedule. What do we do at ' + rows[ask][0] + ':00?', say: 'Look at the schedule. What do we do at ' + W[rows[ask][0]] + ' o\'clock?', visual: tbl,
      choices: U.shuffle(rows.slice(0, 4).filter(function (r) { return r !== rows[ask]; }).slice(0, 2).concat([rows[ask]])).map(function (r) { return { html: '<span style="font-size:1.6rem">' + r[1][0] + ' ' + r[1][1] + '</span>', value: r[1][1], err: r === rows[ask] ? null : 'schedule', say: r[1][1] }; }), answer: rows[ask][1][1], key: 'clockHour',
      hints: ['Find ' + rows[ask][0] + ':00 in the table.', 'Look across the same row.'], explain: 'At ' + rows[ask][0] + ':00 we do: ' + rows[ask][1][1].toLowerCase() + '.' };
  };
  S.skip5to60 = function (o, l) {
    var s = R(1, 8) * 5, seq = [s, s + 5, s + 10], ans = s + 15;
    return { readOut: true, skill: 'skip5to60', type: 'choice', data: { seq: seq }, prompt: 'Count by fives around the clock: ' + big(seq.join(', ') + ', ?'), say: 'Count by fives around the clock. ' + seq.map(NW).join(', ') + '. What comes next?', visual: Models.clock(12, 0, 140),
      choices: U.shuffle(U.uniq([ans, ans + 5, ans - 1])).map(function (x) { return { html: big(x), value: String(x), err: x === ans ? null : 'skip-count', say: NW(x) }; }), answer: String(ans), key: 'skip5',
      hints: ['Each number on the clock is five more minutes.', seq[2] + ' and five more is ' + ans + '.'], explain: 'Counting by fives: ' + seq.concat([ans]).join(', ') + '.' };
  };
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  S.calendar = function (o, l) {
    var kind = P(['month', 'yesterday', 'tomorrow', 'week', 'year']);
    if (kind === 'month') { var i = R(0, 10), ans = MONTHS[i + 1];
      return { readOut: true, skill: 'calendar', type: 'choice', data: { kind: kind, i: i }, prompt: 'Which month comes after ' + MONTHS[i] + '?', say: 'Which month comes after ' + MONTHS[i] + '?', visual: '',
        choices: U.shuffle(U.uniq([ans, MONTHS[(i + 2) % 12], MONTHS[(i + 11) % 12]])).map(function (m) { return { html: big(m), value: m, err: m === ans ? null : 'calendar', say: m }; }), answer: ans, key: 'calendar',
        hints: ['Say the months in order: January, February, March…', MONTHS[i] + ', then ' + ans + '.'], explain: ans + ' comes after ' + MONTHS[i] + '.' }; }
    if (kind === 'week' || kind === 'year') { var q = kind === 'week' ? ['How many days are in one week?', 7] : ['How many months are in one year?', 12];
      return { readOut: true, skill: 'calendar', type: 'choice', data: { kind: kind }, prompt: q[0], say: q[0], visual: '', choices: U.shuffle(U.uniq([q[1], q[1] === 7 ? 5 : 10, q[1] === 7 ? 12 : 7])).map(function (x) { return { html: big(x), value: String(x), err: x === q[1] ? null : 'calendar', say: NW(x) }; }), answer: String(q[1]), key: 'calendar',
        hints: [kind === 'week' ? 'Sunday, Monday, Tuesday… count the days.' : 'January, February… count the months.'], explain: kind === 'week' ? 'One week has 7 days.' : 'One year has 12 months.' }; }
    var d = R(0, 6), ans2 = kind === 'tomorrow' ? DAYS[(d + 1) % 7] : DAYS[(d + 6) % 7];
    return { readOut: true, skill: 'calendar', type: 'choice', data: { kind: kind, d: d }, prompt: 'Today is ' + DAYS[d] + '. What day was yesterday?'.replace('was yesterday', kind === 'tomorrow' ? 'will tomorrow be' : 'was yesterday'), say: 'Today is ' + DAYS[d] + '. What day ' + (kind === 'tomorrow' ? 'will tomorrow be?' : 'was yesterday?'), visual: '',
      choices: U.shuffle(U.uniq([ans2, DAYS[d], DAYS[(d + 3) % 7]])).map(function (x) { return { html: big(x), value: x, err: x === ans2 ? null : 'calendar', say: x }; }), answer: ans2, key: 'calendar',
      hints: [kind === 'tomorrow' ? 'Tomorrow is the day after today.' : 'Yesterday is the day before today.', 'Say the days in order.'], explain: (kind === 'tomorrow' ? 'Tomorrow will be ' : 'Yesterday was ') + ans2 + '.' };
  };
  S.loopSteps = function (o, l) {
    var n = R(3, 5), act = P([['clap', '👏'], ['hop', '🐸'], ['stomp', '👣'], ['row', '🚣']]), steps = new Array(n + 1).join(act[1] + ' ');
    var right = 'Repeat ' + n + ' times: ' + act[0];
    return { readOut: true, skill: 'loopSteps', type: 'choice', data: { n: n }, prompt: 'Which LOOP does the same thing? ' + steps, say: 'These steps say ' + act[0] + ' ' + W[n] + ' times. Which loop does the same thing?', visual: '<span style="font-size:2.2rem">' + steps + '</span>',
      choices: U.shuffle([right, 'Repeat ' + (n + 1) + ' times: ' + act[0], 'Repeat ' + n + ' times: sit']).map(function (t) { return { html: '<span style="font-size:1.3rem">' + t + '</span>', value: t, err: t === right ? null : 'loop', say: t }; }), answer: right, key: 'loop',
      hints: ['Count how many times the same step repeats.', 'A loop says: repeat this many times.'], explain: act[0] + ' ' + n + ' times is the same as: repeat ' + n + ' times, ' + act[0] + '.' };
  };

  /* ---------- chapter 9: fractions ---------- */
  S.fracShape = function (o, l) {
    var b = P(o.dens || [2, 3, 4]), a = o.one ? 1 : R(1, b), kind = P(b === 3 ? ['circle', 'rect'] : ['circle', 'rect']), v = Models.shape({ kind: kind, n: b, shaded: a, size: 150 });
    var right = a + '/' + b, cand = [(b - a) + '/' + b, (a % b + 1) + '/' + b, a + '/' + (b === 2 ? 4 : b === 3 ? 4 : 2), a + '/' + (b + 2), (a === 1 ? 2 : 1) + '/' + b];
    var opts = [right]; cand.forEach(function (x) { var p = x.split('/'); if (opts.length < 3 && +p[0] > 0 && +p[0] <= +p[1] && opts.indexOf(x) < 0) opts.push(x); });
    return { readOut: true, skill: 'fracShape', type: 'choice', data: { a: a, b: b }, prompt: 'What part is colored?', say: 'What part is colored?', visual: v,
      choices: U.shuffle(opts).map(function (x) { var p = x.split('/'); return { html: '<span class="g1num">' + fr(p[0], p[1]) + '</span>', value: x, err: x === right ? null : 'fraction', say: DEN[+p[1]] ? frWords(+p[0], +p[1]) : p[0] + ' over ' + p[1] }; }), answer: right, key: 'fraction',
      hints: ['Count all the equal parts: that is the bottom number.', 'Count the colored parts: that is the top number.'], explain: a + ' of ' + b + ' equal parts are colored: ' + frWords(a, b) + '.' };
  };
  S.fracEqual = function (o, l) {
    var eq = Math.random() < 0.5, n = P([2, 3, 4]), kind = P(['circle', 'rect']);
    return { readOut: true, skill: 'fracEqual', type: 'choice', data: { eq: eq }, prompt: 'Are the parts EQUAL?', say: 'Look at the parts. Are they equal parts?', visual: Models.shape({ kind: kind, n: n, shaded: 0, unequal: !eq, size: 150 }),
      choices: [{ html: big('Yes'), value: 'yes', err: eq ? null : 'equal-parts', say: 'yes' }, { html: big('No'), value: 'no', err: eq ? 'equal-parts' : null, say: 'no' }], answer: eq ? 'yes' : 'no', key: 'fraction',
      hints: ['Equal parts are all the same size.', 'Is any part bigger than another?'], explain: eq ? 'All the parts are the same size. They are equal.' : 'The parts are not the same size, so they are not equal.' };
  };
  S.fracWhole = function (o, l) {
    var b = P([2, 3, 4]);
    return { readOut: true, skill: 'fracWhole', type: 'choice', data: { b: b }, prompt: 'All ' + b + ' parts are colored. What fraction is that?', say: 'All ' + W[b] + ' parts are colored. What fraction is that?', visual: Models.shape({ kind: P(['circle', 'rect']), n: b, shaded: b, size: 150 }),
      choices: U.shuffle([b + '/' + b, '1/' + b, '0/' + b]).map(function (x) { var p = x.split('/'); return { html: '<span class="g1num">' + fr(p[0], p[1]) + '</span>', value: x, err: x === b + '/' + b ? null : 'fraction', say: +p[0] === 0 ? 'zero ' + DEN[b][1] : frWords(+p[0], b) }; }), answer: b + '/' + b, key: 'fraction',
      hints: ['Every part is colored.', b + ' of ' + b + ' parts is the whole thing!'], explain: frWords(b, b) + ' is the whole shape.' };
  };
  S.fracSet = function (o, l) {
    var b = P([2, 3, 4]), a = R(1, b), items = []; for (var i = 0; i < b; i++) items.push(i < a ? '#e5533d' : '#ffd23f');
    var v = '<div class="g1row">' + U.shuffle(items).map(function (c) { return Art.icon('apple', 64, c); }).join('') + '</div>';
    var right = a + '/' + b, opts = U.uniq([right, (b - a || b) + '/' + b, a + '/' + (b + 1)]);
    return { readOut: true, skill: 'fracSet', type: 'choice', data: { a: a, b: b }, prompt: 'What fraction of the apples are RED?', say: 'What fraction of the apples are red?', visual: v,
      choices: U.shuffle(opts).map(function (x) { var p = x.split('/'); return { html: '<span class="g1num">' + fr(p[0], p[1]) + '</span>', value: x, err: x === right ? null : 'fraction-set', say: DEN[+p[1]] ? frWords(+p[0], +p[1]) : p[0] + ' out of ' + p[1] }; }), answer: right, key: 'fraction',
      hints: ['Count all the apples: that is the bottom number.', 'Count the red apples: that is the top number.'], explain: a + ' of the ' + b + ' apples are red: ' + frWords(a, b) + '.' };
  };
  S.fairShare = function (o, l) {
    var people = P([2, 3, 4]), each = R(1, 4), n = people * each, t = P([['cookies', 'cookie'], ['crackers', 'cracker'], ['apples', 'apple']]);
    var v = '<div class="g1row" style="flex-wrap:wrap;justify-content:center">' + new Array(n + 1).join(Art.icon(t[0] === 'apples' ? 'apple' : 'loaf', 40, t[0] === 'apples' ? '#e5533d' : '#d99a4e')) + '</div>';
    return { tapCount: true, readOut: true, skill: 'fairShare', type: 'choice', data: { n: n, people: people }, prompt: 'Share ' + n + ' ' + t[0] + ' fairly with ' + people + ' friends. How many does each friend get?', say: 'Share ' + W[n] + ' ' + t[0] + ' fairly with ' + W[people] + ' friends. How many does each friend get?', visual: v,
      choices: U.shuffle(U.uniq([each, each + 1, each > 1 ? each - 1 : each + 2])).map(function (x) { return { html: big(x), value: String(x), err: x === each ? null : 'fair-share', say: W[x] }; }), answer: String(each), key: 'fairShare',
      hints: ['Give one to each friend, then another, until none are left.', 'Each friend must get the same number.'], explain: n + ' shared by ' + people + ' is ' + each + ' each.' };
  };
  S.fracLikely = function (o, l) {
    var b = P([4, 6]), a = R(1, b - 1), red = a > b - a ? 'red' : a < b - a ? 'blue' : 'same';
    if (red === 'same') { a = 1; red = 'blue'; }
    var v = Models.shape({ kind: 'circle', n: b, shaded: a, size: 150, fill: '#e5533d' });
    return { readOut: true, skill: 'fracLikely', type: 'choice', data: { a: a, b: b }, prompt: 'Spin the spinner! Will it MORE LIKELY land on red or on white?', say: 'Spin the spinner! Will it more likely land on red, or on white?', visual: v,
      choices: [{ html: big('Red'), value: 'red', err: red === 'red' ? null : 'probability', say: 'red' }, { html: big('White'), value: 'white', err: red !== 'red' ? null : 'probability', say: 'white' }], answer: red === 'red' ? 'red' : 'white', key: 'fraction',
      hints: ['Count the red parts and the white parts.', 'The color with more parts is more likely.'], explain: a + ' of ' + b + ' parts are red. ' + (red === 'red' ? 'Red' : 'White') + ' has more parts, so it is more likely.' };
  };

  Object.assign(G1.NAMES, { hourOrMinute: 'A minute or an hour', clockDigital: 'Digital clocks', halfHour: 'Time to the half hour', elapsed: 'How much time passed', schedule: 'Reading a schedule', skip5to60: 'Counting by 5s to 60',
    calendar: 'Calendars', loopSteps: 'Coding: loops', fracShape: 'Halves, thirds and fourths', fracEqual: 'Equal parts', fracWhole: 'A whole', fracSet: 'Part of a set', fairShare: 'Fair shares', fracLikely: 'Likely with fractions' });
  var K = G1.KEYS;
  K.timeLength = { say: 'A minute is very short, like brushing your teeth. An hour is long, like going to church.', html: function () { return big('1 minute 🪥 · 1 hour ⛪'); } };
  K.clockHour = K.clockHour || { say: 'The short hand tells the hour. When the long hand points to twelve, it is o\'clock.', html: function () { return Models.clock(3, 0, 80); } };
  K.halfHour = { say: 'When the long hand points to six, it is half past, or thirty. Three thirty is half past three.', html: function () { return Models.clock(3, 30, 80) + '<div>3:30</div>'; } };
  K.calendar = { say: 'A week has seven days. A year has twelve months.', html: function () { return '<div>7 days = 1 week · 12 months = 1 year</div>'; } };
  K.loop = { say: 'A loop repeats a step. Clap, clap, clap is the same as: repeat three times, clap.', html: function () { return big('👏👏👏 = repeat 3 × 👏'); } };
  K.fraction = { say: 'The bottom number tells how many equal parts. The top number tells how many are colored.', html: function () { return Models.shape({ kind: 'circle', n: 4, shaded: 1, size: 70 }) + ' ' + big(fr(1, 4)); } };
  K.fairShare = { say: 'Fair shares are equal. Give one to each person, again and again, until none are left.', html: function () { return '<div>6 → 🙂🙂🙂 = 2 each</div>'; } };

  Help.extend({
    g1time: { title: 'Telling time', video: { label: 'The Telling Time Song (Scratch Garden)', url: 'https://www.youtube.com/watch?v=w9QK_4vrnJ0' }, steps: [
      ['The short hand tells the hour. The long hand on 12 means o\'clock.', function () { return Models.clock(4, 0, 120) + big('4:00'); }],
      ['The long hand on 6 means thirty, half past the hour.', function () { return Models.clock(4, 30, 120) + big('4:30'); }]] },
    g1cal: { title: 'Calendars', steps: [['A week has 7 days: Sunday to Saturday. A year has 12 months: January to December.', function () { return '<div>Sun Mon Tue Wed Thu Fri Sat</div>'; }]] },
    g1frac: { title: 'Fractions', video: { label: 'Fractions! (Scratch Garden)', url: 'https://www.youtube.com/watch?v=362JVVvgYPE' }, steps: [
      ['First the parts must be equal. This circle has 4 equal parts: fourths.', function () { return Models.shape({ kind: 'circle', n: 4, shaded: 0, size: 120 }); }],
      ['One part is colored: one fourth. Bottom number: all the parts. Top number: the colored parts.', function () { return Models.shape({ kind: 'circle', n: 4, shaded: 1, size: 120 }) + big(fr(1, 4)); }]] }
  }, { hourOrMinute: 'g1time', clockDigital: 'g1time', halfHour: 'g1time', elapsed: 'g1time', schedule: 'g1time', skip5to60: 'g1time', calendar: 'g1cal', loopSteps: 'g1code',
    fracShape: 'g1frac', fracEqual: 'g1frac', fracWhole: 'g1frac', fracSet: 'g1frac', fairShare: 'g1frac', fracLikely: 'g1frac' });

  var V = Video.add, TS = [{ id: 'w9QK_4vrnJ0', label: 'The Telling Time Song (Scratch Garden)' }], FS = [{ id: '362JVVvgYPE', label: 'Fractions! (Scratch Garden)' }];
  V('timeLong', { title: 'A minute or an hour?', tube: TS, scenes: [
    { say: 'A minute is short. You can brush your teeth or wash your hands in about a minute.', show: function () { return '<span style="font-size:3rem">🪥 🧼</span>'; } },
    { say: 'An hour is sixty minutes. A church service or a big family dinner takes about an hour.', show: function () { return '<span style="font-size:3rem">⛪ 🍽️</span>'; } },
    { say: 'Telling time helps us plan our work, so we can be ready and on time.', show: function () { return Models.clock(9, 0, 140); } }
  ] });
  V('digital', { title: 'Digital clocks', tube: TS, scenes: [
    { say: 'This clock has hands. This one shows numbers. They both say three o\'clock.', show: function () { return Models.clock(3, 0, 130) + big('3:00'); } },
    { say: 'The number before the dots is the hour. Two zeros mean o\'clock.', show: function () { return big('3 : 00'); } }
  ] });
  V('schedule', { title: 'Using a schedule', tube: TS, scenes: [
    { say: 'A schedule shows what we do at each time. At nine o\'clock we have Bible time. At ten o\'clock we go sailing.', show: function () { return '<table class="grid"><tr><td>9:00</td><td>📖 Bible time</td></tr><tr><td>10:00</td><td>⛵ Sailing</td></tr></table>'; } },
    { say: 'From nine o\'clock to ten o\'clock is one hour. Count the hours with the short hand!', show: function () { return Models.clock(10, 0, 130); } }
  ] });
  V('halfpast', { title: 'Half past the hour', tube: TS, scenes: [
    { beat: ['Five', 'ten', 'fifteen', 'twenty', 'twenty-five', 'thirty', 'thirty-five', 'forty', 'forty-five', 'fifty', 'fifty-five', 'sixty!'], kind: 'star', color: '#ffd23f', labels: ['5', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55', '60'], say: 'Count by fives around the clock!' },
    { say: 'When the long hand points to the six, it is thirty, half past the hour. This is two thirty.', show: function () { return Models.clock(2, 30, 140) + big('2:30'); } },
    { say: 'At half past, the short hand is halfway between two numbers. Use the number it just passed.', show: function () { return Models.clock(7, 30, 140) + big('7:30'); } }
  ] });
  V('calendar', { title: 'Calendars', tube: [{ id: 'lPgTdgvj_jc', label: 'Seven Days a Week (The Singing Walrus)' }], scenes: [
    { say: 'A calendar shows the days of the week and the months of the year.', show: function () { return '<div style="font-weight:700">Sun Mon Tue Wed Thu Fri Sat</div>'; } },
    { say: 'One week has seven days. One year has twelve months: January, February, March, April, May, June, July, August, September, October, November, December.', show: function () { return big('7 days · 12 months'); } },
    { say: 'Yesterday is the day before today. Tomorrow is the day after today.', show: function () { return big('yesterday · today · tomorrow'); } }
  ] });
  V('loops', { title: 'Coding: loops', tube: [], scenes: [
    { say: 'Clap, clap, clap, clap. That is the same step four times.', show: function () { return big('👏👏👏👏'); } },
    { say: 'A loop says it in a shorter way: repeat four times, clap. Loops help people do their work better!', show: function () { return big('repeat 4 × 👏'); } }
  ] });
  V('halves', { title: 'Halves', tube: FS, scenes: [
    { say: 'When we cut something into two equal parts, each part is one half.', show: function () { return Models.shape({ kind: 'circle', n: 2, shaded: 1, size: 140 }) + big(fr(1, 2)); } },
    { say: 'Two halves make one whole. Fractions help us share fairly with others!', show: function () { return Models.shape({ kind: 'circle', n: 2, shaded: 2, size: 140 }) + big(fr(2, 2)); } }
  ] });
  V('thirdsFourths', { title: 'Thirds and fourths', tube: FS, scenes: [
    { say: 'Three equal parts are thirds. One part is one third.', show: function () { return Models.shape({ kind: 'circle', n: 3, shaded: 1, size: 130 }) + big(fr(1, 3)); } },
    { say: 'Four equal parts are fourths. Three parts colored is three fourths.', show: function () { return Models.shape({ kind: 'rect', n: 4, shaded: 3, size: 130 }) + big(fr(3, 4)); } },
    { say: 'A pie can be cut into six or eight pieces too: sixths and eighths!', show: function () { return Models.shape({ kind: 'circle', n: 8, shaded: 1, size: 130 }) + big(fr(1, 8)); } }
  ] });
  V('fracSet', { title: 'Part of a group', tube: FS, scenes: [
    { say: 'Four apples. One is red. One of the four apples is red: one fourth.', show: function () { return '<div class="g1row">' + Art.icon('apple', 60, '#e5533d') + Art.icon('apple', 60, '#ffd23f') + Art.icon('apple', 60, '#ffd23f') + Art.icon('apple', 60, '#ffd23f') + '</div>' + big(fr(1, 4)); } },
    { say: 'Fair shares are equal. Six cookies for three friends: two each!', show: function () { return big('6 ÷ 3 friends = 2 each'); } }
  ] });
})();
