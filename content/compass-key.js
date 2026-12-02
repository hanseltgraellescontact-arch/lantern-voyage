/* Compass Key — Prelude unit P20: Coding.
   Matches BJU Press Math 2, 5th edition, Chapter 20, lessons 177–180 (Lesson Plan Overview):
   177 programming a pal (plan a path on a grid, write an algorithm and a coded program), 178 cracking a binary code,
   179 artful algorithms (break a job into steps, debug), 180 putting it all together (loops and conditional statements).
   The chapter has no test in BJU; the game adds a review (for the memory verse) and a Lighthouse Challenge so the last light can be lit.
   Keeper: Captain Iris, the navigator, who writes step-by-step sailing plans. */
(function () {
  var R = U.rand, P = U.pick;
  var ARROW = { R: '→', L: '←', U: '↑', D: '↓' }, WORD = { R: 'right', L: 'left', U: 'up', D: 'down' }, MOVE = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
  var SPOTS = [['star', 'the star', '#ffd23f'], ['shell', 'the shell', '#ff9f8a'], ['fish', 'the fish', '#3b8fd9'], ['apple', 'the apple', '#e5533d'], ['anchor', 'the anchor', '#5b6b8c']];
  function walk(prob, tip, tip2) {
    var s = [{ say: tip, show: prob.visual || '' }];
    if (tip2) s.push({ say: tip2, show: prob.visual || '' });
    s.push({ say: 'Now you try it.', show: prob.visual || '', ask: prob.type === 'number' ? { type: 'number', answer: prob.answer } : { type: 'choice', options: prob.choices, answer: prob.answer }, final: true });
    return s;
  }
  function done(prob, tip, tip2) { prob.walk = walk(prob, tip, tip2); return prob; }
  function txt(t, err, say) { return { html: '<span style="font-size:1.25rem">' + t + '</span>', value: t, err: err, say: say || t }; }
  function B(t) { return '<span class="g1num">' + t + '</span>'; }
  function codeStr(c) { return c.map(function (m) { return ARROW[m]; }).join(' '); }
  function codeSay(c) {
    var out = [], i = 0;
    while (i < c.length) { var j = i; while (j < c.length && c[j] === c[i]) j++; var n = j - i; out.push(n + ' ' + WORD[c[i]]); i = j; }
    return out.join(', then ');
  }
  function codeTiles(c, bad) {
    return '<div class="row" style="justify-content:center;gap:6px;margin:6px 0">' + c.map(function (m, i) { return '<span style="display:inline-flex;flex-direction:column;align-items:center"><span style="font-size:.8rem;color:#777">' + (i + 1) + '</span><span style="background:' + (bad === i ? '#ffd9d0' : '#fff') + ';border:3px solid #22335e;border-radius:10px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;font-size:1.7rem;font-weight:800;color:#22335e">' + ARROW[m] + '</span></span>'; }).join('') + '</div>';
  }
  /* a grid map: the ship starts at s; spots is a list of {x,y,icon} */
  function grid(n, s, spots, path) {
    var c = 54, w = n * c + 8, out = '<svg viewBox="0 0 ' + w + ' ' + w + '" width="' + Math.min(320, w) + '" height="' + Math.min(320, w) + '" aria-hidden="true"><rect x="4" y="4" width="' + n * c + '" height="' + n * c + '" fill="#bfe6ff" stroke="#22335e" stroke-width="3" rx="6"/>';
    for (var i = 1; i < n; i++) out += '<path d="M' + (4 + i * c) + ' 4 V' + (4 + n * c) + ' M4 ' + (4 + i * c) + ' H' + (4 + n * c) + '" stroke="#7fb6d8" stroke-width="2"/>';
    if (path) out += '<polyline points="' + path.map(function (p) { return (4 + p[0] * c + c / 2) + ',' + (4 + p[1] * c + c / 2); }).join(' ') + '" fill="none" stroke="#e5533d" stroke-width="5" stroke-dasharray="8 6" stroke-linecap="round"/>';
    (spots || []).forEach(function (sp) { out += '<g transform="translate(' + (4 + sp.x * c + 7) + ',' + (4 + sp.y * c + 7) + ')">' + Art.icon(sp.k[0], 40, sp.k[2]).replace('<svg ', '<svg x="0" y="0" ') + '</g>'; });
    out += '<g transform="translate(' + (4 + s[0] * c + 5) + ',' + (4 + s[1] * c + 5) + ')">' + Art.icon('boat', 44, '#e5533d').replace('<svg ', '<svg x="0" y="0" ') + '</g>';
    return out + '</svg>';
  }
  function run(s, code) { var x = s[0], y = s[1], path = [[x, y]]; code.forEach(function (m) { x += MOVE[m][0]; y += MOVE[m][1]; path.push([x, y]); }); return path; }
  /* a short program that stays on a 5x5 grid */
  function makeCode(len, start) {
    var t = 0;
    while (t++ < 200) {
      var dirs = U.shuffle(['R', 'L', 'U', 'D']).slice(0, 2), code = [], a = R(1, len - 1);
      for (var i = 0; i < a; i++) code.push(dirs[0]);
      for (var j = a; j < len; j++) code.push(dirs[1]);
      if (dirs[0] === { R: 'L', L: 'R', U: 'D', D: 'U' }[dirs[1]]) continue;
      var p = run(start, code), end = p[p.length - 1];
      if (p.every(function (q) { return q[0] >= 0 && q[0] < 5 && q[1] >= 0 && q[1] < 5; }) && (end[0] !== start[0] || end[1] !== start[1])) return code;
    }
    return ['R', 'R', 'D'];
  }
  function key(p) { return p[0] + ',' + p[1]; }

  var G = {};
  /* 177 — follow a coded program on a grid */
  G.followCode = function (level) {
    var s = [R(0, 2), R(0, 2)], code = makeCode(level === 1 ? 3 : level === 2 ? 4 : 5, s), path = run(s, code), end = path[path.length - 1];
    var used = {}; used[key(s)] = 1; used[key(end)] = 1;
    var ks = U.shuffle(SPOTS).slice(0, 3), spots = [{ x: end[0], y: end[1], k: ks[0] }];
    for (var i = 1; i < 3; i++) { var x, y, t = 0; do { x = R(0, 4); y = R(0, 4); } while (used[x + ',' + y] && ++t < 50); used[x + ',' + y] = 1; spots.push({ x: x, y: y, k: ks[i] }); }
    return done({ skill: 'followCode', type: 'choice', data: { code: code.join('') }, prompt: 'Run the program: ' + codeStr(code) + '. Where does the boat stop?', say: 'Run the program. Move ' + codeSay(code) + '. Where does the boat stop?',
      visual: grid(5, s, spots) + codeTiles(code),
      choices: U.shuffle(ks).map(function (k) { return { html: Art.icon(k[0], 54, k[2]), value: k[1], err: k === ks[0] ? null : 'follow-code', say: k[1] }; }), answer: ks[0][1],
      hints: ['Put your finger on the boat. Move one square for each arrow.', 'Move ' + codeSay(code) + '.', 'The boat stops at ' + ks[0][1] + '.'], explain: 'Moving ' + codeSay(code) + ' takes the boat to ' + ks[0][1] + '.' },
      'A program is a list of steps. Each arrow moves the boat one square.', 'Put your finger on the boat. Move ' + codeSay(code) + '.');
  };
  G.writeCode = function (level) {
    var s = [R(0, 2), R(0, 2)], code = makeCode(level === 1 ? 3 : 4, s), path = run(s, code), end = path[path.length - 1], k = P(SPOTS), right = codeStr(code);
    var w1 = code.slice(); w1.push(code[code.length - 1]); var w2 = code.slice(0, -1);
    var w3 = code.map(function (m) { return { R: 'L', L: 'R', U: 'D', D: 'U' }[m]; });
    var opts = U.uniq([right, codeStr(w1), codeStr(w3), codeStr(w2.length ? w2 : w1)]).slice(0, 3);
    return done({ skill: 'writeCode', type: 'choice', data: { code: code.join('') }, prompt: 'Which program takes the boat to ' + k[1] + '?', say: 'Which program takes the boat to ' + k[1] + '?',
      visual: grid(5, s, [{ x: end[0], y: end[1], k: k }]),
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === right ? null : 'write-code', o.replace(/→/g, 'right').replace(/←/g, 'left').replace(/↑/g, 'up').replace(/↓/g, 'down')); }), answer: right,
      hints: ['Plan the path first. How many squares across? How many up or down?', 'Count the squares: ' + codeSay(code) + '.', right + '.'], explain: 'The boat needs to move ' + codeSay(code) + ': ' + right + '.',
      why: ['Each arrow moves one square, so I counted the squares.', 'The longest program is always right.', 'Arrows can go in any order and any number.'] },
      'First plan the path. Count how many squares the boat must move each way.', 'Then write one arrow for each square.');
  };
  G.countSteps = function (level) {
    var s = [R(0, 1), R(0, 1)], code = makeCode(level === 1 ? 3 : 5, s), path = run(s, code), end = path[path.length - 1], k = P(SPOTS);
    return done({ skill: 'countSteps', type: 'number', answer: code.length, data: { code: code.join('') }, prompt: 'How many steps are in the shortest program from the boat to ' + k[1] + '?', say: 'How many steps are in the shortest program from the boat to ' + k[1] + '?',
      visual: grid(5, s, [{ x: end[0], y: end[1], k: k }]),
      hints: ['Count the squares across, then the squares up or down.', Math.abs(end[0] - s[0]) + ' across and ' + Math.abs(end[1] - s[1]) + ' up or down.', 'That is ' + code.length + ' steps.'], explain: Math.abs(end[0] - s[0]) + ' + ' + Math.abs(end[1] - s[1]) + ' = ' + code.length + ' steps.' },
      'The shortest path goes straight across and straight up or down, with no extra steps.', 'Count the squares across, then the squares up or down, and add.');
  };
  /* 178 — binary code: blocks worth 16, 8, 4, 2, 1; a shaded block is "on" */
  var VAL = [16, 8, 4, 2, 1];
  function bits(n) { return VAL.map(function (v) { return (n & v) ? 1 : 0; }); }
  function bin(n, size) {
    size = size || 46;
    return '<div class="row" style="justify-content:center;gap:4px;margin:4px 0">' + bits(n).map(function (b, i) { return '<span style="display:inline-flex;flex-direction:column;align-items:center"><span style="width:' + size + 'px;height:' + size + 'px;border:3px solid #22335e;border-radius:6px;background:' + (b ? '#22335e' : '#fff') + '"></span><span style="font-weight:800;font-size:.95rem">' + VAL[i] + '</span></span>'; }).join('') + '</div>';
  }
  var ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function chart() { return '<div class="muted" style="font-size:.85rem;max-width:460px;margin:2px auto;text-align:center">' + ABC.split('').map(function (c, i) { return c + '=' + (i + 1); }).join(' · ') + '</div>'; }
  G.binNumber = function (level) {
    var n = level === 1 ? P([1, 2, 3, 4, 5, 6, 8, 9, 10, 12]) : R(1, level === 2 ? 15 : 26);
    var on = VAL.filter(function (v) { return n & v; });
    return done({ skill: 'binNumber', type: 'number', answer: n, data: { n: n }, prompt: 'What number does this binary code show? Add the shaded blocks.', say: 'What number does this binary code show? Add the numbers under the shaded blocks.', visual: bin(n),
      hints: ['Only the dark blocks count.', 'The dark blocks are ' + on.join(', ') + '.', on.join(' + ') + ' = ' + n + '.'], explain: on.join(' + ') + ' = ' + n + '.' },
      'In binary code each block is on or off. The dark blocks are on.', 'Add the numbers under the dark blocks.');
  };
  G.binLetter = function (level) {
    var n = R(1, level === 1 ? 10 : 26), L = ABC[n - 1], on = VAL.filter(function (v) { return n & v; });
    var opts = U.uniq([L, ABC[(n) % 26], ABC[(n + 24) % 26], ABC[(n + 3) % 26]]).slice(0, 3);
    return done({ skill: 'binLetter', type: 'choice', data: { n: n }, prompt: 'Crack the code! Which letter is it? (A = 1, B = 2, C = 3…)', say: 'Crack the code! Add the dark blocks. Then find the letter. A is 1, B is 2, C is 3, and so on.', visual: bin(n) + chart(),
      choices: U.shuffle(opts).map(function (o) { return { html: B(o), value: o, err: o === L ? null : 'binary', say: o }; }), answer: L,
      hints: ['First add the dark blocks.', on.join(' + ') + ' = ' + n + '.', 'Letter number ' + n + ' is ' + L + '.'], explain: on.join(' + ') + ' = ' + n + ', and letter ' + n + ' is ' + L + '.' },
      'First add the numbers under the dark blocks.', 'Then count through the alphabet to that number.');
  };
  var WORDS = ['GOD', 'JOY', 'BOAT', 'MAP', 'SEA', 'LOVE', 'HOPE', 'SHIP', 'SING', 'HELP', 'SAIL', 'KIND'];
  G.binWord = function (level) {
    var w = P(WORDS.filter(function (x) { return level === 1 ? x.length === 3 : true; })), wrong = U.shuffle(WORDS.filter(function (x) { return x !== w && x.length === w.length; })).slice(0, 2);
    var vis = '<div class="row" style="justify-content:center;gap:14px;flex-wrap:wrap">' + w.split('').map(function (c) { return '<div>' + bin(ABC.indexOf(c) + 1, 26) + '</div>'; }).join('') + '</div>' + chart();
    return done({ skill: 'binWord', type: 'choice', data: { w: w }, prompt: 'Decode the secret word! Each group is one letter.', say: 'Decode the secret word! Each group of blocks is one letter.', visual: vis,
      choices: U.shuffle([w].concat(wrong)).map(function (o) { return { html: B(o), value: o, err: o === w ? null : 'binary', say: o.toLowerCase() }; }), answer: w,
      hints: ['Crack one letter at a time.', 'The first letter is ' + w[0] + '.', 'The word is ' + w + '.'], explain: 'The letters are ' + w.split('').map(function (c) { return c + ' = ' + (ABC.indexOf(c) + 1); }).join(', ') + '. The word is ' + w + '.' },
      'Each group of blocks is one letter. Crack the first group.', 'Add the dark blocks, then find that letter. Then do the next group.');
  };
  /* 179 — algorithms: steps in order, and debugging */
  var JOBS = [
    { name: 'plant a seed', steps: ['Dig a small hole', 'Drop in the seed', 'Cover it with dirt', 'Water it'] },
    { name: 'brush your teeth', steps: ['Put toothpaste on the brush', 'Brush every tooth', 'Spit and rinse', 'Put the brush away'] },
    { name: 'make a sandwich', steps: ['Get two slices of bread', 'Spread the peanut butter', 'Put the slices together', 'Cut it in half'] },
    { name: 'raise the sail', steps: ['Untie the sail', 'Pull the rope', 'Tie the rope tight', 'Let the wind fill the sail'] },
    { name: 'build a tower', steps: ['Put the big block down', 'Put the middle block on top', 'Put the small block on top', 'Put the flag on the top'] }
  ];
  G.algoOrder = function (level) {
    var j = P(JOBS), i = level === 1 ? P([0, 3]) : R(0, 3), which = ['first', 'second', 'third', 'last'][i];
    return done({ skill: 'algoOrder', type: 'choice', data: { job: j.name, i: i }, prompt: 'An algorithm to ' + j.name + '. Which step comes ' + which.toUpperCase() + '?', say: 'Here is an algorithm to ' + j.name + '. Which step comes ' + which + '?', visual: '',
      choices: U.shuffle(j.steps.slice()).map(function (s) { return txt(s, s === j.steps[i] ? null : 'algorithm-order'); }), answer: j.steps[i],
      hints: ['Picture yourself doing the job.', 'What has to happen before anything else can?', 'The ' + which + ' step is: ' + j.steps[i] + '.'], explain: 'The steps in order: ' + j.steps.join(', ') + '.' },
      'An algorithm is a list of steps in the right order.', 'Picture yourself doing it. What do you do ' + which + '?');
  };
  G.debug = function (level) {
    var s = [R(0, 2), R(0, 2)], code = makeCode(level === 1 ? 3 : 4, s), path = run(s, code), end = path[path.length - 1], k = P(SPOTS);
    var bad, buggy, t = 0;
    do { bad = R(0, code.length - 1); buggy = code.slice(); buggy[bad] = P(['R', 'L', 'U', 'D'].filter(function (m) { return m !== code[bad] && m !== { R: 'L', L: 'R', U: 'D', D: 'U' }[code[bad]]; })); var bp = run(s, buggy); } while (!bp.every(function (q) { return q[0] >= 0 && q[0] < 5 && q[1] >= 0 && q[1] < 5; }) && ++t < 40);
    if (t >= 40) { buggy = code.slice(); buggy[bad] = { R: 'L', L: 'R', U: 'D', D: 'U' }[code[bad]]; }
    return done({ skill: 'debug', type: 'number', answer: bad + 1, data: { code: code.join(''), bad: bad }, prompt: 'This program should take the boat to ' + k[1] + ', but it has a bug. Which step number is wrong?', say: 'This program should take the boat to ' + k[1] + ', but it has a bug. Which step number is wrong?',
      visual: grid(5, s, [{ x: end[0], y: end[1], k: k }]) + codeTiles(buggy),
      hints: ['Run the program one step at a time with your finger.', 'Find the first step that moves the boat the wrong way.', 'Step ' + (bad + 1) + ' should be ' + ARROW[code[bad]] + '.'], explain: 'Step ' + (bad + 1) + ' is the bug. It should be ' + WORD[code[bad]] + ' (' + ARROW[code[bad]] + ').' },
      'A bug is a mistake in a program. Debugging means finding and fixing it.', 'Run the program one step at a time. Which step goes the wrong way?');
  };
  /* 180 — loops and conditional statements */
  G.loop = function (level) {
    var m = P(['R', 'D', 'U', 'L']), n = R(3, level === 1 ? 4 : 6), long = []; for (var i = 0; i < n; i++) long.push(m);
    if (Math.random() < 0.5 || level === 1) {
      return done({ skill: 'loop', type: 'number', answer: n, data: { m: m, n: n }, prompt: 'Make this program shorter with a loop: ' + codeStr(long) + '. Repeat ' + ARROW[m] + ' how many times?', say: 'Make this program shorter with a loop. Repeat ' + WORD[m] + ' how many times?', visual: codeTiles(long),
        hints: ['A loop repeats a step.', 'Count the ' + ARROW[m] + ' arrows.', 'Repeat ' + n + ' times.'], explain: 'There are ' + n + ' arrows the same, so the loop is: repeat ' + n + ' times ' + ARROW[m] + '.' },
        'A loop tells the computer to repeat a step, so we do not have to write it over and over.', 'Count how many times the same arrow is written.');
    }
    var right = 'Repeat ' + n + ' times: ' + ARROW[m];
    var opts = [right, 'Repeat ' + (n + 1) + ' times: ' + ARROW[m], 'Repeat ' + n + ' times: ' + ARROW[{ R: 'L', L: 'R', U: 'D', D: 'U' }[m]]];
    return done({ skill: 'loop', type: 'choice', data: { m: m, n: n }, prompt: 'Which loop does the same thing as ' + codeStr(long) + '?', say: 'Which loop does the same thing as moving ' + n + ' ' + WORD[m] + '?', visual: codeTiles(long),
      choices: U.shuffle(opts).map(function (o) { return txt(o, o === right ? null : 'loop', o.replace(/→/g, 'right').replace(/←/g, 'left').replace(/↑/g, 'up').replace(/↓/g, 'down')); }), answer: right,
      hints: ['Count the arrows. Which way do they point?', n + ' arrows pointing ' + WORD[m] + '.', right + '.'], explain: n + ' arrows pointing ' + WORD[m] + ' is the same as: repeat ' + n + ' times ' + ARROW[m] + '.',
      why: ['A loop repeats the same step the same number of times.', 'A loop always repeats 10 times.', 'A loop changes which way the boat goes.'] },
      'A loop repeats one step many times.', 'Count the arrows and check which way they point.');
  };
  var IFS = [
    { rule: 'If the light is green, go. If the light is red, stop.', cases: [['The light is green.', 'Go'], ['The light is red.', 'Stop']], opts: ['Go', 'Stop', 'Turn around'] },
    { rule: 'If it is raining, take an umbrella. If it is sunny, wear a hat.', cases: [['It is raining.', 'Take an umbrella'], ['It is sunny.', 'Wear a hat']], opts: ['Take an umbrella', 'Wear a hat', 'Go swimming'] },
    { rule: 'If the net is full, sail home. If the net is not full, keep fishing.', cases: [['The net is full.', 'Sail home'], ['The net is not full.', 'Keep fishing']], opts: ['Sail home', 'Keep fishing', 'Go to sleep'] },
    { rule: 'If a block is red, put it in the box. If a block is blue, put it on the shelf.', cases: [['The block is blue.', 'Put it on the shelf'], ['The block is red.', 'Put it in the box']], opts: ['Put it in the box', 'Put it on the shelf', 'Throw it away'] }
  ];
  G.conditional = function (level) {
    var c = P(IFS), k = P(c.cases);
    return done({ skill: 'conditional', type: 'choice', data: { rule: c.rule, now: k[0] }, prompt: c.rule + ' ' + k[0].toUpperCase() + ' What does the robot do?', say: c.rule + ' Now: ' + k[0] + ' What does the robot do?', visual: '<div class="hintbox" style="font-size:1.1rem">🤖 ' + c.rule + '</div>',
      choices: c.opts.map(function (o) { return txt(o, o === k[1] ? null : 'conditional'); }), answer: k[1],
      hints: ['A conditional statement starts with IF.', 'Which IF matches? ' + k[0], 'So the robot will: ' + k[1].toLowerCase() + '.'], explain: k[0] + ' So the IF says: ' + k[1].toLowerCase() + '.' },
      'A conditional statement says: if something is true, then do this.', 'Find the if that matches. ' + k[0]);
  };
  G.findLoop = function (level) {
    var algos = [
      { list: ['Walk to the door', 'Repeat 3 times: knock', 'Wait for an answer'], ans: 'Repeat 3 times: knock' },
      { list: ['Get the paint', 'Repeat 4 times: paint a fence board', 'Wash the brush'], ans: 'Repeat 4 times: paint a fence board' },
      { list: ['Repeat 5 times: row the oars', 'Drop the anchor', 'Say thank you to God'], ans: 'Repeat 5 times: row the oars' },
      { list: ['Open the book', 'Read the page', 'If it is bedtime, close the book'], ans: 'If it is bedtime, close the book', cond: true }
    ], a = P(algos), cond = !!a.cond;
    return done({ skill: 'findLoop', type: 'choice', data: { a: a.ans }, prompt: 'Which step is a ' + (cond ? 'CONDITIONAL STATEMENT' : 'LOOP') + '?', say: 'Which step is a ' + (cond ? 'conditional statement' : 'loop') + '?', visual: '',
      choices: a.list.map(function (s) { return txt(s, s === a.ans ? null : 'loop'); }), answer: a.ans,
      hints: [cond ? 'A conditional statement starts with IF.' : 'A loop REPEATS a step.', 'Look for the word ' + (cond ? '"If"' : '"Repeat"') + '.', a.ans + '.'], explain: '"' + a.ans + '" is ' + (cond ? 'a conditional statement: it starts with if.' : 'a loop: it repeats a step.') },
      cond ? 'A conditional statement starts with the word if.' : 'A loop repeats the same step again and again.', 'Look for the word ' + (cond ? 'if.' : 'repeat.'));
  };

  /* spiral review: division and the earlier islands */
  var S19 = CONTENT.islands.P19.generators;
  ['div23', 'div45', 'div1', 'divStory', 'relatedDiv', 'missingFactor', 'add4', 'sub4', 'expanded', 'coordRead', 'perimeterCm', 'mulFact', 'add2', 'sub2', 'clockTime', 'shadedFraction'].forEach(function (k) { if (S19[k]) G[k] = S19[k]; });

  Help.extend({
    coding: { title: 'Programs and algorithms', steps: [
      ['An algorithm is a plan: a list of steps in order. A program is the plan written in code, like arrows.', function () { return codeTiles(['R', 'R', 'D']); }],
      ['Each arrow moves one square. Put your finger on the boat and move one step at a time.', function () { return grid(5, [0, 0], [{ x: 2, y: 1, k: SPOTS[0] }], run([0, 0], ['R', 'R', 'D'])); }]] },
    binary: { title: 'Binary code', steps: [
      ['Each block is worth 16, 8, 4, 2 or 1. A dark block is ON.', function () { return bin(5); }],
      ['Add the dark blocks: 4 + 1 = 5. Letter 5 is E.', function () { return B('4 + 1 = 5 → E'); }]] },
    loops: { title: 'Loops, ifs and bugs', steps: [
      ['A loop repeats a step: → → → → is "Repeat 4 times: →".', function () { return codeTiles(['R', 'R', 'R', 'R']); }],
      ['A conditional statement starts with IF: If the light is green, go.', function () { return '<span style="font-size:2.4rem">🚦</span>'; }],
      ['A bug is a mistake. Run the program step by step to find it, then fix it.', function () { return codeTiles(['R', 'U', 'D'], 1); }]] }
  }, { followCode: 'coding', writeCode: 'coding', countSteps: 'coding', algoOrder: 'coding', binNumber: 'binary', binLetter: 'binary', binWord: 'binary', debug: 'loops', loop: 'loops', conditional: 'loops', findLoop: 'loops' });

  CONTENT.islands.P20 = {
    id: 'P20', name: 'Compass Key', sea: 'home',
    bju: 'BJU Press Math 2 (5th ed.), Chapter 20: Coding — lessons 177–180',
    keeper: { name: 'Captain Iris', art: 'iris', voice: 'keeperF',
      greet: [{ t: '¡Hola, capitán! ¡Paso a paso!', lang: 'es' }, 'Hello, captain! Step by step! I am Captain Iris, the navigator. I write sailing plans one step at a time, so every ship gets home safely. That is what coding is!'],
      greetText: '<b>¡Hola, capitán! ¡Paso a paso!</b><br><i>(OH-lah, kah-pee-TAHN! PAH-soh ah PAH-soh!)</i><br>Hello, captain! Step by step! I am Captain Iris, the navigator. I write sailing plans one step at a time, so every ship gets home safely. That is what coding is!' },
    factSets: ['add', 'mul', 'div'],
    missions: [
      { id: 'P20-m1', icon: 'star', title: 'Program a Parent', shells: 20, text: 'Hide a toy. Write arrow steps (like → → ↑) to get a parent from the couch to the toy. Read your program while they follow it exactly. Did it work? Fix any bugs!' },
      { id: 'P20-m2', icon: 'book', title: 'Secret Message', shells: 20, text: 'Draw 5 boxes labeled 16, 8, 4, 2, 1. Shade boxes to write your name in binary code (A = 1, B = 2…). Can someone crack it?' },
      { id: 'P20-m3', icon: 'crate', title: 'Block Builder', shells: 15, text: 'Build something with blocks. Then write the steps so someone else can build the same thing. Test your algorithm!' },
      { id: 'P20-m4', icon: 'heart', title: 'Helping Algorithm', shells: 15, text: 'Write the steps for a chore that helps your family, like setting the table. Use one loop ("repeat 4 times: put down a plate").' }
    ],
    generators: G,
    skillNames: { followCode: 'Following a program', writeCode: 'Writing a program', countSteps: 'Planning a path', binNumber: 'Binary numbers', binLetter: 'Binary letters', binWord: 'Decoding a word',
      algoOrder: 'Algorithm steps in order', debug: 'Debugging', loop: 'Loops', conditional: 'Conditional statements', findLoop: 'Finding loops and ifs',
      div23: 'Dividing by 2 or 3', div45: 'Dividing by 4 or 5', div1: 'Dividing by 1', divStory: 'Division word problems', relatedDiv: 'Related multiplication and division', missingFactor: 'Missing factors',
      add4: 'Adding 4-digit numbers', sub4: 'Subtracting 4-digit numbers', expanded: 'Standard and expanded form', coordRead: 'Coordinate graphs', perimeterCm: 'Perimeter (metric)',
      mulFact: 'Multiplication facts', add2: '2-digit adding', sub2: '2-digit subtracting', clockTime: 'Telling time', shadedFraction: 'Writing fractions' },
    verse: { ref: '1 Corinthians 14:40', version: 'ESV', text: 'But all things should be done decently and in order.' },
    story: {
      title: 'Noah Follows the Plan', ref: 'Genesis 6:22 (ESV)',
      panels: [
        { say: 'Here is a true story from the Bible. God told Noah to build a huge boat called an ark, to keep his family and the animals safe from the flood.' },
        { say: 'God gave Noah exact steps: what wood to use, how long, how wide, and how tall to make it, where to put the door, and how many decks to build. And Noah obeyed.', quote: '"Noah did this; he did all that God commanded him."' },
        { say: 'Noah followed every step in order, and the ark kept everyone safe. God\'s plans are good, and following them step by step is wise.' }
      ],
      question: { prompt: 'What did Noah do with God\'s instructions?', choices: ['He did all that God commanded', 'He skipped the hard steps', 'He made up his own plan'], answer: 'He did all that God commanded',
        right: 'Yes! Noah did all that God commanded him, step by step.', after: 'Now let\'s help Captain Iris write some plans!', wrong: 'Listen again: "Noah did this; he did all that God commanded him."' }
    },
    quests: [
      { id: 'P20-1', num: 1, lesson: 177, title: 'Programming a Pal', kind: 'lesson', mastered: ['Plan a path on a grid', 'Write and follow a program'], pre: ['followCode', 'writeCode', 'countSteps'],
        objectives: ['Plan a path on a grid', 'Compose an algorithm', 'Write a coded program based on an algorithm', 'Execute a program to locate a destination'],
        slides: [
          { say: 'Welcome to Compass Key! A computer cannot guess what we mean. It follows our steps exactly. So we must plan carefully.', visual: function () { return Art.keeper('iris', 120); } },
          { say: 'An algorithm is a plan: a list of steps in order. To reach the star, the boat goes right two squares, then down one.', visual: function () { return grid(5, [0, 0], [{ x: 2, y: 1, k: SPOTS[0] }], run([0, 0], ['R', 'R', 'D'])); } },
          { say: 'A program is the plan written in code. Each arrow moves the boat one square: right, right, down.', visual: function () { return codeTiles(['R', 'R', 'D']); } },
          { say: 'To run a program, put your finger on the boat and move one square for each arrow, in order.', visual: function () { return grid(5, [0, 0], [{ x: 2, y: 1, k: SPOTS[0] }]) + codeTiles(['R', 'R', 'D']); } }
        ],
        practice: ['followCode', 'writeCode', 'countSteps'],
        today: ['followCode', 'writeCode', 'countSteps', 'followCode', 'writeCode'], review: ['div23', 'add4'],
        explain: { q: 'Why must a program be written very carefully?', options: ['A computer does exactly the steps we write.', 'A computer can guess what we mean.', 'Computers like long programs.'], answer: 0 },
        worldview: 'God made us able to plan and create. Careful plans help us serve others well.' },
      { id: 'P20-2', num: 2, lesson: 178, title: 'Cracking a Binary Code', kind: 'lesson', mastered: ['Read a binary code number', 'Crack letters and words in binary'], pre: ['binNumber', 'binLetter', 'binWord'],
        objectives: ['Associate the term binary code with computer language', 'Identify a pattern of numbered blocks as a unique binary code', 'Identify letters represented by binary codes', 'Decode a word represented by binary code'],
        slides: [
          { say: 'Computers talk in binary code. Binary code uses only two things: on and off.', visual: function () { return '<span style="font-size:2.6rem">⬛ ⬜</span>'; } },
          { say: 'Here are five blocks worth sixteen, eight, four, two, and one. A dark block is on.', visual: function () { return bin(0); } },
          { say: 'Add the dark blocks. Four plus one is five. So this code means five!', visual: function () { return bin(5) + B('4 + 1 = 5'); } },
          { say: 'Numbers can stand for letters: A is one, B is two, C is three. Five is the letter E!', visual: function () { return bin(5) + B('5 = E'); } },
          { say: 'Put letters together to send a secret message. Every pattern of blocks is a different code.', visual: function () { return '<div class="row" style="justify-content:center;gap:12px">' + bin(7, 22) + bin(15, 22) + bin(4, 22) + '</div>' + B('G O D'); } }
        ],
        practice: ['binNumber', 'binLetter', 'binWord'],
        today: ['binNumber', 'binLetter', 'binNumber', 'binWord', 'binLetter'], review: ['followCode', 'div45', 'expanded'],
        explain: { q: 'In this binary code, how do you find the number?', options: ['Add the numbers under the dark blocks.', 'Count all the blocks, dark and light.', 'Use only the biggest block.'], answer: 0 },
        worldview: 'God\'s Word is the best message of all, and He wants everyone to understand it.' },
      { id: 'P20-3', num: 3, lesson: 179, title: 'Artful Algorithms', kind: 'lesson', mastered: ['Put algorithm steps in order', 'Find and fix a bug'], pre: ['algoOrder', 'debug', 'algoOrder'],
        objectives: ['Decompose a problem into simpler steps', 'Compose an algorithm for assembling a figure', 'Verbalize an algorithm', 'Debug an algorithm'],
        slides: [
          { say: 'A big job is easier when we break it into small steps. That is called decomposing.', visual: function () { return '<span style="font-size:2.6rem">🧱 → 🧱🧱 → 🏰</span>'; } },
          { say: 'To build a tower: put the big block down, then the middle block, then the small block, then the flag.', visual: function () { return B('1. big  2. middle  3. small  4. flag'); } },
          { say: 'The order matters! You cannot put the flag on before the blocks.', visual: function () { return '<span style="font-size:2.6rem">🚩❓</span>'; } },
          { say: 'A mistake in a program is called a bug. Debugging means finding the bug and fixing it. Run the steps one at a time to find it.', visual: function () { return grid(5, [0, 0], [{ x: 2, y: 1, k: SPOTS[0] }]) + codeTiles(['R', 'U', 'D'], 1); } }
        ],
        practice: ['algoOrder', 'debug', 'algoOrder'],
        today: ['algoOrder', 'debug', 'algoOrder', 'debug', 'writeCode'], review: ['binLetter', 'div1', 'coordRead'],
        explain: { q: 'What is debugging?', options: ['Finding and fixing a mistake in a program.', 'Catching bugs in a jar.', 'Starting over with a new program.'], answer: 0 },
        worldview: 'Everyone makes mistakes. We can check our work, fix it, and keep going, and God forgives us when we sin.' },
      { id: 'P20-4', num: 4, lesson: 180, title: 'Putting It All Together', kind: 'lesson', mastered: ['Use a loop', 'Follow a conditional statement', 'Debug a program'], pre: ['loop', 'conditional', 'findLoop'],
        objectives: ['Decompose a problem into simpler steps', 'Compose an algorithm with loops and conditional statements', 'Identify a looped step', 'Identify a conditional statement', 'Debug an algorithm'],
        slides: [
          { say: 'Look at this program: right, right, right, right. We wrote the same step four times!', visual: function () { return codeTiles(['R', 'R', 'R', 'R']); } },
          { say: 'A loop repeats a step for us. Repeat four times: right. It does the same thing, but it is shorter.', visual: function () { return B('Repeat 4 times: →'); } },
          { say: 'A conditional statement makes a choice. It starts with if. If the light is green, go. If the light is red, stop.', visual: function () { return '<span style="font-size:2.6rem">🚦</span>'; } },
          { say: 'Loops, ifs, and careful steps help computers do big jobs, like guiding ships safely into the harbor!', visual: function () { return Art.keeper('iris', 110); } }
        ],
        practice: ['loop', 'conditional', 'findLoop'],
        today: ['loop', 'conditional', 'findLoop', 'debug', 'loop'], review: ['algoOrder', 'binNumber', 'divStory'],
        explain: { q: 'What does a loop do?', options: ['It repeats a step.', 'It stops the program.', 'It makes a choice.'], answer: 0 },
        worldview: 'God is faithful every day, again and again, like a loop that never stops. His love never ends.' },
      { id: 'P20-5', num: 5, lesson: 180, title: 'Compass Review', kind: 'review', mastered: ['Remember everything from Compass Key', 'Build the memory verse, 1 Corinthians 14:40'],
        objectives: ['Recall concepts and terms from Chapter 20'],
        mix: ['followCode', 'writeCode', 'countSteps', 'binNumber', 'binLetter', 'binWord', 'algoOrder', 'debug', 'loop', 'conditional', 'findLoop'],
        worldview: 'All things should be done decently and in order. God is a God of order, not confusion.' },
      { id: 'P20-6', num: 6, lesson: 180, title: 'Lighthouse Challenge', kind: 'boss', mastered: ['Show what you know about coding', 'Relight the last lighthouse of the Home Waters!'],
        objectives: ['Demonstrate knowledge of Chapter 20'],
        mix: ['followCode', 'writeCode', 'countSteps', 'binNumber', 'binLetter', 'binWord', 'algoOrder', 'debug', 'loop', 'conditional', 'findLoop'],
        worldview: 'Every lighthouse in the Home Waters shines again! Like Noah, follow God\'s good plan step by step.' }
    ]
  };
})();
