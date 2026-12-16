// node test.js — checks the phrases against the class sheet and that every question can be answered.
const assert = require('assert');
const FR = require('./french.js');
const { byId: A, NOUNS, phrase, check, Q, TOPICS } = FR;
const N = Object.fromEntries(NOUNS.map((n) => [n.sg, n]));

// Examples from the sheet.
assert.equal(phrase(A.nouveau, N.histoire, false).fr, 'une nouvelle histoire');
assert.equal(phrase(A.nouveau, N.ami, false).fr, 'un nouvel ami');
assert.equal(phrase(A.beau, N.homme, false).fr, 'un bel homme');
assert.equal(phrase(A.vieux, N.oiseau, false).fr, 'un vieil oiseau');
assert.equal(phrase(A.nouveau, N.ami, true).fr, 'de nouveaux amis');
assert.equal(phrase(A.beau, N.lycée, true).fr, 'de beaux lycées');
assert.equal(phrase(A.laid, N.oiseau, false).fr, 'un oiseau laid');
assert.equal(phrase(A.vert, N.oiseau, true).fr, 'des oiseaux verts');
assert.equal(phrase(A.vieux, N.homme, false).en, 'an old man');
assert.equal(phrase(A.marron, N.chat, true).fr, 'des chats marron');

// Answer checking.
const q = { lang: 'fr', answers: ['fière'] };
assert.deepEqual(check(q, ' Fière '), { ok: true, accent: false });
assert.deepEqual(check(q, 'fiere'), { ok: false, accent: true }); // accents count in French
assert.deepEqual(check(q, 'fièré'), { ok: false, accent: true });
assert.deepEqual(check({ lang: 'en', answers: ['naïve', 'innocent'] }, 'naive'), { ok: true, accent: false }); // not in English
assert.equal(check({ lang: 'fr', answers: ['châtain'] }, 'chatain').ok, false);
assert.equal(check(q, 'fier').ok, false);
assert.equal(check(q, '').ok, false);
assert.equal(check({ lang: 'en', answers: ['black-haired'] }, 'black haired').ok, true);
assert.equal(check({ lang: 'en', answers: ['small'] }, 'a small').ok, true);

// Every topic, many times: each question has an answer, and the answer passes its own check.
for (const [t] of TOPICS.concat(FR.SHEET, FR.DEVOIR)) for (let i = 0; i < 400; i++) {
  const x = Q[t]();
  assert.ok(x.answers.length && x.answers.every(Boolean), t);
  if (x.choices) assert.ok(x.choices.includes(x.answers[0]), t);
  else if (x.cells) assert.ok(x.cells.every((c) => check({ lang: 'fr', answers: c.answers }, c.answers[0]).ok), t);
  else assert.ok(check(x, x.answers[0]).ok, t);
  assert.ok(x.show && x.why, t);
  assert.ok(A[x.word] || x.word === 'num' || (t === 'gender' && FR.LNOUNS.some((n) => n.w === x.word)) || (t.startsWith('m-') && x.word === t), t + ' has a word');
  assert.ok(x.hint, t + ' has a hint');
  if (x.full) assert.ok(x.en && !x.full.includes('___'), t + ' full sentence + translation');
}

// Trouble-word focus: questions stick to the focus words when the drill allows them.
for (let i = 0; i < 100; i++) assert.equal(FR.question(['forms'], ['fier']).word, 'fier');
assert.equal(FR.question(['bel'], ['fier']).word === 'fier', false); // fier has no bel-form: falls back
assert.ok(FR.ADJ.every((a) => FR.LESSONS.some((l) => l.id === a.lesson)));
// Sentences.
const sent = FR.Q.sent; // smoke-tested in the loop above; exact forms here:
assert.equal(FR.byId.heureux.f[3], 'heureuses');
for (let i = 0; i < 300; i++) {
  const x = sent();
  assert.ok(/^(J'ai (un|une|de|des) |(Le|La|Les|L') ?)/.test(x.answers[0]), x.answers[0]);
  assert.ok(x.answers[0].endsWith('.'), x.answers[0]);
}
assert.ok(check({ lang: 'fr', answers: ["L'homme est heureux."] }, "l’homme est heureux").ok);

// Spaced repetition: new card → 10 min, then good → at least half a day; again → 5 min relearning.
const t0 = Date.now();
let c = FR.review(null, 3, t0);
assert.equal(c.due - t0, 10 * FR.MIN);
c = FR.review(c, 3, t0 + 10 * FR.MIN);
assert.ok(c.state === 'review' && c.due - (t0 + 10 * FR.MIN) >= 0.5 * FR.DAY);
const d = FR.review(c, 1, c.due);
assert.equal(d.state, 'relearning');
assert.equal(d.due - c.due, 5 * FR.MIN);
assert.equal(FR.TOPICS.length, FR.VOCAB.length + FR.GRAMMAR.length);
assert.ok(FR.GRAMMAR.every(([t]) => FR.RULE_OF[t]));

// All forms: four cells, plus the vowel form for beau / nouveau / vieux.
const all = FR.question(['all'], ['vieux']);
assert.deepEqual(all.cells.map((c) => c.answers[0]), ['vieux', 'vieille', 'vieux', 'vieilles', 'vieil']);
assert.equal(FR.question(['all'], ['bleu']).cells.length, 4);

