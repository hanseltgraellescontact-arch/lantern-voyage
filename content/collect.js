/* Collections: keep the game a little new as it goes (like Prodigy's pets and Khan Kids' surprise prizes).
   - Sea Creatures: a new creature joins the child's Tide Pool each time a skill becomes "mastered" and each time a
     lighthouse or harbor district is finished. Creatures come in a fixed order, each with one true, simple fact.
   - Treasures: a surprise chest sometimes appears after a passed lesson (about 1 in 4, and never more than 5 lessons apart).
     It holds shells or a treasure for the Treasure Shelf. Never more than one chest a day per child. */
var Collect = (function () {
  var VERSE = { ref: 'Genesis 1:21', text: 'And God created great whales, and every living creature that moveth, which the waters brought forth abundantly…' };
  var CREATURES = [
    { e: '🐠', n: 'Tropical Fish', f: 'Bright tropical fish live in warm water around coral reefs.' },
    { e: '🦀', n: 'Crab', f: 'A crab walks sideways on eight legs and pinches with two claws.' },
    { e: '🐢', n: 'Sea Turtle', f: 'A sea turtle lays her eggs in the sand on the beach.' },
    { e: '🐬', n: 'Dolphin', f: 'A dolphin breathes air through a blowhole on top of its head.' },
    { e: '🐙', n: 'Octopus', f: 'An octopus has eight arms and three hearts.' },
    { e: '🐡', n: 'Pufferfish', f: 'A pufferfish gulps water to puff up big and round.' },
    { e: '🦦', n: 'Sea Otter', f: 'Sea otters float on their backs and sometimes hold paws while they rest.' },
    { e: '🐳', n: 'Blue Whale', f: 'The blue whale is the biggest animal that has ever lived.' },
    { e: '🦑', n: 'Squid', f: 'A squid squirts a cloud of ink to escape.' },
    { e: '🐧', n: 'Penguin', f: 'A penguin is a bird that cannot fly, but it swims very well.' },
    { e: '🦞', n: 'Lobster', f: 'A lobster has ten legs, and its two front legs are big claws.' },
    { e: '🦭', n: 'Seal', f: 'A seal uses its whiskers to feel fish moving in the water.' },
    { e: '🪼', n: 'Jellyfish', f: 'A jellyfish has no bones and no brain.' },
    { e: '🦈', n: 'Shark', f: 'A shark loses teeth all the time, and new ones grow in.' },
    { e: '🦪', n: 'Oyster', f: 'An oyster can make a pearl inside its shell.' },
    { e: '🐋', n: 'Humpback Whale', f: 'Humpback whales sing long songs under the sea.' },
    { e: '🦐', n: 'Cleaner Shrimp', f: 'A cleaner shrimp helps fish by picking tiny bits off their skin.' },
    { e: '🪸', n: 'Coral', f: 'Coral reefs are built by tiny animals, a little at a time.' },
    { e: '🦩', n: 'Flamingo', f: 'A flamingo turns pink from the food it eats.' },
    { e: '🐚', n: 'Hermit Crab', f: 'A hermit crab moves into a bigger shell as it grows.' },
    { e: '🦆', n: 'Duck', f: 'A duck\'s feathers keep the water out, so it stays dry underneath.' },
    { e: '🦅', n: 'Osprey', f: 'An osprey dives into the water feet-first to catch a fish.' },
    { e: '🐟', n: 'Flying Fish', f: 'A flying fish leaps out of the water and glides on its wide fins.' },
    { e: '🐦', n: 'Seagull', f: 'Seagulls follow fishing boats, hoping for a snack.' }
  ];
  var TREASURES = [
    { e: '🧭', n: 'Brass Compass' }, { e: '⚓', n: 'Little Anchor' }, { e: '🔔', n: 'Ship\'s Bell' }, { e: '🗝️', n: 'Old Key' },
    { e: '📜', n: 'Treasure Map' }, { e: '🔭', n: 'Spyglass' }, { e: '💎', n: 'Sea Glass' }, { e: '🪙', n: 'Gold Coin' },
    { e: '🏺', n: 'Clay Jar' }, { e: '🪶', n: 'Parrot Feather' }, { e: '🕯️', n: 'Lantern Candle' }, { e: '⛵', n: 'Toy Sailboat' }
  ];
  function box(p) { p.collect = p.collect || { creatures: [], bySkill: {}, isles: {}, treasures: [], sinceChest: 0, chestDay: '' }; return p.collect; }
  function addCreature(p) {
    var c = box(p); if (c.creatures.length >= CREATURES.length) return null;
    var cr = CREATURES[c.creatures.length]; c.creatures.push(c.creatures.length); return cr;
  }
  /* call after a quest is saved: returns new creatures earned (skills newly mastered, or a lighthouse/district finished) */
  function afterQuest(p, skills, finishedIsle) {
    if (p.preview) return [];
    var c = box(p), got = [];
    Object.keys(skills || {}).forEach(function (sk) {
      if (!c.bySkill[sk] && Store.skillState(p, sk) === 'mastered') { c.bySkill[sk] = 1; var cr = addCreature(p); if (cr) got.push(cr); }
    });
    if (finishedIsle && !c.isles[finishedIsle]) { c.isles[finishedIsle] = 1; var cr2 = addCreature(p); if (cr2) got.push(cr2); }
    return got;
  }
  /* a surprise chest after a passed lesson: random, but never more than 5 passes apart, and at most one a day */
  function maybeChest(p) {
    if (p.preview) return null;
    var c = box(p), today = U.today(); c.sinceChest++;
    if (c.chestDay === today) return null;
    if (!(c.sinceChest >= 5 || Math.random() < 0.25)) return null;
    c.sinceChest = 0; c.chestDay = today;
    var left = TREASURES.length - c.treasures.length;
    if (left > 0 && Math.random() < 0.45) { var t = TREASURES[c.treasures.length]; c.treasures.push(c.treasures.length); return { treasure: t }; }
    var s = U.pick([5, 10, 10, 15, 20]); p.shells += s; return { shells: s };
  }
  /* the chest the child taps open, on the lesson-complete page */
  function chestHtml(ch) {
    return '<div class="chestbox"><button class="chest" id="chest" aria-label="Open the treasure chest">🧰</button><div class="chestprize" id="chestprize" hidden>' +
      (ch.treasure ? '<span class="big">' + ch.treasure.e + '</span><b>' + U.esc(ch.treasure.n) + '</b><span>for your Treasure Shelf!</span>' : '<span class="big">🐚</span><b>+' + ch.shells + ' shells</b>') + '</div>' +
      '<div class="muted" id="chesthint">A surprise chest! Tap it to open.</div></div>';
  }
  function bindChest(root, ch, who) {
    var b = root.querySelector('#chest'); if (!b) return;
    b.onclick = function () {
      b.disabled = true; b.classList.add('opened'); b.textContent = '✨';
      root.querySelector('#chestprize').hidden = false; var h = root.querySelector('#chesthint'); if (h) h.remove();
      Audio2.sfx('fanfare');
      Audio2.speak(ch.treasure ? 'A treasure! A ' + ch.treasure.n + ' for your Treasure Shelf!' : ch.shells + ' shells!', { who: who });
    };
  }
  function creatureHtml(list) {
    return list.map(function (cr) { return '<div class="newcreature pop"><span class="big">' + cr.e + '</span><div><b>A new friend in your Tide Pool: ' + U.esc(cr.n) + '!</b><br>' + U.esc(cr.f) + '</div></div>'; }).join('');
  }
  /* the collection page (from the Logbook) */
  function pageHtml(p) {
    var c = box(p);
    var cr = CREATURES.map(function (x, i) {
      var have = c.creatures.indexOf(i) >= 0;
      return '<div class="ccard' + (have ? '' : ' locked') + '" title="' + (have ? U.esc(x.f) : '') + '"><span class="big">' + (have ? x.e : '❔') + '</span><b>' + (have ? U.esc(x.n) : '???') + '</b>' + (have ? '<small>' + U.esc(x.f) + '</small>' : '') + '</div>';
    }).join('');
    var tr = TREASURES.map(function (x, i) {
      var have = c.treasures.indexOf(i) >= 0;
      return '<div class="ccard tcard' + (have ? '' : ' locked') + '"><span class="big">' + (have ? x.e : '❔') + '</span><b>' + (have ? U.esc(x.n) : '???') + '</b></div>';
    }).join('');
    return '<div class="card" style="margin-bottom:14px"><h2>🌊 Tide Pool · ' + c.creatures.length + ' of ' + CREATURES.length + ' sea creatures</h2>' +
      '<p class="muted">A new creature joins when you master a skill or finish a ' + (p.course === 'harbor' ? 'part of the harbor' : 'lighthouse') + '.</p>' +
      '<p class="worldview">"' + VERSE.text + '" (' + VERSE.ref + ', KJV)</p><div class="cgrid">' + cr + '</div></div>' +
      '<div class="card" style="margin-bottom:14px"><h2>🧰 Treasure Shelf · ' + c.treasures.length + ' of ' + TREASURES.length + '</h2><p class="muted">Surprise chests sometimes appear after a lesson.</p><div class="cgrid">' + tr + '</div></div>';
  }
  return { afterQuest: afterQuest, maybeChest: maybeChest, chestHtml: chestHtml, bindChest: bindChest, creatureHtml: creatureHtml, pageHtml: pageHtml, CREATURES: CREATURES, TREASURES: TREASURES };
})();
