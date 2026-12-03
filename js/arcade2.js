/* Arcade Cove, part 2: seven more tap games, ideas from free math-game sites (racing fact games, hidden-picture puzzles,
   "snatch the matching shape", number-line drops, coding mazes, coin counting, clock matching), all drawn and written fresh.
   Each game has a Lantern Voyage version (Leo: BJU Math 2 ch. 18-20, Math 3) and a Lantern Harbor version (Miles: BJU Math 1).
   Like the first five: never scored against him, never "game over". Wrong taps get a hint, and every play ends in a win. */
(function () {
  var OL = '#2b2a3a';
  function R(a, b) { return U.rand(a, b); }
  function pick(a) { return U.pick(a); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* answer choices near the right one, all different, never below lo */
  function near(ans, n, spread, lo, step) {
    step = step || 1; lo = lo === undefined ? 0 : lo;
    var out = [ans], tries = 0;
    while (out.length < n && tries++ < 200) { var v = ans + R(-spread, spread) * step; if (v >= lo && out.indexOf(v) < 0) out.push(v); }
    for (var k = 1; out.length < n; k++) if (out.indexOf(ans + k * step) < 0) out.push(ans + k * step);
    return shuffle(out);
  }
  function say(t) { Audio2.speak(t, { who: 'parrot' }); }

  /* ------------ shared frame for tap games ------------ */
  function tframe(root, o) {
    var alive = true, score = 0;
    root.innerHTML = '<div class="screen" style="background:linear-gradient(' + (o.bg || '#0f4f7a,#0a3354') + ')">' +
      '<div class="topbar"><button class="iconbtn" id="gx">✕</button><h1 style="color:#fff" class="grow">🕹 ' + o.title + '</h1><div class="pill" id="score"></div></div>' +
      '<div class="paperbox center a2prompt"><div class="row" style="justify-content:center"><button class="iconbtn" id="gsay">🔊</button>' +
      '<h2 style="margin:0" id="tprompt"></h2></div><div id="gmsg" class="muted" style="min-height:26px;font-weight:700"></div></div>' +
      '<div id="tarea" class="a2area"></div></div>';
    var lastSay = o.say, timer = null;
    var api = {
      area: U.$('#tarea', root),
      alive: function () { return alive && document.body.contains(api.area); },
      prompt: function (html, s) { U.$('#tprompt', root).innerHTML = html; if (s) { lastSay = s; say(s); } },
      msg: function (t, good) { var m = U.$('#gmsg', root); if (!m) return; m.textContent = t; m.style.color = good ? '#2f9e55' : '#b4621a'; clearTimeout(timer); timer = setTimeout(function () { if (m) m.textContent = ''; }, 3200); },
      score: function (n) { score = n; if (n >= o.goal) alive = false; var s = U.$('#score', root); if (s) s.textContent = n + ' of ' + o.goal; },
      good: function (t) { Audio2.sfx('right'); api.msg(t || pick(['Yes!', 'Great job!', 'You got it!', 'Super!']), true); },
      oops: function (t) { Audio2.sfx('gentle'); api.msg(t, false); },
      win: function (text, extra) {
        Audio2.sfx('fanfare'); var p = Store.active(); p.shells += 5; Store.save();
        setTimeout(function () {
          U.modal('<div class="center">' + App.buddyArt(120, 'happy') + (extra || '') + '<h2>' + text + '</h2><p style="font-size:1.2rem">+5 shells</p><button class="btn big" data-x="1">Back to Arcade Cove</button></div>',
            function (ov, m) { ov.querySelector('[data-x]').onclick = function () { m.close(); App.go('arcade'); }; });
          say('You did it! Five shells for you!');
        }, 500);
      }
    };
    U.$('#gx', root).onclick = function () { alive = false; App.go('arcade'); };
    U.$('#gsay', root).onclick = function () { if (lastSay) say(lastSay); };
    api.prompt(o.prompt || '', o.say);
    api.score(0);
    return api;
  }
  /* a row of big answer buttons */
  function answerRow(g, vals, fmt, onPick) {
    var row = document.createElement('div'); row.className = 'a2answers';
    row.innerHTML = vals.map(function (v) { return '<button class="btn big a2ans" data-v="' + v + '">' + (fmt ? fmt(v) : v) + '</button>'; }).join('');
    U.$$('[data-v]', row).forEach(function (b) { b.onclick = function () { if (g.alive()) onPick(b.getAttribute('data-v'), b); }; });
    return row;
  }

  /* =========== 1. Reef Regatta: answer facts to sail your boat past three others (racing fact games) =========== */
  function factLeo() {
    var k = R(1, 4), a, b;
    if (k === 1) { a = R(0, 5); b = R(0, 10); if (Math.random() < .5) { var t = a; a = b; b = t; } return { q: a + ' × ' + b, ans: a * b, s: a + ' times ' + b }; }
    if (k === 2) { b = R(1, 5); a = R(0, 10); return { q: (a * b) + ' ÷ ' + b, ans: a, s: (a * b) + ' divided by ' + b }; }
    if (k === 3) { a = R(2, 9); b = R(2, 9); return { q: a + ' + ' + b, ans: a + b, s: a + ' plus ' + b }; }
    a = R(10, 18); b = R(a - 9, 9); return { q: a + ' − ' + b, ans: a - b, s: a + ' minus ' + b };
  }
  function factMiles() {
    var a, b;
    if (Math.random() < .55) { a = R(0, 8); b = R(0, 12 - a); if (a + b < 3) b += 2; return { q: a + ' + ' + b, ans: a + b, s: a + ' plus ' + b }; }
    a = R(3, 12); b = R(0, Math.min(a, 9)); return { q: a + ' − ' + b, ans: a - b, s: a + ' minus ' + b };
  }
  function regatta(root, Y) {
    var goal = Y ? 8 : 12, g = tframe(root, { title: 'Reef Regatta', goal: goal, bg: '#2f9fd6,#0d5d8f', prompt: 'Race to the flag! Each right answer fills your sail.', say: 'Answer the problems to sail your boat. Beat the other boats to the flag!' });
    g.area.innerHTML = '<canvas class="maze" id="rcv" width="690" height="260" style="max-width:100%"></canvas><div class="center"><div class="a2fact" id="rq"></div><div id="ransw"></div></div>';
    var cv = U.$('#rcv', g.area), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    var cols = ['#e5533d', '#8d4fc2', '#2fa35a', '#f2a01e'], names = ['You', 'Coral', 'Kelp', 'Sandy'];
    var pos = [0, 0, 0, 0], done = [0, 0, 0, 0], order = [], pace = Y ? 7 : 5, asked = 0, f, t0 = performance.now(), wob = 0, got = 0, started = false;
    var fac = [1, 1.12, 1.3, 1.55];
    function next() {
      f = (Y ? factMiles : factLeo)();
      U.$('#rq', g.area).textContent = f.q + ' = ?'; window.__a2 = { ans: f.ans };
      var box = U.$('#ransw', g.area); box.innerHTML = '';
      box.appendChild(answerRow(g, near(f.ans, 4, 3, 0), null, function (v, b) {
        if (+v === f.ans) {
          var took = (performance.now() - t0) / 1000; pace = pace * 0.7 + Math.min(12, Math.max(1.5, took)) * 0.3; t0 = performance.now();
          got++; g.score(got); g.good(); started = true; pos[0] = Math.min(1, got / goal);
          if (got >= goal) finish(); else next();
        } else { b.disabled = true; b.classList.add('a2no'); g.oops('Not quite. ' + f.q + ' is not ' + v + '. Try again!'); }
      }));
    }
    function finish() {
      done[0] = 1; order.push(0);
      var place = order.indexOf(0) + 1, word = ['', '1st', '2nd', '3rd', '4th'][place];
      setTimeout(function () { g.win(place === 1 ? 'You won the regatta!' : 'You finished ' + word + '! Great sailing!'); }, 900);
    }
    function draw() {
      var lane = H / 4;
      ctx.fillStyle = '#5cc2ee'; ctx.fillRect(0, 0, W, H);
      for (var i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? '#4fb6e3' : '#62c8f2'; ctx.fillRect(0, i * lane, W, lane);
        ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2; ctx.beginPath();
        for (var x = -40 + (wob * 30) % 40; x < W; x += 40) { ctx.moveTo(x, i * lane + 14); ctx.quadraticCurveTo(x + 10, i * lane + 8, x + 20, i * lane + 14); }
        ctx.stroke();
      }
      for (var y = 0; y < H; y += 13) { ctx.fillStyle = (y / 13) % 2 ? '#fff' : OL; ctx.fillRect(W - 46, y, 13, 13); ctx.fillStyle = (y / 13) % 2 ? OL : '#fff'; ctx.fillRect(W - 33, y, 13, 13); }
      for (var b = 0; b < 4; b++) {
        var bx = 100 + pos[b] * (W - 180), by = b * lane + lane * .62;
        ctx.fillStyle = cols[b]; ctx.strokeStyle = OL; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(bx - 30, by); ctx.lineTo(bx + 34, by); ctx.lineTo(bx + 22, by + 16); ctx.lineTo(bx - 22, by + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx, by - 2); ctx.lineTo(bx, by - 44); ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(bx + 3, by - 42); ctx.lineTo(bx + 30, by - 10); ctx.lineTo(bx + 3, by - 8); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = OL; ctx.font = 'bold 15px Trebuchet MS, sans-serif'; ctx.textAlign = 'left'; ctx.fillText(names[b], 6, b * lane + 18);
      }
    }
    var last = performance.now();
    (function tick(t) {
      if (!g.alive()) return;
      var dt = Math.min(0.05, (t - last) / 1000); last = t; wob += dt;
      if (started) for (var b = 1; b < 4; b++) if (!done[b]) {
        pos[b] += dt / (pace * fac[b] * goal);
        if (pos[b] >= 1) { pos[b] = 1; done[b] = 1; order.push(b); }
      }
      draw(); requestAnimationFrame(tick);
    })(last);
    next();
  }

  /* =========== 2. Creation Puzzle: solve problems to uncover a picture of something God made (hidden-picture puzzles) =========== */
  var SCENES = [
    { e: '🐋', name: 'the great whale', day: 5, ref: 'Genesis 1:21', sky: '#bfe8ff', sea: '#2f8fd6' },
    { e: '🐬', name: 'the dolphin', day: 5, ref: 'Genesis 1:21', sky: '#ffe3b8', sea: '#2a9bc4' },
    { e: '🐙', name: 'the octopus', day: 5, ref: 'Genesis 1:21', sky: '#d9f2ff', sea: '#1f7fb0' },
    { e: '🦅', name: 'the eagle', day: 5, ref: 'Genesis 1:21', sky: '#a9dcff', land: '#7cc46a' },
    { e: '🦜', name: 'the parrot', day: 5, ref: 'Genesis 1:21', sky: '#c9f0d0', land: '#4fae5c' },
    { e: '🦁', name: 'the lion', day: 6, ref: 'Genesis 1:25', sky: '#ffe7a8', land: '#d9b35a' },
    { e: '🐘', name: 'the elephant', day: 6, ref: 'Genesis 1:25', sky: '#ffdcc2', land: '#a7c95a' },
    { e: '🦒', name: 'the giraffe', day: 6, ref: 'Genesis 1:25', sky: '#ffeab5', land: '#c9b25a' },
    { e: '🐢', name: 'the sea turtle', day: 5, ref: 'Genesis 1:21', sky: '#c8f1ef', sea: '#28a5a0' }
  ];
  function sceneSvg(sc) {
    var ground = sc.sea || sc.land;
    return '<svg viewBox="0 0 400 300" class="a2scene" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="' + sc.sky + '"/>' +
      '<circle cx="330" cy="60" r="34" fill="#ffd23f" stroke="' + OL + '" stroke-width="3"/>' +
      '<path d="M40 70 q20 -22 44 0 q18 -14 36 4 h-80z" fill="#fff" opacity=".9"/><path d="M190 46 q16 -18 36 0 q14 -10 28 4 h-64z" fill="#fff" opacity=".9"/>' +
      '<path d="M0 200 q50 -18 100 0 t100 0 t100 0 t100 0 V300 H0z" fill="' + ground + '"/>' +
      '<text x="200" y="215" text-anchor="middle" dominant-baseline="middle" font-size="150">' + sc.e + '</text></svg>';
  }
  function puzLeo() {
    var k = R(1, 5), a, b;
    if (k === 1) { a = R(2, 9) * 10 + R(0, 9); b = R(1, 9) * 10; return { q: a + ' + ' + b, ans: a + b }; }
    if (k === 2) { a = R(3, 9) * 100; b = R(1, a / 100 - 1) * 100; return { q: a + ' − ' + b, ans: a - b }; }
    if (k === 3) { a = R(15, 59); b = R(11, 39); return { q: a + ' + ' + b, ans: a + b }; }
    if (k === 4) { var d = [R(1, 9), R(0, 9), R(0, 9)], pl = R(0, 2), nm = ['hundreds', 'tens', 'ones'][pl];
      return { q: 'Value of the ' + d[pl] + ' in ' + d.join('') + ' (' + nm + ' place)', ans: d[pl] * [100, 10, 1][pl], skipZero: d[pl] === 0 }; }
    a = R(2, 5); b = R(2, 9); return { q: a + ' × ' + b, ans: a * b };
  }
  function puzMiles() {
    var k = R(1, 4), a, b;
    if (k === 1) { a = R(5, 12); b = R(1, Math.min(6, a)); return { q: a + ' − ' + b, ans: a - b }; }
    if (k === 2) { a = R(2, 8) * 10 + R(0, 9); return { q: '10 more than ' + a, ans: a + 10 }; }
    if (k === 3) { a = R(3, 9) * 10 + R(0, 9); return { q: '10 less than ' + a, ans: a - 10 }; }
    a = R(2, 6); b = R(1, 6); return { q: a + ' + ' + b, ans: a + b };
  }
  function puzzle(root, Y) {
    var C = Y ? 3 : 4, Rw = 3, goal = C * Rw, sc = pick(SCENES), got = 0;
    var g = tframe(root, { title: 'Creation Puzzle', goal: goal, bg: '#7b5cc9,#3e2a7a', prompt: 'Uncover the picture of something God made!', say: 'Solve each problem to uncover a picture of something God made!' });
    g.area.innerHTML = '<div class="a2puz"><div class="a2puzpic">' + sceneSvg(sc) + '<div class="a2tiles" style="grid-template-columns:repeat(' + C + ',1fr)">' +
      Array.from({ length: goal }, function (_, i) { return '<div class="a2tile" data-i="' + i + '">?</div>'; }).join('') + '</div></div>' +
      '<div class="center"><div class="a2fact" id="pq"></div><div id="pans"></div></div></div>';
    var order = shuffle(Array.from({ length: goal }, function (_, i) { return i; })), cur, f;
    function next() {
      cur = order[got];
      U.$$('.a2tile', g.area).forEach(function (t) { t.classList.toggle('on', +t.getAttribute('data-i') === cur); if (+t.getAttribute('data-i') === cur) t.textContent = '★'; });
      do { f = (Y ? puzMiles : puzLeo)(); } while (f.skipZero);
      window.__a2 = { ans: f.ans };
      U.$('#pq', g.area).textContent = f.q.indexOf('Value') === 0 ? f.q + '?' : f.q + ' = ?';
      var box = U.$('#pans', g.area); box.innerHTML = '';
      var step = f.ans >= 100 && f.ans % 100 === 0 ? 100 : f.ans >= 20 && f.ans % 10 === 0 ? 10 : 1;
      box.appendChild(answerRow(g, near(f.ans, 4, 3, 0, step), null, function (v, b) {
        if (+v === f.ans) {
          var t = U.$('.a2tile[data-i="' + cur + '"]', g.area); t.classList.add('gone'); got++; g.score(got); g.good();
          if (got >= goal) {
            U.$('#pq', g.area).textContent = 'God made ' + sc.name + '!'; U.$('#pans', g.area).innerHTML = '';
            say('Look! God made ' + sc.name + ' on day ' + sc.day + ' of creation.');
            setTimeout(function () { g.win('God made ' + sc.name + ' on day ' + sc.day + '! (' + sc.ref + ')'); }, 2600);
          } else next();
        } else { b.disabled = true; b.classList.add('a2no'); g.oops('Not ' + v + '. Look again!'); }
      }));
    }
    next();
  }

  /* =========== 3. Array Snatch: grab every card that matches the target (shape-snatch games) =========== */
  function arraySvg(r, c) {
    var gap = 15, w = c * gap + 10, h = r * gap + 10, s = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + Math.min(150, w * 1.4) + '" height="' + Math.min(90, h * 1.4) + '">';
    for (var i = 0; i < r; i++) for (var j = 0; j < c; j++) s += '<circle cx="' + (12 + j * gap) + '" cy="' + (12 + i * gap) + '" r="5.5" fill="#f2a01e" stroke="' + OL + '" stroke-width="1.5"/>';
    return s + '</svg>';
  }
  function snatch(root, Y) {
    var goal = Y ? 8 : 10, got = 0, target, sinceNew = 0;
    var g = tframe(root, { title: 'Array Snatch', goal: goal, bg: '#2fa35a,#145a32', say: '' });
    g.area.innerHTML = '<div class="a2cards" id="cards"></div>';
    var box = U.$('#cards', g.area);
    function newTarget() {
      sinceNew = 0;
      if (Y) { target = R(2, 6) * 10 + R(1, 9); g.prompt('Snatch every card that shows <b>' + target + '</b>!', 'Snatch every card that shows ' + target + '!'); }
      else { var pr = [6, 8, 10, 12, 15, 16, 18, 20, 24, 30]; target = pick(pr); g.prompt('Snatch every card that equals <b>' + target + '</b>!', 'Snatch every card that equals ' + target + '!'); }
      deal(); window.__a2 = { ans: target };
    }
    function cardFor(ok) {
      if (Y) {
        var t = Math.floor(target / 10), o = target % 10, v = target;
        if (!ok) { var opts = [o * 10 + t, target + 10, target - 10, target + 1, target - 1].filter(function (x) { return x !== target && x > 9 && x < 100 && x % 10; }); v = pick(opts); t = Math.floor(v / 10); o = v % 10; }
        if (Math.random() < .6) return { v: v, html: '<div class="a2blocks">' + Models.pvBlocks(0, 0, t, o, 120) + '</div>' };
        return { v: v, html: '<div class="a2word">' + t + ' tens<br>' + o + ' ones</div>' };
      }
      var pairs = [], v2 = target;
      if (ok) { for (var a = 2; a <= 6; a++) if (target % a === 0 && target / a <= 10) pairs.push([a, target / a]); }
      else { while (pairs.length < 1) { var r = R(2, 5), c = R(2, 8); if (r * c !== target) { pairs.push([r, c]); v2 = r * c; } } }
      var pr2 = pick(pairs);
      if (Math.random() < .65) return { v: v2, html: arraySvg(pr2[0], pr2[1]) };
      return { v: v2, html: '<div class="a2word big">' + pr2[0] + ' × ' + pr2[1] + '</div>' };
    }
    function deal() {
      var cards = [cardFor(true), cardFor(true), cardFor(true)];
      while (cards.length < 8) cards.push(cardFor(false));
      box.innerHTML = '';
      shuffle(cards).forEach(function (c) { box.appendChild(makeCard(c)); });
    }
    function makeCard(c) {
      var el = document.createElement('button'); el.className = 'a2card pop'; el.innerHTML = c.html;
      el.style.animationDelay = (Math.random() * 2).toFixed(2) + 's';
      el.onclick = function () {
        if (!g.alive() || el.classList.contains('taken')) return;
        if (c.v === target) {
          el.classList.add('taken'); got++; sinceNew++; g.score(got); g.good();
          if (got >= goal) { setTimeout(function () { g.win('You snatched them all!'); }, 600); return; }
          setTimeout(function () {
            if (!g.alive() || el.parentNode !== box) return;
            var left = U.$$('.a2card:not(.taken)', box).filter(function (x) { return x.__v === target; }).length;
            if (sinceNew >= 3 || left === 0) newTarget(); else { var n = makeCard(cardFor(false)); n.__v = n.__v; box.replaceChild(n, el); }
          }, 500);
        } else { el.classList.add('shake'); setTimeout(function () { el.classList.remove('shake'); }, 500); g.oops('That card shows ' + c.v + ', not ' + target + '.'); }
      };
      el.__v = c.v;
      return el;
    }
    newTarget();
  }

  /* =========== 4. Cannon Line: fire the cannonball at the right spot on the number line (number-line drop games) =========== */
  function cannon(root, Y) {
    var goal = 8, got = 0, rng, tol, target, shots = [], ball = null;
    var g = tframe(root, { title: 'Cannon Line', goal: goal, bg: '#1f6fae,#0b3a63', say: '' });
    g.area.innerHTML = '<canvas class="maze" id="ccv" width="690" height="330" style="max-width:100%;touch-action:none"></canvas><p class="center" style="color:#fff;font-weight:700">Tap the number line where the number belongs.</p>';
    var cv = U.$('#ccv', g.area), ctx = cv.getContext('2d'), W = cv.width, H = cv.height, X0 = 45, X1 = W - 45, LY = 268;
    function setRange() {
      if (Y) rng = got < 4 ? { max: 20, tick: 1, lab: 5 } : { max: 100, tick: 10, lab: 10 };
      else rng = got < 3 ? { max: 100, tick: 10, lab: 10 } : { max: 1000, tick: 100, lab: 100 };
      tol = rng.max === 20 ? 0.6 : rng.max === 100 ? (Y ? 5 : 6) : 50;
    }
    function newTarget() {
      setRange(); shots = [];
      do { target = R(1, rng.max - 1); } while (rng.max > 20 && target % rng.tick === 0 && Math.random() < .7);
      window.__a2 = { ans: target, max: rng.max, x0: X0, x1: X1, w: W };
      g.prompt('Fire at <b>' + target + '</b>!', 'Fire the cannon at ' + target + '!');
    }
    function xOf(v) { return X0 + (X1 - X0) * v / rng.max; }
    function draw() {
      ctx.fillStyle = '#7fd0f5'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#3aa3dc'; ctx.fillRect(0, 170, W, H - 170);
      // ship with cannon
      ctx.fillStyle = '#8d5730'; ctx.strokeStyle = OL; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(10, 140); ctx.lineTo(120, 140); ctx.lineTo(100, 172); ctx.lineTo(28, 172); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(64, 140); ctx.lineTo(64, 60); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(68, 64); ctx.lineTo(112, 126); ctx.lineTo(68, 126); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = OL; ctx.fillRect(100, 128, 34, 10);
      // number line
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(X0, LY); ctx.lineTo(X1, LY); ctx.stroke();
      ctx.font = 'bold 15px Trebuchet MS, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
      for (var v = 0; v <= rng.max; v += rng.tick) {
        var x = xOf(v), big = v % rng.lab === 0;
        ctx.lineWidth = big ? 4 : 2; ctx.beginPath(); ctx.moveTo(x, LY - (big ? 14 : 9)); ctx.lineTo(x, LY + (big ? 14 : 9)); ctx.stroke();
        if (big) ctx.fillText(v, x, LY + 32);
      }
      shots.forEach(function (s) {
        ctx.fillStyle = s.hit ? '#ffd23f' : 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(xOf(s.v), LY - 26, s.hit ? 14 : 8, 0, 7); ctx.fill();
        ctx.strokeStyle = OL; ctx.lineWidth = 2; ctx.stroke();
        if (s.hit) { ctx.fillStyle = OL; ctx.fillText('★', xOf(s.v), LY - 21); }
      });
      if (ball) {
        var k = ball.t, bx = 130 + (ball.x - 130) * k, by = 134 + (LY - 26 - 134) * k - Math.sin(Math.PI * k) * 120;
        ctx.fillStyle = OL; ctx.beginPath(); ctx.arc(bx, by, 9, 0, 7); ctx.fill();
      }
    }
    function land(v) {
      var hit = Math.abs(v - target) <= tol;
      shots.push({ v: v, hit: hit });
      if (hit) {
        Audio2.sfx('coin'); got++; g.score(got); g.good('Bull\'s-eye! That is ' + target + '!');
        if (got >= goal) { setTimeout(function () { g.win('You hit every target!'); }, 900); return; }
        setTimeout(function () { if (g.alive()) newTarget(); }, 1300);
      } else {
        var shown = rng.max === 20 ? Math.round(v) : Math.round(v / (rng.tick / 10)) * (rng.tick / 10);
        g.oops('Splash! That landed near ' + shown + '. ' + target + ' is ' + (target < v ? 'more to the left' : 'more to the right') + '.');
      }
    }
    cv.onpointerdown = function (e) {
      if (!g.alive() || ball) return;
      var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width;
      x = Math.max(X0, Math.min(X1, x));
      var v = (x - X0) / (X1 - X0) * rng.max;
      if (rng.max === 20) v = Math.round(v);
      ball = { x: xOf(v), t: 0, v: v }; Audio2.sfx('whoosh');
    };
    newTarget();
    var last = performance.now();
    (function tick(t) {
      if (!g.alive()) return;
      var dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (ball) { ball.t += dt * 1.5; if (ball.t >= 1) { var v = ball.v; ball = null; land(v); } }
      draw(); requestAnimationFrame(tick);
    })(last);
  }

  /* =========== 5. Crab Code: program the crab with arrows to collect the shells (coding mazes; Math 2 ch. 20) =========== */
  var DIRS = { up: [0, -1, '⬆'], down: [0, 1, '⬇'], left: [-1, 0, '⬅'], right: [1, 0, '➡'] };
  function codeLevel(N, shellsN, rocks, maxLen) {
    for (var tries = 0; tries < 300; tries++) {
      var grid = [], i, j;
      for (i = 0; i < N; i++) { grid.push([]); for (j = 0; j < N; j++) grid[i].push(0); }
      var start = [R(0, N - 1), R(0, N - 1)];
      for (var r = 0; r < rocks; r++) { var x = R(0, N - 1), y = R(0, N - 1); if (x !== start[0] || y !== start[1]) grid[y][x] = 1; }
      var shells = [];
      while (shells.length < shellsN) { var sx = R(0, N - 1), sy = R(0, N - 1); if (!grid[sy][sx] && (sx !== start[0] || sy !== start[1]) && !shells.some(function (s) { return s[0] === sx && s[1] === sy; })) shells.push([sx, sy]); }
      // greedy nearest-shell path length with BFS
      var at = start, left = shells.slice(), total = 0, ok = true;
      while (left.length) {
        var d = bfs(grid, N, at), best = -1, bd = 1e9;
        left.forEach(function (s, k) { var v = d[s[1]][s[0]]; if (v >= 0 && v < bd) { bd = v; best = k; } });
        if (best < 0) { ok = false; break; }
        total += bd; at = left[best]; left.splice(best, 1);
      }
      if (ok && total >= Math.max(2, maxLen - 6) && total <= maxLen - 1) return { grid: grid, start: start, shells: shells, N: N, best: total };
    }
    return null;
  }
  function bfs(grid, N, s) {
    var d = [], q = [s], i;
    for (i = 0; i < N; i++) { d.push([]); for (var j = 0; j < N; j++) d[i].push(-1); }
    d[s[1]][s[0]] = 0;
    while (q.length) { var c = q.shift(); Object.keys(DIRS).forEach(function (k) { var nx = c[0] + DIRS[k][0], ny = c[1] + DIRS[k][1]; if (nx >= 0 && ny >= 0 && nx < N && ny < N && !grid[ny][nx] && d[ny][nx] < 0) { d[ny][nx] = d[c[1]][c[0]] + 1; q.push([nx, ny]); } }); }
    return d;
  }
  function code(root, Y) {
    var goal = Y ? 4 : 5, got = 0, L, prog = [], maxLen = Y ? 6 : 12, running = false;
    var g = tframe(root, { title: 'Crab Code', goal: goal, bg: '#f2a01e,#9a5a12', say: 'Tap the arrows to write a program. Then press Run to send the crab to the shells!' });
    g.prompt('Code the crab to every shell, then press <b>Run</b>.');
    g.area.innerHTML = '<div class="a2code"><div class="a2grid" id="cg"></div><div class="a2panel">' +
      '<div class="a2prog" id="cp"></div><div class="a2keys">' + Object.keys(DIRS).map(function (k) { return '<button class="btn a2key" data-k="' + k + '">' + DIRS[k][2] + '</button>'; }).join('') + '</div>' +
      '<div class="row" style="justify-content:center;gap:8px"><button class="btn plain" id="cdel">⌫ Undo</button><button class="btn plain" id="cclr">Clear</button><button class="btn big green" id="crun">▶ Run</button></div></div></div>';
    function newLevel() {
      var n = Y ? 5 : 6;
      L = codeLevel(n, Y ? 1 : (got < 2 ? 2 : 3), Y ? 4 : 8, maxLen) || codeLevel(n, 1, 3, maxLen);
      prog = []; drawGrid(L.start, []); drawProg(); window.__a2 = { level: L };
      if (got > 0) g.prompt('New beach! Code the crab to ' + (L.shells.length > 1 ? 'all ' + L.shells.length + ' shells' : 'the shell') + '.', 'Here is a new beach. Code the crab to the shells!');
    }
    function drawGrid(at, taken) {
      var h = '';
      for (var y = 0; y < L.N; y++) for (var x = 0; x < L.N; x++) {
        var c = L.grid[y][x] ? '🪨' : '';
        if (L.shells.some(function (s, k) { return s[0] === x && s[1] === y && taken.indexOf(k) < 0; })) c = '🐚';
        if (at[0] === x && at[1] === y) c = '🦀';
        h += '<div class="a2cell' + (L.grid[y][x] ? ' rock' : '') + '">' + c + '</div>';
      }
      var el = U.$('#cg', g.area); el.style.gridTemplateColumns = 'repeat(' + L.N + ',1fr)'; el.style.gridTemplateRows = 'repeat(' + L.N + ',1fr)'; el.innerHTML = h;
    }
    function drawProg(hi) {
      U.$('#cp', g.area).innerHTML = (prog.length ? prog.map(function (k, i) { return '<span class="a2step' + (i === hi ? ' on' : '') + '">' + DIRS[k][2] + '</span>'; }).join('') : '<span class="muted">Your program goes here</span>') +
        '<span class="muted" style="margin-left:auto">' + prog.length + ' / ' + maxLen + '</span>';
    }
    U.$$('[data-k]', g.area).forEach(function (b) { b.onclick = function () { if (running) return; if (prog.length >= maxLen) { g.oops('Your program is full. Undo a step or press Run.'); return; } prog.push(b.getAttribute('data-k')); Audio2.sfx('tap'); drawProg(); }; });
    U.$('#cdel', g.area).onclick = function () { if (!running) { prog.pop(); drawProg(); } };
    U.$('#cclr', g.area).onclick = function () { if (!running) { prog = []; drawProg(); drawGrid(L.start, []); } };
    U.$('#crun', g.area).onclick = function () {
      if (running || !prog.length) return; running = true;
      var at = L.start.slice(), taken = [], i = 0;
      (function step() {
        if (!g.alive()) return;
        if (i >= prog.length) {
          running = false; drawProg();
          if (taken.length === L.shells.length) {
            got++; g.score(got); g.good('The crab found every shell!');
            if (got >= goal) { setTimeout(function () { g.win('You are a coding captain!'); }, 700); return; }
            setTimeout(function () { if (g.alive()) newLevel(); }, 1200);
          } else { g.oops('The crab got ' + taken.length + ' of ' + L.shells.length + ' shell' + (L.shells.length > 1 ? 's' : '') + '. Fix your program and run it again!'); setTimeout(function () { if (g.alive()) drawGrid(L.start, []); }, 1200); }
          return;
        }
        var d = DIRS[prog[i]], nx = at[0] + d[0], ny = at[1] + d[1];
        drawProg(i);
        if (nx < 0 || ny < 0 || nx >= L.N || ny >= L.N || L.grid[ny][nx]) {
          running = false; Audio2.sfx('bump'); g.oops('Bonk! Step ' + (i + 1) + ' runs into ' + (nx < 0 || ny < 0 || nx >= L.N || ny >= L.N ? 'the edge' : 'a rock') + '. Fix that step and run again.');
          setTimeout(function () { if (g.alive()) { drawGrid(L.start, []); drawProg(); } }, 1400); return;
        }
        at = [nx, ny];
        L.shells.forEach(function (s, k) { if (s[0] === nx && s[1] === ny && taken.indexOf(k) < 0) { taken.push(k); Audio2.sfx('coin'); } });
        drawGrid(at, taken); i++; setTimeout(step, 420);
      })();
    };
    newLevel();
  }

  /* =========== 6. Gift Shop: pay the exact price with coins, then share the gift (coin-counting games) =========== */
  var GIFTS = [['🍞', 'a loaf of bread', 'for a hungry neighbor'], ['🍎', 'a basket of apples', 'for the pastor\'s family'], ['🧣', 'a warm scarf', 'for Grandpa'], ['🌷', 'some flowers', 'for Mom'],
    ['🪁', 'a kite', 'to share with a friend'], ['🕯️', 'a lantern candle', 'for a sick friend'], ['🧸', 'a teddy bear', 'for the baby'], ['📖', 'a storybook', 'to read with a friend'], ['🧁', 'a cupcake', 'for a birthday'], ['🧦', 'cozy socks', 'for Abuela']];
  function shop(root, Y) {
    var goal = Y ? 5 : 6, got = 0, price, item, paid = [], basket = [];
    var coins = Y ? ['dime', 'nickel', 'penny'] : ['quarter', 'dime', 'nickel', 'penny'];
    var g = tframe(root, { title: 'Gift Shop', goal: goal, bg: '#e5533d,#8a2318', say: 'Buy gifts to share! Tap the coins to pay the exact price.' });
    g.area.innerHTML = '<div class="a2shop"><div class="a2item" id="si"></div><div class="a2counter"><div class="muted">On the counter:</div><div id="sc" class="a2coins"></div></div>' +
      '<div class="a2coins a2tray">' + coins.map(function (c) { return '<button class="a2coinbtn" data-c="' + c + '">' + Models.coin(c, 92) + '</button>'; }).join('') + '</div>' +
      '<div class="row" style="justify-content:center;gap:8px"><button class="btn plain" id="sclr">Take back all</button><button class="btn big green" id="spay">Pay</button></div>' +
      '<div class="a2basket" id="sb"></div></div>';
    function total() { return paid.reduce(function (a, c) { return a + Models.COINS[c].c; }, 0); }
    function newItem() {
      item = GIFTS[(got + R(0, 3)) % GIFTS.length];
      price = Y ? (got < 2 ? R(6, 19) : R(15, 39)) : (got < 2 ? R(26, 60) : R(41, 99));
      paid = []; drawPaid(); window.__a2 = { ans: price };
      U.$('#si', g.area).innerHTML = '<span class="a2gift">' + item[0] + '</span><div class="a2tag">' + price + '¢</div>';
      g.prompt('Buy ' + item[1] + ' ' + item[2] + '. It costs <b>' + price + '¢</b>.', 'Buy ' + item[1] + ' ' + item[2] + '. It costs ' + price + ' cents.');
    }
    function drawPaid() {
      U.$('#sc', g.area).innerHTML = paid.length ? paid.map(function (c, i) { return '<button class="a2coinbtn small" data-p="' + i + '">' + Models.coin(c, 44) + '</button>'; }).join('') : '<span class="muted">Tap coins below to put them here.</span>';
      U.$$('[data-p]', g.area).forEach(function (b) { b.onclick = function () { paid.splice(+b.getAttribute('data-p'), 1); drawPaid(); }; });
    }
    U.$$('[data-c]', g.area).forEach(function (b) { b.onclick = function () { if (paid.length >= 15) { g.oops('That is a lot of coins! Try bigger coins.'); return; } paid.push(b.getAttribute('data-c')); Audio2.sfx('tap'); drawPaid(); }; });
    U.$('#sclr', g.area).onclick = function () { paid = []; drawPaid(); };
    U.$('#spay', g.area).onclick = function () {
      if (!g.alive() || !paid.length) return;
      var t = total();
      if (t === price) {
        got++; g.score(got); g.good('Exactly ' + price + '¢! Thank you!');
        basket.push(item[0]); U.$('#sb', g.area).innerHTML = '<span class="muted">Gifts to share:</span> ' + basket.join(' ');
        if (got >= goal) { setTimeout(function () { g.win('You bought ' + goal + ' gifts to share!', '<div style="font-size:3rem">' + basket.join('') + '</div>'); }, 700); return; }
        setTimeout(function () { if (g.alive()) newItem(); }, 1100);
      } else g.oops('You put ' + t + '¢ on the counter. The price is ' + price + '¢. ' + (t < price ? 'Add ' + (price - t) + '¢ more.' : 'That is ' + (t - price) + '¢ too much.'));
    };
    newItem();
  }

  /* =========== 7. Tide Clocks: match each clock that floats in to the right time (clock-matching games) =========== */
  function fmtT(h, m) { return h + ':' + (m < 10 ? '0' : '') + m; }
  function clocks(root, Y) {
    var goal = 8, got = 0, h, m;
    var g = tframe(root, { title: 'Tide Clocks', goal: goal, bg: '#28a5a0,#0f5c59', say: 'A clock floated in on the tide! What time does it show?' });
    g.prompt('What time does the clock show?');
    g.area.innerHTML = '<div class="center"><div class="a2bottle" id="tc"></div><div id="tans"></div></div>';
    function next() {
      h = R(1, 12); m = Y ? pick([0, 30]) : (got < 3 ? pick([0, 15, 30, 45]) : R(0, 11) * 5);
      var el = U.$('#tc', g.area); el.innerHTML = Models.clock(h, m, 210); el.classList.remove('float'); void el.offsetWidth; el.classList.add('float');
      var right = fmtT(h, m), opts = [right], cand = []; window.__a2 = { ans: right };
      var hp = h === 12 ? 1 : h + 1, hm = h === 1 ? 12 : h - 1;
      if (Y) cand = [fmtT(hp, m), fmtT(hm, m), fmtT(h, m ? 0 : 30), fmtT(m === 30 ? hp : h, m ? 0 : 30), fmtT(6, h === 6 ? 30 : 0)];
      else { var mh = m / 5 || 12; cand = [fmtT(mh, h * 5 % 60), fmtT(hp, m), fmtT(hm, m), fmtT(h, (m + 5) % 60), fmtT(h, (m + 55) % 60), fmtT(h, (m + 30) % 60)]; }
      shuffle(cand).forEach(function (c) { if (opts.length < 4 && opts.indexOf(c) < 0) opts.push(c); });
      var box = U.$('#tans', g.area); box.innerHTML = '';
      box.appendChild(answerRow(g, shuffle(opts), null, function (v, b) {
        if (v === right) { got++; g.score(got); g.good('Yes! It is ' + right + '.'); if (got >= goal) { setTimeout(function () { g.win('You read every tide clock!'); }, 700); return; } setTimeout(function () { if (g.alive()) next(); }, 1000); }
        else { b.disabled = true; b.classList.add('a2no'); g.oops('Not ' + v + '. The short red hand shows the hour. The long hand shows the minutes.'); }
      }));
    }
    next();
  }

  /* ------------ register with Arcade Cove ------------ */
  function ic(s) { return function () { return s; }; }
  var T = function (x, y, t, sz) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-weight="800" font-size="' + (sz || 13) + '">' + t + '</text>'; };
  var ICONS = {
    regatta: function (y) { return '<path d="M20 52 h44 l-8 12 h-28z" fill="#e5533d" stroke="' + OL + '" stroke-width="3"/><path d="M42 50 v-30 l20 26z" fill="#fff" stroke="' + OL + '" stroke-width="3"/><path d="M66 60 h40 l-7 10 h-26z" fill="#8d4fc2" stroke="' + OL + '" stroke-width="3"/>' + T(92, 32, y ? '7+5' : '4×6', 15) + '<path d="M112 12 v58" stroke="' + OL + '" stroke-width="3" stroke-dasharray="5 4"/>'; },
    puzzle: function () { return '<rect x="30" y="12" width="70" height="60" fill="#bfe8ff" stroke="' + OL + '" stroke-width="3"/><text x="65" y="56" text-anchor="middle" font-size="36">🐋</text><rect x="30" y="12" width="35" height="30" fill="#9a86d0" stroke="' + OL + '" stroke-width="2"/><rect x="65" y="42" width="35" height="30" fill="#9a86d0" stroke="' + OL + '" stroke-width="2"/>'; },
    snatch: function (y) { return '<rect x="14" y="16" width="44" height="52" rx="8" fill="#fff" stroke="' + OL + '" stroke-width="3"/><rect x="72" y="16" width="44" height="52" rx="8" fill="#fff" stroke="' + OL + '" stroke-width="3"/>' + (y ? T(36, 48, '3 tens', 11) + T(94, 48, '34', 18) : T(36, 48, '3×4', 15) + T(94, 48, '2×6', 15)); },
    cannon: function (y) { return '<path d="M10 62 h110" stroke="' + OL + '" stroke-width="4"/><path d="M10 54 v16 M65 56 v12 M120 54 v16" stroke="' + OL + '" stroke-width="3"/><circle cx="80" cy="30" r="9" fill="' + OL + '"/><path d="M20 44 q40 -40 60 -14" stroke="' + OL + '" stroke-width="2" stroke-dasharray="4 4" fill="none"/>' + T(98, 22, y ? '13' : '480', 14); },
    code: function () { return '<rect x="20" y="10" width="60" height="60" fill="#ffe9b0" stroke="' + OL + '" stroke-width="3"/><text x="38" y="38" font-size="20" text-anchor="middle">🦀</text><text x="64" y="62" font-size="18" text-anchor="middle">🐚</text>' + T(104, 34, '➡➡', 16) + T(104, 58, '⬇', 16); },
    shop: function (y) { return '<text x="44" y="56" font-size="40" text-anchor="middle">🍞</text><rect x="74" y="24" width="44" height="26" rx="6" fill="#fff" stroke="' + OL + '" stroke-width="3"/>' + T(96, 42, y ? '17¢' : '68¢', 15); },
    clock: function () { return '<circle cx="48" cy="42" r="28" fill="#fff" stroke="' + OL + '" stroke-width="4"/><path d="M48 42 v-20 M48 42 h14" stroke="' + OL + '" stroke-width="4" stroke-linecap="round"/>' + T(98, 48, '3:00', 16); }
  };
  var DEFS = [
    { id: 'regatta', fn: regatta, color: '#e5533d', name: 'Reef Regatta', skill: 'Multiplication & division facts', skillY: 'Addition & subtraction to 12', blurb: 'Race three boats to the flag. Every right answer fills your sail!' },
    { id: 'puzzle', fn: puzzle, color: '#7b5cc9', name: 'Creation Puzzle', skill: '2- and 3-digit numbers', skillY: 'Ten more, ten less', blurb: 'Solve problems to uncover a picture of something God made.' },
    { id: 'snatch', fn: snatch, color: '#2fa35a', name: 'Array Snatch', skill: 'Arrays and multiplication', skillY: 'Tens and ones', blurb: 'Snatch every card that matches the target before the cards change!' },
    { id: 'cannon', fn: cannon, color: '#1f6fae', name: 'Cannon Line', skill: 'Numbers on a number line', skillY: 'Numbers on a number line', blurb: 'Aim your cannon at the right spot on the number line.' },
    { id: 'code', fn: code, color: '#f2a01e', name: 'Crab Code', skill: 'Coding', skillY: 'Coding with arrows', blurb: 'Write an arrow program to walk the crab to every shell.' },
    { id: 'shop', fn: shop, color: '#e5533d', name: 'Gift Shop', skill: 'Counting money to $1', skillY: 'Pennies, nickels, dimes', blurb: 'Pay the exact price with coins and buy gifts to share.' },
    { id: 'clock', fn: clocks, color: '#28a5a0', name: 'Tide Clocks', skill: 'Telling time to 5 minutes', skillY: 'Hour and half hour', blurb: 'Clocks float in on the tide. Match each one to the right time.' }
  ];
  DEFS.forEach(function (d) {
    Arcade.MORE[d.id] = d.fn;
    Arcade.GAMES.push({ id: d.id, name: d.name, skill: d.skill, color: d.color, blurb: d.blurb, icon: ICONS[d.id], fresh: true });
    Arcade.GAMES_Y.push({ id: d.id, name: d.name, skill: d.skillY, color: d.color, blurb: d.blurb, icon: ICONS[d.id], fresh: true });
  });
})();
