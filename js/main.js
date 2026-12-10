/* App core: screen switching and start-up. */
var App = (function () {
  var screens = {};
  var current = null;

  function register(name, fn) { screens[name] = fn; }
  /* Fit to screen: on play screens (quests, activities, arcade games) the whole screen is scaled down to fit the window,
     so a child never has to scroll to reach the number pad or the answers, on a laptop or an iPad. Other screens scroll as before. */
  var FIT = { quest: 1, game: 1 }, fitBusy = false;
  function fit() {
    if (fitBusy) return; fitBusy = true;
    var app = document.getElementById('app'), sc = app && app.querySelector('.screen');
    app.style.transform = ''; app.style.width = ''; app.style.height = ''; app.style.minHeight = ''; document.documentElement.classList.remove('fitted'); window.__fitScale = 1;
    if (sc && FIT[current]) {
      var vh = window.innerHeight, s = 1;
      for (var pass = 0; pass < 3; pass++) {
        var need = sc.scrollHeight;
        if (need * s <= vh) break;
        s = Math.max(0.55, Math.min(s, vh / need) - 0.005);
        app.style.width = (100 / s) + 'vw'; app.style.minHeight = (vh / s) + 'px'; // height left free while measuring
      }
      // a page too tall to fit even when shrunk (like a long "Hooray!" summary) is left full size and scrolls normally,
      // so its buttons are never cut off out of reach
      if (s < 1 && sc.scrollHeight * s > vh + 1) s = 1;
      if (s < 1) app.style.height = (vh / s) + 'px';
      if (s < 1) { app.style.transformOrigin = '0 0'; app.style.transform = 'scale(' + s + ')'; document.documentElement.classList.add('fitted'); window.__fitScale = s; }
      else { app.style.width = ''; app.style.height = ''; app.style.minHeight = ''; }
    }
    fitBusy = false;
  }
  var fitT = null;
  function fitSoon() { if (fitT) return; fitT = requestAnimationFrame(function () { fitT = null; fit(); }); }
  window.addEventListener('resize', fitSoon);
  window.addEventListener('orientationchange', function () { setTimeout(fit, 300); });
  try { new MutationObserver(function () { if (!fitBusy && FIT[current]) fitSoon(); }).observe(document.getElementById('app'), { childList: true, subtree: true }); } catch (e) {}
  window.addEventListener('load', fitSoon);
  // if anything breaks inside a quest step, a "Keep going" button appears so the lesson is never stuck (activities have their own Skip)
  window.addEventListener('error', function () {
    if (current !== 'quest' || document.getElementById('keepgoing') || document.getElementById('actskip')) return;
    var b = document.createElement('button'); b.id = 'keepgoing'; b.className = 'btn big green keepgoing'; b.textContent = 'Keep going ⏭';
    b.onclick = function () { b.remove(); try { Audio2.stop(); } catch (e) {} try { Quest.skipStep(); } catch (e) { App.go('map'); } };
    document.body.appendChild(b);
  });
  // a long press on a touch screen opens the right-click menu (Windows, Chromebooks) and interrupts a drag or a held button
  document.addEventListener('contextmenu', function (e) { var t = e.target; if (!(t.closest && t.closest('input, textarea, .paper'))) e.preventDefault(); });

  function go(name, args) {
    var kg = document.getElementById('keepgoing'); if (kg) kg.remove();
    var p0 = Store.active(), harbor = !!(p0 && p0.course === 'harbor');
    // one engine, two courses: the harbor course has its own town map and district screens
    if (name === 'map' && harbor) name = 'town';
    if (name === 'island' && args && CONTENT.islands[args.id] && CONTENT.islands[args.id].course === 'harbor') name = 'district';
    if (name === 'restore' && harbor) { name = 'boat'; args = { new: true, id: args && args.id }; }
    document.body.classList.toggle('g1', harbor && name !== 'title' && name !== 'parent');
    Audio2.stop();
    if (Audio2.holdMusic) { Audio2.holdMusic(false, 'activity'); Audio2.holdMusic(false, 'youtube'); }
    current = name;
    var app = document.getElementById('app');
    app.innerHTML = '';
    window.scrollTo(0, 0);
    if (window.Maze) Maze.stop();
    if (window.Arcade) Arcade.stop();
    Array.prototype.forEach.call(document.querySelectorAll('.confetti'), function (c) { c.remove(); });
    screens[name](app, args || {});
    if (Audio2.setTrack) Audio2.setTrack(name === 'maze' || name === 'game' || name === 'arcade' ? 'arcade' : name === 'title' || name === 'parent' ? 'title' :
      harbor ? (name === 'quest' ? 'hquest' : 'htown') : name === 'quest' ? 'quest' : 'sea');
    var p = Store.active();
    clock();
    var old = document.querySelector('.preview-banner');
    if (old) old.remove();
    if (p && p.preview && name !== 'title' && name !== 'parent') {
      var b = document.createElement('div'); b.className = 'preview-banner noprint';
      b.textContent = 'PARENT PREVIEW — progress here never touches your children\'s profiles';
      document.body.appendChild(b);
    }
  }
  function screen() { return current; }

  /* parrot helper used on many screens */
  function parrotName() { var p = Store.active(); if (buddyIsEli()) return 'Grandpa Eli'; return (p && p.parrotName) || 'Pip'; }

  /* course helpers: 'voyage' (2nd–3rd grade) or 'harbor' (K5 review + 1st grade) */
  function course() { var p = Store.active(); return (CONTENT.courses || {})[(p && p.course) || 'voyage'] || {}; }
  function isHarbor() { var p = Store.active(); return !!(p && p.course === 'harbor'); }
  // In the harbor, Grandpa Eli is the helper until the parrot egg hatches.
  function buddyIsEli() { var p = Store.active(); return !!(p && p.course === 'harbor' && !(p.egg && p.egg.hatched)); }
  function buddyArt(size, mood) { var p = Store.active(); return buddyIsEli() ? Art.keeper('eli', size * 1.1) : Art.parrot(size, mood, p && p.parrot); }
  function home() { return isHarbor() ? 'town' : 'map'; }

  /* Active-time tracker for the parent's course-hours log: counts time only while this page is visible,
     a child profile is playing (not the title or parent screens), and someone touched the keyboard/mouse in the last 2 minutes. */
  var lastInput = Date.now();
  function trackTime() {
    ['pointerdown', 'keydown', 'wheel'].forEach(function (ev) { document.addEventListener(ev, function () { lastInput = Date.now(); }, true); });
    var tick = 0;
    setInterval(function () {
      var p = Store.active();
      if (!p || p.preview || current === 'title' || current === 'parent') return;
      if (document.visibilityState !== 'visible' || Date.now() - lastInput > 120000) return;
      if (current === 'arcade' || current === 'game' || current === 'maze') { var d = U.today(); p.arcadeTime = p.arcadeTime || {}; p.arcadeTime[d] = (p.arcadeTime[d] || 0) + 5; } // treat time, not school time
      else {
        Store.addTime(p, 5);
        if (Store.timeTokenCheck(p)) {
          Store.save(); Audio2.sfx('fanfare'); U.toast('🎟 You earned an Arcade token! Finish this quest, then go play.');
          Audio2.speak('You earned an Arcade token! Finish this quest, then go play a game.', { who: 'parrot' });
          try { var ab = document.querySelector('.arcadebtn'); if (ab) { ab.classList.add('pulse'); ab.classList.remove('notok'); ab.innerHTML = '🕹 Arcade Cove (' + p.arcadeTokens + ')'; } } catch (e) {}
        }
      }
      if (++tick % 6 === 0) Store.save();
      clock();
    }, 5000);
  }
  /* Today's practice time, in the top corner for the parent to see. It counts active play only and starts over each day. */
  window.__sessClock = function () { try { clock(); } catch (e) {} };
  function clock() {
    var el = document.getElementById('sessclock'), p = Store.active();
    var show = p && !p.preview && current && current !== 'title' && current !== 'parent' && current !== 'builder';
    if (!show) { if (el) el.style.display = 'none'; return; }
    // sit inside the screen's top bar when it has one, so the clock never covers a button
    var bar = document.querySelector('#app .topbar') || document.querySelector('.topbar') || document.querySelector('.qhead');
    var home = bar || document.body;
    if (!el || el.parentNode !== home) {
      if (el && el.parentNode) el.parentNode.removeChild(el);
      el = document.createElement('div'); el.id = 'sessclock'; el.className = 'sessclock noprint' + (bar ? ' inbar' : ''); el.title = 'Practice time today (active play only)';
      home.appendChild(el);
    }
    var secs = (p.time && p.time[U.today()]) || 0, m = Math.floor(secs / 60), h = Math.floor(m / 60);
    el.textContent = '⏱ Today ' + (h ? h + ' h ' + (m % 60) + ' min' : m + ' min');
    el.style.display = '';
  }

  function start() {
    Store.load();
    // when the game is hosted on a website (for the iPad), keep a copy on the device so it works offline
    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) { try { navigator.serviceWorker.register('sw.js'); } catch (e) {} }
    trackTime();
    // first user gesture unlocks audio in browsers
    document.addEventListener('pointerdown', function once() {
      Audio2.startMusic(); document.removeEventListener('pointerdown', once);
    });
    go('title');
  }
  return { register: register, go: go, screen: screen, parrotName: parrotName, start: start, course: course, isHarbor: isHarbor, buddyIsEli: buddyIsEli, buddyArt: buddyArt, home: home };
})();

window.addEventListener('DOMContentLoaded', App.start);
