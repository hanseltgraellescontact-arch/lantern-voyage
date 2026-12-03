/* Chapter master sheet for parents: one printout per island/district (one BJU chapter), a page per lesson.
   Each lesson shows what the child does, the BJU objectives, the keeper's teaching script, and a full set of
   problems with answers, made by the same problem makers the game uses. The game makes new numbers each play,
   so these are the same kinds of problems at the same level, not the exact ones the child will see. */
var MasterSheet = (function () {
  var ACT = { sentence: 'Build a number sentence', sequence: 'Put things in order', catch: 'Catch and count', trace: 'Trace numbers', sort: 'Sort into groups', tenframe: 'Fill a ten frame',
    join: 'Join two groups', takeaway: 'Take some away', lineup: 'Line up in order', match: 'Match pairs', pairs: 'Find the pairs', pattern: 'Finish the pattern', clock: 'Set the clock hands', fairshare: 'Share fairly on plates', steps: 'Follow arrow steps (coding)' };
  var KIND = { lesson: 'Lesson', teach: 'Review lesson', review: 'Chapter review', boss: 'Chapter test (Lighthouse Challenge)', readiness: 'Readiness check' };
  function esc(s) { return U.esc(String(s == null ? '' : s)); }
  function num(v) { return typeof v === 'number' && v >= 1000 ? v.toLocaleString('en-US') : v; }
  function clean(h) { return String(h || '').replace(/\sid="[^"]*"/g, '').replace(/<button/g, '<span').replace(/<\/button>/g, '</span>'); }
  function sizes(isl) { var c = CONTENT.courses[isl.course || 'voyage'] || {}, z = c.sizes || {}; return { lessonNew: z.lessonNew || 6, lessonReview: z.lessonReview || 4, review: z.review || 12, boss: z.boss || 15 }; }
  function answerOf(pr) {
    if (pr.type === 'shade' || pr.type === 'shadeSet') return 'Color ' + pr.answer + ' of ' + (pr.n || 'the parts');
    if (pr.type === 'multi') return (pr.choices || []).filter(function (c) { return c.ok; }).map(function (c) { return clean(c.html); }).join(' and ') || '—';
    if (pr.type === 'choice') { var c = (pr.choices || []).filter(function (x) { return String(x.value) === String(pr.answer); })[0]; return c ? clean(c.html) : esc(pr.answer); }
    return esc(num(pr.answer));
  }
  function make(isl, keys) {
    var seen = {};
    return keys.map(function (k) {
      var g = isl.generators[k], pr = null;
      if (!g) return null;
      for (var t = 0; t < 30; t++) { try { pr = g(2); } catch (e) { pr = null; break; } var sg = pr.prompt + JSON.stringify(pr.data || pr.answer); if (!seen[sg]) { seen[sg] = 1; break; } }
      return pr;
    }).filter(Boolean);
  }
  function probList(probs, startAt) {
    return '<ol class="msprobs" start="' + (startAt || 1) + '">' + probs.map(function (pr) {
      var h = '<div class="msq">' + clean(pr.prompt) + '</div>';
      if (pr.visual) h += '<div class="msv">' + clean(pr.visual) + '</div>';
      if ((pr.type === 'choice' || pr.type === 'multi') && pr.choices) h += '<div class="msc">' + pr.choices.map(function (c) { return '<span>○ ' + clean(c.html) + '</span>'; }).join('') + '</div>';
      h += '<div class="msa"><b>Answer:</b> ' + answerOf(pr) + (pr.explain ? ' <span class="muted">— ' + esc(pr.explain) + '</span>' : '') + '</div>';
      return '<li>' + h + '</li>';
    }).join('') + '</ol>';
  }
  function stepsText(isl, q) {
    var hb = isl.course === 'harbor', z = sizes(isl), s = [];
    if (hb && q.video && q.video.length) s.push('Watch a short how-to video');
    if (!hb && (isl.factSets || isl.warmup) && q.kind !== 'boss' && q.kind !== 'readiness' && q.kind !== 'teach') s.push('Lantern warm-up (quick facts)');
    if (q.slides) s.push('Keeper\'s lesson (' + q.slides.length + ' short slides, read aloud)');
    if (hb && q.play && q.play.length) s.push('Hands-on activities (' + q.play.length + ')');
    else if (q.practice) s.push('Practice with help (' + q.practice.length + ' problems)');
    if (q.kind === 'lesson' || q.kind === 'teach') s.push('Challenge: ' + (z.lessonNew + (q.review && q.review.length ? z.lessonReview : 0)) + ' problems, ' + (hb ? 'with two tries and help' : 'pass at 85%'));
    else if (q.kind === 'review') s.push('Review: ' + z.review + ' mixed problems, pass at 85%');
    else if (q.kind === 'boss') s.push('Chapter test: ' + z.boss + ' problems, no hints, pass at 90%');
    else if (q.kind === 'readiness') s.push('Readiness check');
    if (q.explain) s.push('Explain it (one "why" question)');
    if (q.kind === 'review' || q.kind === 'boss') s.push('Memory verse');
    return s.join(' → ');
  }
  function lessonPage(isl, q) {
    var z = sizes(isl), h = '<section class="mspage"><h2>' + (q.num ? q.num + '. ' : '') + esc(q.title) + ' <span class="mskind">' + (KIND[q.kind] || q.kind) + (q.lesson ? ' · BJU lesson ' + q.lesson : '') + '</span></h2>';
    h += '<p><b>What your child does:</b> ' + stepsText(isl, q) + '</p>';
    var goals = q.mastered || [];
    if (goals.length) h += '<p><b>Goal:</b> ' + goals.map(esc).join('; ') + '.</p>';
    if (q.objectives && q.objectives.length) h += '<p><b>BJU objectives:</b></p><ul class="msobj">' + q.objectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>';
    if (q.video && q.video.length && window.Video) h += '<p><b>Videos:</b> ' + q.video.map(function (id) { var v = Video.VIDEOS[id]; return esc(v ? v.title : id); }).join(', ') + '</p>';
    if (q.slides && q.slides.length) h += '<p><b>Keeper\'s lesson (what is read aloud):</b></p><ol class="msslides">' + q.slides.map(function (sl) { return '<li>' + esc(sl.say) + '</li>'; }).join('') + '</ol>';
    if (q.play && q.play.length) h += '<p><b>Hands-on activities:</b> ' + q.play.map(function (f) { var sp = null; try { sp = typeof f === 'function' ? f() : f; } catch (e) {} if (typeof sp === 'function') { try { sp = sp(); } catch (e) { sp = null; } }
      var name = sp && ACT[sp.type] ? ACT[sp.type] : 'Hands-on activity'; if (sp && sp.type === 'clock' && sp.hours) name += ' (' + sp.hours.map(function (x) { return x + ':00'; }).join(', ') + ')'; return name; }).join(' · ') + '</p>';
    var n = 1;
    if (q.practice && q.practice.length && !(q.play && q.play.length)) { var pp = make(isl, q.practice); h += '<h3>Practice (with help)</h3>' + probList(pp, n); n += pp.length; }
    var keys = [], label = 'Challenge';
    if (q.kind === 'lesson' || q.kind === 'teach') {
      var nRev = q.review && q.review.length ? z.lessonReview : 0;
      for (var i = 0; i < z.lessonNew + z.lessonReview - nRev; i++) keys.push(q.today[i % q.today.length]);
      for (var j = 0; j < nRev; j++) keys.push(q.review[j % q.review.length]);
      if (nRev) label = nRev === 1 ? 'Challenge (the last one is review from an earlier lesson)' : 'Challenge (the last ' + nRev + ' are review from earlier lessons)';
    } else if (q.kind === 'readiness') {
      (q.covers || []).forEach(function (id) { var lq = isl.quests.filter(function (x) { return x.id === id; })[0]; if (lq && lq.pre) keys = keys.concat(lq.pre); }); label = 'Check questions';
    } else if (q.mix) {
      var cnt = q.kind === 'boss' ? z.boss : z.review, mix = q.mix.slice();
      for (var m = 0; m < cnt; m++) keys.push(mix[m % mix.length]);
      label = q.kind === 'boss' ? 'Chapter test questions' : 'Review questions';
    }
    if (keys.length) { var cp = make(isl, keys); h += '<h3>' + label + '</h3>' + probList(cp, n); }
    if (q.explain) h += '<h3>Explain it</h3><p>' + esc(q.explain.q) + '</p><div class="msa"><b>Answer:</b> ' + esc(q.explain.options[q.explain.answer]) + '</div>';
    if (q.worldview) h += '<p class="msworld"><b>Biblical worldview:</b> ' + esc(q.worldview) + '</p>';
    return h + '</section>';
  }
  function chapterHtml(isl) {
    var hb = isl.course === 'harbor', h = '<section class="mspage mscover"><h1>' + esc(isl.name) + '</h1><p class="msbju">' + esc(isl.bju || '') + '</p>';
    if (isl.keeper) h += '<p><b>Keeper:</b> ' + esc(isl.keeper.name) + (isl.keeper.greetText ? ' — ' + String(isl.keeper.greetText).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '') : '') + '</p>';
    if (isl.verse) h += '<div class="msverse"><b>Memory verse (' + esc(isl.verse.version || 'KJV') + '):</b> "' + esc(isl.verse.text) + '" <b>' + esc(isl.verse.ref) + '</b></div>';
    if (isl.story) {
      h += '<p><b>Bible story:</b> ' + esc(isl.story.title) + ' (' + esc(isl.story.ref) + ')</p><ol class="msslides">' + (isl.story.panels || []).map(function (pn) { return '<li>' + esc(pn.say) + (pn.quote ? ' <i>' + esc(pn.quote) + '</i>' : '') + '</li>'; }).join('') + '</ol>';
      if (isl.story.question) h += '<p>Story question: ' + esc(isl.story.question.prompt) + ' <span class="msa"><b>Answer:</b> ' + esc(isl.story.question.answer) + '</span></p>';
    }
    if (isl.missions && isl.missions.length) h += '<p><b>Hands-on missions (off screen):</b></p><ul class="msobj">' + isl.missions.map(function (m) { return '<li><b>' + esc(m.title) + '</b>' + (m.desc || m.text ? ' — ' + esc(m.desc || m.text) : '') + '</li>'; }).join('') + '</ul>';
    h += '<p><b>Lessons in this chapter:</b></p><ol class="msobj">' + isl.quests.map(function (q) { return '<li>' + esc(q.title) + ' <span class="muted">(' + (KIND[q.kind] || q.kind) + (q.lesson ? ', BJU lesson ' + q.lesson : '') + ')</span></li>'; }).join('') + '</ol>';
    h += '<p class="muted">The game makes new numbers every time it is played, so the problems here are the same kinds and the same level as your child\'s, not the exact ones. Every problem on screen is read aloud' + (hb ? ', and first graders get two tries and help on lessons' : '') + '.</p></section>';
    return h + isl.quests.map(function (q) { return lessonPage(isl, q); }).join('');
  }
  function open(islandId) {
    var isl = CONTENT.islands[islandId]; if (!isl) return;
    var w = window.open('', '_blank');
    if (!w) { U.toast('Please allow pop-ups to open the master sheet.'); return; }
    var css = new URL('css/style.css', location.href).href;
    w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Master sheet: ' + esc(isl.name) + '</title><link rel="stylesheet" href="' + css + '"></head><body class="printsheet mastersheet">' +
      '<div class="noprint" style="text-align:center;margin:14px"><button onclick="window.print()" style="font-size:20px;padding:10px 24px">🖨 Print master sheet</button></div>' + chapterHtml(isl) + '</body></html>');
    w.document.close();
  }
  return { open: open, html: chapterHtml };
})();
