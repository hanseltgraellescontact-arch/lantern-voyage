/* Saves everything in this browser on this PC (localStorage), plus voice recordings in IndexedDB.
   Export/import writes plain JSON files so progress can be backed up and restored for years. */
var Store = (function () {
  var KEY = 'lanternVoyage.save.v1';
  var data = null;

  function blankSettings() {
    return { voiceOn: true, voiceName: '', voiceNameEs: '', rate: 0.95, voiceMode: 'recorded', music: 0.25, sfx: 0.7, dailyLimit: 0, sessionGoal: 3, maxMinutes: 40, answerWait: 2.5, schoolYearStart: 8, harbor: { sessionGoal: 2, maxMinutes: 20 } };
  }
  function blank() { return { version: 1, created: U.today(), pin: null, lastBackup: null, settings: blankSettings(), profiles: [], activeId: null }; }

  function newProfile(opts) {
    return {
      id: opts.id || ('p' + Date.now().toString(36) + Math.floor(Math.random() * 1000)),
      name: opts.name || 'Captain',
      preview: !!opts.preview,
      archived: false,
      created: U.today(),
      captain: opts.captain || { gender: 'boy', skin: 2, hair: 0, hairColor: 1, outfit: 0, hat: 1 },
      parrotName: opts.parrotName || 'Pip',
      introSeen: false,
      shells: opts.preview ? 999 : 0,
      owned: ['sail:white', 'pattern:none', 'flag:wave', 'figure:none', 'glow:gold'],
      ship: { sail: 'white', pattern: 'none', flag: 'wave', figure: 'none', glow: 'gold' },
      progress: {},          // islandId -> { quests: {questId: {...}}, lit: false, storySeen: false }
      facts: {},             // fact key -> { box, last, quick: [dates] }
      errors: {},            // error tag -> count
      arcadeTokens: 0,
      passedSinceToken: 0,
      verses: [],
      log: [],               // {date, quest, score, stars}
      daily: { date: '', count: 0 },
      time: {},              // 'YYYY-MM-DD' -> seconds of active play
      manualTime: [],        // {date, minutes, note} added by a parent (workbook time, etc.)
      missions: {},          // missionId -> {done: date}
      skills: {},            // skill -> {n, right, days:{date:right}, recent:[1/0]} for honest mastery tracking
      parrot: { body: 0, wing: 0, beak: 0, wear: 'none' },
      course: opts.course || 'voyage', // 'voyage' = Lantern Voyage (2nd–3rd), 'harbor' = Lantern Harbor (K5 review + 1st)
      egg: { found: false, hatched: false },
      finishDate: '',        // parent's target date to finish the course (pace tracker)
      showAnswers: !!opts.preview
    };
  }

  /* A second copy of the save lives in IndexedDB. If the browser ever loses the main copy, it is brought back. */
  function idb(cb) { try { var r = indexedDB.open('lanternVoyageSafe', 1); r.onupgradeneeded = function () { r.result.createObjectStore('s'); }; r.onsuccess = function () { cb(r.result); }; } catch (e) {} }
  var mirrorT = null;
  function mirror() { clearTimeout(mirrorT); mirrorT = setTimeout(function () { var j; try { j = localStorage.getItem(KEY); } catch (e) {} if (j) idb(function (db) { try { db.transaction('s', 'readwrite').objectStore('s').put(j, 'save'); } catch (e) {} }); }, 1200); }
  function hasKids(j) { try { return JSON.parse(j).profiles.some(function (p) { return !p.preview; }); } catch (e) { return false; } }
  function rescue() {
    idb(function (db) { try { var g = db.transaction('s').objectStore('s').get('save'); g.onsuccess = function () {
      var j = g.result; if (!j || !hasKids(j)) return;
      var cur = null; try { cur = localStorage.getItem(KEY); } catch (e) {}
      if (cur && hasKids(cur)) return;
      try { localStorage.setItem(KEY, j); location.reload(); } catch (e) {}
    }; } catch (e) {} });
  }
  function load() {
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw || !hasKids(raw)) rescue();
      data = raw ? JSON.parse(raw) : blank();
    } catch (e) { data = blank(); }
    if (!data.settings) data.settings = blankSettings();
    var s = blankSettings();
    Object.keys(s).forEach(function (k) { if (data.settings[k] === undefined) data.settings[k] = s[k]; });
    if (!data.settings.harbor) data.settings.harbor = { sessionGoal: 2, maxMinutes: 20 };
    if (!data.profiles) data.profiles = [];
    if (!data.profiles.some(function (p) { return p.preview; })) {
      data.profiles.push(newProfile({ id: 'preview', name: 'Parent Preview', preview: true, parrotName: 'Pip',
        captain: { gender: 'girl', skin: 3, hair: 2, hairColor: 0, outfit: 4, hat: 1 } }));
    }
    data.profiles.forEach(function (p) {
      var b = newProfile({});
      Object.keys(b).forEach(function (k) { if (p[k] === undefined) p[k] = b[k]; });
    });
    if (data.lastBackup === undefined) data.lastBackup = null;
    stamp = data.savedAt || 0;
    save();
    return data;
  }
  /* Several copies of the game can be open at once (two tabs, or a tab left open from yesterday). Each save is stamped,
     so an old copy can never write its out-of-date data (like a default parrot) over newer progress. */
  var stamp = 0;
  function storedStamp() { try { var r = localStorage.getItem(KEY); return r ? (JSON.parse(r).savedAt || 0) : 0; } catch (e) { return 0; } }
  function adopt() { try { var r = localStorage.getItem(KEY); if (r) { data = JSON.parse(r); stamp = data.savedAt || 0; } } catch (e) {} }
  function save() {
    // another copy saved since this one last read: take its data first, so this copy's old values don't erase it
    if (stamp && storedStamp() > stamp) { var keepId = data.activeId; adopt(); if (keepId && data.profiles.some(function (x) { return x.id === keepId; })) data.activeId = keepId; return false; }
    data.savedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(data)); stamp = data.savedAt; mirror(); return true; }
    catch (e) { U.toast('Could not save progress on this computer.'); return false; }
  }
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY || !e.newValue) return;
    try { var keepId = data && data.activeId; data = JSON.parse(e.newValue); stamp = data.savedAt || 0; if (keepId && data.profiles.some(function (x) { return x.id === keepId; })) data.activeId = keepId; } catch (er) {}
    if (window.App && App.screen && App.screen() !== 'title' && document.visibilityState !== 'visible') { window.__staleGoTitle = true; }
  });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && window.__staleGoTitle) { window.__staleGoTitle = false; if (window.App) App.go('title'); } });
  function get() { return data; }
  /* A few settings have their own values for the 1st-grade harbor course (shorter days). */
  /* Arcade tokens: one for every few new lessons passed, plus one for each review/challenge. 1st grade gets one every
     2 lessons (about one a day) and at most 2 a day, so the arcade stays a treat. A parent can change both per child. */
  function tokenEvery(p) { var o = p.over || {}; return o.tokenEvery || (p.course === 'harbor' ? 2 : 3); }
  function tokenCap(p) { var o = p.over || {}; return o.tokenCap !== undefined && o.tokenCap !== null ? o.tokenCap : (p.course === 'harbor' ? 2 : 0); }
  /* Time tokens (Lantern Voyage): one token after 30 minutes of school work today, another after 20 more (50), then the
     same again (80, 100, ...). Arcade time never counts as work. A parent can change both numbers, or switch a child to lesson tokens. */
  function timeMode(p) { var o = p.over || {}; return o.tokenMode ? o.tokenMode === 'time' : p.course !== 'harbor'; }
  function tokenMins(p) { var o = p.over || {}; return [o.tokenFirst || 30, o.tokenBonus || 20]; }
  function threshold(p, k) { var m = tokenMins(p), full = Math.floor((k - 1) / 2); return full * (m[0] + m[1]) + (k % 2 ? m[0] : m[0] + m[1]); }
  function workMinutes(p) { return Math.floor((p.time[U.today()] || 0) / 60); }
  function timeTokenCheck(p) {
    if (!timeMode(p) || p.preview) return 0;
    var t = U.today(); if (!p.timeTok || p.timeTok.date !== t) p.timeTok = { date: t, n: 0 };
    var got = 0, mins = workMinutes(p), cap = tokenCap(p);
    while (mins >= threshold(p, p.timeTok.n + 1) && !(cap && p.timeTok.n >= cap)) { p.timeTok.n++; p.arcadeTokens++; got++; }
    return got;
  }
  function minutesToToken(p) { var t = U.today(), n = p.timeTok && p.timeTok.date === t ? p.timeTok.n : 0; return Math.max(1, threshold(p, n + 1) - workMinutes(p)); }
  function lessonsToToken(p) { return Math.max(1, tokenEvery(p) - (p.passedSinceToken || 0)); }
  function giveToken(p) {
    var t = U.today(); if (!p.tokensDay || p.tokensDay.date !== t) p.tokensDay = { date: t, n: 0 };
    var cap = tokenCap(p); if (cap && p.tokensDay.n >= cap) return false;
    p.arcadeTokens++; p.tokensDay.n++; return true;
  }
  function setting(p, key) {
    var s = data.settings;
    if (p && p.over && p.over[key] !== undefined && p.over[key] !== null) return p.over[key]; // this child's own limit (Parent area)
    if (p && p.course === 'harbor' && s.harbor && s.harbor[key] !== undefined) return s.harbor[key];
    return s[key];
  }
  function active() { return data.profiles.filter(function (p) { return p.id === data.activeId; })[0] || null; }
  function setActive(id) { data.activeId = id; save(); }
  function children(includeArchived) {
    return data.profiles.filter(function (p) { return !p.preview && (includeArchived || !p.archived); });
  }
  function addChild(opts) {
    var p = newProfile(opts); data.profiles.push(p); save(); return p;
  }
  function islandState(p, islandId) {
    if (!p.progress[islandId]) p.progress[islandId] = { quests: {}, lit: false, storySeen: false };
    return p.progress[islandId];
  }
  function questState(p, islandId, questId) {
    var isl = islandState(p, islandId);
    if (!isl.quests[questId]) isl.quests[questId] = { stars: 0, best: 0, attempts: 0, fails: 0, done: false, flagged: false, last: null };
    return isl.quests[questId];
  }
  function addError(p, tag) { if (!tag) return; p.errors[tag] = (p.errors[tag] || 0) + 1; }
  function countToday(p) {
    if (p.daily.date !== U.today()) p.daily = { date: U.today(), count: 0 };
    return p.daily.count;
  }
  /* Mastery is separate from finishing a quest: a skill is mastered after at least 4 independent right answers,
     on at least 2 different days, with 4 of the last 5 right. */
  function recordSkill(p, skill, ok) {
    var s = p.skills[skill] || (p.skills[skill] = { n: 0, right: 0, days: {}, recent: [] });
    s.n++; if (ok) { s.right++; s.days[U.today()] = (s.days[U.today()] || 0) + 1; }
    s.recent.push(ok ? 1 : 0); if (s.recent.length > 5) s.recent.shift();
  }
  function skillState(p, skill) {
    var s = p.skills && p.skills[skill]; if (!s) return 'new';
    var acc = s.recent.reduce(function (a, b) { return a + b; }, 0);
    if (s.right >= 4 && Object.keys(s.days).length >= 2 && acc >= 4) return 'mastered';
    return s.right >= 2 ? 'growing' : 'practicing';
  }
  function countQuest(p) { countToday(p); p.daily.count++; }
  function addTime(p, secs) { var d = U.today(); p.time[d] = (p.time[d] || 0) + secs; }
  function minutesOn(p, date) {
    var m = (p.time[date] || 0) / 60;
    (p.manualTime || []).forEach(function (t) { if (t.date === date) m += t.minutes; });
    return m;
  }
  function todayStats(p) { return { quests: countToday(p), minutes: Math.round((p.time[U.today()] || 0) / 60) }; }
  function goalDots(n, goal) {
    var h = '<span class="goaldots">';
    for (var i = 0; i < Math.max(goal, n); i++) h += '<i class="' + (i < n ? 'on' : '') + '"></i>';
    return h + '</span>';
  }
  /* total minutes between two dates (inclusive, 'YYYY-MM-DD' strings) */
  function minutesBetween(p, from, to) {
    var days = {};
    Object.keys(p.time).forEach(function (d) { if (d >= from && d <= to) days[d] = 1; });
    (p.manualTime || []).forEach(function (t) { if (t.date >= from && t.date <= to) days[t.date] = 1; });
    var total = 0, active = 0;
    Object.keys(days).forEach(function (d) { var m = minutesOn(p, d); total += m; if (m >= 5) active++; });
    return { minutes: Math.round(total), days: active };
  }

  function exportAll() {
    data.lastBackup = U.today(); save();
    return JSON.stringify({ kind: 'lantern-voyage-backup', exported: new Date().toISOString(), data: data }, null, 1);
  }
  function exportProfile(p) {
    return JSON.stringify({ kind: 'lantern-voyage-profile', exported: new Date().toISOString(), profile: p }, null, 1);
  }
  function importText(text) {
    var obj = JSON.parse(text);
    if (obj.kind === 'lantern-voyage-backup' && obj.data && obj.data.profiles) {
      data = obj.data; save(); load(); return 'Full backup restored.';
    }
    if (obj.kind === 'lantern-voyage-profile' && obj.profile) {
      var prof = obj.profile; prof.archived = false;
      var existing = data.profiles.filter(function (p) { return p.id === prof.id; })[0];
      if (existing) data.profiles[data.profiles.indexOf(existing)] = prof; else data.profiles.push(prof);
      save(); return prof.name + "'s profile restored.";
    }
    throw new Error('This file is not a Lantern Voyage backup.');
  }

  /* Voice recordings ("Tell the parrot") in IndexedDB. Optional: fails quietly if the browser blocks it. */
  var dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      try {
        var r = indexedDB.open('lanternVoyageAudio', 1);
        r.onupgradeneeded = function () { r.result.createObjectStore('rec', { keyPath: 'id' }); };
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { rej(r.error); };
      } catch (e) { rej(e); }
    });
    return dbp;
  }
  function saveRecording(rec) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var tx = d.transaction('rec', 'readwrite'); tx.objectStore('rec').put(rec);
        tx.oncomplete = function () { res(); }; tx.onerror = function () { rej(tx.error); };
      });
    });
  }
  function listRecordings(profileId) {
    return db().then(function (d) {
      return new Promise(function (res) {
        var out = []; var tx = d.transaction('rec', 'readonly');
        var req = tx.objectStore('rec').openCursor();
        req.onsuccess = function () {
          var c = req.result;
          if (c) { if (c.value.profileId === profileId) out.push(c.value); c.continue(); } else res(out);
        };
        req.onerror = function () { res([]); };
      });
    }).catch(function () { return []; });
  }

  return { timeMode: timeMode, timeTokenCheck: timeTokenCheck, minutesToToken: minutesToToken, tokenMins: tokenMins, lessonsToToken: lessonsToToken, tokenEvery: tokenEvery, giveToken: giveToken, load: load, save: save, get: get, setting: setting, active: active, setActive: setActive, children: children, addChild: addChild,
    islandState: islandState, questState: questState, addError: addError, countToday: countToday, countQuest: countQuest, recordSkill: recordSkill, skillState: skillState,
    addTime: addTime, minutesOn: minutesOn, todayStats: todayStats, goalDots: goalDots, minutesBetween: minutesBetween,
    exportAll: exportAll, exportProfile: exportProfile, importText: importText,
    saveRecording: saveRecording, listRecordings: listRecordings };
})();