// Practice sheet: the worksheet's own answers come out of the generators.
const seen = (t, re, n = 3000) => { for (let i = 0; i < n; i++) if (re.test(FR.question([t]).answers[0])) return true; return false; };
assert.ok(seen('two', /^Ce sont de \S+ \S+ \S+\.$/)); // de + adjective before + noun + adjective after
assert.ok(seen('two', /^C'est (un|une) \S+ \S+ et \S+\.$/)); // both after, joined by et
assert.ok(seen('fix', /^Ce sont de bons /));
assert.ok(seen('opp', /^longs$/));
for (let i = 0; i < 500; i++) { const x = Q.two(); assert.ok(!/ des [a-zé]+ (jeune|beau|bon|petit|grand|gros|joli|long|mauvais|nouveau|vieux)/.test(x.answers[0]), x.answers[0]); }
assert.equal(check({ lang: 'fr', answers: ["C'est un livre court.", 'correct'] }, 'Correct').ok, true);
assert.equal(FR.question(['fempl'], ['marron']).answers[0], 'marron');

// Cognates and nationalities.
assert.equal(phrase(A.amical, N.ami, true).fr, 'des amis amicaux');
assert.equal(phrase(A.italien, N.voiture, false).fr, 'une voiture italienne');
assert.equal(phrase(A.anglais, N.livre, true).fr, 'des livres anglais');
assert.equal(phrase(A.anglais, N.livre, false).en, 'an English book');
assert.deepEqual(A.coréen.f, ['coréen', 'coréenne', 'coréens', 'coréennes']);
assert.deepEqual(A.russe.f, ['russe', 'russe', 'russes', 'russes']);
assert.ok(seen('opp', /^désagréables$/));

// Quizzes mostly use the class sheet's words, not the cognates / nationalities.
for (const [t] of FR.SHEET.filter(([t]) => t !== 'gender' && !t.startsWith('num'))) {
  let extra = 0;
  for (let i = 0; i < 2000; i++) { const g = A[FR.question([t]).word].group; if (g === 'cog' || g === 'nat') extra++; }
  assert.ok(extra / 2000 < 0.25, t + ': ' + extra / 20 + '% cognates/nationalities');
}

// Noun gender: every l' noun starts with a vowel or h, has a gender, and the tips are right.
for (const n of FR.LNOUNS) assert.ok(/^[aeiouéèêâîôûœh]/i.test(n.w) && 'mf'.includes(n.g), n.w);
assert.equal(new Set(FR.LNOUNS.map((n) => n.w)).size, FR.LNOUNS.length);
assert.match(FR.genderTip(FR.LNOUNS.find((n) => n.w === 'appartement')), /-ment/);
assert.match(FR.genderTip(FR.LNOUNS.find((n) => n.w === 'école')), /une école/);
assert.equal(check({ lang: 'fr', answers: ['une', 'une école'] }, 'une école').ok, true);

// Traps: les cheveux is always masculine plural, brown things are marron, brown hair is châtains.
for (let i = 0; i < 2000; i++) {
  const x = FR.question(['trap']);
  if (/les cheveux ___/.test(x.show)) assert.ok(x.answers.every((a) => FR.ADJ.some((d) => d.f[2] === a)), x.show + ' ' + x.answers);
  if (/(est|sont) ___ \(brown\)/.test(x.show) && !/^[A-Z][a-zé]+ (et [A-Z][a-zé]+ )?(est|sont)/.test(x.show.replace(/^(Le|La|Les|L')/, ''))) assert.equal(x.answers[0], 'marron', x.show);
  if (/cheveux ___ \(brown\)/.test(x.show)) assert.equal(x.answers[0], 'châtains');
}
assert.ok(seen('trap', /^sont$/));
assert.ok(check({ lang: 'fr', answers: ['bruns', 'noirs'] }, 'noirs').ok);

// 3B in the quiz: opposites use 3B pairs, and il est / c'est is a quiz part.
assert.ok(seen('opp', /^(faibles?|méchante?s?|paresseu(x|se|ses)|antipathiques?|tristes?)$/));
assert.ok(FR.SHEET.some(([t]) => t === 'cest'));

// "I already know this": two easy grades put the first review well over a week out.
{ const k = FR.review(FR.review(null, 4, t0), 4, t0); assert.ok(k.state === 'review' && k.due - t0 > 7 * FR.DAY, String((k.due - t0) / FR.DAY)); }

// Leçon 3B: forms from the sheet, professions, and the c'est / il est drill.
assert.deepEqual(FR.byId.génial.f, ['génial', 'géniale', 'géniaux', 'géniales']);
assert.deepEqual(FR.byId.inquiet.f, ['inquiet', 'inquiète', 'inquiets', 'inquiètes']);
assert.deepEqual(FR.byId.fou.f, ['fou', 'folle', 'fous', 'folles']);
assert.deepEqual(FR.byId.favori.f, ['favori', 'favorite', 'favoris', 'favorites']);
assert.deepEqual(FR.byId.pénible.f, ['pénible', 'pénible', 'pénibles', 'pénibles']);
assert.deepEqual(FR.byId["homme d'affaires"].f, ["homme d'affaires", "femme d'affaires", "hommes d'affaires", "femmes d'affaires"]);
assert.deepEqual(FR.byId.médecin.f, ['médecin', 'médecin', 'médecins', 'médecins']);
for (let i = 0; i < 400; i++) {
  const x = Q.cest();
  if (x.answers.length === 1) assert.ok(/^C'est (un|une) /.test(x.answers[0]), x.answers[0]); // with an adjective: only c'est
  if (x.word === 'médecin') assert.ok(!x.answers.some((a) => /\bune /.test(a)), 'médecin stays masculine: ' + x.answers);
}
for (let i = 0; i < 400; i++) assert.notEqual(Q.two().word && FR.byId[Q.two().word].group, 'job'); // jobs never used as adjectives

// Endings guide: each word lands in the pattern its forms actually follow.
const E = (id) => FR.endingOf(A[id]);
for (const [id, fem, pl] of [['heureux', 'eux', 'sx'], ['jaloux', 'x', 'sx'], ['sportif', 'f', 'reg'], ['cruel', 'el', 'reg'], ['gentil', 'il', 'reg'],
  ['italien', 'en', 'reg'], ['bon', 'on', 'reg'], ['fier', 'er', 'reg'], ['inquiet', 'et', 'reg'], ['gros', 's', 'sx'], ['long', 'g', 'reg'],
  ['coiffeur', 'eur', 'reg'], ['beau', 'eau', 'eau'], ['petit', 'reg', 'reg'], ['jeune', 'same', 'reg'], ['marron', 'inv', 'inv'], ['châtain', 'inv', 'reg'],
  ['vieux', 'irr', 'sx'], ['doux', 'irr', 'sx'], ['fou', 'irr', 'reg'], ['génial', 'reg', 'al'], ['anglais', 'reg', 'sx'], ['ingénieur', 'reg', 'reg']]) {
  assert.deepEqual(E(id), { fem, pl }, id);
}

// Sync: two devices' saves merge, nothing either one did is lost.
{
  const phone = { t: 5, cards: { beau: { last: 10, due: 99 }, grand: { last: 3 } }, words: { beau: { n: 4, r: 3, s: 1 } }, topics: { fix: { n: 2, r: 1 } }, days: { '2026-12-01': 7 } };
  const laptop = { t: 9, cards: { grand: { last: 8 }, petit: { last: 1 } }, words: { beau: { n: 2, r: 2, s: 2 } }, topics: { fix: { n: 5, r: 5 } }, days: { '2026-12-01': 3, '2026-11-30': 4 } };
  const m = FR.mergeP(phone, laptop);
  assert.deepEqual(Object.keys(m.cards).sort(), ['beau', 'grand', 'petit']);
  assert.equal(m.cards.grand.last, 8); assert.equal(m.words.beau.n, 4); assert.equal(m.topics.fix.n, 5);
  assert.equal(m.days['2026-12-01'], 7); assert.equal(m.days['2026-11-30'], 4); assert.equal(m.t, 9);
  assert(FR.sameP(m, FR.mergeP(laptop, phone))); assert(!FR.sameP(m, phone)); assert(FR.sameP(FR.mergeP(phone, null), phone));
}

// Leçon 3B1 numbers: every example on the class sheet, spelled the way the teacher does.
{
  const want = { 61: 'soixante et un', 71: 'soixante et onze', 80: 'quatre-vingts', 81: 'quatre-vingt-un', 91: 'quatre-vingt-onze', 100: 'cent', 102: 'cent deux',
    124: 'cent vingt-quatre', 82: 'quatre-vingt-deux', 300: 'trois cents', 303: 'trois cent trois', 1381: 'mille trois cent quatre-vingt-un', 1300: 'mille trois cents',
    3480: 'trois mille quatre cent quatre-vingts', 80000: 'quatre-vingt mille', 1000081: 'un million quatre-vingt-un',
    3200375: 'trois millions deux cent mille trois cent soixante-quinze', 1244301: 'un million deux cent quarante-quatre mille trois cent un',
    2020: 'deux mille vingt', 500080: 'cinq cent mille quatre-vingts', 16620500: 'seize millions six cent vingt mille cinq cents' };
  for (const [n, w] of Object.entries(want)) assert.equal(FR.frNum(+n), w, n);
  assert.equal(FR.numNoun(1e6, 'étudiants'), "un million d'étudiants");
  assert.equal(FR.numNoun(2e6, 'journalistes'), 'deux millions de journalistes');
  assert.equal(FR.numNoun(2000006, 'étudiants'), 'deux millions six étudiants');
  assert.equal(FR.numNoun(16200003, 'animaux'), 'seize millions deux cent mille trois animaux');
  assert.ok(check({ lang: 'num', answers: ['1381'] }, '1,381').ok && !check({ lang: 'num', answers: ['1381'] }, '1380').ok);
  assert.ok(!check({ lang: 'fr', answers: ['vingt-deux'] }, 'vingt deux').ok, 'hyphens count');
}

console.log('ok');

// a word reset on one device beats older copies when merging
{
  const { mergeP } = require('./french.js');
  const old = { t: 5, cards: { grand: { last: 5 }, petit: { last: 20 } }, words: { grand: { n: 9 } }, topics: { sent: { n: 3 } } };
  const fresh = { t: 10, wordsReset: 10, cards: {}, words: {}, topics: {} };
  for (const m of [mergeP(old, fresh), mergeP(fresh, old)]) {
    assert(!m.cards.grand && m.cards.petit && !m.words.grand && m.topics.sent.n === 3 && m.wordsReset === 10, 'reset merge');
  }
}

// Numbers page: every mode and range gives an answerable question within range.
for (const mode of ['fr', 'digits', 'op', 'mix']) for (const max of [100, 1000, 1e6, 1e8]) for (const tricky of [true, false]) for (let i = 0; i < 300; i++) {
  const x = FR.numq(mode, max, tricky);
  assert.ok(x.answers[0] && check(x, x.answers[0]).ok && x.why && x.hint, mode + max);
  if (x.lang === 'num') assert.ok(+x.answers[0] <= max, 'in range');
  assert.ok(!x.answers[0].includes('NaN') && !/undefined/.test(x.answers[0]), x.answers[0]);
}
for (let i = 0; i < 2000; i++) { const n = FR.anyNumber(100, true); assert.ok(n >= 0 && n <= 100 && Number.isInteger(n), n); }
console.log('numbers ok');

// The user's class mistakes: every wrong version fails its own check, every right one passes, spacing before ? and commas don't matter.
for (const a of FR.AREAS) for (const [wrong, right] of a.items) {
  const q = { lang: 'fr', answers: right.split('|') };
  assert.ok(right.split('|').every((r) => check(q, r).ok), right);
  assert.equal(check(q, wrong).ok, false, a.id + ': ' + wrong);
}
assert.ok(check({ lang: 'fr', answers: ['Si, je parle français.'] }, 'si je parle français').ok);
assert.ok(check({ lang: 'fr', answers: ["Qu'aimes-tu ?"] }, "qu’aimes-tu?").ok);
console.log('mistakes ok');

// Mid-year: a lesson for each of the 16 sections, in class order; every vocab word checks against itself both ways, ids unique.
assert.deepEqual(FR.SECTIONS.map((x) => x.id), ['1A', '1A.2', '1B', '1B.1', '1B.2', '2A', '2A.1', '2A.2', 'IMP', '2B', '2B.1', '2B.2', '3A', '3A.1', '3B', '3B1', '3B2']);
for (const x of FR.SECTIONS) { assert.ok(x.points.length && x.remember, x.id); for (const a of x.areas) assert.ok(FR.AREAS.some((y) => y.id === a), a); for (const d of x.drills) assert.ok(FR.Q[d], d); }
assert.equal(new Set(FR.WORDS.map((w) => w.id)).size, FR.WORDS.length);
for (const w of FR.WORDS) {
  assert.ok(FR.SECTIONS.some((x) => x.id === w.sec), w.fr);
  assert.ok(check({ lang: 'en', answers: w.en }, w.en[0]).ok && check({ lang: 'fr', answers: [w.fr] }, w.fr).ok, w.fr);
  assert.ok(!/’/.test(w.fr), w.fr);
}
assert.ok(!FR.WORDS.some((w) => w.fr === 'avocat' || w.fr === 'un avocat'), 'jobs stay in ADJ');
// A removed word syncs, and putting it back on another device later wins.
assert.equal(FR.mergeP({ hidden: { 'v:x': { on: 1, t: 1 } } }, { hidden: { 'v:x': { on: 0, t: 2 } } }).hidden['v:x'].on, 0);
assert.ok(!FR.sameP({ hidden: { 'v:x': { on: 1, t: 1 } } }, {}));
for (const g of FR.PHRASES) assert.strictEqual(g.words.length, g.want.length, g.title + ' missing ' + g.want.filter((f) => !g.words.some((w) => w.fr === f)));
console.log('mid-year ok', FR.WORDS.length, 'words');

// Class papers (worksheets.js): unique ids, known lessons, only the tags the viewer keeps.
{
  global.window = global.window || {};
  require('./worksheets.js');
  const WS = global.window.WS, units = new Set(FR.SECTIONS.map((x) => x.id).concat(['other']));
  assert.ok(WS.length >= 30 && WS.every((w) => w.kind === 'handout' && !/class="tc"/.test(w.html)), 'handouts only, no teacher marks');
  assert.strictEqual(new Set(WS.map((w) => w.id)).size, WS.length, 'paper ids unique');
  for (const w of WS) {
    assert.ok(units.has(w.unit), w.id + ' unit ' + w.unit);
    for (const [, t] of w.html.matchAll(/<\/?([a-z0-9]+)/gi)) assert.ok(/^(h3|h4|p|br|ol|ul|li|table|thead|tbody|tr|th|td|b|i|u|s|sup|div|span)$/i.test(t), w.id + ' tag ' + t);
  }
  console.log('papers ok', WS.length);
}

// Compare French examples with the typed handouts, including optional forms
// (bien, mal) and lines interrupted by the teacher's English glosses.
{
  const html = require('fs').readFileSync(require.resolve('./index.html'),'utf8');
  const slice = (a,b) => html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
  const code = slice('const handoutGlosses =','// Words the user removed') + slice('const flat =','// fr: show French') +
    slice('const GNAME =','const gEl =') + slice('function articleSlip','function wordQ') + slice('function collectTerms()', '/* ---------- Learn a few');
  const ctx = {...FR, window: { FR }};
  require('vm').runInNewContext(code + '\nthis.cards = classCards; this.examples = classExamples; this.rows = quizletRows(classCards);',ctx);
  const cards = new Map(ctx.cards.map(w=>[w.fr,w]));
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/œ/g,'oe').replace(/[^a-z0-9]/g,'');
  const sheets = new Map(global.window.WS.map(w=>{
    const line = w.html.replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ');
    const plain = line.replace(/\([^()]*\)/g,'');
    // The 3B1 sheet abbreviates 91 after 90 as “-vingt-onze”.
    const expanded = line.replace(/(quatre)-vingt-dix,\s*(-vingt-onze)/i,'$1-vingt-dix, $1$2');
    return [w.id,[line,plain,expanded,line.replace(/bien,\s*mal/gi,'mal')].map(normalize)];
  }));
  const preps = require('vm').runInNewContext(slice('const learnIndex =','const prepIndex =') + 'prepCards',ctx);
  assert.strictEqual(preps.length,19);
  assert.strictEqual(preps[0].fr,'par');
  assert.strictEqual(new Set(preps.map(w=>w.en[0])).size,19);
  for (const w of preps) {
    assert.ok(sheets.get('13').some(s=>s.includes(normalize(w.fr))),w.fr);
    assert.ok(w.prepExample.fr.includes('[' + w.fr + ']') && w.prepExample.en,w.fr);
    if (w.fr !== 'en') assert.strictEqual(w.id,cards.get(w.fr).id);
  }
  for (const [term,example] of ctx.examples) {
    assert.ok(cards.has(term),term);
    const source = sheets.get(example.id);
    assert.ok(source && example.en,term);
    for (const snippet of example.fr.split(/ · | → | \/ /)) {
      assert.ok(source.some(s => s.includes(normalize(snippet))),example.id + ' missing ' + snippet);
    }
  }
  // Vocab and the class export teach patterns. The dedicated Numbers drill
  // still handles arbitrary values, including those omitted from this deck.
  const patterns = [60,70,80,90,100,1000,1000000];
  const numbers = ctx.cards.filter(w=>w.kind==='number');
  assert.deepStrictEqual(Array.from(numbers,w=>+w.en[0]),patterns);
  const exported = new Map(ctx.rows.trim().split('\n').map(row=>row.split('\t')));
  // The lesson filter, Learn and the export reuse the existing ID and answer.
  ctx.SEC = Object.fromEntries(FR.SECTIONS.map(s=>[s.id,s]));
  ctx.isHidden = () => false;
  require('vm').runInNewContext(slice('function matchesTerm(', 'function pausedRound('),ctx);
  // Check lesson coverage from the notes, independently of the list of cards.
  const targets = {
    '1A':['Bonjour','Comment allez-vous?','enchanté','ici','là','là-bas'],
    '1A.2':['la télévision', "l'objet",'soixante'],
    '1B':['le bureau','la personne',"l'étudiant","l'ami","l'acteur",'le chanteur',"l'animal"],
    '1B.1':['être','la chose','le problème'],
    '1B.2':'agréable amical amusant désagréable égoïste élégant impatient impoli indépendant intelligent intéressant occupé optimiste patient pessimiste poli réservé sincère sympathique sympa allemand anglais chinois coréen cubain espagnol indien italien irlandais japonais martiniquais mexicain polonais portugais québécois russe'.split(' '),
    '2A':['la note','le devoir','le cours','la cantine','facile','difficile','utile','inutile','beaucoup','beaucoup de','le bac','la seconde','la première','la terminale'],
    '2A.1':['aimer mieux',...'parler adorer aimer arriver chercher commencer dessiner détester donner étudier habiter manger oublier partager penser regarder rencontrer retrouver travailler voyager'.split(' ')],
    '2A.2':['oui','non','mais non','bien sûr','peut-être','moi non plus','toi non plus','pas du tout','comment','pourquoi','quand','où','qui'],
    '2B':['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche','le matin','midi',"l'après-midi",'le soir','la soirée','la matinée','le lendemain','le mois','la semaine'],
    '2B.1':['avoir besoin de','avoir peur de','avoir envie de','avoir honte de','avoir chaud','avoir froid','avoir sommeil','avoir faim','avoir soif','avoir raison','avoir tort','avoir de la chance','bien','bon','mal','mauvais'],
    '2B.2':["l'heure",'minuit','pile','presque','vers','tard','tôt','en retard','en avance'],
    '3A':['la famille','la femme','la fille','le grand-parent','les grands-parents','le petit-enfant','unique','le beau-frère','la demi-sœur','le voisin','célibataire','veuf','aîné','cadet'],
    '3A.1':'bleu blond brun châtain court jeune joli laid marron noir petit raide vert roux beau nouveau bon mauvais fier gros heureux malheureux curieux nerveux intellectuel long naïf vieux grand'.split(' '),
    // Sheet 18 including the easily overlooked extras under lines 4, 6, 7, 8 and 11.
    '3B':[...'gentil cruel génial sportif actif doux pénible modeste faible antipathique rapide drôle triste courageux ennuyeux jaloux paresseux inquiet secret fou favori méchant fort prêt fatigué'.split(' '),
      "l'architecte",'le dentiste',"l'artiste",'le journaliste',"l'athlète","l'avocat",'le musicien','le coiffeur',"l'ingénieur",'le travailleur',"l'homme d'affaires","la femme d'affaires",'le médecin','travailleur'],
    '3B1':['plus','moins','fois','divisé par','font','soixante','soixante-dix','quatre-vingts','quatre-vingt-dix','cent','mille','un million'],
    '3B2':Array.from(preps,w=>w.fr).filter(fr=>fr!=='en')
  };
  for (const [lesson,terms] of Object.entries(targets)) {
    const list = new Set(ctx.deckPool(lesson).map(w=>w.fr));
    for (const term of terms) assert.ok(list.has(term),lesson+' missing '+term);
  }
  const lazy = cards.get('paresseux');
  assert.equal(lazy.id,'paresseux');
  assert.equal(ctx.examples.get(lazy.fr).id,'18');
  assert.equal(exported.get(lazy.fr),'lazy');
  require('vm').runInNewContext(slice('function editDist(', 'const closest ='),ctx);
  assert.ok(ctx.similarTerm(lazy,'parasseux'));
  assert.ok(!check(ctx.cardQuestion(lazy,false,false),'parasseux').ok);
  for (const query of ['lazy','paresseux','paresseuse','paresseuses'])
    assert.deepEqual(Array.from(ctx.deckPool('all',query),w=>w.id),[lazy.id]);
  const verbs = ctx.deckPool('verbs','');
  assert.equal(verbs.length,29);
  for (const w of verbs) {
    const pattern = ctx.verbExample(w);
    assert.ok(pattern && exported.get(w.fr).includes(pattern),w.fr);
    assert.doesNotMatch(pattern,/\[|\]/);
    for (const reverse of [true,false]) for (const flip of [true,false]) {
      const q = ctx.cardQuestion(w,reverse,flip);
      assert.equal(q.termId,w.id);
      assert.ok(!q.ask.includes(pattern) && !q.show.includes(pattern));
      assert.ok(q.why.includes(pattern));
      assert.ok(check(q,reverse ? w.en[0] : w.fr).ok);
    }
  }
  assert.match(exported.get('demander'),/demander un crayon à Paul/);
  assert.match(exported.get('oublier'),/oublier de parler/);
  assert.ok(ctx.deckPool('verbs','parler a').some(w=>w.fr==='parler'));
  ctx.isHidden = id => id === 'v:demander';
  assert.ok(!ctx.deckPool('verbs','').some(w=>w.fr==='demander'));
  // Worksheet instructions are prompts, not vocabulary targets.
  for (const term of ['corrigez','utilisez','écrivez','complétez','traduction']) {
    assert.ok(!cards.has(term) && !exported.has(term),term);
  }
  assert.ok(!ctx.cards.some(w => w.topic === 'Test directions'));
  // Test articles in context and teach contractions as grammar.
  for (const term of ['au','aux','du','des','le','la',"l'",'les','une'])
    assert.ok(!cards.has(term) && !exported.has(term),term);
  for (const term of ['le livre','la chaise','le cours','dernier'])
    assert.ok(cards.has(term) && exported.has(term),term);
  // Learn, Flashcards and the export share one card per verb.
  for (const verb of ['être','avoir','parler','manger','partager','voyager','commencer','penser','oublier','aimer']) {
    const word = FR.WORDS.find(w=>w.fr===verb);
    assert.equal(cards.get(verb).id,word.id);
    assert.ok(exported.has(verb));
  }
  for (const form of [
    'je suis','tu es','il est','elle est','on est','nous sommes','vous êtes','ils sont','elles sont',
    "j'ai",'tu as','il a','elle a','on a','nous avons','vous avez','ils ont','elles ont',
    'je parle','tu parles','il parle','nous parlons','vous parlez','ils parlent',
    'nous mangeons','nous partageons','nous voyageons','nous commençons',
    'mange','parlons','voyagez','sois','soyons','soyez','aie','ayons','ayez','ne mange pas',
    'penser que','oublier de',"J'ai faim.","J'ai froid."
  ]) assert.ok(!cards.has(form) && !exported.has(form),form);
  assert.ok(ctx.examples.get('parler').fr.includes('[parler]'));
  for (const w of ctx.cards.filter(w=>w.sec==='2A.1'))
    assert.doesNotMatch(ctx.examples.get(w.fr)?.fr || '',/parl\[ons\]|parl\[ez\]/);
  for (const fr of ['avoir faim','avoir froid','aimer mieux']) assert.ok(cards.has(fr));
  for (const n of patterns) {
    const fr = FR.frNum(n), w = cards.get(fr);
    assert.equal(w.id,'count:'+n);
    // A reversed prompt has separate scores, but Remove word targets the same term.
    assert.equal(ctx.cardQuestion(w,true,true).termId,w.id);
    assert.equal(ctx.cardQuestion(w,false,false).termId,w.id);
    assert.equal(w.sec,n<=60?'1A.2':'3B1');
    assert.ok(ctx.examples.has(fr),fr);
    assert.equal(exported.get(fr),String(n));
    assert.ok(check(ctx.cardQuestion(w,false,false),fr).ok);
    assert.ok(check(ctx.cardQuestion(w,true,false),String(n)).ok);
  }
  assert.ok(!exported.has(FR.frNum(48)));
  assert.equal(FR.frNum(48),'quarante-huit');
  assert.ok(!check(ctx.cardQuestion(cards.get('quatre-vingts'),false,false),'quatre-vingt').ok);
  // An example belongs in the guide, not in Learn, Flashcards or the export.
  for (const term of [
    "un ordinateur portable", "le téléphone portable", "la belle-fille", "le fils unique", "préféré", "Bonne année!", "ce mois-ci",
    "les États-Unis", "l'Angleterre", "l'Allemagne", "l'Italie", "la Suisse", "le Mexique", "le Japon", "le Canada", "le Québec", "le Sénégal",
    "la justice", "les criminels", "les structures", "les bâtiments", "les investissements", "la guitare", "les infos", "le sport", "la chanson", "un hôpital", "une entreprise", "une avocate", "une ingénieure", "la coiffeuse", "la musicienne", "une travailleuse",
    "un appartement", "bel", "nouvel", "vieil",
    "il y a", "Il y a combien de...?", "Qu'est-ce que c'est?", "Qui est-ce?", "Il n'y a pas de", "combien de", "vingt et un", "vingt-deux", "dix-sept",
    "une amie", "une étudiante", "une enseignante", "une actrice", "la chanteuse", "la copine",
    "c'est", "ce sont", "je", "tu", "vous", "il", "on", "ils",
    "parce qu'il",
    "est-ce que", "qu'est-ce que", "y a-t-il", "ne ... pas", "n'est-ce pas?", "Puis-je...?", "si", "Puis-je aller aux toilettes ?", "Puis-je parler anglais ?",
    "que", "quoi", "quel", "quelle", "quels", "quelles", "ce", "cet", "cette", "ces", "Quel jour sommes-nous?", "le lundi", "ce soir", "ce matin", "cette année", "le premier jour", "la semaine prochaine", "le dernier cours", "le mois prochain",
    "avoir 15 ans", "Quel âge as-tu?", "De quoi as-tu besoin ?", "À qui parles-tu ?", "avoir de bonnes notes", "avoir de mauvaises notes",
    "Quelle heure est-il?", "À quelle heure?", "du matin", "de l'après-midi", "du soir", "et quart", "et demie", "moins le quart", "Il est midi.", "Il est minuit.", "trois heures et demie", "six heures moins le quart", "seize heures quarante-deux",
    "mon", "ma", "mes", "ton", "ta", "tes", "son", "sa", "ses", "notre", "nos", "votre", "vos", "leur", "leurs", "la cousine", "la voisine", "la chatte", "la chienne",
    "soixante et onze", "quatre-vingt-un", "quatre-vingt-onze", "cent un", "trois cents", "trois cent trois",
    "en", "moi", "toi", "lui", "elle", "nous", "eux", "elles", "chez moi", "en face d'eux", "à gauche de toi", "sans lui", "pour elle", "après nous", "à côté de vous", "loin d'elles",
    "poser une question", "passer un examen", "préparer un examen",
  ]) {
    assert.ok(!cards.has(term) && !exported.has(term),term);
  }
  for (const term of ['dernier','le cours','premier','le jour','la semaine','prochain','le mois',"poser","la question","passer","préparer","l'examen"])
    assert.ok(cards.has(term) && exported.has(term),term);
  for (const phrase of ['poser une question','passer un examen','préparer un examen'])
    assert.equal(cards.get(phrase.split(' ')[0]).id,FR.WORDS.find(w=>w.fr===phrase).id);
  assert.ok(html.includes('Which one? Match quel to the noun'));
  assert.ok(html.includes('le [dernier] cours'));
  assert.ok(html.includes('seize heures quarante-deux'));

  const first = ctx.cards.filter(w=>w.sec==='1A');
  assert.equal(first.length,41);
  for (const w of first) {
    assert.equal(ctx.examples.get(w.fr)?.id,'IMG_3824',w.fr);
    assert.ok(sheets.get('IMG_3824').some(s => s.includes(normalize(w.fr))),w.fr);
  }
  assert.ok(!cards.has('te'));
  assert.ok(ctx.examples.get('Je te présente').fr.includes('Je [vous] présente'));
  assert.equal(new Set(ctx.cards.map(w=>w.id)).size,ctx.cards.length);
  // Canonical headwords stay consistent across Learn, Flashcards and export.
  for (const word of ctx.cards.filter(w=>w.kind==='noun')) {
    if (/^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|midi|minuit)$/.test(word.fr)) continue;
    assert.match(word.fr,/^(le |la |les |l')/);
    assert.ok(exported.has(word.fr));
    const q = ctx.cardQuestion(word,false,false);
    assert.deepEqual(Array.from(q.answers),[word.fr]);
    assert.ok(check(q,word.fr).ok,word.fr);
    assert.ok(ctx.cardQuestion(word,true,false).show===word.fr);
  }
  for (const [name,gender] of [['la question','f.'],["l'horloge",'f.'],["l'université",'f.'],["l'année",'f.'],["l'heure",'f.'],["l'histoire",'f.'],["l'épouse",'f.'],["l'oiseau",'m.'],["l'homme",'m.'],['les mathématiques','f. pl.']]) {
    const q=ctx.cardQuestion(cards.get(name),false,false);
    assert.equal(q.g,gender,name);
  }
  const question=ctx.cardQuestion(cards.get('la question'),false,false);
  assert.equal(question.termId,'v:une question');
  assert.ok(!check(question,'une question').ok);
  assert.equal(question.slip('une question')[0],'Use the definite article');
  assert.ok(check(ctx.cardQuestion(cards.get("l'école"),false,false),'l’école').ok);
  assert.ok(cards.has('un million') && !cards.has('le million'));
  // A shared prompt must accept the same responses in either order.
  const prompts = new Map();
  for (const word of ctx.cards) {
    const q = ctx.cardQuestion(word,false,false);
    const key = q.show + ' / ' + q.ask;
    assert.doesNotMatch(key,/[(]|two words|three words|six words|starts with|same spelling/i);
    if (prompts.has(key)) assert.deepStrictEqual(new Set(q.answers),prompts.get(key),key);
    prompts.set(key,new Set(q.answers));
    const reverse = ctx.cardQuestion(word,true,false);
    assert.ok(check(reverse,q.show).ok,word.fr);
  }
  assert.doesNotMatch(ctx.rows,/[(]|two words|three words|six words|starts with|same spelling/i);
  const accepts = (term,answer) => check(ctx.cardQuestion(cards.get(term),false,false),answer).ok;
  assert.ok(accepts('De rien',"Il n'y a pas de quoi"));
  assert.ok(accepts('Comment ça va?','Ça va?'));
  assert.ok(accepts("S'il te plaît","S'il te plait"));
  assert.ok(accepts('enchanté','enchantée'));
  assert.ok(!accepts('Comment allez-vous?','Comment vas-tu?'));
  assert.ok(!accepts('dernier','le dernier cours'));
  // The answer key must also accept the language used on the class papers.
  const glosses = {
    'être':['to be'], 'avoir':['to have'], 'le cours':['class','course'],
    'le stylisme':['fashion'], regarder:['to look'], rencontrer:['to meet with'],
    retrouver:['to find again'], parler:['to speak','to talk'],
    passer:['to take'], poser:['to ask'], préparer:['to prepare']
  };
  for (const [fr,answers] of Object.entries(glosses)) {
    const q = ctx.cardQuestion(cards.get(fr),true,false);
    for (const answer of answers) assert.ok(check(q,answer).ok,fr+' = '+answer);
  }
  console.log('class examples ok',ctx.examples.size,'linked terms');
}

// Run the inline Learn scheduler with a small deck, without a DOM or browser storage.
{
  const html = require('fs').readFileSync(require.resolve('./index.html'), 'utf8');
  const code = html.slice(html.indexOf('function pausedRound('), html.indexOf('function learnOptions('));
  const context = {
    P: { cards: {}, words: {} }, shuffle: xs => xs.slice(), review: FR.review, DAY: FR.DAY, save: () => {},
    MIN: FR.MIN, cardTranslation: w => w.en[0],
    learnId: (w,c) => (c.reverse ? 'read:' : '') + w.id,
    cardId: (w,reverse) => (reverse ? 'read:' : '') + w.id, wstate: () => 'new', record: () => {}
  };
  require('vm').runInNewContext(code, context);
  const { learnPlan, newLearnRound, learnAdvance, learnScore } = context;
  const config = {focus:'mix'}, pool = FR.WORDS.slice(0,20);
  const first = learnPlan(config,pool).batch;
  assert.equal(first.length,5);
  const s = newLearnRound(config,first);
  context.finishLearnIntro(s,config);
  // Missing a match leads to writing, without another matching loop.
  learnAdvance(s,false);
  assert.equal(s.queue.indexOf(0),4);
  assert.ok(!s.items[0].match);
  for (let i=1; i<5; i++) learnAdvance(s,true);
  const attempts = [];
  while (s.queue.length) {
    const i = s.queue[0];
    assert.ok(!s.items[i].match);
    attempts.push(i);
    assert.ok(attempts.length <= 6);
    learnScore(s,config,first[i],{},attempts.length !== 1);
  }
  assert.deepEqual(attempts,[0,1,2,3,0,4]);
  assert.equal(context.P.cards[first[0].id].g,1,'the later review stays scheduled');
  assert.equal(context.P.cards[first[0].id].reps,1);
  const greetings = learnPlan(config,pool).batch;
  assert.equal(greetings.length,5);
  assert.equal(new Set(greetings.map(w=>w.en[0])).size,5,'avoid identical English prompts');
  assert.equal(learnPlan(config,pool).batch[0].id,pool[5].id);
  const before = context.P.cards[first[0].id];
  const early = newLearnRound(config,first.slice(0,1));
  learnScore(early,config,first[0],{},true);
  assert.equal(context.P.cards[first[0].id],before,'early practice cannot postpone a due review');
  const later = Date.now() + 11 * 60000;
  const mixed = learnPlan(config,pool,later);
  assert.equal(mixed.due,5);
  assert.equal(mixed.batch.filter(w=>first.includes(w)).length,2);
  assert.equal(learnPlan({...config,reverse:true},pool,later).due,0);
  const single = newLearnRound(config,first.slice(0,1));
  assert.equal(single.intro.length,0,'reviews start with unaided recall');
  learnScore(single,config,first[0],{},false);
  assert.ok(single.items[0].deferred);
  assert.equal(single.queue.length,0,'a lone miss waits for a later round');
  assert.equal(learnPlan(config,[first[0]]).batch.length,0);
  assert.equal(learnPlan(config,[first[0]],Date.now()+11*60000).batch.length,1);

  const tail = newLearnRound(config,first);
  for (let i=0; i<4; i++) learnAdvance(tail,true);
  learnAdvance(tail,false);
  assert.equal(tail.queue.length,0,'no completed words as fillers');
  assert.ok(tail.items[4].deferred);
  const hard = newLearnRound(config,first);
  for (let count=0; hard.queue.length; count++) {
    assert.ok(count < 10,'even an all-miss review must end');
    const id = hard.queue[0];
    learnAdvance(hard,false);
    assert.ok(!hard.queue.includes(id) || hard.queue.indexOf(id)>=2);
  }
  assert.ok(hard.items.every(i => i.deferred));

  // A guided pass teaches even previously reviewed terms and advances without resetting them.
  const guided = {scope:'all',focus:'guided',query:'',reverse:false};
  const data = new Map(), beforeGuided = JSON.stringify(context.P.cards);
  context.store = {get:key=>data.get(key),set:(key,val)=>data.set(key,val)};
  context.learnKey = c=>JSON.stringify(c);
  const intro = newLearnRound(guided,learnPlan(guided,pool).batch);
  assert.equal(intro.intro.length,5);
  context.guidedSeen(guided,intro.items);
  assert.ok(learnPlan(guided,pool).batch.every(w=>!first.includes(w)));
  assert.equal(learnPlan(guided,first).batch.length,0);
  assert.equal(learnPlan({...guided,scope:'1A'},first).batch.length,5);
  assert.equal(JSON.stringify(context.P.cards),beforeGuided);

  // Older saves may still have completed words in the queue.
  context.learnKey = ()=>'test';
  context.deckPool = ()=>first;
  context.store = {get:()=>({items:first.map((w,i)=>({id:w.id,tried:true,left:[0,0,1,2,0][i]})),
    queue:[0,1,2,3],intro:[],at:0,reset:0})};
  const restored = context.pausedRound(config);
  assert.deepEqual([...restored.queue],[3]);
  learnAdvance(restored,true);
  assert.equal(restored.queue.length,0);

  const similar = pool.slice(5,10);
  context.deckPool = ()=>similar;
  context.store = {get:()=>({items:similar.map(w=>({id:w.id,match:true,left:1})),
    queue:[2,1,0,4,3],intro:[0,1,2,3,4],at:1,reset:0})};
  const resumed = context.pausedRound(config);
  assert.deepEqual([...resumed.queue],[0,1]);
  assert.equal(resumed.at,1);
  assert.deepEqual([...resumed.items.map(i=>i.id)],[pool[5].id,pool[9].id]);

  // Remove a word in the middle of a round, including any scheduled retry.
  const prior = newLearnRound({focus:'all'},first);
  prior.at = 2;
  prior.queue = [3,1,4,2,0];
  prior.items[3].errors = 1;
  prior.items[3].retry = true;
  const filtered = context.filterLearnRound(prior,id=>id!==first[2].id);
  assert.deepEqual(Array.from(filtered.queue),[2,1,3,0]);
  assert.equal(filtered.items[filtered.queue[0]].id,first[3].id);
  assert.equal(filtered.items[filtered.queue[0]].errors,1);
  assert.equal(filtered.items[filtered.intro[filtered.at]].id,first[3].id);
  assert.deepEqual(Array.from(prior.queue),[3,1,4,2,0]);
  const noRetry = context.filterLearnRound(filtered,id=>id!==first[3].id);
  assert.deepEqual(Array.from(noRetry.queue),[1,2,0]);
  assert.equal(context.filterLearnRound(prior,()=>false).queue.length,0);
  context.store = {get:()=>prior};
  context.deckPool = ()=>first.filter((_,i)=>i!==0 && i!==2);
  const trimmed = context.pausedRound(config);
  assert.equal(trimmed.at,1);
  assert.equal(trimmed.items[trimmed.intro[trimmed.at]].id,first[3].id);
  context.deckPool = ()=>[];
  assert.equal(context.pausedRound(config),null);

  // Self-ratings never earn a quiz point, overwrite a miss or return as a filler.
  const easy = greetings, now = Date.now();
  const partial = newLearnRound(config,easy);
  partial.items.slice(1).forEach(i => { i.known = true; });
  const missed = context.P.words[easy[2].id] = {n:1,r:0,s:0,e:0};
  context.finishLearnIntro(partial,config,now);
  assert.deepEqual([...partial.queue],[0]);
  assert.equal(partial.items[0].match,false,'skip the matching step for a lone word');
  learnAdvance(partial,false);
  assert.ok(partial.items[0].deferred);
  assert.equal(partial.queue.length,0);
  assert.equal(context.P.words[easy[1].id].e,1);
  assert.equal(context.P.words[easy[1].id].n,0);
  assert.equal(context.P.words[easy[2].id],missed);
  assert.equal(missed.e,0);
  assert.equal(learnPlan(config,easy,now).batch.length,1);
  assert.equal(learnPlan(config,easy,now+FR.DAY).due,4);
  assert.equal(learnPlan({...config,reverse:true},easy,now).batch.length,5);
  const allKnown = newLearnRound(config,easy.slice(0,1));
  allKnown.items[0].known = true;
  context.finishLearnIntro(allKnown,config,now);
  assert.equal(allKnown.queue.length,0);
  assert.equal(learnPlan(config,easy,now).batch.length,0);
  assert.equal(learnPlan(config,easy,now+FR.DAY).due,5);
  assert.ok(FR.review(context.P.cards[easy[1].id],3,now+FR.DAY).due > now+FR.DAY);
  console.log('vocabulary learning ok');
}

// Exercise every alternative in the cumulative practice bank, including clock conversions.
{
  const html = require('fs').readFileSync(require.resolve('./index.html'),'utf8');
  const bank = html.slice(html.indexOf('function midyearQuestions()'),html.indexOf('function MidyearQuiz()'));
  let variant = 0;
  const {midyearQuestions:build, verbPractice, clockExamples} = require('vm').runInNewContext(bank + '\n({midyearQuestions,verbPractice,clockExamples})', {
    pick:xs=>xs[variant % xs.length], shuffle:xs=>xs
  });
  const military = new Map([
    ['8:15 PM','vingt heures quinze'],['4:30 PM','seize heures trente'],
    ['10:25 PM','vingt-deux heures vingt-cinq'],['4:14 PM','seize heures quatorze'],
    ['9:45 PM','vingt et une heures quarante-cinq'],['6:30 AM','six heures trente'],['7:57 AM','sept heures cinquante-sept'],
    ['1:15 PM','treize heures quinze'],['2:40 PM','quatorze heures quarante']
  ]);
  const times = new Map(clockExamples().map(([time,,,military])=>[time,military]));
  assert.equal(times.get('12:00 AM'),'zéro heure');
  assert.equal(times.get('12:00 PM'),'douze heures');
  assert.equal(times.size,military.size+2);
  const drill = verbPractice().questions;
  assert.equal(new Set(drill.map(q=>q.show)).size,12);
  for (const q of drill) {
    assert.ok(q.why && q.ask && q.topic === 'm-prep');
    assert.ok(check(q,q.answers[0]).ok);
    assert.ok(!check(q,q.show).ok);
  }
  for (;variant<military.size;variant++) {
    const parts = build(), all = parts.flatMap(p=>p.questions);
    assert.equal(all.length,40);
    assert.deepEqual(new Set(all.map(q=>q.lesson)),new Set(FR.SECTIONS.map(x=>x.id)));
    assert.equal(new Set(all.map(q=>q.show + q.ask)).size,all.length);
    for (const q of all) {
      assert.ok(q.ask && q.show && q.why && q.answers.length && q.word && q.part);
      if (q.topic.startsWith('m-')) assert.ok(FR.AREAS.some(a=>'m-'+a.id===q.topic));
      for (const a of q.answers) assert.ok(check(q,a).ok,a);
      assert.ok(!check(q,'').ok);
    }
    const fixes = parts[0].questions;
    assert.equal(fixes.length,6);
    assert.equal(fixes.filter(q=>check(q,'correct').ok).length,1);
    for (const q of fixes) assert.equal(check(q,q.show).ok,check(q,'correct').ok);
    const [standard,train,subtract,repair] = parts[3].questions;
    assert.equal(standard.show,train.show);
    assert.ok(check(train,'Il est '+military.get(train.show)).ok);
    assert.ok(!check(train,standard.answers[0]).ok);
    assert.ok(!check(standard,train.answers[0]).ok);
    assert.ok(subtract.answers.every(a=>a.includes('moins')));
    assert.ok(!check(repair,repair.show).ok);
    if (standard.show==='9:45 PM') assert.equal(standard.answers.length,6);
  }
  console.log('mid-year practice ok');
}
