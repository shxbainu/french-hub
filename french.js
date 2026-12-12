// Data and question logic for French Hub. Loaded by index.html as a plain script (works from file://)
// and by test.js through module.exports.
(function () {
  // Leçon 3A1, les adjectifs descriptifs. f = [m. sg., f. sg., m. pl., f. pl.].
  // on: which nouns it fits in the phrase drill (p people, a animals, t things). before: one of the 11 that go before the noun.
  const A = (id, f, en, group, extra) => ({ id, f, en, group, lesson: '3A1', on: 'pat', ...extra });
  const ADJ = [
    A('bleu', ['bleu', 'bleue', 'bleus', 'bleues'], ['blue'], 'desc', { on: 'at' }),
    A('blond', ['blond', 'blonde', 'blonds', 'blondes'], ['blond', 'blonde', 'fair-haired'], 'desc', { on: 'p', hair: true }),
    A('brun', ['brun', 'brune', 'bruns', 'brunes'], ['black-haired', 'dark-haired'], 'desc', { on: '', hair: true }),
    A('châtain', ['châtain', 'châtain', 'châtains', 'châtains'], ['brown-haired'], 'desc', { on: '', hair: true, note: 'Same form for masculine and feminine.' }),
    A('court', ['court', 'courte', 'courts', 'courtes'], ['short'], 'desc', { on: 't' }),
    A('jeune', ['jeune', 'jeune', 'jeunes', 'jeunes'], ['young'], 'desc', { on: 'pa', before: true, note: 'Already ends in -e: same for masculine and feminine.' }),
    A('joli', ['joli', 'jolie', 'jolis', 'jolies'], ['pretty'], 'desc', { before: true }),
    A('laid', ['laid', 'laide', 'laids', 'laides'], ['ugly'], 'desc'),
    A('marron', ['marron', 'marron', 'marron', 'marron'], ['brown'], 'desc', { on: 'at', note: 'Invariable: never changes, not even in the plural.' }),
    A('noir', ['noir', 'noire', 'noirs', 'noires'], ['black'], 'desc', { on: 'at' }),
    A('petit', ['petit', 'petite', 'petits', 'petites'], ['small', 'little', 'short'], 'desc', { before: true }),
    A('raide', ['raide', 'raide', 'raides', 'raides'], ['straight'], 'desc', { on: '', hair: true, note: 'Used for hair: les cheveux raides.' }),
    A('roux', ['roux', 'rousse', 'roux', 'rousses'], ['red-haired', 'red'], 'desc', { on: 'p', hair: true }),
    A('vert', ['vert', 'verte', 'verts', 'vertes'], ['green'], 'desc', { on: 'at' }),

    A('beau', ['beau', 'belle', 'beaux', 'belles'], ['beautiful', 'handsome', 'good-looking'], 'irr', { before: true, alt: 'bel' }),
    A('nouveau', ['nouveau', 'nouvelle', 'nouveaux', 'nouvelles'], ['new'], 'irr', { before: true, alt: 'nouvel' }),
    A('vieux', ['vieux', 'vieille', 'vieux', 'vieilles'], ['old'], 'irr', { before: true, alt: 'vieil' }),
    A('bon', ['bon', 'bonne', 'bons', 'bonnes'], ['good'], 'irr', { before: true }),
    A('fier', ['fier', 'fière', 'fiers', 'fières'], ['proud'], 'irr', { on: 'p' }),
    A('gros', ['gros', 'grosse', 'gros', 'grosses'], ['big', 'fat'], 'irr', { before: true }),
    A('heureux', ['heureux', 'heureuse', 'heureux', 'heureuses'], ['happy'], 'irr', { on: 'pa' }),
    A('malheureux', ['malheureux', 'malheureuse', 'malheureux', 'malheureuses'], ['unhappy'], 'irr', { on: 'pa' }),
    A('curieux', ['curieux', 'curieuse', 'curieux', 'curieuses'], ['curious'], 'irr', { on: 'pa' }),
    A('nerveux', ['nerveux', 'nerveuse', 'nerveux', 'nerveuses'], ['nervous'], 'irr', { on: 'pa' }),
    A('intellectuel', ['intellectuel', 'intellectuelle', 'intellectuels', 'intellectuelles'], ['intellectual'], 'irr', { on: 'p' }),
    A('long', ['long', 'longue', 'longs', 'longues'], ['long'], 'irr', { on: 't', before: true }),
    A('naïf', ['naïf', 'naïve', 'naïfs', 'naïves'], ['naïve', 'innocent'], 'irr', { on: 'p' }),

    // On the "11 adjectives that go before" list but not in the vocab list above.
    A('grand', ['grand', 'grande', 'grands', 'grandes'], ['big', 'tall', 'great'], 'bags', { before: true }),
    A('mauvais', ['mauvais', 'mauvaise', 'mauvais', 'mauvaises'], ['bad'], 'bags', { before: true }),

    // Cognates: same or similar spelling and meaning in English. reg: +e / +s; same: already ends in -e.
    ...[
      ['agréable', 'same', ['pleasant'], 'pt'], ['amical', null, ['friendly'], 'pa'], ['amusant', 'reg', ['fun', 'funny', 'amusing'], 'pt'],
      ['désagréable', 'same', ['unpleasant'], 'pt'], ['égoïste', 'same', ['selfish'], 'p'], ['élégant', 'reg', ['elegant'], 'pt'],
      ['impatient', 'reg', ['impatient'], 'p'], ['impoli', 'reg', ['impolite', 'rude'], 'p'], ['indépendant', 'reg', ['independent'], 'p'],
      ['intelligent', 'reg', ['intelligent', 'smart'], 'pa'], ['intéressant', 'reg', ['interesting'], 'pt'], ['occupé', 'reg', ['busy'], 'p'],
      ['optimiste', 'same', ['optimistic'], 'p'], ['patient', 'reg', ['patient'], 'p'], ['pessimiste', 'same', ['pessimistic'], 'p'],
      ['poli', 'reg', ['polite'], 'p'], ['réservé', 'reg', ['reserved'], 'p'], ['sincère', 'same', ['sincere'], 'p'],
      ['sympathique', 'same', ['nice', 'likeable'], 'pa'],
    ].map(([w, k, en, on]) => {
      const f = k === 'reg' ? [w, w + 'e', w + 's', w + 'es'] : k === 'same' ? [w, w, w + 's', w + 's'] : ['amical', 'amicale', 'amicaux', 'amicales'];
      const note = w === 'amical' ? '-al → -aux in the masculine plural: amicaux (but amicales).' : w === 'sympathique' ? 'Short form: sympa (plural sympas).' : k === 'same' ? 'Already ends in -e: same for masculine and feminine.' : undefined;
      return A(w, f, en, 'cog', { on, note });
    }),

    // Nationalities: lower case in French. -ien → -ienne; -s words add no -s in the masculine plural.
    ...[
      ['allemand', ['German']], ['anglais', ['English']], ['chinois', ['Chinese']], ['coréen', ['Korean']], ['cubain', ['Cuban']],
      ['espagnol', ['Spanish']], ['indien', ['Indian']], ['italien', ['Italian']], ['irlandais', ['Irish']], ['japonais', ['Japanese']],
      ['martiniquais', ['Martinican', 'from Martinique']], ['mexicain', ['Mexican']], ['polonais', ['Polish']], ['portugais', ['Portuguese']],
      ['québécois', ['Québécois', 'from Quebec']], ['russe', ['Russian']],
    ].map(([w, en]) => {
      const fem = w.endsWith('ien') || w.endsWith('éen') ? w + 'ne' : w === 'russe' ? w : w + 'e';
      const f = [w, fem, w.endsWith('s') ? w : w + 's', fem + 's'];
      const note = fem.endsWith('nne') ? '-en → -enne: add -ne for the feminine.' : w.endsWith('s') ? 'Ends in -s: no extra -s in the masculine plural.' : w === 'russe' ? 'Already ends in -e: same for masculine and feminine.' : undefined;
      return A(w, f, en, 'nat', { note });
    }),
    // Étude du vocabulaire 3B: more adjectives (personality, mood) and professions. All go after the noun.
    ...[
      ['gentil', ['gentil', 'gentille', 'gentils', 'gentilles'], ['gentle', 'kind', 'nice'], 'pa', '-il → -ille: the l doubles.'],
      ['cruel', ['cruel', 'cruelle', 'cruels', 'cruelles'], ['cruel'], 'pa', '-el → -elle: the l doubles.'],
      ['génial', ['génial', 'géniale', 'géniaux', 'géniales'], ['great', 'brilliant'], 'pt', '-al → -aux in the masculine plural: géniaux (but géniales).'],
      ['sportif', ['sportif', 'sportive', 'sportifs', 'sportives'], ['athletic', 'sporty'], 'p', '-f → -ve: sportive.'],
      ['actif', ['actif', 'active', 'actifs', 'actives'], ['active'], 'pa', 'Same pattern as sportif: -f → -ve.'],
      ['doux', ['doux', 'douce', 'doux', 'douces'], ['sweet', 'gentle', 'soft'], 'pa', 'doux → douce. Ends in -x: no extra -s in the masculine plural. Sweet as in personality.'],
      ['pénible', null, ['tiresome', 'annoying'], 'pt'],
      ['modeste', null, ['modest', 'humble'], 'p'], ['faible', null, ['weak'], 'pa'], ['antipathique', null, ['unlikeable', 'mean'], 'p'],
      ['rapide', null, ['fast', 'quick'], 'pat'], ['drôle', null, ['funny'], 'pt'], ['triste', null, ['sad'], 'pt'],
      ['courageux', ['courageux', 'courageuse', 'courageux', 'courageuses'], ['brave', 'courageous'], 'pa', '-eux → -euse. No extra -s in the masculine plural.'],
      ['ennuyeux', ['ennuyeux', 'ennuyeuse', 'ennuyeux', 'ennuyeuses'], ['boring', 'annoying'], 'pt', 'Same pattern as courageux: -eux → -euse.'],
      ['jaloux', ['jaloux', 'jalouse', 'jaloux', 'jalouses'], ['jealous'], 'pa', 'Same pattern as courageux: -x → -se.'],
      ['paresseux', ['paresseux', 'paresseuse', 'paresseux', 'paresseuses'], ['lazy'], 'pa', 'Same pattern as courageux: -eux → -euse.'],
      ['inquiet', ['inquiet', 'inquiète', 'inquiets', 'inquiètes'], ['worried'], 'p', '-et → -ète: inquiète (grave accent).'],
      ['secret', ['secret', 'secrète', 'secrets', 'secrètes'], ['secretive', 'discreet'], 'pt', 'Same pattern as inquiet: -et → -ète.'],
      ['fou', ['fou', 'folle', 'fous', 'folles'], ['crazy'], 'pa', 'fou → folle (irregular).'],
      ['favori', ['favori', 'favorite', 'favoris', 'favorites'], ['favorite'], 'at', 'favori → favorite: add -te.'],
      ['méchant', null, ['mean'], 'pa'], ['fort', null, ['strong'], 'pa'], ['prêt', null, ['ready'], 'p'], ['fatigué', null, ['tired'], 'pa'],
    ].map(([w, f, en, on, note]) => {
      const same = w.endsWith('e');
      f = f || (same ? [w, w, w + 's', w + 's'] : [w, w + 'e', w + 's', w + 'es']);
      return A(w, f, en, 'adj3b', { lesson: '3B', on, note: note || (same ? 'Already ends in -e: same for masculine and feminine.' : undefined) });
    }),
    // Professions. on: '' keeps them out of the adjective drills; they're drilled in the c'est / il est drill and the vocab.
    ...[
      ['architecte', ['architect']], ['dentiste', ['dentist']], ['artiste', ['artist']], ['journaliste', ['journalist']], ['athlète', ['athlete']],
      ['avocat', ['lawyer'], 'avocate'], ['musicien', ['musician'], 'musicienne', '-ien → -ienne.'], ['coiffeur', ['hairdresser'], 'coiffeuse', '-eur → -euse.'],
      ['ingénieur', ['engineer'], 'ingénieure', '-eur → -eure here: une ingénieure.'], ['travailleur', ['worker', 'hardworking'], 'travailleuse', '-eur → -euse.'],
      ["homme d'affaires", ['businessman', 'businesswoman', 'business person'], "femme d'affaires", "homme → femme: une femme d'affaires."],
      ['médecin', ['doctor'], 'médecin', 'Always masculine, even for a woman: elle est médecin, c’est un médecin.'],
    ].map(([w, en, fem, note]) => {
      const pl = (x) => x.replace(/^(\S+)/, '$1s'); // homme d'affaires → hommes d'affaires
      const f = [w, fem || w, pl(w), pl(fem || w)];
      return A(w, f, en, 'job', { lesson: '3B', on: '', note: note || (fem ? undefined : 'Ends in -e: same word for a man or a woman (un / une ' + w + ').') });
    }),
  ];
  // One entry per handout. New lessons: add here and tag their words with lesson: '<id>'.
  const LESSONS = [{ id: '3A1', title: 'Leçon 3A1', sub: 'Les adjectifs descriptifs' }, { id: '3B', title: 'Leçon 3B', sub: 'Adjectifs et professions' }];
  const GROUPS = { desc: 'Descriptive adjectives', irr: 'Irregular adjectives', bags: 'Also on the “before” list', cog: 'Cognates', nat: 'Nationalities', adj3b: 'More adjectives (3B)', job: 'Professions (3B)' };
  const SLOT = ['masculine singular', 'feminine singular', 'masculine plural', 'feminine plural'];
  const BEFORE = ['beau', 'bon', 'grand', 'gros', 'jeune', 'joli', 'long', 'mauvais', 'nouveau', 'petit', 'vieux'];

  // v: starts with a vowel or silent h (takes bel / nouvel / vieil). k: person, animal or thing.
  const N = (sg, pl, g, en, enp, k, v) => ({ sg, pl, g, en, enp, k, v: !!v });
  const NOUNS = [
    N('chien', 'chiens', 'm', 'dog', 'dogs', 'a'), N('chat', 'chats', 'm', 'cat', 'cats', 'a'),
    N('oiseau', 'oiseaux', 'm', 'bird', 'birds', 'a', 1), N('livre', 'livres', 'm', 'book', 'books', 't'),
    N('lycée', 'lycées', 'm', 'high school', 'high schools', 't'), N('arbre', 'arbres', 'm', 'tree', 'trees', 't', 1),
    N('garçon', 'garçons', 'm', 'boy', 'boys', 'p'), N('homme', 'hommes', 'm', 'man', 'men', 'p', 1),
    N('ami', 'amis', 'm', 'friend', 'friends', 'p', 1),
    N('fille', 'filles', 'f', 'girl', 'girls', 'p'), N('femme', 'femmes', 'f', 'woman', 'women', 'p'),
    N('maison', 'maisons', 'f', 'house', 'houses', 't'), N('voiture', 'voitures', 'f', 'car', 'cars', 't'),
    N('histoire', 'histoires', 'f', 'story', 'stories', 't', 1), N('école', 'écoles', 'f', 'school', 'schools', 't', 1),
  ];

  // Nouns from the class sheets that start with a vowel or silent h: l' hides their gender, so learn them with un / une.
  // tip: overrides the ending rule.
  const G = (w, g, en, tip) => ({ w, g, en, tip });
  const LNOUNS = [
    G('ami', 'm', 'friend (a boy)', 'ami is masculine; amie (with -e) is feminine.'), G('amie', 'f', 'friend (a girl)', 'amie, with -e, is feminine; ami is masculine.'),
    G('appartement', 'm', 'apartment'), G('arbre', 'm', 'tree'), G('école', 'f', 'school'),
    G('histoire', 'f', 'story'), G('homme', 'm', 'man'), G('oiseau', 'm', 'bird'),
  ];
  // The ending rules that do work; otherwise there's nothing to go on but memory.
  function genderTip(n) {
    if (n.tip) return n.tip;
    const w = n.w, ends = (...e) => e.some((x) => w.endsWith(x));
    if (ends('tion', 'sion')) return '-tion / -sion words are feminine.';
    if (ends('té')) return '-té words are feminine.';
    if (ends('ée')) return '-ée words are usually feminine (but le lycée, le musée).';
    if (ends('ie')) return '-ie words are usually feminine.';
    if (ends('ure')) return '-ure words are usually feminine.';
    if (ends('age')) return '-age words are usually masculine.';
    if (ends('ment')) return '-ment words are masculine.';
    if (ends('eau')) return '-eau words are usually masculine.';
    if (ends('eur')) return '-eur words for machines and jobs are usually masculine.';
    return 'No ending rule for this one: learn it as ' + (n.g === 'f' ? 'une ' : 'un ') + w + '.';
  }

  // Vocab drills feed the spaced-repetition review; grammar drills are sentence work with a rule beside them.
  const VOCAB = [['fr-en', 'Meaning: French → English'], ['en-fr', 'Meaning: English → French'], ['forms', 'One form'], ['all', 'All four forms']];
  const GRAMMAR = [
    ['sent', 'Sentences'], ['phrase', 'Write the phrase'], ['place', 'Before or after the noun?'],
    ['bel', 'bel, nouvel, vieil'], ['de', 'de or des?'], ['hair', 'Hair'], ['gender', 'Noun gender (l’ words)'], ['trap', 'Traps'], ['cest', 'Il est or c’est? (jobs)'],
    ['num', 'Numbers'], ['numop', 'Operations (+ − × ÷)'],
    ['prof', 'Quelle est leur profession ?'], ['syn', 'Synonymes (au féminin)'], ['ant', 'Antonymes'], ['numadj', 'Number + feminine'], ['trad3b', 'Traduction (3B)'],
  ];
  const TOPICS = VOCAB.concat(GRAMMAR);
  // Which rule cards to show beside each grammar drill (ids of the cards on the Rules page).
  const RULE_OF = { sent: ['agree', 'before'], phrase: ['before', 'agree'], place: ['before'], bel: ['bel'], de: ['de'], hair: ['hair'], gender: ['gender'], trap: ['colors', 'hair'], cest: ['cest'], num: ['num'], numop: ['num'], prof: ['jobs'], syn: ['synant'], ant: ['synant'], numadj: ['num', 'before'], trad3b: ['cest', 'num'] };

  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  // focus: word ids to drill (trouble words); falls back to every word when none fit the question.
  let focus = [];
  function pool(pred = () => true) {
    const all = ADJ.filter(pred), f = all.filter((a) => focus.includes(a.id));
    if (f.length) return f;
    // Drills and quizzes lean on the class sheet's words; cognates and nationalities only come up now and then.
    const core = all.filter((a) => a.group !== 'cog' && a.group !== 'nat');
    return core.length && Math.random() < 0.85 ? core : all;
  }
  const byId = Object.fromEntries(ADJ.map((a) => [a.id, a]));
  const slotOf = (g, pl) => (g === 'f' ? 1 : 0) + (pl ? 2 : 0);

  // The adjective's form next to a noun: bel / nouvel / vieil before a masculine singular vowel or silent h.
  function formFor(a, n, pl) {
    if (!pl && n.g === 'm' && n.v && a.alt) return a.alt;
    return a.f[slotOf(n.g, pl)];
  }
  // "a small dog" → "un petit chien"; plural with the adjective first → "de", otherwise "des".
  function phrase(a, n, pl) {
    const form = formFor(a, n, pl), noun = pl ? n.pl : n.sg;
    const art = pl ? (a.before ? 'de' : 'des') : n.g === 'f' ? 'une' : 'un';
    const fr = art + ' ' + (a.before ? form + ' ' + noun : noun + ' ' + form);
    const enAdj = a.en[0], enNoun = pl ? n.enp : n.en;
    const en = pl ? enAdj + ' ' + enNoun : (/^[aeiou]/i.test(enAdj) ? 'an ' : 'a ') + enAdj + ' ' + enNoun;
    return { fr, en, form, art };
  }
  const fits = (a, n) => a.on.includes(n.k);

  function whyForm(a, i) {
    if (a.note) return a.note;
    return a.id + ' → ' + a.f.join(', ') + '.';
  }
  function whyPlace(a) {
    return a.before
      ? a.id + ' is one of the 11 that go before the noun: ' + BEFORE.join(', ') + '.'
      : 'Most adjectives go after the noun. Only these 11 go before: ' + BEFORE.join(', ') + '.';
  }

  const cap = (x) => x[0].toUpperCase() + x.slice(1);
  const theNoun = (n, pl) => (pl ? 'les ' + n.pl : n.v ? "l'" + n.sg : (n.g === 'f' ? 'la ' : 'le ') + n.sg);
  // "The girls are happy." → "Les filles sont heureuses."  brun / châtain work here for people.
  function predicate(a, n, pl) {
    const form = a.f[slotOf(n.g, pl)];
    return { fr: cap(theNoun(n, pl)) + (pl ? ' sont ' : ' est ') + form + '.', en: 'The ' + (pl ? n.enp : n.en) + (pl ? ' are ' : ' is ') + a.en[0] + '.', form };
  }
  const fitsPred = (a, n) => (a.on ? fits(a, n) : n.k === 'p');

  const EN_SUBJ = { Il: ['He is', 'He has'], Elle: ['She is', 'She has'], Ils: ['They are', 'They have'], Elles: ['They are', 'They have'] };
  const HINT = {
    phrase: 'Before or after the noun? Masculine or feminine, singular or plural?',
    hair: 'Who does it describe: the person, or les cheveux (always masculine plural)?',
  };
  const startsWith = (w) => 'Starts with “' + w.slice(0, w.length > 5 ? 2 : 1) + '…”';

  const Q = {
    'fr-en'() {
      const a = pick(pool());
      return { topic: 'fr-en', word: a.id, ask: 'What does it mean?', show: a.f[0], showLang: 'fr', sub: a.f.join(' · '), lang: 'en', answers: a.en, why: a.id + ': ' + a.en.join(', ') + '.', hint: startsWith(a.en[0]) };
    },
    'en-fr'() {
      const a = pick(pool());
      return { topic: 'en-fr', word: a.id, ask: 'In French (masculine singular)', show: a.en[0], showLang: 'en', lang: 'fr', answers: [a.f[0]], why: a.en[0] + ' = ' + a.f.join(', ') + '.' + (a.note ? ' ' + a.note : ''), hint: startsWith(a.f[0]) };
    },
    forms() {
      const a = pick(pool());
      const i = 1 + Math.floor(Math.random() * 3);
      return { topic: 'forms', word: a.id, ask: 'Give the ' + SLOT[i], show: a.f[0], showLang: 'fr', sub: a.en[0], lang: 'fr', answers: [a.f[i]], why: whyForm(a, i), hint: startsWith(a.f[i]) };
    },
    sent() {
      if (Math.random() < 0.5) {
        const a = pick(pool((x) => x.on || x.id === 'brun' || x.id === 'châtain'));
        const n = pick(NOUNS.filter((x) => fitsPred(a, x)));
        const pl = Math.random() < 0.45, p = predicate(a, n, pl);
        return { topic: 'sent', word: a.id, ask: 'Write it in French', show: p.en, showLang: 'en', lang: 'fr', answers: [p.fr],
          hint: HINT.phrase, why: 'The adjective agrees with ' + theNoun(n, pl) + ' (' + (n.g === 'f' ? 'feminine' : 'masculine') + (pl ? ' plural' : ' singular') + '): ' + p.form + '.' + (a.note ? ' ' + a.note : '') };
      }
      const a = pick(pool((x) => x.on));
      const n = pick(NOUNS.filter((x) => fits(a, x)));
      const pl = Math.random() < 0.4, p = phrase(a, n, pl);
      const bits = [whyPlace(a)];
      if (p.form === a.alt) bits.push(a.alt + ' before a vowel or silent h.');
      if (pl && a.before) bits.push('Plural adjective before the noun: de, not des.');
      return { topic: 'sent', word: a.id, ask: 'Write it in French', show: 'I have ' + p.en + '.', showLang: 'en', lang: 'fr', answers: ["J'ai " + p.fr + '.'], why: bits.join(' '), hint: HINT.phrase };
    },
    // Every form at once: masc., fem., masc. pl., fem. pl. (and bel / nouvel / vieil).
    all() {
      const a = pick(pool());
      const cells = a.f.map((f, i) => ({ label: SLOT[i], answers: [f] }));
      if (a.alt) cells.push({ label: 'before a vowel', answers: [a.alt] });
      return { topic: 'all', word: a.id, ask: 'Give every form', show: a.en[0], showLang: 'en', lang: 'fr', cells,
        answers: [a.f.join(', ') + (a.alt ? ' (' + a.alt + ')' : '')], why: whyForm(a) + (a.alt ? ' Before a vowel or silent h: ' + a.alt + '.' : ''), hint: startsWith(a.f[0]) };
    },
    place() {
      const a = pick(pool((x) => x.on));
      const n = pick(NOUNS.filter((x) => fits(a, x)));
      const p = phrase(a, n, false);
      return {
        topic: 'place', word: a.id, ask: 'Where does it go?', show: (n.g === 'f' ? 'une ' : 'un ') + n.sg + ' + ' + a.f[0], showLang: 'fr', sub: p.en,
        choices: ['before the noun', 'after the noun'], answers: [a.before ? 'before the noun' : 'after the noun'], why: whyPlace(a), full: p.fr, en: p.en,
        hint: 'Only 11 go before: ' + BEFORE.join(', ') + '.',
      };
    },
    phrase() {
      const a = pick(pool((x) => x.on));
      const n = pick(NOUNS.filter((x) => fits(a, x)));
      const pl = Math.random() < 0.4;
      const p = phrase(a, n, pl);
      const bits = [whyPlace(a)];
      if (p.form !== a.f[0] || pl) bits.push(n.sg + ' is ' + (n.g === 'f' ? 'feminine' : 'masculine') + (pl ? ' plural' : '') + ', so ' + p.form + '.');
      if (p.form === a.alt) bits.push(a.alt + ' before a vowel or silent h.');
      if (pl && a.before) bits.push('Plural adjective before the noun: de, not des.');
      return { topic: 'phrase', word: a.id, ask: 'Write it in French', show: p.en, showLang: 'en', lang: 'fr', answers: [p.fr], why: bits.join(' '), hint: HINT.phrase };
    },
    bel() {
      const a = pick(pool((x) => x.alt));
      const n = pick(NOUNS.filter((x) => fits(a, x) && (x.g === 'm' || Math.random() < 0.3)));
      const pl = Math.random() < 0.2;
      const p = phrase(a, n, pl);
      const blank = p.art + ' ___ ' + (pl ? n.pl : n.sg);
      const why = p.form === a.alt ? n.sg + ' starts with a vowel or silent h, so ' + a.alt + ', not ' + a.f[0] + '.'
        : n.g === 'f' ? n.sg + ' is feminine: ' + p.form + '.' : pl ? 'Plural: ' + p.form + '. (' + a.alt + ' is only masculine singular.)'
        : n.sg + ' starts with a consonant, so ' + a.f[0] + '.';
      return { topic: 'bel', word: a.id, ask: 'Fill in ' + a.id, show: blank, showLang: 'fr', lang: 'fr', answers: [p.form], why, full: p.fr, en: p.en, hint: 'Is the noun masculine singular, and does it start with a vowel or silent h?' };
    },
    de() {
      const a = pick(pool((x) => x.on));
      const n = pick(NOUNS.filter((x) => fits(a, x)));
      const p = phrase(a, n, true);
      const rest = p.fr.slice(p.art.length + 1);
      return {
        topic: 'de', word: a.id, ask: 'de or des?', show: '___ ' + rest, showLang: 'fr', choices: ['de', 'des'], answers: [p.art], full: cap(p.fr), en: cap(p.en), hint: 'Does the adjective come before the noun?',
        why: a.before ? 'The plural adjective comes before the noun, so de, not des.' : 'The adjective comes after the noun, so des stays.',
      };
    },
    hair() {
      const subj = pick([['Il', 'm', false], ['Elle', 'f', false], ['Ils', 'm', true], ['Elles', 'f', true]]);
      if (Math.random() < 0.5) {
        const a = pick(pool((x) => ['brun', 'châtain', 'blond', 'roux'].includes(x.id)));
        const i = slotOf(subj[1], subj[2]);
        return { topic: 'hair', word: a.id, ask: 'Fill in ' + a.id, show: subj[0] + (subj[2] ? ' sont' : ' est') + ' ___.', showLang: 'fr', lang: 'fr', answers: [a.f[i]], why: 'It describes ' + subj[0].toLowerCase() + ', so ' + SLOT[i] + ': ' + a.f[i] + '.',
          full: subj[0] + (subj[2] ? ' sont ' : ' est ') + a.f[i] + '.', en: EN_SUBJ[subj[0]][0] + ' ' + a.en[0] + '.', hint: HINT.hair };
      }
      const a = pick(pool((x) => ['brun', 'châtain', 'blond', 'roux', 'raide', 'court', 'long', 'noir'].includes(x.id)));
      const verb = { Il: 'a', Elle: 'a', Ils: 'ont', Elles: 'ont' }[subj[0]];
      return { topic: 'hair', word: a.id, ask: 'Fill in ' + a.id, show: subj[0] + ' ' + verb + ' les cheveux ___.', showLang: 'fr', lang: 'fr', answers: [a.f[2]], why: 'Les cheveux is always masculine plural, whoever has the hair: ' + a.f[2] + '.',
        full: subj[0] + ' ' + verb + ' les cheveux ' + a.f[2] + '.', en: EN_SUBJ[subj[0]][1] + ' ' + a.en[0].replace('-haired', '') + ' hair.', hint: HINT.hair };
    },
  };
  // Practice sheet: the class worksheet's parts (fix the mistake, two adjectives, opposites, feminine plural, translation).
  // [topic, numeral, French heading, English instruction, how many]. Not in TOPICS, so the Grammar page stays as it is.
  const SHEET = [
    ['fix', 'I', 'Corrigez la faute si c’est nécessaire', 'Write the sentence correctly. If it’s already right, copy it or type “correct”.', 6],
    ['two', 'II', 'Place des adjectifs', 'Rewrite it with both adjectives, each in the right place and form.', 6],
    ['opp', 'III', 'Les contraires', 'Write the opposite adjective, agreeing with who it describes.', 6],
    ['fempl', 'IV', 'Mettez ces mots au féminin pluriel', 'Give the feminine plural (if it can change).', 10],
    ['trad', 'V', 'Traduction', 'Translate into French.', 5],
    ['gender', 'VI', 'Le genre des noms', 'Write un or une. Each of these is l’… with “the”, which hides the gender.', 6],
    ['trap', 'VII', 'Les pièges', 'Traps: hair colour or colour? les cheveux? bel or beaux? Fill in the blank.', 8],
    ['cest', 'VIII', 'Il est ou c’est ?', 'Translate. A job with no adjective: Il / Elle est + job, or C’est un / une + job. With an adjective: only C’est un / une…', 5],
    ['num', 'IX', 'Les numéros', 'Write it out in French (or in numbers). Watch the hyphens, et, and the -s on vingt / cent.', 6],
    ['numop', 'X', 'Opérations', 'Say the operation in French: plus, moins, fois, divisé par… font…', 4],
  ];
  const sayIt = (art, form, noun, pl, before) => (pl ? 'Ce sont ' : "C'est ") + art + ' ' + (before ? form + ' ' + noun : noun + ' ' + form) + '.';
  const kind = (n, pl) => n.sg + ' is ' + (n.g === 'f' ? 'feminine' : 'masculine') + (pl ? ' plural' : ' singular');
  // Two adjectives on one noun: the BAGS one (at most one) goes before, the rest after, joined by et.
  function twoAdj() {
    const n = pick(NOUNS), pl = Math.random() < 0.4, slot = slotOf(n.g, pl), noun = pl ? n.pl : n.sg;
    const fit = pool((x) => x.id !== 'raide' && x.group !== 'job' && fitsPred(x, n));
    let a, b;
    do { a = pick(fit); b = pick(fit); } while (a === b || (a.before && b.before) || (a.hair && b.hair) || (a.group === 'nat' && b.group === 'nat'));
    const bef = [a, b].find((x) => x.before), aft = [a, b].filter((x) => !x.before);
    const art = pl ? (bef ? 'de' : 'des') : n.g === 'f' ? 'une' : 'un';
    const fr = (pl ? 'Ce sont ' : "C'est ") + art + ' ' + (bef ? formFor(bef, n, pl) + ' ' : '') + noun + ' ' + aft.map((x) => x.f[slot]).join(' et ') + '.';
    const bits = [kind(n, pl) + '.', bef ? bef.id + ' goes before the noun; ' + aft[0].id + ' goes after.' : 'Neither is one of the 11, so both go after, joined by et.'];
    if (bef && bef.alt && formFor(bef, n, pl) === bef.alt) bits.push(bef.alt + ' before a vowel or silent h.');
    if (pl && bef) bits.push('Plural adjective before the noun: de, not des.');
    const en = (pl ? 'They are ' : "It's " + (/^[aeiou]/i.test(a.en[0]) ? 'an ' : 'a ')) + a.en[0] + ', ' + b.en[0] + ' ' + (pl ? n.enp : n.en) + '.';
    return { a, b, n, pl, noun, fr, en, why: bits.join(' ') };
  }
  const NAMES = { m: ['Paul', 'Thomas', 'Léo', 'Martin', 'Albert', 'John'], f: ['Marie', 'Sophie', 'Chloé', 'Nicole', 'Anne', 'Élodie'] };
  // A person or a pair: slot 0-3 as in SLOT. A boy and a girl together count as masculine plural.
  function who(avoid) {
    const slot = Math.floor(Math.random() * 4), m = NAMES.m.filter((x) => !avoid.includes(x)), f = NAMES.f.filter((x) => !avoid.includes(x));
    const m1 = pick(m), m2 = pick(m.filter((x) => x !== m1)), f1 = pick(f), f2 = pick(f.filter((x) => x !== f1));
    const mixed = slot === 2 && Math.random() < 0.5;
    const name = [m1, f1, mixed ? m1 + ' et ' + f1 : m1 + ' et ' + m2, f1 + ' et ' + f2][slot];
    return { slot, name, mixed, verb: slot > 1 ? ' sont ' : ' est ' };
  }
  const CALME = { id: 'calme', f: ['calme', 'calme', 'calmes', 'calmes'] }; // only ever the given word, opposite of nerveux
  const OPP = [['beau', 'laid'], ['jeune', 'vieux'], ['petit', 'grand'], ['heureux', 'malheureux'], ['calme', 'nerveux'],
    ['agréable', 'désagréable'], ['poli', 'impoli'], ['patient', 'impatient'], ['optimiste', 'pessimiste']];
  const OPP3B = [['fort', 'faible'], ['gentil', 'méchant'], ['gentil', 'cruel'], ['sympathique', 'antipathique'], ['actif', 'paresseux'], ['heureux', 'triste']];
  // Traps: the mistakes the class sheet is built to catch, as fill-in-the-blanks.
  const CHEVEUX = 'Les cheveux is always masculine plural, whoever has the hair: ';
  const HAIRCOL = 'Hair colour is not colour: brown hair is châtain, a brown thing is marron. brun / châtain / blond / roux are only for hair and people.';
  const hairCue = (a) => (a.hair && a.id !== 'raide' ? a.en[0].replace('-haired', '') : a.en[0]);
  // Black hair can be noirs or bruns.
  const hairAns = (a) => (a.id === 'noir' || a.id === 'brun' ? [a.f[2], a.id === 'noir' ? 'bruns' : 'noirs'] : [a.f[2]]);
  const EN_WHO = { Elle: 'She has', Marie: 'Marie has', Sophie: 'Sophie has', 'Ma sœur': 'My sister has', Elles: 'They have' };
  const TRAPS = [
    () => { // a brown thing: marron, never châtain / brun
      const n = pick(NOUNS.filter((x) => x.k !== 'p')), pl = Math.random() < 0.5;
      return { show: cap(theNoun(n, pl)) + (pl ? ' sont' : ' est') + ' ___ (brown).', ans: ['marron'], word: 'marron', hint: 'Is it hair or a thing?',
        why: 'A brown thing is marron, and marron never changes. ' + HAIRCOL, en: 'The ' + (pl ? n.enp + ' are' : n.en + ' is') + ' brown.' };
    },
    () => { // brown hair: châtains, never marron
      const sj = pick(Object.keys(EN_SUBJ)), v = { Il: 'a', Elle: 'a', Ils: 'ont', Elles: 'ont' }[sj];
      return { show: sj + ' ' + v + ' les cheveux ___ (brown).', ans: ['châtains'], word: 'châtain', hint: 'Is it hair or a thing?',
        why: 'Brown hair is châtain, not marron (marron is for things). ' + CHEVEUX + 'châtains.', en: EN_SUBJ[sj][1] + ' brown hair.' };
    },
    () => { // a girl's hair still takes masculine plural
      const who = pick(Object.keys(EN_WHO)), v = who === 'Elles' ? 'ont' : 'a';
      const a = byId[pick(['long', 'court', 'blond', 'roux', 'raide', 'noir', 'brun'])];
      return { show: who + ' ' + v + ' les cheveux ___ (' + hairCue(a) + ').', ans: hairAns(a), word: a.id, hint: 'Who does it describe: the person, or les cheveux?',
        why: 'It describes the hair, not ' + (who === 'Ma sœur' ? 'ma sœur' : who === 'Elle' || who === 'Elles' ? who.toLowerCase() : who) + '. ' + CHEVEUX + a.f[2] + ' (not ' + a.f[3] + ').', en: EN_WHO[who] + ' ' + hairCue(a) + ' hair.' };
    },
    () => { // the person: agrees with the person
      const a = byId[pick(['brun', 'châtain', 'blond', 'roux'])], slot = Math.floor(Math.random() * 4);
      const who = [pick(NAMES.m), pick(NAMES.f), 'Paul et Léo', 'Marie et Anne'][slot];
      return { show: who + (slot > 1 ? ' sont' : ' est') + ' ___ (' + a.en[0] + ').', ans: [a.f[slot]], word: a.id, hint: 'Who does it describe: the person, or les cheveux?',
        why: 'Now it describes the person, so it agrees with ' + who + ': ' + SLOT[slot] + ', ' + a.f[slot] + '.' + (a.note ? ' ' + a.note : ''), en: who + (slot > 1 ? ' are ' : ' is ') + a.en[0] + '.' };
    },
    () => { // "my hair" is plural: mes cheveux sont…
      const a = byId[pick(['long', 'court', 'noir', 'châtain', 'blond', 'roux', 'raide'])];
      return { show: 'Mes cheveux ___ ' + a.f[2] + '.', ans: ['sont'], word: a.id, hint: 'cheveux is plural.',
        why: 'Hair is plural in French: mes cheveux sont (not mon cheveu est). ' + CHEVEUX + a.f[2] + '.', en: 'My hair is ' + hairCue(a) + '.' };
    },
    () => { // bel / nouvel / vieil are singular only
      const a = byId[pick(['beau', 'nouveau', 'vieux'])], n = pick(NOUNS.filter((x) => x.v && x.g === 'm' && fits(a, x))), pl = Math.random() < 0.5;
      const p = phrase(a, n, pl);
      return { show: p.art + ' ___ ' + (pl ? n.pl : n.sg) + ' (' + a.en[0] + ')', ans: [p.form], word: a.id, hint: 'Singular or plural? Does the noun start with a vowel?', en: p.en,
        why: pl ? 'Plural: ' + p.form + ', not ' + a.alt + 's. ' + a.alt + ' is only masculine singular, before a vowel.' : n.sg + ' starts with a vowel or silent h: ' + a.alt + ', not ' + a.f[0] + '.' };
    },
    () => { // marron in the plural
      const n = pick(NOUNS.filter((x) => x.k === 'a' || x.k === 't'));
      return { show: 'des ' + n.pl + ' ___ (brown)', ans: ['marron'], word: 'marron', hint: 'Does marron ever change?', why: 'marron never changes, not even in the plural: des ' + n.pl + ' marron.', en: 'brown ' + n.enp };
    },
  ];
  Object.assign(Q, {
    // He is a lawyer: Il est avocat (no article) or C'est un avocat. With an adjective, only C'est un bon avocat.
    cest() {
      const j = pick(pool((x) => x.group === 'job')), fem = Math.random() < 0.5, g = fem && j.id !== 'médecin' ? 'f' : 'm';
      const noun = j.f[fem ? 1 : 0], art = g === 'f' ? 'une' : 'un', enJob = j.en[0] === 'businessman' && fem ? 'businesswoman' : j.en[0];
      const an = (w) => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
      const base = { topic: 'cest', word: j.id, ask: 'Write it in French', showLang: 'en', lang: 'fr', hint: 'Is there an adjective? Then only C’est un / une…' };
      const tip = j.id === 'médecin' ? ' médecin is always masculine: un médecin, even for a woman.' : '';
      if (Math.random() < 0.5) {
        const both = (fem ? 'Elle' : 'Il') + ' est ' + noun + '.', c = "C'est " + art + ' ' + noun + '.';
        return { ...base, show: (fem ? 'She' : 'He') + ' is ' + an(enJob) + '.', answers: [both, c], full: both + ' / ' + c, en: (fem ? 'She' : 'He') + ' is ' + an(enJob) + '.',
          why: 'No adjective: two ways. ' + (fem ? 'Elle' : 'Il') + ' est + job with no article, or C’est ' + art + ' + job.' + tip };
      }
      const a = pick(pool((x) => x.on.includes('p') && x.group !== 'job' && x.group !== 'nat' && !x.hair));
      const form = formFor(a, { g, v: /^[aeiouéèh]/.test(noun) }, false), fr = "C'est " + art + ' ' + (a.before ? form + ' ' + noun : noun + ' ' + form) + '.';
      return { ...base, show: (fem ? 'She' : 'He') + ' is ' + an(a.en[0] + ' ' + enJob) + '.', answers: [fr], full: fr, en: (fem ? 'She' : 'He') + ' is ' + an(a.en[0] + ' ' + enJob) + '.',
        why: 'With an adjective, only C’est ' + art + '… (never ' + (fem ? 'Elle' : 'Il') + ' est ' + art + '…). ' + whyPlace(a) + ' ' + a.id + ' agrees with ' + noun + ': ' + form + '.' + tip };
    },
    trap() {
      const t = pick(TRAPS)();
      return { topic: 'trap', word: t.word, ask: 'Fill in the blank', show: t.show, showLang: 'fr', lang: 'fr', answers: t.ans, why: t.why, hint: t.hint,
        full: t.show.replace('___', t.ans[0]).replace(/ \([^)]*\)/, ''), en: t.en };
    },
    gender() {
      const n = pick(LNOUNS), art = n.g === 'f' ? 'une' : 'un';
      return { topic: 'gender', word: n.w, ask: 'un or une?', show: "l'" + n.w, showLang: 'fr', sub: n.en, choices: ['un', 'une'], answers: [art, art + ' ' + n.w],
        why: n.w + ' is ' + (n.g === 'f' ? 'feminine' : 'masculine') + '. ' + genderTip(n), full: art + ' ' + n.w, en: (/^[aeiou]/i.test(n.en) ? 'an ' : 'a ') + n.en,
        hint: 'Think of it with un or une: un ___ or une ___?' };
    },
    fix() {
      const a = pick(pool((x) => x.on)), n = pick(NOUNS.filter((x) => fits(a, x))), pl = Math.random() < 0.45;
      const p = phrase(a, n, pl), noun = pl ? n.pl : n.sg, right = sayIt(p.art, p.form, noun, pl, a.before);
      const base = { topic: 'fix', word: a.id, ask: 'Correct the mistake, if there is one', showLang: 'fr', lang: 'fr', hint: HINT.phrase, full: right, en: (pl ? 'They are ' : "It's ") + p.en + '.' };
      if (Math.random() < 0.1) return { ...base, show: right, answers: [right, 'correct'], why: 'No mistake. ' + whyPlace(a) };
      const errs = [[sayIt(p.art, p.form, noun, pl, !a.before), whyPlace(a)]];
      const wrong = [...new Set(a.f.concat(a.alt || []))].filter((f) => f !== p.form);
      if (wrong.length) errs.push([sayIt(p.art, pick(wrong), noun, pl, a.before), 'Agreement: ' + kind(n, pl) + ', so ' + p.form + '.']);
      if (pl && a.before) errs.push([sayIt('des', p.form, noun, pl, true), 'Plural adjective before the noun: de, not des.']);
      if (p.form === a.alt) errs.push([sayIt(p.art, a.f[0], noun, pl, true), n.sg + ' starts with a vowel or silent h, so ' + a.alt + ', not ' + a.f[0] + '.']);
      const [show, why] = pick(errs);
      return { ...base, show, answers: [right], why };
    },
    two() {
      const t = twoAdj();
      const show = (t.pl ? 'Ce sont des ' : "C'est " + (t.n.g === 'f' ? 'une ' : 'un ')) + t.noun + ' (' + t.a.en[0] + ', ' + t.b.en[0] + ')';
      return { topic: 'two', word: t.a.id, ask: 'Add both adjectives', show, showLang: 'fr', lang: 'fr', answers: [t.fr], why: t.why, full: t.fr, en: t.en, hint: 'Which one is BAGS (goes before)? The other goes after.' };
    },
    opp() {
      if (Math.random() < 0.2) {
        const [x, y] = pick([['court', 'long'], ['long', 'court']]).map((id) => byId[id]);
        return { topic: 'opp', word: y.id, ask: 'The opposite', show: 'Mes cheveux ne sont pas ' + x.f[2] + ', ils sont …', showLang: 'fr', lang: 'fr', answers: [y.f[2]],
          why: 'The opposite of ' + x.id + ' is ' + y.id + '. Les cheveux is masculine plural: ' + y.f[2] + '.', hint: 'Les cheveux: masculine plural.' };
      }
      const r = Math.random(); // half from the 3A sheet's pairs, most of the rest from 3B, a few cognates
      let [x, y] = pick(r < 0.5 ? OPP.slice(0, 5) : r < 0.85 ? OPP3B : OPP.slice(5));
      if (x !== 'calme' && Math.random() < 0.5) [x, y] = [y, x];
      const X = byId[x] || CALME, Y = byId[y], s1 = who([]), s2 = who(s1.name.split(' et '));
      return { topic: 'opp', word: Y.id, ask: 'The opposite', show: s1.name + s1.verb + X.f[s1.slot] + ', mais ' + s2.name + s2.verb + '…', showLang: 'fr', lang: 'fr', answers: [Y.f[s2.slot]],
        why: 'The opposite of ' + X.id + ' is ' + Y.id + '. ' + s2.name + (s2.mixed ? ' (a mixed group counts as masculine)' : '') + ': ' + SLOT[s2.slot] + ', so ' + Y.f[s2.slot] + '.', hint: 'Opposite first, then make it agree with ' + s2.name + '.' };
    },
    fempl() {
      const a = pick(pool());
      return { topic: 'fempl', word: a.id, ask: 'Feminine plural', show: a.f[0], showLang: 'fr', lang: 'fr', answers: [a.f[3]], why: whyForm(a), hint: startsWith(a.f[3]) };
    },
    trad() {
      const r = Math.random();
      if (r < 0.4) return { ...Q.sent(), topic: 'trad' };
      if (r < 0.7) { const t = twoAdj(); return { topic: 'trad', word: t.a.id, ask: 'In French', show: t.en, showLang: 'en', lang: 'fr', answers: [t.fr], why: t.why, hint: 'C’est / Ce sont… Which adjective goes before?' }; }
      const subj = pick(Object.keys(EN_SUBJ)), verb = { Il: 'a', Elle: 'a', Ils: 'ont', Elles: 'ont' }[subj];
      const len = byId[pick(['court', 'long'])], col = byId[pick(['brun', 'châtain', 'blond', 'roux'])];
      return { topic: 'trad', word: col.id, ask: 'In French', show: EN_SUBJ[subj][1] + ' ' + len.en[0] + ', ' + col.en[0].replace('-haired', '') + ' hair.', showLang: 'en', lang: 'fr',
        answers: [subj + ' ' + verb + ' les cheveux ' + len.f[2] + ' et ' + col.f[2] + '.'], why: 'Les cheveux is always masculine plural: ' + len.f[2] + ', ' + col.f[2] + '. Both go after, joined by et.', hint: HINT.hair };
    },
  });
  // Leçon 3B1, les numéros, with the class sheet's rules (the traditional spelling the teacher uses):
  // hyphen only between two numbers both under 100 (vingt-deux, but cent deux); "et" takes no hyphen (quarante et un);
  // 21–71 take et un / et onze, 81 and 91 don't; vingt and cent take -s only when they end the number AND are multiplied;
  // mille never changes; un million, deux millions.
  const UNITS = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize'.split(' ');
  const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
  function under100(n, last) {
    if (n < 17) return UNITS[n];
    if (n < 20) return 'dix-' + UNITS[n - 10];
    if (n < 70) { const t = TENS[Math.floor(n / 10)], u = n % 10; return u === 0 ? t : u === 1 ? t + ' et un' : t + '-' + UNITS[u]; }
    if (n < 80) return n === 71 ? 'soixante et onze' : 'soixante-' + under100(n - 60);
    return n === 80 ? (last ? 'quatre-vingts' : 'quatre-vingt') : 'quatre-vingt-' + under100(n - 80);
  }
  function under1000(n, last) {
    const c = Math.floor(n / 100), r = n % 100;
    if (!c) return under100(r, last);
    const cent = c === 1 ? 'cent' : UNITS[c] + (r === 0 && last ? ' cents' : ' cent');
    return r ? cent + ' ' + under100(r, last) : cent;
  }
  // last: the number ends here (no noun-like mille after it). Millions only up to 99 here, like the sheet.
  function frNum(n) {
    if (n === 0) return 'zéro';
    const m = Math.floor(n / 1e6), k = Math.floor(n / 1000) % 1000, r = n % 1000, out = [];
    if (m) out.push(m === 1 ? 'un million' : under1000(m, true) + ' millions');
    if (k) out.push(k === 1 ? 'mille' : under1000(k, false) + ' mille');
    if (r) out.push(under1000(r, true));
    return out.join(' ');
  }
  // The rules this number's spelling depends on, for the explanation after an answer.
  function whyNum(n) {
    const w = frNum(n), out = [];
    if (/ et (un|onze)\b/.test(w)) out.push('21 to 71: et un / et onze, with no hyphen (but 81, 91: quatre-vingt-un, quatre-vingt-onze).');
    if (/-/.test(w)) out.push('Hyphens only between two numbers under 100 (vingt-deux); never next to cent, mille or million.');
    if (/quatre-vingts\b/.test(w)) out.push('quatre-vingts takes -s: vingt ends the number and is multiplied (4 × 20).');
    else if (/quatre-vingt\b|quatre-vingt-/.test(w)) out.push('quatre-vingt has no -s here: something comes after vingt' + (/quatre-vingt mille/.test(w) ? ' (mille)' : '') + '.');
    if (/cents\b/.test(w)) out.push('cents with -s: cent ends the number and is multiplied.');
    else if (/\w cent\b/.test(w)) out.push('cent has no -s here: something comes after it.');
    if (/(^|mille |millions? )cent\b/.test(w)) out.push('One hundred is just cent, never un cent.');
    if (/mille/.test(w)) out.push('mille never changes: no -s, and one thousand is just mille (never un mille).');
    if (/millions/.test(w)) out.push('millions takes -s in the plural.');
    return out.join(' ') || 'No special rule in this one: ' + w + '.';
  }
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const SHEET_NUMS = [61, 71, 81, 91, 80, 99, 124, 82, 1381, 1300, 3480, 1000081, 3200375, 1244301, 2020, 500080, 16620500];
  // Numbers that hit the rules: 60–99, round hundreds, x80, x1, thousands, millions.
  function someNumber() {
    const k = Math.random(), end = () => pick([0, 80, 21, 71, 81, 91, ri(60, 99), ri(1, 99)]);
    if (k < 0.12) return pick(SHEET_NUMS);
    if (k < 0.35) return ri(60, 99);
    if (k < 0.5) return ri(1, 9) * 100 + end();
    if (k < 0.7) return ri(1, 9) * 1000 + ri(0, 9) * 100 + end();
    if (k < 0.85) return ri(2, 999) * 1000 + ri(0, 9) * 100 + end();
    return ri(1, 20) * 1e6 + pick([0, end(), ri(1, 999) * 1000, ri(1, 999) * 1000 + ri(0, 9) * 100 + end()]);
  }
  const grouped = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
  // Nouns and adjectives from the sheet's Traduction and Leçon 3B.
  const NUM_NOUNS = [['étudiants', 'students', 'm'], ['journalistes', 'journalists', 'm'], ['animaux', 'animals', 'm'], ['dentistes', 'dentists', 'm'], ['hommes', 'men', 'm'],
    ['femmes', 'women', 'f'], ['ingénieurs', 'engineers', 'm'], ['avocats', 'lawyers', 'm'], ['artistes', 'artists', 'm'], ['musiciennes', 'musicians (f.)', 'f']];
  // "2,000,000 journalists": de / d' only when the number ends in million(s).
  function numNoun(n, noun) {
    const w = frNum(n), vowel = /^[aeiouéh]/.test(noun);
    return /millions?$/.test(w) ? w + (vowel ? " d'" : ' de ') + noun : w + ' ' + noun;
  }
  const OPS = [['+', 'plus', (a, b) => a + b], ['×', 'fois', (a, b) => a * b], ['−', 'moins', (a, b) => a - b], ['÷', 'divisé par', (a, b) => a / b]];

  Object.assign(Q, {
    num() {
      const base = { topic: 'num', word: 'num', hint: 'Hyphens only between two numbers under 100. vingt / cent take -s only at the very end.' };
      const r = Math.random();
      if (r < 0.3) {
        const n = someNumber();
        return { ...base, ask: 'Write it in numbers', show: frNum(n), showLang: 'fr', lang: 'num', answers: [String(n)], full: grouped(n), en: frNum(n), why: grouped(n) + ' = ' + frNum(n) + '. ' + whyNum(n) };
      }
      if (r < 0.55) {
        const [noun, en, g] = pick(NUM_NOUNS);
        let n;
        do { n = Math.random() < 0.5 ? ri(1, 16) * 1e6 + pick([0, 0, ri(1, 99)]) : someNumber(); } while (n < 2 || (g === 'f' && /\bun$|-un$/.test(frNum(n))));
        const fr = numNoun(n, noun), de = /millions?$/.test(frNum(n));
        return { ...base, ask: 'Write it in French', show: grouped(n) + ' ' + en, showLang: 'en', lang: 'fr', answers: [fr], full: fr, en: grouped(n) + ' ' + en,
          why: (de ? 'The number ends in million' + (n >= 2e6 ? 's' : '') + ', so add ' + (/^[aeiouéh]/.test(noun) ? 'd’' : 'de') + ' before the noun. ' : 'de / d’ only when the number ends in million(s); here it doesn’t. ') + whyNum(n) };
      }
      const n = someNumber(), w = frNum(n);
      return { ...base, ask: 'Write it in French', show: grouped(n), showLang: 'en', lang: 'fr', answers: [w], full: w, en: grouped(n), why: whyNum(n) };
    },
    numop() {
      const [sym, word, f] = pick(OPS);
      let a, b;
      if (sym === '+') { a = ri(10, 999); b = ri(10, 999); }
      else if (sym === '−') { a = ri(100, 999); b = ri(10, a - 1); }
      else if (sym === '×') { a = Math.random() < 0.5 ? ri(2, 12) : ri(100, 2000); b = a > 12 ? 2 : ri(2, 12); }
      else { b = pick([2, 2, 3, 4, 5, 10]); a = b * (Math.random() < 0.5 ? ri(2, 50) : ri(20, 500)); }
      const c = f(a, b), fr = frNum(a) + ' ' + word + ' ' + frNum(b) + ' font ' + frNum(c), alt = word === 'divisé par' ? [fr.replace(' divisé par ', ' par ')] : [];
      return { topic: 'numop', word: 'num', ask: 'Say it in French', show: grouped(a) + ' ' + sym + ' ' + grouped(b) + ' = ' + grouped(c), showLang: 'en', lang: 'fr', answers: [fr, ...alt], full: fr, en: grouped(a) + ' ' + sym + ' ' + grouped(b) + ' = ' + grouped(c),
        why: '+ plus, − moins, × fois, ÷ divisé par (or par), = font. ' + whyNum(c), hint: 'A plus / moins / fois / divisé par B font C.' };
    },
  });

  // Numbers page: any number up to max, and with tricky on, mostly the mix-ups the sheet warns about.
  const NUM_TRAPS = [
    () => ri(70, 79), () => ri(90, 99), () => ri(80, 89), // soixante-dix…, quatre-vingt-dix…, quatre-vingts / quatre-vingt-x
    () => pick([21, 31, 41, 51, 61, 71, 81, 91]), () => pick([11, 12, 13, 14, 15, 16, 17, 18, 19]), // et un / et onze vs 81, 91; seize vs dix-sept
    () => pick([80, 180, 280, 480, 680, 980, 1080, 2080]), // -s on quatre-vingts at the end
    () => ri(2, 9) * 100, () => ri(1, 9) * 100 + pick([1, 11, 21, 71, 80, 81, 91]), () => pick([100, 101, 110, 199]), // deux cents vs deux cent un; cent, never un cent
    () => pick([1000, 1001, 1080, 1100, 1300, 1381]), () => ri(2, 9) * 1000, // mille, never un mille, never milles
    () => pick([80000, 200000, 300000, 80080, 200200, 400080]), // quatre-vingt mille, deux cent mille (no -s before mille)
    () => ri(2, 99) * 1000 + ri(1, 9) * 100, () => 1e6, () => ri(2, 20) * 1e6, () => ri(1, 20) * 1e6 + pick([80, 81, 200, 1000, 80000, 200000]), // un million, deux millions
  ];
  const DIGITS = { 100: 2, 1000: 3, 1e6: 6, 1e8: 8 };
  function anyNumber(max, tricky) {
    if (tricky && Math.random() < 0.7) {
      for (let k = 0; k < 20; k++) { const n = pick(NUM_TRAPS)(); if (n <= max) return n; }
    }
    if (Math.random() < 0.15 && max > 1000) return someNumber() % max || 1000;
    const d = ri(1, DIGITS[max] || 6); // any size up to max, not just the big ones
    return Math.min(max, ri(d === 1 ? 0 : 10 ** (d - 1), 10 ** d - 1));
  }
  // mode: 'fr' (digits → French), 'digits' (French → digits), 'op' (operations), 'mix'.
  function numq(mode, max, tricky) {
    if (mode === 'mix') mode = pick(['fr', 'fr', 'digits', 'op']);
    const base = { word: 'num', hint: 'Hyphens only between two numbers under 100. vingt / cent take -s only at the very end. mille never changes.' };
    if (mode === 'op') {
      const [sym, word, f] = pick(OPS), cap = Math.min(max, 1e6), small = cap <= 100;
      let a, b;
      if (sym === '+') { a = anyNumber(Math.floor(cap / 2), tricky); b = anyNumber(Math.floor(cap / 2), tricky); }
      else if (sym === '−') { a = anyNumber(cap, tricky); b = ri(0, a); if (Math.random() < 0.4 && a > 20) b = a - pick([1, 10, 20, 9, 11]); }
      else if (sym === '×') { b = small ? ri(2, 10) : pick([2, 3, 4, 5, 10, 20, 100, 1000]); a = Math.max(1, anyNumber(Math.floor(cap / b), tricky)); }
      else { b = small ? ri(2, 10) : pick([2, 3, 4, 5, 10, 100]); a = b * Math.max(1, anyNumber(Math.floor(cap / b), tricky)); }
      const c = f(a, b), fr = frNum(a) + ' ' + word + ' ' + frNum(b) + ' font ' + frNum(c), alt = word === 'divisé par' ? [fr.replace(' divisé par ', ' par ')] : [];
      const sh = grouped(a) + ' ' + sym + ' ' + grouped(b) + ' = ' + grouped(c);
      return { ...base, topic: 'numop', ask: 'Say it in French', show: sh, showLang: 'en', lang: 'fr', answers: [fr, ...alt], full: fr, en: sh,
        why: '+ plus, − moins, × fois, ÷ divisé par (or par), = font. ' + [a, b, c].map((n) => grouped(n) + ' = ' + frNum(n)).join('; ') + '. ' + whyNum(c), hint: 'A plus / moins / fois / divisé par B font C.' };
    }
    const n = anyNumber(max, tricky), w = frNum(n);
    if (mode === 'digits') return { ...base, topic: 'num', ask: 'Write it in numbers', show: w, showLang: 'fr', lang: 'num', answers: [String(n)], full: grouped(n), en: w, why: grouped(n) + ' = ' + w + '. ' + whyNum(n) };
    return { ...base, topic: 'num', ask: 'Write it in French', show: grouped(n), showLang: 'en', lang: 'fr', answers: [w], full: w, en: grouped(n), why: whyNum(n) };
  }

  // Endings guide: how the masculine singular turns into the other forms. Checked in order, first match wins,
  // and every pattern is tested against the real forms, so a word only lands where its forms actually fit.
  // [id, title, example, note, test(m, f)]
  const cut = (w, n) => w.slice(0, w.length - n);
  const FEM = [
    ['same', 'Ends in -e: no change', 'jeune → jeune', 'Already ends in -e, so no extra -e.', (m, f) => f === m && m.endsWith('e')],
    ['inv', 'Never changes', 'marron → marron', 'These keep one form for masculine and feminine.', (m, f) => f === m],
    ['eux', '-eux → -euse', 'heureux → heureuse', 'English -ous is often French -eux: curious → curieux, nervous → nerveux.', (m, f) => m.endsWith('eux') && f === cut(m, 1) + 'se'],
    ['x', '-x → -se', 'jaloux → jalouse', 'Careful: doux → douce and roux → rousse are irregular.', (m, f) => m.endsWith('x') && f === cut(m, 1) + 'se'],
    ['f', '-f → -ve', 'sportif → sportive', 'The f softens to v.', (m, f) => m.endsWith('f') && f === cut(m, 1) + 've'],
    ['el', '-el → -elle', 'cruel → cruelle', 'Double the l, then -e.', (m, f) => m.endsWith('el') && f === m + 'le'],
    ['il', '-il → -ille', 'gentil → gentille', 'Double the l, then -e.', (m, f) => m.endsWith('il') && f === m + 'le'],
    ['en', '-en → -enne', 'italien → italienne', 'Double the n, then -e. Most nationalities and jobs in -ien.', (m, f) => m.endsWith('en') && f === m + 'ne'],
    ['on', '-on → -onne', 'bon → bonne', 'Double the n, then -e.', (m, f) => m.endsWith('on') && f === m + 'ne'],
    ['er', '-er → -ère', 'fier → fière', 'Add -e and put a grave accent on the e before the r.', (m, f) => m.endsWith('er') && f === cut(m, 2) + 'ère'],
    ['et', '-et → -ète', 'inquiet → inquiète', 'Add -e and put a grave accent on the e before the t.', (m, f) => m.endsWith('et') && f === cut(m, 2) + 'ète'],
    ['s', '-s → -sse', 'gros → grosse', 'Only a few: most -s words just add -e (anglais → anglaise, mauvais → mauvaise).', (m, f) => m.endsWith('s') && f === m + 'se'],
    ['g', '-g → -gue', 'long → longue', 'Add -ue so the g stays hard.', (m, f) => m.endsWith('g') && f === m + 'ue'],
    ['eur', '-eur → -euse', 'coiffeur → coiffeuse', 'Careful: ingénieur → ingénieure just adds -e.', (m, f) => m.endsWith('eur') && f === cut(m, 1) + 'se'],
    ['eau', '-eau → -elle', 'beau → belle', 'Also bel / nouvel before a vowel in the masculine.', (m, f) => m.endsWith('eau') && f === cut(m, 3) + 'elle'],
    ['reg', 'Regular: + e', 'petit → petite', 'Most adjectives: just add -e.', (m, f) => f === m + 'e'],
    ['irr', 'Irregular: learn by heart', 'vieux → vieille', 'No pattern to follow.', () => true],
  ];
  const PLURAL = [
    ['inv', 'Never changes', 'marron → marron', 'Not even in the plural: des chats marron.', (m, p, a) => a.f.every((x) => x === m)],
    ['sx', 'Ends in -s or -x: no change', 'heureux → heureux', 'Already ends in -s or -x, so no extra -s (masculine plural only; the feminine still adds -s: heureuses).', (m, p) => p === m && /[sx]$/.test(m)],
    ['al', '-al → -aux', 'génial → géniaux', 'Masculine plural only: the feminine is regular (géniales, amicales).', (m, p) => m.endsWith('al') && p === cut(m, 2) + 'aux'],
    ['eau', '-eau → -eaux', 'beau → beaux', 'Add -x, not -s.', (m, p) => m.endsWith('eau') && p === m + 'x'],
    ['reg', 'Regular: + s', 'petit → petits', 'Most adjectives: just add -s. The feminine plural is almost always feminine + s.', (m, p) => p === m + 's'],
    ['irr', 'Other', 'homme d’affaires → hommes d’affaires', 'In a two-word name, the first word takes the -s.', () => true],
  ];
  const endingOf = (a) => ({ fem: FEM.find((x) => x[4](a.f[0], a.f[1], a))[0], pl: PLURAL.find((x) => x[4](a.f[0], a.f[2], a))[0] });

  // Devoir 3B: the format the test follows. I profession from a clue, II feminine + synonym, III antonym,
  // IV number + noun + adjectives in the feminine, V numbers and operations (num / numop), VI translation.
  const an = (w) => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
  const PW = (id, f, en) => ({ id, f, en: [en] }); // words the devoir uses in a prompt only (never the answer)
  const BRAVE = PW('brave', ['brave', 'brave', 'braves', 'braves'], 'brave'), ANXIEUX = PW('anxieux', ['anxieux', 'anxieuse', 'anxieux', 'anxieuses'], 'anxious');
  const LENT = PW('lent', ['lent', 'lente', 'lents', 'lentes'], 'slow');
  const word = (x) => (typeof x === 'string' ? byId[x] : x);
  const enOf = (a) => (a.id === 'travailleur' ? 'hardworking' : a.en[0]);
  const FIELDS = [['les structures', 'structures', 'architecte'], ["l'IA", 'AI', 'ingénieur'], ['les investissements', 'investments', "homme d'affaires"],
    ["l'hôpital", 'the hospital', 'médecin'], ['la justice', 'justice', 'avocat'], ['les cheveux', 'hair', 'coiffeur'], ['la musique', 'music', 'musicien'],
    ['le sport', 'sport', 'athlète'], ["l'art", 'art', 'artiste']];
  const enJob = (j, fem) => (fem && j.id === "homme d'affaires" ? 'businesswoman' : j.en[0]);
  const femNote = (j) => (j.f[1] === j.f[0] ? j.note || 'Same word for a man or a woman.' : j.note || j.id + ' → ' + j.f[1] + '.');
  const SYN = [['méchant', 'cruel', 'antipathique'], [BRAVE, 'courageux'], [ANXIEUX, 'inquiet', 'nerveux'], ['ennuyeux', 'pénible'], ['sportif', 'actif'],
    ['drôle', 'amusant'], ['triste', 'malheureux'], ['gentil', 'sympathique']];
  // [masculine, feminine, plural]
  const MF = [['Mes grands-pères', 'Mes grands-mères', 1], ['Mon époux', 'Mon épouse', 0], ["Cet homme d'affaires", "Cette femme d'affaires", 0],
    ['Mon coiffeur', 'Ma coiffeuse', 0], ['Mon fils', 'Ma fille', 0], ['Mon frère', 'Ma sœur', 0], ['Mes amis', 'Mes amies', 1], ['Cet homme', 'Cette femme', 0],
    ['Mes musiciens', 'Mes musiciennes', 1], ['Ce garçon', 'Cette fille', 0]];
  const ANT = [['travailleur', 'paresseux'], ['paresseux', 'travailleur'], ['méchant', 'gentil'], ['cruel', 'gentil'], ['faible', 'fort'], ['fort', 'faible'],
    [LENT, 'rapide'], ['pénible', 'agréable'], ['triste', 'heureux'], ['malheureux', 'heureux'], ['ennuyeux', 'intéressant'], ['antipathique', 'sympathique']];
  // [subject, pronoun, slot, English subject]
  const ASK = [['Tes élèves', 'ils', 2, 'your students'], ['Ta sœur', 'elle', 1, 'your sister'], ['Tes chiens', 'ils', 2, 'your dogs'], ['Mon frère', 'il', 0, 'my brother'],
    ['Tes enfants', 'ils', 2, 'your children'], ['Tes amies', 'elles', 3, 'your friends'], ['Ton père', 'il', 0, 'your father'], ['Ta mère', 'elle', 1, 'your mother']];
  // People nouns for "300 bons musiciens favoris" → "trois cents bonnes musiciennes favorites": [masc. pl., fem. pl., English].
  const PEOPLE = ['travailleur', 'musicien', 'avocat', 'coiffeur', 'ingénieur', "homme d'affaires", 'athlète', 'artiste', 'dentiste', 'journaliste']
    .map((id) => [byId[id].f[2], byId[id].f[3], byId[id].en[0] + 's', id]).concat([['chiens', 'chiennes', 'dogs', 'chien'], ['amis', 'amies', 'friends', 'ami']]);
  const personAdj = () => pool((x) => x.on.includes('p') && x.group !== 'job' && x.group !== 'nat' && !x.hair);
  function adjPair() {
    const fit = personAdj();
    let a = pick(fit), b = Math.random() < 0.6 ? pick(fit) : null;
    while (b && (a === b || (a.before && b.before))) b = pick(fit);
    const list = b ? [a, b] : [a];
    return { a, bef: list.find((x) => x.before), aft: list.filter((x) => !x.before) };
  }
  const withAdj = (t, noun, slot) => (t.bef ? t.bef.f[slot] + ' ' : '') + noun + (t.aft.length ? ' ' + t.aft.map((x) => x.f[slot]).join(' et ') : '');
  const bigNum = () => pick([ri(2, 999), ri(2, 999), pick([100, 200, 300, 80, 180, 280, 480, 680, 81, 91, 71, 21, 481]), someNumber(), 1e6 * ri(1, 16)]);
  function jobWith(j, fem, a) {
    const g = fem && j.id !== 'médecin' ? 'f' : 'm', noun = j.f[g === 'f' ? 1 : 0], art = g === 'f' ? 'une' : 'un';
    const form = formFor(a, { g, v: /^[aeiouéèh]/.test(noun) }, false);
    return { fr: art + ' ' + (a.before ? form + ' ' + noun : noun + ' ' + form), en: an(a.en[0] + ' ' + enJob(j, fem)), form, noun };
  }
  Object.assign(Q, {
    prof() {
      const [clue, en, id] = pick(FIELDS), j = byId[id], fem = Math.random() < 0.5, name = pick(NAMES[fem ? 'f' : 'm']), job = j.f[fem ? 1 : 0];
      const fr = name + ' est ' + job + '.';
      return { topic: 'prof', word: id, ask: 'Quelle est sa profession ?', show: cap(clue) + ' / ' + name, showLang: 'fr', sub: en, lang: 'fr',
        answers: [fr, (fem ? 'Elle' : 'Il') + ' est ' + job + '.'], full: fr, en: name + ' is ' + an(enJob(j, fem)) + '.', hint: 'Name + est + job, with no un / une.',
        why: cap(clue) + ' → ' + j.id + '. No adjective, so no article: ' + fr + (fem ? ' ' + name + ' is a woman: ' + femNote(j) : '') };
    },
    syn() {
      const g = pick(SYN).map(word), others = (x) => g.filter((y) => y !== x && byId[y.id]), x = pick(g.filter((y) => others(y).length)), ys = others(x);
      const [m, f, pl] = pick(MF), fav = Math.random() < 0.25, fv = byId.favori, ms = pl ? 2 : 0, fs = pl ? 3 : 1, v = pl ? ' sont ' : ' est ';
      const show = m + (fav ? ' ' + fv.f[ms] : '') + v + x.f[ms] + '.';
      const answers = ys.map((y) => f + (fav ? ' ' + fv.f[fs] : '') + v + y.f[fs] + '.');
      const bits = [m + ' → ' + f + '.', 'Same meaning as ' + x.id + ': ' + ys.map((y) => y.id).join(' or ') + '.', 'Feminine ' + (pl ? 'plural' : 'singular') + ': ' + ys.map((y) => y.f[fs]).join(' / ') + (fav ? ', and favorite' + (pl ? 's' : '') : '') + '.'];
      if (f.startsWith('Mon ')) bits.push('mon, not ma, before a vowel: mon épouse.');
      return { topic: 'syn', word: ys[0].id, ask: 'Mettez au féminin + un synonyme', show, showLang: 'fr', lang: 'fr', answers, why: bits.join(' '), hint: 'Make the person feminine, then swap the adjective for one that means the same.' };
    },
    ant() {
      const [s, pr, slot, ens] = pick(ASK), pl = slot > 1;
      if (Math.random() < 0.12) {
        const fier = byId.fier, y = fier.f[slot], q = s + ', ' + (pl ? 'ont-' : 'a-t-') + pr + ' honte de leur performance ? Non, ' + pr + (pl ? ' sont' : ' est') + '…';
        return { topic: 'ant', word: 'fier', ask: 'Utilisez un antonyme', show: q, showLang: 'fr', lang: 'fr', answers: [y, 'Non, ' + pr + (pl ? ' sont ' : ' est ') + y], hint: 'The opposite of being ashamed?',
          why: 'avoir honte (to be ashamed) ↔ fier (proud). Agree with ' + s.toLowerCase() + ': ' + y + '.', full: q.replace('…', ' ' + y + '.'), en: (pl ? 'Are ' : 'Is ') + ens + ' ashamed? No, ' + (pl ? 'they are' : slot ? 'she is' : 'he is') + ' proud.' };
      }
      const [x, y] = pick(ANT).map(word), q = s + ', ' + (pl ? 'sont-' : 'est-') + pr + ' ' + x.f[slot] + ' ? Mais non, ' + pr + (pl ? ' sont' : ' est') + '…';
      return { topic: 'ant', word: y.id, ask: 'Utilisez un antonyme', show: q, showLang: 'fr', lang: 'fr', answers: [y.f[slot], 'Mais non, ' + pr + (pl ? ' sont ' : ' est ') + y.f[slot]],
        hint: 'Opposite first, then make it agree with ' + s.toLowerCase() + '.', why: 'The opposite of ' + x.id + ' is ' + y.id + '. ' + cap(pr) + ': ' + SLOT[slot] + ', so ' + y.f[slot] + '.' + (y.note && slot ? ' ' + y.note : ''),
        full: q.replace('…', ' ' + y.f[slot] + '.'), en: (pl ? 'Are ' : 'Is ') + ens + ' ' + enOf(x) + '? No, ' + (pl ? 'they are' : slot ? 'she is' : 'he is') + ' ' + enOf(y) + '.' };
    },
    numadj() {
      const n = bigNum(), [m, f, , pid] = pick(PEOPLE), t = adjPair();
      const show = grouped(n) + ' ' + withAdj(t, m, 2), ans = numNoun(n, withAdj(t, f, 3));
      const bits = [whyNum(n), m + ' → ' + f + '.', t.bef ? t.bef.id + ' goes before the noun, the rest after.' : 'None of them is BAGS: after the noun' + (t.aft.length > 1 ? ', joined by et.' : '.'),
        'Feminine plural: ' + [t.bef].concat(t.aft).filter(Boolean).map((a) => a.f[3]).join(', ') + '.'];
      if (/millions?$/.test(frNum(n))) bits.push('Ends in million(s): de / d’ before the noun.');
      if (pid === 'chien') bits.push('chien → chienne (a female dog).');
      return { topic: 'numadj', word: t.a.id, ask: 'Écrivez le numéro, mettez le nom et les adjectifs au féminin', show, showLang: 'fr', lang: 'fr', answers: [ans], why: bits.join(' '),
        hint: 'Spell the number, then make the noun and every adjective feminine plural.' };
    },
    trad3b() {
      const r = Math.random();
      if (r < 0.4) {
        const j = pick(pool((x) => x.group === 'job')), fem = Math.random() < 0.5, a = pick(personAdj()), j2 = pick(pool((x) => x.group === 'job' && x !== j)), b = pick(personAdj());
        const [rel, fr2, g2] = pick([['brother', 'son frère', 0], ['sister', 'sa sœur', 1], [fem ? 'husband' : 'wife', fem ? 'son époux' : 'son épouse', fem ? 0 : 1], ['friend (m.)', 'son ami', 0], ['friend (f.)', 'son amie', 1]]);
        const en2 = (fem ? 'her ' : 'his ') + rel; // son / sa follow the noun, not the owner
        const p1 = jobWith(j, fem, a), p2 = jobWith(j2, g2, b), fr = "C'est " + p1.fr + ', mais ' + fr2 + ' est ' + p2.fr + '.';
        return { topic: 'trad3b', word: j.id, ask: 'Traduisez', show: (fem ? 'She' : 'He') + ' is ' + p1.en + ', but ' + en2 + ' is ' + p2.en + '.', showLang: 'en', lang: 'fr', answers: [fr],
          hint: 'He / she is + adjective + job → only C’est un / une…', why: 'He / she + an adjective with the job: only C’est ' + p1.fr.split(' ')[0] + '…, never ' + (fem ? 'Elle' : 'Il') + ' est un…. After a noun subject (' + fr2 + '), est un / une … is fine. ' + whyPlace(a) + (j.id === 'médecin' || j2.id === 'médecin' ? ' médecin is always masculine: un médecin.' : '') };
      }
      if (r < 0.75) {
        const n = bigNum(), a = pick(pool((x) => x.on && x.group !== 'job' && x.group !== 'nat')), nn = pick(NOUNS.filter((x) => fits(a, x)));
        const p = phrase(a, nn, true), rest = p.fr.slice(p.art.length + 1), fr = numNoun(n, rest);
        return { topic: 'trad3b', word: a.id, ask: 'Traduisez', show: grouped(n) + ' ' + a.en[0] + ' ' + nn.enp, showLang: 'en', lang: 'fr', answers: [fr],
          hint: 'Spell the number. No des after a number; de only after million(s).', why: whyNum(n) + ' ' + whyPlace(a) + ' ' + nn.sg + ' is ' + (nn.g === 'f' ? 'feminine' : 'masculine') + ' plural: ' + p.form + '.' + (/millions?$/.test(frNum(n)) ? ' Ends in million(s): de / d’.' : '') };
      }
      const pairs = NOUNS.filter((x) => x.k === 'p' || x.k === 'a'), n1 = pick(pairs), n2 = pick(pairs.filter((x) => x !== n1));
      const a = pick([1e6 * ri(2, 16), 1e6, ri(2, 999), someNumber()]), b = pick([1000, ri(2, 999) * 1000, ri(60, 99), someNumber()]);
      const fr = numNoun(a, n1.pl) + ' et ' + numNoun(b, n2.pl);
      return { topic: 'trad3b', word: 'num', ask: 'Traduisez', show: grouped(a) + ' ' + n1.enp + ' and ' + grouped(b) + ' ' + n2.enp, showLang: 'en', lang: 'fr', answers: [fr],
        hint: 'de / d’ only when the number ends in million(s). One thousand is just mille.', why: (whyNum(a) + ' ' + whyNum(b)).trim() };
    },
  });
  const DEVOIR = [
    ['prof', 'I', 'Quelle est leur profession ?', 'Name + est + profession (no un / une). Watch the feminine: Jeanne est ingénieure, Lucie est coiffeuse, but Jacqueline est médecin.', 6],
    ['syn', 'II', 'Les synonymes', 'Put it in the feminine and use a synonym for the adjective. Ex: Mon fils est joli → Ma fille est belle.', 4],
    ['ant', 'III', 'Les antonymes', 'Answer with the opposite adjective, agreeing with who it describes.', 6],
    ['numadj', 'IV', 'Le numéro + le nom et les adjectifs au féminin', 'Write the number out, and put the noun and the adjective(s) in the feminine.', 4],
    ['numop', 'V', 'Les numéros et les opérations', 'Write the numbers and the operation in French: plus, moins, fois, divisé par… font…', 4],
    ['trad3b', 'VI', 'Traduction', 'Translate into French.', 5],
  ];
  // BEGIN NOTES DATA (generated from french-notes-synthesis.md: one lesson per section, every vocab word; WORDS skips the 3A1 / 3B adjectives already in ADJ)
  const SECTIONS = [{"id": "1A", "unit": 1, "title": "Greetings and polite phrases", "points": ["**Hello**: Bonjour (monsieur / madame) is the polite hello, Bonsoir is good evening, Salut is hi.", "**How are you?**: Ça va? or Comment ça va? Use Comment vas-tu? with a friend and Comment allez-vous? formally.", "**Answers**: Ça va bien / mal, Comme ci, comme ça (so-so), Pas mal, Je vais bien.", "**Goodbyes**: Au revoir, À plus tard (see you later), À bientôt (see you soon), À demain (see you tomorrow), À tout à l'heure (see you in a bit), Bonne journée (have a good day).", "**Reply to Merci**: De rien, Il n'y a pas de quoi, Je t'en prie / Je vous en prie.", "**tu vs vous**: switch every te / toi to vous: Et toi? / Et vous?, S'il te plaît / S'il vous plaît, Excuse-moi / Excusez-moi.", "**Your name**: Je m'appelle… The l doubles in the je and tu forms (je m'appelle, tu t'appelles) but not in vous vous appelez.", "**Puis-je + infinitive?** (May I…?) is the only inversion allowed with je: Puis-je aller aux toilettes?"], "table": {"head": ["Informal (tu)", "Formal (vous)"], "rows": [["Comment vas-tu?", "Comment allez-vous?"], ["Et toi?", "Et vous?"], ["Comment t'appelles-tu?", "Comment vous appelez-vous?"], ["Je te présente…", "Je vous présente…"], ["S'il te plaît", "S'il vous plaît"], ["Excuse-moi", "Excusez-moi"], ["Je t'en prie", "Je vous en prie"]]}, "examples": [["Nice to meet you.", "Enchanté(e)."], ["What's your name? (to a friend)", "Comment t'appelles-tu?"], ["What's your name? (formal)", "Comment vous appelez-vous?"], ["May I go to the restroom?", "Puis-je aller aux toilettes?"], ["I don't understand.", "Je ne comprends pas."]], "mistakes": [["Bonne journée = see you tomorrow", "Bonne journée = have a good day (see you tomorrow is À demain)"], ["À tout à l'heure = together", "À tout à l'heure = see you in a bit"], ["Comment t'appelle-tu?", "Comment t'appelles-tu?"]], "remember": "Comment t'appelles-tu: the tu form ends in -s, and Bonne journée means have a good day, not see you tomorrow.", "areas": ["words"], "drills": []}, {"id": "1A.2", "unit": 1, "title": "Numbers 0–60", "points": ["**et only in 21, 31, 41, 51**: vingt et un, trente et un, with no hyphens. Every other compound is hyphenated: vingt-deux, trente-quatre.", "**un agrees with the noun**: vingt et un étudiants, but vingt et une étudiantes.", "**zéro** always takes its accent.", "**A number replaces the article**: deux étudiants, never des deux étudiants.", "**Il y a** (there is / there are) + un / une / des or a number: Il y a onze étudiants ici.", "**Negative il y a**: il n'y a pas de / d' + noun, so un / une / des become de: Il n'y a pas d'objets.", "**Il y a combien de + plural noun?** asks how many: Il y a combien d'ordinateurs?", "**Qu'est-ce que c'est?** is answered with C'est un / une… or Ce sont des…; **Qui est-ce?** is answered with C'est + person."], "table": {"head": ["#", "French", "#", "French"], "rows": [["0", "zéro", "20", "vingt"], ["11", "onze", "21", "vingt et un"], ["12", "douze", "22", "vingt-deux"], ["13", "treize", "30", "trente"], ["14", "quatorze", "31", "trente et un"], ["15", "quinze", "40", "quarante"], ["16", "seize", "50", "cinquante"], ["17", "dix-sept", "60", "soixante"]]}, "examples": [["There are eleven students here.", "Il y a onze étudiants ici."], ["There are no objects.", "Il n'y a pas d'objets."], ["How many computers are there?", "Il y a combien d'ordinateurs?"], ["twenty-one students (f.)", "vingt et une étudiantes"], ["There is no television.", "Il n'y a pas de télévision."]], "mistakes": [["zero", "zéro"], ["Il y a combien de télévision?", "Il y a combien de télévisions?"], ["trente et quatre", "trente-quatre"], ["proffeser", "professeur"]], "remember": "Il y a combien de always takes a plural noun, and zéro needs its accent.", "areas": ["accents"], "drills": []}, {"id": "1B", "unit": 1, "title": "Classroom vocabulary, articles, gender", "points": ["**Definite articles (the)**: le (m.), la (f.), l' before a vowel, les (plural).", "**Indefinite articles (a / some)**: un (m.), une (f.), des (plural).", "**Feminine and plural**: add -e for the feminine (étudiant → étudiante, ami → amie) and -s for the plural.", "**Special feminines**: acteur → actrice, chanteur → chanteuse.", "**Fixed gender**: la personne is feminine even for a man (M. Diop est une personne); professeur works for both (un / une professeur).", "**Irregular plurals**: -eau → -eaux (bureau → bureaux), -al → -aux (animal → animaux).", "**Genders to memorize**: le sac à dos, la bibliothèque, le lycée, une horloge, l'université (f.).", "**Articles**: a plural noun needs one (Des camarades de classe sont ici), but a number replaces it (trois chanteurs)."], "table": {"head": ["", "masculine", "feminine", "plural"], "rows": [["the", "le (l' before a vowel)", "la (l' before a vowel)", "les"], ["a / some", "un", "une", "des"]]}, "examples": [["the backpack", "le sac à dos"], ["the library", "la bibliothèque"], ["a clock", "une horloge"], ["M. Diop is a person.", "M. Diop est une personne."], ["some desks", "des bureaux"]], "mistakes": [["la sac à dos", "le sac à dos"], ["le bibliothèque", "la bibliothèque"], ["Il y a trois des chanteurs", "Il y a trois chanteurs"], ["Camarades de classe sont ici", "Des camarades de classe sont ici"]], "remember": "It's le sac à dos and la bibliothèque, the two genders you got wrong again and again.", "areas": ["nouns", "neg"], "drills": []}, {"id": "1B.1", "unit": 1, "title": "être, and C'est vs Il est", "points": ["**être**: je suis, tu es, il / elle / on est, nous sommes, vous êtes, ils / elles sont.", "**tu, vous, on**: tu is one friend or family member; vous is formal or plural (vous êtes professeurs); on always takes the il form (on est). Any group with a man takes ils.", "**C'est / Ce sont + article or possessive + noun**: C'est un problème. Ce sont des amis. C'est ma mère.", "**Il / Elle est + adjective or place**: Elle est petite. Il est dans la bibliothèque.", "**Professions with il / elle / ils / elles**: you choose: Il est chanteur (no article) or C'est un chanteur (with article).", "**Professions with je / tu / nous / vous**: no article, no choice: Je suis professeur.", "**Profession + adjective**: only C'est un…: C'est un professeur patient.", "**Il y a for there is / there are**: Il y a des étudiants français, never Ce sont or C'est."], "table": {"head": ["Singular", "Plural"], "rows": [["je suis", "nous sommes"], ["tu es", "vous êtes"], ["il / elle / on est", "ils / elles sont"]]}, "examples": [["It's a difficult problem.", "C'est un problème difficile."], ["She is a polite friend.", "C'est une copine polie."], ["He is a singer.", "Il est chanteur. / C'est un chanteur."], ["I am a teacher.", "Je suis professeur."], ["Who is that? It's Bart Simpson.", "Qui est-ce? C'est Bart Simpson."]], "mistakes": [["Je suis un chanteur", "Je suis chanteur"], ["Elle est copine", "C'est une copine"], ["Il est un problème difficile", "C'est un problème difficile"], ["Ce sont des étudiants français (there are…)", "Il y a des étudiants français"]], "remember": "With an article or a possessive before the noun, use C'est / Ce sont, never Il / Elle est.", "areas": ["cestil"], "drills": []}, {"id": "1B.2", "unit": 1, "title": "Adjectives and nationalities", "points": ["**Ends in -e**: same for masculine and feminine: égoïste, russe, sincère.", "**Ends in a consonant or -é**: add -e for the feminine: amusante, occupée, américaine.", "**-ien → -ienne**: italienne, canadienne, coréenne.", "**Plural**: add -s; amical → amicaux in the masculine plural (amicales is regular).", "**Mixed groups**: any group with a man takes the masculine plural: Henri et moi, nous sommes français.", "**After the noun**: un étudiant intéressant, un professeur français (the exceptions, like petit, are in 3A.1).", "**Nationalities are lowercase**: américain, italienne, français.", "**Test synonyms and antonyms**: honnête = sincère, timide = réservé, brillant = intelligent; généreux ≠ égoïste, ennuyant ≠ amusant."], "table": null, "examples": [["She is Italian.", "Elle est italienne."], ["Henri and I are French.", "Henri et moi, nous sommes français."], ["fifteen friendly animals", "quinze animaux amicaux"], ["fifty-one interesting things", "cinquante et une choses intéressantes"], ["an interesting student", "un étudiant intéressant"]], "mistakes": [["italiene", "italienne"], ["Maria-Luisa est Italienne", "Maria-Luisa est italienne"], ["problèmes importantes", "problèmes importants"], ["ils sont copines", "elles sont copines"]], "remember": "Nationalities are lowercase, and -ien doubles the n in the feminine: italienne.", "areas": ["fem"], "drills": ["sent"]}, {"id": "2A", "unit": 2, "title": "School subjects, avoir, opinions", "points": ["**avoir**: j'ai, tu as, il / elle / on a, nous avons, vous avez, ils / elles ont.", "**Subject genders**: most subjects are feminine (la chimie, la physique); l'art, le droit and all languages are masculine; les mathématiques is always plural.", "**Subjects take le / la / les**: J'étudie le français. After parler, a language takes no article: Je parle anglais.", "**Languages are lowercase**: le français, l'espagnol, le chinois.", "**Giving opinions**: J'aime (bien) le français parce que c'est utile. Je n'aime pas (tellement) les maths parce que c'est difficile.", "**After c'est, the adjective stays masculine singular**: c'est amusant, c'est différent.", "**parce que + il → parce qu'il**.", "**de with no article**: beaucoup de livres, un cours d'art."], "table": {"head": ["Singular", "Plural"], "rows": [["j'ai", "nous avons"], ["tu as", "vous avez"], ["il / elle / on a", "ils / elles ont"]]}, "examples": [["I study French.", "J'étudie le français."], ["I speak English.", "Je parle anglais."], ["I like French because it's useful.", "J'aime le français parce que c'est utile."], ["I don't really like math because it's difficult.", "Je n'aime pas tellement les maths parce que c'est difficile."], ["an art class", "un cours d'art"]], "mistakes": [["c'est différente / c'est amusante", "c'est différent / c'est amusant"], ["parce que il", "parce qu'il"], ["J'étudie français", "J'étudie le français"], ["beaucoup de des livres", "beaucoup de livres"]], "remember": "After c'est the adjective stays masculine singular: c'est amusant, never c'est amusante.", "areas": ["verbs"], "drills": []}, {"id": "2A.1", "unit": 2, "title": "Present tense of -ER verbs", "points": ["**Endings**: drop -er and add -e, -es, -e, -ons, -ez, -ent: je parle, nous parlons, ils parlent.", "**Same sound**: the je, tu, il and ils forms all sound like parl.", "**je → j'** before a vowel or mute h: j'aime, j'habite, j'oublie, j'arrive, j'étudie, j'adore.", "**-ger and -cer verbs**: keep the e in nous mangeons, partageons, voyageons; use ç in nous commençons.", "**Built-in prepositions**: chercher = look for, regarder = look at, écouter = listen to, retrouver = meet up with. Never add pour, à or avec.", "**Second verb stays in the infinitive**: after aimer, adorer, détester or aimer mieux: Il déteste travailler.", "**que and de**: penser que needs que before a clause; oublier de + infinitive.", "**Watch the meaning**: passer un examen = to take an exam, poser une question = to ask a question, demander = to ask for, visiter = to visit a place."], "table": {"head": ["Singular", "Plural"], "rows": [["je parle", "nous parlons"], ["tu parles", "vous parlez"], ["il / elle / on parle", "ils / elles parlent"]]}, "examples": [["I forget.", "J'oublie."], ["We begin.", "Nous commençons."], ["I'm looking for Mr. Diop.", "Je cherche Mr. Diop."], ["I'm meeting up with friends.", "Je retrouve des amis."], ["He hates to work.", "Il déteste travailler."]], "mistakes": [["Je adore", "J'adore"], ["beginnons", "commençons"], ["aimons mieux regardons", "aimons mieux regarder"], ["Je retrouve avec l'enseignant", "Je retrouve l'enseignant"]], "remember": "Elide je before a vowel (j'adore, j'oublie) and build from the French verb: nous commençons, with ç.", "areas": ["elide", "verbs"], "drills": []}, {"id": "2A.2", "unit": 2, "title": "Negation and questions", "points": ["**ne … pas** wraps the conjugated verb, and ne becomes n' before a vowel: Je n'aime pas parler.", "**pas de**: after a negative, un / une / des become de / d': Il n'y a pas de problème. Il n'a pas d'amis.", "**Intonation**: Tu manges? You can add …, n'est-ce pas? or …, d'accord?", "**Est-ce que + statement**: Est-ce que tu manges? It becomes est-ce qu' before a vowel: Est-ce qu'elle mange?", "**Inversion**: verb-hyphen-pronoun, with ne…pas around the block: Ne manges-tu pas? Never invert je (except Puis-je) and never mix inversion with est-ce que.", "**-t-** goes between a verb ending in a vowel and il / elle / on: Parle-t-il? A-t-elle? il y a becomes y a-t-il.", "**Noun subjects**: say the noun first, then the verb and a matching pronoun: Le professeur parle-t-il?", "**Si** is yes to a negative question: N'es-tu pas étudiant? Si, je suis étudiant."], "table": {"head": ["French", "English", "Example"], "rows": [["Comment", "how", "Comment étudiez-vous?"], ["Pourquoi", "why (answer: parce que)", "Pourquoi étudies-tu?"], ["Quand", "when", "Quand voyages-tu?"], ["Où", "where", "Où habites-tu?"], ["Que / Qu'", "what", "Qu'aimes-tu?"], ["Qui", "who", "Qui rencontrez-vous?"]]}, "examples": [["Does the teacher speak?", "Le professeur parle-t-il?"], ["Isn't there a gym?", "N'y a-t-il pas de gymnase?"], ["Who do you work with?", "Avec qui travailles-tu?"], ["Aren't you a student? Yes, I am.", "N'es-tu pas étudiant? Si, je suis étudiant."], ["He has no friends.", "Il n'a pas d'amis."]], "mistakes": [["Donne-il?", "Donne-t-il?"], ["Retrouvent-les étudiants?", "Les étudiants retrouvent-ils?"], ["Oui, je parle (to a negative question)", "Si, je parle"], ["Avec qui est-ce que travailles-tu?", "Avec qui travailles-tu?"]], "remember": "Answer a negative question with Si, not Oui, and invert only pronouns: Les étudiants ont-ils?", "areas": ["neg", "si"], "drills": []}, {"id": "IMP", "unit": 2, "title": "The imperative (commands)", "points": ["**No subject pronoun**: a command never has tu, nous or vous in front: Mange! Parlons! Voyagez!", "**Three forms**: tu for one person, nous for let's, vous for polite or a group.", "**tu form of -er verbs drops the -s**: Mange! Donne! Étudie!", "**Negative**: ne … pas goes around the verb: Ne mange pas! N'habitons pas à Boston.", "**être and avoir are irregular**: sois, soyons, soyez; aie, ayons, ayez.", "**pas de in negative commands**: N'aie pas de chance. N'ayez pas d'amis inutiles.", "**Questions keep the -s**: Téléphones-tu? The no-s rule is for commands only."], "table": {"head": ["Verb", "tu", "nous", "vous"], "rows": [["parler", "parle", "parlons", "parlez"], ["être", "sois", "soyons", "soyez"], ["avoir", "aie", "ayons", "ayez"]]}, "examples": [["Give the homework!", "Donne les devoirs!"], ["Don't be late.", "Ne sois pas en retard."], ["Attend class at 1 PM sharp.", "Assistez au cours à treize heures pile."], ["Let's not live in Boston.", "N'habitons pas à Boston."], ["Don't go home before.", "Ne rentre pas avant."]], "mistakes": [["Donnes les devoirs!", "Donne les devoirs!"], ["Nous n'ayons pas raison.", "N'ayons pas raison."], ["Tu ne rentre pas avant.", "Ne rentre pas avant."], ["n'ayez pas des amis inutiles", "n'ayez pas d'amis inutiles"]], "remember": "Never write the subject in a command (it cost you 7 points on the Unité 2 test), and drop the -s in the tu form: Donne!", "areas": ["imper"], "drills": []}, {"id": "2B", "unit": 2, "title": "Days and time expressions; ce/cet, contractions, quel", "points": ["**Days**: lundi, mardi (Tuesday), mercredi, jeudi, vendredi, samedi, dimanche; the French week starts on Monday.", "**lundi vs le lundi**: lundi = this Monday, once; le lundi = every Monday. On and in are not translated.", "**an vs année**: an goes with numbers (dans 4 ans); année goes with ce / cette or an adjective (cette année, Bonne année!).", "**soir vs soirée**: ce soir = tonight, une soirée = an evening event or party. Likewise ce matin vs une matinée (the whole morning).", "**premier and dernier go before, prochain goes after**: le premier jour, le dernier cours, la semaine prochaine.", "**cet** is masculine before a vowel or mute h: cet ami, cet après-midi. The plural is ces; cettes doesn't exist.", "**Contractions**: à + le = au, à + les = aux, de + le = du, de + les = des; à la, à l', de la, de l' don't change.", "**What**: Que + inverted verb, Quel / Quels / Quelle / Quelles + noun (agrees), Qu'est-ce que + statement, quoi after a preposition."], "table": {"head": ["Form", "Use", "Example"], "rows": [["ce", "masculine", "ce garçon"], ["cet", "masculine before a vowel or mute h", "cet ami, cet après-midi"], ["cette", "feminine", "cette fille"], ["ces", "plural", "ces choses"]]}, "examples": [["this afternoon", "cet après-midi"], ["next year", "l'année prochaine"], ["the first day of the week", "le premier jour de la semaine"], ["It's the gentleman's pen.", "C'est le stylo du monsieur."], ["What do you study?", "Qu'est-ce que tu étudies?"]], "mistakes": [["ce après-midi", "cet après-midi"], ["Quels notes", "Quelles notes"], ["Dans 4 années", "Dans 4 ans"], ["le devoir dernier", "le dernier devoir"]], "remember": "Use cet before a masculine vowel (cet après-midi, cet ami), and make quel agree with its noun: Quelles notes.", "areas": ["ce"], "drills": []}, {"id": "2B.1", "unit": 2, "title": "Expressions with avoir", "points": ["**avoir, not être**: avoir chaud / froid, faim / soif, sommeil, raison / tort: J'ai froid.", "**Age needs ans**: J'ai 15 ans. Quel âge as-tu?", "**avoir … de**: avoir envie de (feel like), besoin de (need), peur de (be afraid of), honte de (be ashamed of).", "**I have to = avoir besoin de**: J'ai besoin d'étudier, never J'ai étudier.", "**Negative**: de la / des → de: Je n'ai pas de chance. But raison, chaud and tort take no de: Nous n'avons pas raison.", "**Questions with a preposition**: start with the preposition, then quoi (thing) or qui (person): De quoi as-tu besoin? À qui parles-tu?", "**bon / mauvais describe nouns, bien / mal describe verbs**: un bon étudiant, je travaille bien; l'élève est mauvais, je parle mal.", "**des → de before a plural adjective**: J'ai de bons amis."], "table": {"head": ["Expression", "Meaning"], "rows": [["avoir envie de", "to feel like"], ["avoir besoin de", "to need"], ["avoir peur de", "to be afraid of"], ["avoir honte de", "to be ashamed of"], ["avoir chaud / froid", "to be hot / cold"], ["avoir faim / soif", "to be hungry / thirsty"], ["avoir raison / tort", "to be right / wrong"], ["avoir 15 ans", "to be 15"]]}, "examples": [["I'm cold.", "J'ai froid."], ["I'm 14.", "J'ai 14 ans."], ["They have to study.", "Ils ont besoin d'étudier."], ["What do you need?", "De quoi as-tu besoin?"], ["I have good friends.", "J'ai de bons amis."]], "mistakes": [["J'ai 14 années", "J'ai 14 ans"], ["Je suis froid", "J'ai froid"], ["Il travaille bon", "Il travaille bien"], ["Qu'as-tu besoin?", "De quoi as-tu besoin?"]], "remember": "Hot, cold, hunger and age use avoir (J'ai froid, J'ai 14 ans), and a question about avoir besoin de starts with De quoi or De qui.", "areas": ["avoir"], "drills": []}, {"id": "2B.2", "unit": 2, "title": "Telling time", "points": ["**Il est … heure(s)**: always say heures, then add du matin, de l'après-midi or du soir (after about 6 PM).", "**midi / minuit**: midi = 12:00 PM, minuit = 12:00 AM.", "**et quart, et demie**: :15 is et quart, :30 is et demie.", "**After :30, subtract from the next hour**: 2:40 = trois heures moins vingt; :45 can be moins le quart (six heures moins le quart).", "**Military time**: plain numbers plus heures, with no quart, demie, du matin or du soir: seize heures quarante-quatre; 12:15 AM = zéro heure quinze.", "**At what time**: À quelle heure…? J'arrive à 3 h. pile = on the dot, vers = around, presque = almost.", "**tard / tôt vs en retard / en avance**: tard / tôt is the time of day (Il est tard); en retard / en avance is being late or early for something.", "**Il est tard**, never C'est tard."], "table": {"head": ["Time", "French"], "rows": [["2:00", "deux heures"], ["2:15", "deux heures et quart"], ["2:30", "deux heures et demie"], ["2:40", "trois heures moins vingt"], ["5:45", "six heures moins le quart"], ["12:00 PM", "midi"], ["12:00 AM", "minuit"], ["16:44", "seize heures quarante-quatre"]]}, "examples": [["What time is it?", "Quelle heure est-il?"], ["It's 2:12 PM.", "Il est deux heures douze de l'après-midi."], ["It's 10:45.", "Il est onze heures moins le quart."], ["Luke arrives at 8:50, he is late.", "Luke arrive à 8 h 50, il est en retard."], ["It's 10 PM, it's late.", "Il est dix heures du soir, il est tard."]], "mistakes": [["dix heures et quarante-cinq", "dix heures quarante-cinq / onze heures moins le quart"], ["deux heures douze du soir (2:12 PM)", "deux heures douze de l'après-midi"], ["seize quatorze", "seize heures quatorze"], ["Je suis tôt aujourd'hui", "Je suis en avance aujourd'hui"]], "remember": "Always say heures (seize heures quatorze), and being early or late for something is en avance / en retard, not tôt / tard.", "areas": ["words"], "drills": []}, {"id": "3A", "unit": 3, "title": "Family and possessive adjectives", "points": ["**Agree with the thing owned**, not the owner: sa mère can mean his mother or her mother.", "**mon / ton / son before a feminine vowel**: mon amie, ton école, son histoire (but ta vieille amie, with an adjective between).", "**notre / votre / leur** are singular, **nos / vos / leurs** plural; votres doesn't exist.", "**'s becomes de**: la femme de Pierre, le chien du voisin.", "**C'est / Ce sont with a possessive**: C'est ma mère. Ce sont nos grands-parents. Never Il / Elle est.", "**Answers flip the person**: vos parents → leur maison, tes livres → mes livres, votre sœur → ma sœur.", "**beau / belle = step or in-law; demi = half**: beau-père = stepfather or father-in-law, demi-frère = half-brother.", "**aîné and cadet go after the noun**: ma sœur cadette. In compound plurals the adjective agrees (beaux-frères, petits-enfants), but grand-mères and demi-frères."], "table": {"head": ["", "m. sing.", "f. sing.", "plural"], "rows": [["my", "mon père", "ma mère", "mes cousins"], ["your (tu)", "ton oncle", "ta tante", "tes cousines"], ["his / her", "son neveu", "sa nièce", "ses neveux"], ["our", "notre grand-père", "notre grand-mère", "nos grands-parents"], ["your (vous)", "votre frère", "votre sœur", "vos frères"], ["their", "leur chien", "leur chatte", "leurs animaux"]]}, "examples": [["his mother / her mother", "sa mère"], ["my friend (f.)", "mon amie"], ["the neighbor's dog", "le chien du voisin"], ["They are our grandparents.", "Ce sont nos grands-parents."], ["my younger sister", "ma sœur cadette"]], "mistakes": [["demi-père (stepfather)", "beau-père"], ["grande-fille (granddaughter)", "petite-fille"], ["Je rencontre ma amie", "Je rencontre mon amie"], ["Elle est ma sœur", "C'est ma sœur"]], "remember": "Step and in-law are beau / belle (beau-père = stepfather); demi only means half.", "areas": ["famille"], "drills": []}, {"id": "3A.1", "unit": 3, "title": "Descriptive adjectives (appearance) and placement", "points": ["**Before the noun (B-B-G-G-J-J-L-M-N-P-V)**: beau, bon, grand, gros, jeune, joli, long, mauvais, nouveau, petit, vieux, plus premier and dernier.", "**Every other adjective goes after**: une nouvelle histoire française, un petit homme intellectuel.", "**bel / nouvel / vieil** before a masculine singular noun starting with a vowel or mute h: un bel homme, un nouvel ami, un vieil oiseau.", "**et joins two adjectives on the same side**: un jeune et beau chien; one before and one after need no et: une petite fille rousse.", "**des → de before a plural adjective**: de nouveaux amis, but des amis sympathiques.", "**Hair**: les cheveux is always plural (les cheveux bruns); brown hair is châtains, brown objects are marron, which never changes.", "**petit vs court**: petit is short for people, court is short for things.", "**-ous → -eux / -euse**: curieux, nerveux, sérieux."], "table": {"head": ["m. sing.", "m. pl.", "f. sing.", "f. pl."], "rows": [["beau", "beaux", "belle", "belles"], ["nouveau", "nouveaux", "nouvelle", "nouvelles"], ["vieux", "vieux", "vieille", "vieilles"], ["bon", "bons", "bonne", "bonnes"], ["long", "longs", "longue", "longues"], ["gros", "gros", "grosse", "grosses"], ["heureux", "heureux", "heureuse", "heureuses"], ["roux", "roux", "rousse", "rousses"]]}, "examples": [["a handsome man", "un bel homme"], ["a beautiful new apartment", "un beau nouvel appartement"], ["He has brown hair.", "Il a les cheveux châtains."], ["new friends", "de nouveaux amis"], ["a little red-haired girl", "une petite fille rousse"]], "mistakes": [["Mon beau oiseau", "Mon bel oiseau"], ["Les chaises sont châtains", "Les chaises sont marron"], ["mon cheveu est noir", "mes cheveux sont noirs"], ["un bel nouvel appartement", "un beau nouvel appartement"]], "remember": "Use bel / nouvel / vieil only right before a vowel sound, and châtains is for hair while marron is for objects.", "areas": [], "drills": ["place", "bel", "de", "hair", "trap", "gender"], "groups": ["desc", "irr", "bags", "cog", "nat"]}, {"id": "3B", "unit": 3, "title": "Professions, personality adjectives, synonyms and antonyms", "points": ["**Same rule as 1B.1**: Il est avocat (no article) or C'est un avocat; with an adjective only C'est un avocat intellectuel.", "**Feminine professions**: avocate, coiffeuse, musicienne, ingénieure, femme d'affaires; médecin, architecte, journaliste, artiste and dentiste don't change.", "**Test clues**: les bâtiments → architecte, l'IA → ingénieur, les cheveux → coiffeur, l'hôpital → médecin, la justice → avocat.", "**-eux → -euse, -if → -ive**: courageuse, paresseuse, ennuyeuse; sportive, active.", "**Special feminines**: fou → folle, doux → douce, gentil → gentille, inquiet → inquiète, secret → secrète, favori → favorite, fier → fière.", "**Same in m. and f.**: drôle, triste, rapide, faible, pénible, modeste.", "**Synonyms**: méchant = cruel, brave = courageux, malheureux = triste, amusant = drôle, anxieux = nerveux / inquiet.", "**Antonyms**: fort ≠ faible, rapide ≠ lent, travailleur ≠ paresseux, pénible ≠ agréable, avoir honte ≠ fier."], "table": {"head": ["m.", "f.", "English"], "rows": [["avocat", "avocate", "lawyer"], ["médecin", "médecin", "doctor"], ["ingénieur", "ingénieure", "engineer"], ["architecte", "architecte", "architect"], ["homme d'affaires", "femme d'affaires", "businessperson"], ["coiffeur", "coiffeuse", "hairdresser"], ["musicien", "musicienne", "musician"], ["journaliste", "journaliste", "journalist"]]}, "examples": [["Henri is a lawyer.", "Henri est avocat."], ["He is an intellectual lawyer.", "C'est un avocat intellectuel."], ["The dentist (f.) is brave.", "La dentiste est courageuse."], ["My nieces are funny.", "Mes nièces sont drôles."], ["This businesswoman is nervous.", "Cette femme d'affaires est nerveuse."]], "mistakes": [["Henri est avocate", "Henri est avocat"], ["les bâtiments → ingénieur", "les bâtiments → architecte"], ["La dentiste est courageux", "La dentiste est courageuse"], ["chaises fiers (strong)", "chaises fortes"]], "remember": "Make the adjective match the person's gender (la dentiste est courageuse), and on synonym questions change the word, not just its ending.", "areas": ["fem"], "drills": ["prof", "cest", "syn", "ant"], "groups": ["adj3b", "job"]}, {"id": "3B1", "unit": 3, "title": "Numbers 60 to 1,000,000", "points": ["**70, 80, 90**: soixante-dix, soixante et onze; quatre-vingts, quatre-vingt-un; quatre-vingt-dix, quatre-vingt-onze.", "**et only in 21, 31, 41, 51, 61, 71**: never in 81, 91, 101 or 201: quatre-vingt-un, deux cent un.", "**cent and mille alone**: 100 = cent and 1000 = mille, never un cent or un mille.", "**Hyphens** only between two linked parts under 100: vingt-deux, but cent deux and quarante et un.", "**-s on vingt and cent** only when they end the number and are multiplied: quatre-vingts, trois cents, but quatre-vingt-deux, trois cent trois, cent examens.", "**mille never changes, million is a noun**: trois mille, but deux millions.", "**de after a round million**: un million d'étudiants, deux millions de journalistes; not otherwise: deux millions six étudiants.", "**un → une before a feminine noun**: quatre-vingt-une athlètes."], "table": {"head": ["Number", "French"], "rows": [["70", "soixante-dix"], ["71", "soixante et onze"], ["80", "quatre-vingts"], ["81", "quatre-vingt-un"], ["90", "quatre-vingt-dix"], ["91", "quatre-vingt-onze"], ["201", "deux cent un"], ["680", "six cent quatre-vingts"]]}, "examples": [["1,381", "mille trois cent quatre-vingt-un"], ["1,300", "mille trois cents"], ["3,480", "trois mille quatre cent quatre-vingts"], ["two million journalists", "deux millions de journalistes"], ["2 + 2 = 4", "deux plus deux font quatre"]], "mistakes": [["quatre-vingt-et-un", "quatre-vingt-un"], ["trois cent et un", "trois cent un"], ["six cents (for 680)", "six cent quatre-vingts"], ["tes cents examens", "tes cent examens"]], "remember": "Never put et in 81, 91, 101 or 201: quatre-vingt-un, deux cent un.", "areas": ["nums"], "drills": ["num", "numadj", "numop"]}];
  const WORDS_RAW = [{"id": "v:Bonjour", "fr": "Bonjour", "en": ["hello", "good morning", "good day"], "sec": "1A", "topic": "Greetings", "kind": "phrase"}, {"id": "v:Bonsoir", "fr": "Bonsoir", "en": ["good evening"], "sec": "1A", "topic": "Greetings", "kind": "phrase"}, {"id": "v:Salut", "fr": "Salut", "en": ["hi"], "sec": "1A", "topic": "Greetings", "kind": "phrase"}, {"id": "v:monsieur", "fr": "monsieur", "en": ["sir", "mister"], "sec": "1A", "topic": "Greetings", "kind": "other"}, {"id": "v:madame", "fr": "madame", "en": ["ma'am", "madam", "mrs"], "sec": "1A", "topic": "Greetings", "kind": "other"}, {"id": "v:Ça va?", "fr": "Ça va?", "en": ["how are you", "how's it going"], "sec": "1A", "topic": "How are you", "kind": "phrase"}, {"id": "v:Comment ça va?", "fr": "Comment ça va?", "en": ["how are you", "how's it going"], "sec": "1A", "topic": "How are you", "kind": "phrase"}, {"id": "v:Comment vas-tu?", "fr": "Comment vas-tu?", "en": ["how are you"], "sec": "1A", "topic": "How are you", "kind": "phrase"}, {"id": "v:Comment allez-vous?", "fr": "Comment allez-vous?", "en": ["how are you"], "sec": "1A", "topic": "How are you", "kind": "phrase"}, {"id": "v:Et toi?", "fr": "Et toi?", "en": ["and you"], "sec": "1A", "topic": "How are you", "kind": "phrase"}, {"id": "v:Et vous?", "fr": "Et vous?", "en": ["and you"], "sec": "1A", "topic": "How are you", "kind": "phrase"}, {"id": "v:Ça va bien", "fr": "Ça va bien", "en": ["i'm fine", "i'm good", "fine", "good"], "sec": "1A", "topic": "Answers", "kind": "phrase"}, {"id": "v:Ça va mal", "fr": "Ça va mal", "en": ["not well", "bad", "badly"], "sec": "1A", "topic": "Answers", "kind": "phrase"}, {"id": "v:Comme ci, comme ça", "fr": "Comme ci, comme ça", "en": ["so-so", "so so"], "sec": "1A", "topic": "Answers", "kind": "phrase"}, {"id": "v:Pas mal", "fr": "Pas mal", "en": ["not bad"], "sec": "1A", "topic": "Answers", "kind": "phrase"}, {"id": "v:Je vais bien", "fr": "Je vais bien", "en": ["i'm well", "i'm fine", "i'm doing well"], "sec": "1A", "topic": "Answers", "kind": "phrase"}, {"id": "v:Je vais mal", "fr": "Je vais mal", "en": ["i'm not well", "i'm doing badly"], "sec": "1A", "topic": "Answers", "kind": "phrase"}, {"id": "v:Au revoir", "fr": "Au revoir", "en": ["goodbye", "bye"], "sec": "1A", "topic": "Goodbyes", "kind": "phrase"}, {"id": "v:À plus tard", "fr": "À plus tard", "en": ["see you later"], "sec": "1A", "topic": "Goodbyes", "kind": "phrase"}, {"id": "v:À bientôt", "fr": "À bientôt", "en": ["see you soon"], "sec": "1A", "topic": "Goodbyes", "kind": "phrase"}, {"id": "v:À demain", "fr": "À demain", "en": ["see you tomorrow"], "sec": "1A", "topic": "Goodbyes", "kind": "phrase"}, {"id": "v:À tout à l'heure", "fr": "À tout à l'heure", "en": ["see you in a bit", "see you in a while", "see you later"], "sec": "1A", "topic": "Goodbyes", "kind": "phrase"}, {"id": "v:Bonne journée", "fr": "Bonne journée", "en": ["have a good day", "have a nice day"], "sec": "1A", "topic": "Goodbyes", "kind": "phrase"}, {"id": "v:Merci", "fr": "Merci", "en": ["thank you", "thanks"], "sec": "1A", "topic": "Polite phrases", "kind": "phrase"}, {"id": "v:De rien", "fr": "De rien", "en": ["you're welcome"], "sec": "1A", "topic": "Polite phrases", "kind": "phrase"}, {"id": "v:Il n'y a pas de quoi", "fr": "Il n'y a pas de quoi", "en": ["you're welcome", "don't mention it"], "sec": "1A", "topic": "Polite phrases", "kind": "phrase"}, {"id": "v:Je t'en prie", "fr": "Je t'en prie", "en": ["you're welcome"], "sec": "1A", "topic": "Polite phrases", "kind": "phrase"}, {"id": "v:Je vous en prie", "fr": "Je vous en prie", "en": ["you're welcome"], "sec": "1A", "topic": "Polite phrases", "kind": "phrase"}, {"id": "v:S'il te plaît", "fr": "S'il te plaît", "en": ["please"], "sec": "1A", "topic": "Polite phrases", "kind": "phrase"}, {"id": "v:S'il vous plaît", "fr": "S'il vous plaît", "en": ["please"], "sec": "1A", "topic": "Polite phrases", "kind": "phrase"}, {"id": "v:Excuse-moi", "fr": "Excuse-moi", "en": ["excuse me"], "sec": "1A", "topic": "Polite phrases", "kind": "phrase"}, {"id": "v:Excusez-moi", "fr": "Excusez-moi", "en": ["excuse me"], "sec": "1A", "topic": "Polite phrases", "kind": "phrase"}, {"id": "v:Comment t'appelles-tu?", "fr": "Comment t'appelles-tu?", "en": ["what's your name", "what is your name"], "sec": "1A", "topic": "Introductions", "kind": "phrase"}, {"id": "v:Comment vous appelez-vous?", "fr": "Comment vous appelez-vous?", "en": ["what's your name", "what is your name"], "sec": "1A", "topic": "Introductions", "kind": "phrase"}, {"id": "v:Je m'appelle", "fr": "Je m'appelle", "en": ["my name is", "i am called"], "sec": "1A", "topic": "Introductions", "kind": "phrase"}, {"id": "v:Je te présente", "fr": "Je te présente", "en": ["let me introduce", "i'd like you to meet", "this is"], "sec": "1A", "topic": "Introductions", "kind": "phrase"}, {"id": "v:Je vous présente", "fr": "Je vous présente", "en": ["let me introduce", "i'd like you to meet", "this is"], "sec": "1A", "topic": "Introductions", "kind": "phrase"}, {"id": "v:enchanté", "fr": "enchanté", "en": ["nice to meet you", "pleased to meet you", "delighted"], "sec": "1A", "topic": "Introductions", "kind": "adj"}, {"id": "v:ici", "fr": "ici", "en": ["here"], "sec": "1A", "topic": "Useful words", "kind": "other"}, {"id": "v:là", "fr": "là", "en": ["there"], "sec": "1A", "topic": "Useful words", "kind": "other"}, {"id": "v:là-bas", "fr": "là-bas", "en": ["over there"], "sec": "1A", "topic": "Useful words", "kind": "other"}, {"id": "v:Je ne sais pas", "fr": "Je ne sais pas", "en": ["i don't know"], "sec": "1A", "topic": "Classroom phrases", "kind": "phrase"}, {"id": "v:Je ne comprends pas", "fr": "Je ne comprends pas", "en": ["i don't understand"], "sec": "1A", "topic": "Classroom phrases", "kind": "phrase"}, {"id": "v:Comment dis-tu ... en français?", "fr": "Comment dis-tu ... en français?", "en": ["how do you say ... in french"], "sec": "1A", "topic": "Classroom phrases", "kind": "phrase"}, {"id": "v:Puis-je...?", "fr": "Puis-je...?", "en": ["may i", "can i"], "sec": "1A", "topic": "Classroom phrases", "kind": "phrase"}, {"id": "v:il y a", "fr": "il y a", "en": ["there is", "there are"], "sec": "1A.2", "topic": "There is / questions", "kind": "phrase"}, {"id": "v:Il y a combien de...?", "fr": "Il y a combien de...?", "en": ["how many", "how many are there"], "sec": "1A.2", "topic": "There is / questions", "kind": "phrase"}, {"id": "v:Qu'est-ce que c'est?", "fr": "Qu'est-ce que c'est?", "en": ["what is it", "what is that"], "sec": "1A.2", "topic": "There is / questions", "kind": "phrase"}, {"id": "v:Qui est-ce?", "fr": "Qui est-ce?", "en": ["who is it", "who is that"], "sec": "1A.2", "topic": "There is / questions", "kind": "phrase"}, {"id": "v:le livre", "fr": "le livre", "en": ["book"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:le cahier", "fr": "le cahier", "en": ["notebook"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la feuille de papier", "fr": "la feuille de papier", "en": ["sheet of paper", "piece of paper"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:le stylo", "fr": "le stylo", "en": ["pen"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:le crayon", "fr": "le crayon", "en": ["pencil"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la gomme", "fr": "la gomme", "en": ["eraser"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la trousse", "fr": "la trousse", "en": ["pencil case"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:le sac à dos", "fr": "le sac à dos", "en": ["backpack", "bag"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la calculatrice", "fr": "la calculatrice", "en": ["calculator"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:le dictionnaire", "fr": "le dictionnaire", "en": ["dictionary"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:le tableau", "fr": "le tableau", "en": ["board", "painting", "blackboard"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la carte", "fr": "la carte", "en": ["map"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:une horloge", "fr": "une horloge", "en": ["clock", "wall clock"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la montre", "fr": "la montre", "en": ["watch"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la chaise", "fr": "la chaise", "en": ["chair"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:le bureau", "fr": "le bureau", "en": ["desk", "office"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la porte", "fr": "la porte", "en": ["door"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la fenêtre", "fr": "la fenêtre", "en": ["window"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la corbeille à papier", "fr": "la corbeille", "en": ["wastebasket", "trash can", "wastepaper basket"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:un ordinateur", "fr": "un ordinateur", "en": ["computer"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:un ordinateur portable", "fr": "un ordinateur portable", "en": ["laptop", "laptop computer"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la tablette", "fr": "la tablette", "en": ["tablet"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:le téléphone", "fr": "le téléphone", "en": ["phone", "telephone"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:le téléphone portable", "fr": "le téléphone portable", "en": ["cell phone", "mobile phone", "cellphone"], "sec": "1B", "topic": "Classroom objects", "kind": "noun"}, {"id": "v:la salle de classe", "fr": "la salle de classe", "en": ["classroom"], "sec": "1B", "topic": "Places", "kind": "noun"}, {"id": "v:la bibliothèque", "fr": "la bibliothèque", "en": ["library"], "sec": "1B", "topic": "Places", "kind": "noun"}, {"id": "v:la librairie", "fr": "la librairie", "en": ["bookstore", "bookshop"], "sec": "1B", "topic": "Places", "kind": "noun"}, {"id": "v:le lycée", "fr": "le lycée", "en": ["high school"], "sec": "1B", "topic": "Places", "kind": "noun"}, {"id": "v:une université", "fr": "une université", "en": ["university", "college"], "sec": "1B", "topic": "Places", "kind": "noun"}, {"id": "v:un homme", "fr": "un homme", "en": ["man"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:une femme", "fr": "une femme", "en": ["woman", "wife"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:le garçon", "fr": "le garçon", "en": ["boy"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:la fille", "fr": "la fille", "en": ["girl", "daughter"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:le copain", "fr": "le copain", "en": ["friend", "buddy", "boyfriend"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:la copine", "fr": "la copine", "en": ["friend", "girlfriend"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:un ami", "fr": "un ami", "en": ["friend"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:une amie", "fr": "une amie", "en": ["friend"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:le camarade de classe", "fr": "le camarade de classe", "en": ["classmate"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:le camarade de chambre", "fr": "le camarade de chambre", "en": ["roommate"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:un élève", "fr": "un élève", "en": ["pupil", "student"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:un étudiant", "fr": "un étudiant", "en": ["student"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:une étudiante", "fr": "une étudiante", "en": ["student"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:un enseignant", "fr": "un enseignant", "en": ["teacher"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:une enseignante", "fr": "une enseignante", "en": ["teacher"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:le professeur", "fr": "le professeur", "en": ["teacher", "professor"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:un acteur", "fr": "un acteur", "en": ["actor"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:une actrice", "fr": "une actrice", "en": ["actress"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:le chanteur", "fr": "le chanteur", "en": ["singer"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:la chanteuse", "fr": "la chanteuse", "en": ["singer"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:la personne", "fr": "la personne", "en": ["person"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:un animal", "fr": "un animal", "en": ["animal"], "sec": "1B", "topic": "People", "kind": "noun"}, {"id": "v:être", "fr": "être", "en": ["to be"], "sec": "1B.1", "topic": "Verbs", "kind": "verb"}, {"id": "v:le problème", "fr": "le problème", "en": ["problem"], "sec": "1B.1", "topic": "Useful words", "kind": "noun"}, {"id": "v:dans", "fr": "dans", "en": ["in", "inside"], "sec": "1B.1", "topic": "Useful words", "kind": "other"}, {"id": "v:sous", "fr": "sous", "en": ["under"], "sec": "1B.1", "topic": "Useful words", "kind": "other"}, {"id": "v:agréable", "fr": "agréable", "en": ["pleasant", "nice"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:désagréable", "fr": "désagréable", "en": ["unpleasant"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:amical", "fr": "amical", "en": ["friendly"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:amusant", "fr": "amusant", "en": ["fun", "funny", "amusing"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:charmant", "fr": "charmant", "en": ["charming"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:égoïste", "fr": "égoïste", "en": ["selfish"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:élégant", "fr": "élégant", "en": ["elegant"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:impatient", "fr": "impatient", "en": ["impatient"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:indépendant", "fr": "indépendant", "en": ["independent"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:intelligent", "fr": "intelligent", "en": ["intelligent", "smart"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:brillant", "fr": "brillant", "en": ["brilliant", "smart"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:intéressant", "fr": "intéressant", "en": ["interesting"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:occupé", "fr": "occupé", "en": ["busy"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:optimiste", "fr": "optimiste", "en": ["optimistic"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:pessimiste", "fr": "pessimiste", "en": ["pessimistic"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:patient", "fr": "patient", "en": ["patient"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:poli", "fr": "poli", "en": ["polite"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:impoli", "fr": "impoli", "en": ["rude", "impolite"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:réservé", "fr": "réservé", "en": ["reserved"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:timide", "fr": "timide", "en": ["shy", "timid"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:sincère", "fr": "sincère", "en": ["sincere", "honest"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:sociable", "fr": "sociable", "en": ["sociable", "outgoing"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:sympathique", "fr": "sympathique", "en": ["nice", "friendly", "likeable"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:facile", "fr": "facile", "en": ["easy"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:difficile", "fr": "difficile", "en": ["difficult", "hard"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:différent", "fr": "différent", "en": ["different"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:similaire", "fr": "similaire", "en": ["similar"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:dépendant", "fr": "dépendant", "en": ["dependent"], "sec": "1B.2", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:honnête", "fr": "honnête", "en": ["honest"], "sec": "1B.2", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:crucial", "fr": "crucial", "en": ["crucial"], "sec": "1B.2", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:important", "fr": "important", "en": ["important"], "sec": "1B.2", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:stupide", "fr": "stupide", "en": ["stupid"], "sec": "1B.2", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:ennuyant", "fr": "ennuyant", "en": ["boring", "annoying"], "sec": "1B.2", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:généreux", "fr": "généreux", "en": ["generous"], "sec": "1B.2", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:vulgaire", "fr": "vulgaire", "en": ["vulgar", "crude"], "sec": "1B.2", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:allemand", "fr": "allemand", "en": ["german"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:américain", "fr": "américain", "en": ["american"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:anglais", "fr": "anglais", "en": ["english"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:canadien", "fr": "canadien", "en": ["canadian"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:chinois", "fr": "chinois", "en": ["chinese"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:coréen", "fr": "coréen", "en": ["korean"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:cubain", "fr": "cubain", "en": ["cuban"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:espagnol", "fr": "espagnol", "en": ["spanish"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:français", "fr": "français", "en": ["french"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:indien", "fr": "indien", "en": ["indian"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:irlandais", "fr": "irlandais", "en": ["irish"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:italien", "fr": "italien", "en": ["italian"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:japonais", "fr": "japonais", "en": ["japanese"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:marocain", "fr": "marocain", "en": ["moroccan"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:martiniquais", "fr": "martiniquais", "en": ["from martinique", "martinican"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:mexicain", "fr": "mexicain", "en": ["mexican"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:polonais", "fr": "polonais", "en": ["polish"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:portugais", "fr": "portugais", "en": ["portuguese"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:québécois", "fr": "québécois", "en": ["from quebec", "quebecois", "quebecer"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:russe", "fr": "russe", "en": ["russian"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:sénégalais", "fr": "sénégalais", "en": ["senegalese"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:suisse", "fr": "suisse", "en": ["swiss"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:vietnamien", "fr": "vietnamien", "en": ["vietnamese"], "sec": "1B.2", "topic": "Nationalities", "kind": "adj"}, {"id": "v:les États-Unis", "fr": "les États-Unis", "en": ["united states", "usa", "us", "america"], "sec": "1B.2", "topic": "Countries", "kind": "noun"}, {"id": "v:l'Angleterre", "fr": "l'Angleterre", "en": ["england"], "sec": "1B.2", "topic": "Countries", "kind": "noun"}, {"id": "v:l'Allemagne", "fr": "l'Allemagne", "en": ["germany"], "sec": "1B.2", "topic": "Countries", "kind": "noun"}, {"id": "v:l'Italie", "fr": "l'Italie", "en": ["italy"], "sec": "1B.2", "topic": "Countries", "kind": "noun"}, {"id": "v:la Suisse", "fr": "la Suisse", "en": ["switzerland"], "sec": "1B.2", "topic": "Countries", "kind": "noun"}, {"id": "v:le Mexique", "fr": "le Mexique", "en": ["mexico"], "sec": "1B.2", "topic": "Countries", "kind": "noun"}, {"id": "v:le Japon", "fr": "le Japon", "en": ["japan"], "sec": "1B.2", "topic": "Countries", "kind": "noun"}, {"id": "v:le Canada", "fr": "le Canada", "en": ["canada"], "sec": "1B.2", "topic": "Countries", "kind": "noun"}, {"id": "v:le Québec", "fr": "le Québec", "en": ["quebec"], "sec": "1B.2", "topic": "Countries", "kind": "noun"}, {"id": "v:le Sénégal", "fr": "le Sénégal", "en": ["senegal"], "sec": "1B.2", "topic": "Countries", "kind": "noun"}, {"id": "v:avoir", "fr": "avoir", "en": ["to have"], "sec": "2A", "topic": "Verbs", "kind": "verb"}, {"id": "v:la chimie", "fr": "la chimie", "en": ["chemistry"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:la physique", "fr": "la physique", "en": ["physics"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:la biologie", "fr": "la biologie", "en": ["biology"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:les mathématiques", "fr": "les mathématiques", "en": ["math", "mathematics", "maths"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:une histoire", "fr": "une histoire", "en": ["history", "story"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:la géographie", "fr": "la géographie", "en": ["geography"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:la philosophie", "fr": "la philosophie", "en": ["philosophy"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:la psychologie", "fr": "la psychologie", "en": ["psychology"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:l'informatique", "fr": "l'informatique", "en": ["computer science", "it", "computing"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:l'architecture", "fr": "l'architecture", "en": ["architecture"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:l'art", "fr": "l'art", "en": ["art"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:le droit", "fr": "le droit", "en": ["law"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:la gestion", "fr": "la gestion", "en": ["business", "management"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:l'économie", "fr": "l'économie", "en": ["economics"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:les sciences politiques", "fr": "les sciences politiques", "en": ["political science"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:le stylisme", "fr": "le stylisme", "en": ["fashion design"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:les lettres", "fr": "les lettres", "en": ["humanities", "literature"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:l'éducation physique", "fr": "l'éducation physique", "en": ["pe", "physical education", "gym"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:les langues étrangères", "fr": "les langues étrangères", "en": ["foreign languages"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:le français", "fr": "le français", "en": ["french"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:l'espagnol", "fr": "l'espagnol", "en": ["spanish"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:le latin", "fr": "le latin", "en": ["latin"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:le chinois", "fr": "le chinois", "en": ["chinese"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:l'anglais", "fr": "l'anglais", "en": ["english"], "sec": "2A", "topic": "School subjects", "kind": "noun"}, {"id": "v:la note", "fr": "la note", "en": ["grade", "mark"], "sec": "2A", "topic": "School words", "kind": "noun"}, {"id": "v:le devoir", "fr": "le devoir", "en": ["homework", "assignment"], "sec": "2A", "topic": "School words", "kind": "noun"}, {"id": "v:le cours", "fr": "le cours", "en": ["class", "course"], "sec": "2A", "topic": "School words", "kind": "noun"}, {"id": "v:un examen", "fr": "un examen", "en": ["exam", "test"], "sec": "2A", "topic": "School words", "kind": "noun"}, {"id": "v:la bourse", "fr": "la bourse", "en": ["scholarship"], "sec": "2A", "topic": "School words", "kind": "noun"}, {"id": "v:le diplôme", "fr": "le diplôme", "en": ["diploma", "degree"], "sec": "2A", "topic": "School words", "kind": "noun"}, {"id": "v:les études supérieures", "fr": "les études supérieures", "en": ["higher education"], "sec": "2A", "topic": "School words", "kind": "noun"}, {"id": "v:le gymnase", "fr": "le gymnase", "en": ["gym", "gymnasium"], "sec": "2A", "topic": "School words", "kind": "noun"}, {"id": "v:la cantine", "fr": "la cantine", "en": ["cafeteria", "canteen"], "sec": "2A", "topic": "School words", "kind": "noun"}, {"id": "v:utile", "fr": "utile", "en": ["useful"], "sec": "2A", "topic": "School words", "kind": "adj"}, {"id": "v:inutile", "fr": "inutile", "en": ["useless"], "sec": "2A", "topic": "School words", "kind": "adj"}, {"id": "v:parce que", "fr": "parce que", "en": ["because"], "sec": "2A", "topic": "Opinions", "kind": "phrase"}, {"id": "v:très", "fr": "très", "en": ["very"], "sec": "2A", "topic": "Opinions", "kind": "other"}, {"id": "v:beaucoup de", "fr": "beaucoup de", "en": ["a lot of", "lots of", "many", "much"], "sec": "2A", "topic": "Opinions", "kind": "other"}, {"id": "v:le collège", "fr": "le collège", "en": ["middle school"], "sec": "2A", "topic": "School in France", "kind": "noun"}, {"id": "v:la seconde", "fr": "la seconde", "en": ["10th grade", "tenth grade", "sophomore year"], "sec": "2A", "topic": "School in France", "kind": "noun"}, {"id": "v:la première", "fr": "la première", "en": ["11th grade", "eleventh grade", "junior year"], "sec": "2A", "topic": "School in France", "kind": "noun"}, {"id": "v:la terminale", "fr": "la terminale", "en": ["12th grade", "twelfth grade", "senior year"], "sec": "2A", "topic": "School in France", "kind": "noun"}, {"id": "v:le bac", "fr": "le bac", "en": ["baccalaureate", "bac", "high school exit exam"], "sec": "2A", "topic": "School in France", "kind": "noun"}, {"id": "v:être reçu", "fr": "être reçu", "en": ["to pass", "to pass the exam"], "sec": "2A", "topic": "School in France", "kind": "phrase"}, {"id": "v:parler", "fr": "parler", "en": ["to speak", "to talk"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:adorer", "fr": "adorer", "en": ["to love", "to adore"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:aimer", "fr": "aimer", "en": ["to like", "to love"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:aimer mieux", "fr": "aimer mieux", "en": ["to prefer", "to like better"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:arriver", "fr": "arriver", "en": ["to arrive"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:chercher", "fr": "chercher", "en": ["to look for", "to search for"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:commencer", "fr": "commencer", "en": ["to begin", "to start"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:dessiner", "fr": "dessiner", "en": ["to draw"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:détester", "fr": "détester", "en": ["to hate", "to detest"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:donner", "fr": "donner", "en": ["to give"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:étudier", "fr": "étudier", "en": ["to study"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:habiter", "fr": "habiter", "en": ["to live in", "to live"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:manger", "fr": "manger", "en": ["to eat"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:oublier", "fr": "oublier", "en": ["to forget"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:partager", "fr": "partager", "en": ["to share"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:penser", "fr": "penser", "en": ["to think"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:regarder", "fr": "regarder", "en": ["to look at", "to watch"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:rencontrer", "fr": "rencontrer", "en": ["to meet"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:retrouver", "fr": "retrouver", "en": ["to meet up with", "to meet"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:travailler", "fr": "travailler", "en": ["to work"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:voyager", "fr": "voyager", "en": ["to travel"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:enseigner", "fr": "enseigner", "en": ["to teach"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:expliquer", "fr": "expliquer", "en": ["to explain"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:poser une question", "fr": "poser une question", "en": ["to ask a question"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:demander", "fr": "demander", "en": ["to ask for", "to ask"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:écouter", "fr": "écouter", "en": ["to listen to", "to listen"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:trouver", "fr": "trouver", "en": ["to find"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:échouer à", "fr": "échouer à", "en": ["to fail"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:assister à", "fr": "assister à", "en": ["to attend"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:téléphoner à", "fr": "téléphoner à", "en": ["to call", "to phone", "to telephone"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:rentrer", "fr": "rentrer", "en": ["to go home", "to return home", "to come back"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:dîner", "fr": "dîner", "en": ["to have dinner", "to dine", "to eat dinner"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:préparer un examen", "fr": "préparer un examen", "en": ["to study for an exam", "to prepare for an exam"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:passer un examen", "fr": "passer un examen", "en": ["to take an exam", "to take a test"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:visiter", "fr": "visiter", "en": ["to visit", "to visit a place"], "sec": "2A.1", "topic": "-er verbs", "kind": "verb"}, {"id": "v:comment", "fr": "comment", "en": ["how"], "sec": "2A.2", "topic": "Question words", "kind": "other"}, {"id": "v:pourquoi", "fr": "pourquoi", "en": ["why"], "sec": "2A.2", "topic": "Question words", "kind": "other"}, {"id": "v:quand", "fr": "quand", "en": ["when"], "sec": "2A.2", "topic": "Question words", "kind": "other"}, {"id": "v:où", "fr": "où", "en": ["where"], "sec": "2A.2", "topic": "Question words", "kind": "other"}, {"id": "v:que", "fr": "que", "en": ["what"], "sec": "2A.2", "topic": "Question words", "kind": "other"}, {"id": "v:qui", "fr": "qui", "en": ["who", "whom"], "sec": "2A.2", "topic": "Question words", "kind": "other"}, {"id": "v:n'est-ce pas?", "fr": "n'est-ce pas?", "en": ["isn't it", "right", "don't you"], "sec": "2A.2", "topic": "Question tags", "kind": "phrase"}, {"id": "v:d'accord?", "fr": "d'accord?", "en": ["okay", "ok", "agreed"], "sec": "2A.2", "topic": "Question tags", "kind": "phrase"}, {"id": "v:oui", "fr": "oui", "en": ["yes"], "sec": "2A.2", "topic": "Answers", "kind": "other"}, {"id": "v:non", "fr": "non", "en": ["no"], "sec": "2A.2", "topic": "Answers", "kind": "other"}, {"id": "v:si", "fr": "si", "en": ["yes"], "sec": "2A.2", "topic": "Answers", "kind": "other"}, {"id": "v:mais non", "fr": "mais non", "en": ["of course not", "not at all"], "sec": "2A.2", "topic": "Answers", "kind": "phrase"}, {"id": "v:bien sûr", "fr": "bien sûr", "en": ["of course", "sure"], "sec": "2A.2", "topic": "Answers", "kind": "phrase"}, {"id": "v:peut-être", "fr": "peut-être", "en": ["maybe", "perhaps"], "sec": "2A.2", "topic": "Answers", "kind": "other"}, {"id": "v:pas du tout", "fr": "pas du tout", "en": ["not at all"], "sec": "2A.2", "topic": "Answers", "kind": "phrase"}, {"id": "v:moi non plus", "fr": "moi non plus", "en": ["me neither", "neither do i"], "sec": "2A.2", "topic": "Answers", "kind": "phrase"}, {"id": "v:toi non plus", "fr": "toi non plus", "en": ["you neither"], "sec": "2A.2", "topic": "Answers", "kind": "phrase"}, {"id": "v:lundi", "fr": "lundi", "en": ["monday"], "sec": "2B", "topic": "Days", "kind": "noun"}, {"id": "v:mardi", "fr": "mardi", "en": ["tuesday"], "sec": "2B", "topic": "Days", "kind": "noun"}, {"id": "v:mercredi", "fr": "mercredi", "en": ["wednesday"], "sec": "2B", "topic": "Days", "kind": "noun"}, {"id": "v:jeudi", "fr": "jeudi", "en": ["thursday"], "sec": "2B", "topic": "Days", "kind": "noun"}, {"id": "v:vendredi", "fr": "vendredi", "en": ["friday"], "sec": "2B", "topic": "Days", "kind": "noun"}, {"id": "v:samedi", "fr": "samedi", "en": ["saturday"], "sec": "2B", "topic": "Days", "kind": "noun"}, {"id": "v:dimanche", "fr": "dimanche", "en": ["sunday"], "sec": "2B", "topic": "Days", "kind": "noun"}, {"id": "v:avant-hier", "fr": "avant-hier", "en": ["day before yesterday", "the day before yesterday"], "sec": "2B", "topic": "Time expressions", "kind": "other"}, {"id": "v:hier", "fr": "hier", "en": ["yesterday"], "sec": "2B", "topic": "Time expressions", "kind": "other"}, {"id": "v:aujourd'hui", "fr": "aujourd'hui", "en": ["today"], "sec": "2B", "topic": "Time expressions", "kind": "other"}, {"id": "v:demain", "fr": "demain", "en": ["tomorrow"], "sec": "2B", "topic": "Time expressions", "kind": "other"}, {"id": "v:après-demain", "fr": "après-demain", "en": ["day after tomorrow", "the day after tomorrow"], "sec": "2B", "topic": "Time expressions", "kind": "other"}, {"id": "v:le matin", "fr": "le matin", "en": ["morning", "in the morning"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:midi", "fr": "midi", "en": ["noon", "midday"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:un après-midi", "fr": "un après-midi", "en": ["afternoon", "in the afternoon"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:le soir", "fr": "le soir", "en": ["evening", "in the evening"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:la semaine", "fr": "la semaine", "en": ["week"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:le jour", "fr": "le jour", "en": ["day"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:le mois", "fr": "le mois", "en": ["month"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:une année", "fr": "une année", "en": ["year"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:un an", "fr": "un an", "en": ["year"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:le week-end", "fr": "le week-end", "en": ["weekend"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:le lundi", "fr": "le lundi", "en": ["on mondays", "every monday"], "sec": "2B", "topic": "Time expressions", "kind": "phrase"}, {"id": "v:ce soir", "fr": "ce soir", "en": ["tonight", "this evening"], "sec": "2B", "topic": "Time expressions", "kind": "phrase"}, {"id": "v:la soirée", "fr": "la soirée", "en": ["evening", "party", "evening party"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:ce matin", "fr": "ce matin", "en": ["this morning"], "sec": "2B", "topic": "Time expressions", "kind": "phrase"}, {"id": "v:la matinée", "fr": "la matinée", "en": ["morning", "whole morning"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:ce mois-ci", "fr": "ce mois-ci", "en": ["this month"], "sec": "2B", "topic": "Time expressions", "kind": "phrase"}, {"id": "v:cette année", "fr": "cette année", "en": ["this year"], "sec": "2B", "topic": "Time expressions", "kind": "phrase"}, {"id": "v:Bonne année!", "fr": "Bonne année!", "en": ["happy new year"], "sec": "2B", "topic": "Time expressions", "kind": "phrase"}, {"id": "v:le lendemain", "fr": "le lendemain", "en": ["the next day", "the following day", "next day"], "sec": "2B", "topic": "Time expressions", "kind": "noun"}, {"id": "v:premier", "fr": "premier", "en": ["first"], "sec": "2B", "topic": "Time expressions", "kind": "adj"}, {"id": "v:dernier", "fr": "dernier", "en": ["last"], "sec": "2B", "topic": "Time expressions", "kind": "adj"}, {"id": "v:prochain", "fr": "prochain", "en": ["next"], "sec": "2B", "topic": "Time expressions", "kind": "adj"}, {"id": "v:quel", "fr": "quel", "en": ["which", "what"], "sec": "2B", "topic": "Question words", "kind": "other"}, {"id": "v:quoi", "fr": "quoi", "en": ["what"], "sec": "2B", "topic": "Question words", "kind": "other"}, {"id": "v:avoir envie de", "fr": "avoir envie de", "en": ["to feel like", "to want"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir honte de", "fr": "avoir honte de", "en": ["to be ashamed of", "to be ashamed"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir besoin de", "fr": "avoir besoin de", "en": ["to need", "to have to"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir peur de", "fr": "avoir peur de", "en": ["to be afraid of", "to be scared of", "to be afraid"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir chaud", "fr": "avoir chaud", "en": ["to be hot"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir froid", "fr": "avoir froid", "en": ["to be cold"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir faim", "fr": "avoir faim", "en": ["to be hungry"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir soif", "fr": "avoir soif", "en": ["to be thirsty"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir sommeil", "fr": "avoir sommeil", "en": ["to be sleepy", "to be tired"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir raison", "fr": "avoir raison", "en": ["to be right"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir tort", "fr": "avoir tort", "en": ["to be wrong"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir de la chance", "fr": "avoir de la chance", "en": ["to be lucky"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir de bonnes notes", "fr": "avoir de bonnes notes", "en": ["to get good grades", "to have good grades"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir de mauvaises notes", "fr": "avoir de mauvaises notes", "en": ["to get bad grades", "to have bad grades"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avoir 15 ans", "fr": "avoir 15 ans", "en": ["to be 15", "to be 15 years old"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:Quel âge as-tu?", "fr": "Quel âge as-tu?", "en": ["how old are you"], "sec": "2B.1", "topic": "Avoir expressions", "kind": "phrase"}, {"id": "v:avec", "fr": "avec", "en": ["with"], "sec": "2B.1", "topic": "Prepositions", "kind": "other"}, {"id": "v:sans", "fr": "sans", "en": ["without"], "sec": "2B.1", "topic": "Prepositions", "kind": "other"}, {"id": "v:bon", "fr": "bon", "en": ["good"], "sec": "2B.1", "topic": "Good and bad", "kind": "adj"}, {"id": "v:bien", "fr": "bien", "en": ["well", "good"], "sec": "2B.1", "topic": "Good and bad", "kind": "other"}, {"id": "v:mauvais", "fr": "mauvais", "en": ["bad"], "sec": "2B.1", "topic": "Good and bad", "kind": "adj"}, {"id": "v:mal", "fr": "mal", "en": ["badly", "bad"], "sec": "2B.1", "topic": "Good and bad", "kind": "other"}, {"id": "v:une heure", "fr": "une heure", "en": ["hour", "o'clock", "time"], "sec": "2B.2", "topic": "Telling time", "kind": "noun"}, {"id": "v:Quelle heure est-il?", "fr": "Quelle heure est-il?", "en": ["what time is it"], "sec": "2B.2", "topic": "Telling time", "kind": "phrase"}, {"id": "v:À quelle heure?", "fr": "À quelle heure?", "en": ["at what time", "what time"], "sec": "2B.2", "topic": "Telling time", "kind": "phrase"}, {"id": "v:du matin", "fr": "du matin", "en": ["in the morning", "am"], "sec": "2B.2", "topic": "Telling time", "kind": "phrase"}, {"id": "v:de l'après-midi", "fr": "de l'après-midi", "en": ["in the afternoon", "pm"], "sec": "2B.2", "topic": "Telling time", "kind": "phrase"}, {"id": "v:du soir", "fr": "du soir", "en": ["in the evening", "pm", "at night"], "sec": "2B.2", "topic": "Telling time", "kind": "phrase"}, {"id": "v:minuit", "fr": "minuit", "en": ["midnight"], "sec": "2B.2", "topic": "Telling time", "kind": "noun"}, {"id": "v:et quart", "fr": "et quart", "en": ["quarter past", "fifteen", ":15"], "sec": "2B.2", "topic": "Telling time", "kind": "phrase"}, {"id": "v:et demie", "fr": "et demie", "en": ["half past", "thirty", ":30"], "sec": "2B.2", "topic": "Telling time", "kind": "phrase"}, {"id": "v:moins le quart", "fr": "moins le quart", "en": ["quarter to", "quarter till"], "sec": "2B.2", "topic": "Telling time", "kind": "phrase"}, {"id": "v:pile", "fr": "pile", "en": ["on the dot", "sharp", "exactly"], "sec": "2B.2", "topic": "Telling time", "kind": "other"}, {"id": "v:presque", "fr": "presque", "en": ["almost", "nearly"], "sec": "2B.2", "topic": "Telling time", "kind": "other"}, {"id": "v:vers", "fr": "vers", "en": ["around", "about", "toward"], "sec": "2B.2", "topic": "Telling time", "kind": "other"}, {"id": "v:tard", "fr": "tard", "en": ["late"], "sec": "2B.2", "topic": "Telling time", "kind": "other"}, {"id": "v:tôt", "fr": "tôt", "en": ["early"], "sec": "2B.2", "topic": "Telling time", "kind": "other"}, {"id": "v:en retard", "fr": "en retard", "en": ["late"], "sec": "2B.2", "topic": "Telling time", "kind": "phrase"}, {"id": "v:en avance", "fr": "en avance", "en": ["early", "ahead of time"], "sec": "2B.2", "topic": "Telling time", "kind": "phrase"}, {"id": "v:les parents", "fr": "les parents", "en": ["parents"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le père", "fr": "le père", "en": ["father", "dad"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la mère", "fr": "la mère", "en": ["mother", "mom"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le mari", "fr": "le mari", "en": ["husband"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:une épouse", "fr": "une épouse", "en": ["wife", "spouse"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:un époux", "fr": "un époux", "en": ["husband", "spouse"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le fils", "fr": "le fils", "en": ["son"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le frère", "fr": "le frère", "en": ["brother"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la sœur", "fr": "la sœur", "en": ["sister"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:un oncle", "fr": "un oncle", "en": ["uncle"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la tante", "fr": "la tante", "en": ["aunt"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le neveu", "fr": "le neveu", "en": ["nephew"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la nièce", "fr": "la nièce", "en": ["niece"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le cousin", "fr": "le cousin", "en": ["cousin"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la cousine", "fr": "la cousine", "en": ["cousin"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le grand-père", "fr": "le grand-père", "en": ["grandfather", "grandpa"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la grand-mère", "fr": "la grand-mère", "en": ["grandmother", "grandma"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:les grands-parents", "fr": "les grands-parents", "en": ["grandparents"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le petit-fils", "fr": "le petit-fils", "en": ["grandson"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la petite-fille", "fr": "la petite-fille", "en": ["granddaughter"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:les petits-enfants", "fr": "les petits-enfants", "en": ["grandchildren"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:un enfant", "fr": "un enfant", "en": ["child", "kid"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le beau-père", "fr": "le beau-père", "en": ["father-in-law", "stepfather"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la belle-mère", "fr": "la belle-mère", "en": ["mother-in-law", "stepmother"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le beau-frère", "fr": "le beau-frère", "en": ["brother-in-law", "stepbrother"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la belle-sœur", "fr": "la belle-sœur", "en": ["sister-in-law", "stepsister"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la belle-fille", "fr": "la belle-fille", "en": ["daughter-in-law", "stepdaughter"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le demi-frère", "fr": "le demi-frère", "en": ["half-brother", "half brother"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la demi-sœur", "fr": "la demi-sœur", "en": ["half-sister", "half sister"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le fils unique", "fr": "le fils unique", "en": ["only child", "only son"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:le voisin", "fr": "le voisin", "en": ["neighbor", "neighbour"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:la voisine", "fr": "la voisine", "en": ["neighbor", "neighbour"], "sec": "3A", "topic": "Family", "kind": "noun"}, {"id": "v:célibataire", "fr": "célibataire", "en": ["single"], "sec": "3A", "topic": "Family status", "kind": "adj"}, {"id": "v:marié", "fr": "marié", "en": ["married"], "sec": "3A", "topic": "Family status", "kind": "adj"}, {"id": "v:fiancé", "fr": "fiancé", "en": ["engaged"], "sec": "3A", "topic": "Family status", "kind": "adj"}, {"id": "v:divorcé", "fr": "divorcé", "en": ["divorced"], "sec": "3A", "topic": "Family status", "kind": "adj"}, {"id": "v:séparé", "fr": "séparé", "en": ["separated"], "sec": "3A", "topic": "Family status", "kind": "adj"}, {"id": "v:veuf", "fr": "veuf", "en": ["widowed", "widower"], "sec": "3A", "topic": "Family status", "kind": "adj"}, {"id": "v:aîné", "fr": "aîné", "en": ["older", "elder", "oldest"], "sec": "3A", "topic": "Family status", "kind": "adj"}, {"id": "v:cadet", "fr": "cadet", "en": ["younger", "youngest"], "sec": "3A", "topic": "Family status", "kind": "adj"}, {"id": "v:le chat", "fr": "le chat", "en": ["cat", "male cat"], "sec": "3A", "topic": "Pets", "kind": "noun"}, {"id": "v:la chatte", "fr": "la chatte", "en": ["cat", "female cat"], "sec": "3A", "topic": "Pets", "kind": "noun"}, {"id": "v:le chien", "fr": "le chien", "en": ["dog", "male dog"], "sec": "3A", "topic": "Pets", "kind": "noun"}, {"id": "v:la chienne", "fr": "la chienne", "en": ["dog", "female dog"], "sec": "3A", "topic": "Pets", "kind": "noun"}, {"id": "v:le poisson", "fr": "le poisson", "en": ["fish"], "sec": "3A", "topic": "Pets", "kind": "noun"}, {"id": "v:un oiseau", "fr": "un oiseau", "en": ["bird"], "sec": "3A", "topic": "Pets", "kind": "noun"}, {"id": "v:bleu", "fr": "bleu", "en": ["blue"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:vert", "fr": "vert", "en": ["green"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:noir", "fr": "noir", "en": ["black"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:marron", "fr": "marron", "en": ["brown"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:blond", "fr": "blond", "en": ["blond", "blonde"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:court", "fr": "court", "en": ["short"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:long", "fr": "long", "en": ["long"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:petit", "fr": "petit", "en": ["small", "short", "little"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:grand", "fr": "grand", "en": ["tall", "big", "large"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:jeune", "fr": "jeune", "en": ["young"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:joli", "fr": "joli", "en": ["pretty"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:laid", "fr": "laid", "en": ["ugly"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:raide", "fr": "raide", "en": ["straight"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:frisé", "fr": "frisé", "en": ["curly"], "sec": "3A.1", "topic": "Colors and looks", "kind": "adj"}, {"id": "v:les cheveux", "fr": "les cheveux", "en": ["hair"], "sec": "3A.1", "topic": "Hair", "kind": "noun"}, {"id": "v:brun", "fr": "brun", "en": ["dark-haired", "brown", "brunette"], "sec": "3A.1", "topic": "Hair", "kind": "adj"}, {"id": "v:châtain", "fr": "châtain", "en": ["brown-haired", "brown", "chestnut"], "sec": "3A.1", "topic": "Hair", "kind": "adj"}, {"id": "v:roux", "fr": "roux", "en": ["red-haired", "redheaded", "red"], "sec": "3A.1", "topic": "Hair", "kind": "adj"}, {"id": "v:beau", "fr": "beau", "en": ["beautiful", "handsome"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:nouveau", "fr": "nouveau", "en": ["new"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:vieux", "fr": "vieux", "en": ["old"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:fier", "fr": "fier", "en": ["proud"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:gros", "fr": "gros", "en": ["fat", "big"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:heureux", "fr": "heureux", "en": ["happy"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:malheureux", "fr": "malheureux", "en": ["unhappy", "sad"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:intellectuel", "fr": "intellectuel", "en": ["intellectual"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:naïf", "fr": "naïf", "en": ["naive"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:curieux", "fr": "curieux", "en": ["curious"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:nerveux", "fr": "nerveux", "en": ["nervous"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:sérieux", "fr": "sérieux", "en": ["serious"], "sec": "3A.1", "topic": "Irregular adjectives", "kind": "adj"}, {"id": "v:un appartement", "fr": "un appartement", "en": ["apartment"], "sec": "3A.1", "topic": "Useful words", "kind": "noun"}, {"id": "v:un avocat", "fr": "un avocat", "en": ["lawyer"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:une avocate", "fr": "une avocate", "en": ["lawyer"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:le médecin", "fr": "le médecin", "en": ["doctor"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:un ingénieur", "fr": "un ingénieur", "en": ["engineer"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:une ingénieure", "fr": "une ingénieure", "en": ["engineer"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:un architecte", "fr": "un architecte", "en": ["architect"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:un homme d'affaires", "fr": "un homme d'affaires", "en": ["businessman", "businessperson"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:une femme d'affaires", "fr": "une femme d'affaires", "en": ["businesswoman", "businessperson"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:le coiffeur", "fr": "le coiffeur", "en": ["hairdresser"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:la coiffeuse", "fr": "la coiffeuse", "en": ["hairdresser"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:le musicien", "fr": "le musicien", "en": ["musician"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:la musicienne", "fr": "la musicienne", "en": ["musician"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:le journaliste", "fr": "le journaliste", "en": ["journalist"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:un artiste", "fr": "un artiste", "en": ["artist"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:un athlète", "fr": "un athlète", "en": ["athlete"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:le dentiste", "fr": "le dentiste", "en": ["dentist"], "sec": "3B", "topic": "Professions", "kind": "noun"}, {"id": "v:la justice", "fr": "la justice", "en": ["justice"], "sec": "3B", "topic": "Profession clues", "kind": "noun"}, {"id": "v:les criminels", "fr": "les criminels", "en": ["criminals"], "sec": "3B", "topic": "Profession clues", "kind": "noun"}, {"id": "v:un hôpital", "fr": "un hôpital", "en": ["hospital"], "sec": "3B", "topic": "Profession clues", "kind": "noun"}, {"id": "v:les structures", "fr": "les structures", "en": ["structures"], "sec": "3B", "topic": "Profession clues", "kind": "noun"}, {"id": "v:les bâtiments", "fr": "les bâtiments", "en": ["buildings"], "sec": "3B", "topic": "Profession clues", "kind": "noun"}, {"id": "v:une entreprise", "fr": "une entreprise", "en": ["company", "business", "firm"], "sec": "3B", "topic": "Profession clues", "kind": "noun"}, {"id": "v:les investissements", "fr": "les investissements", "en": ["investments"], "sec": "3B", "topic": "Profession clues", "kind": "noun"}, {"id": "v:la guitare", "fr": "la guitare", "en": ["guitar"], "sec": "3B", "topic": "Profession clues", "kind": "noun"}, {"id": "v:les infos", "fr": "les infos", "en": ["news", "the news"], "sec": "3B", "topic": "Profession clues", "kind": "noun"}, {"id": "v:le sport", "fr": "le sport", "en": ["sport", "sports"], "sec": "3B", "topic": "Profession clues", "kind": "noun"}, {"id": "v:cruel", "fr": "cruel", "en": ["cruel"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:gentil", "fr": "gentil", "en": ["kind", "nice"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:fou", "fr": "fou", "en": ["crazy", "mad"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:doux", "fr": "doux", "en": ["sweet", "gentle", "soft"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:jaloux", "fr": "jaloux", "en": ["jealous"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:inquiet", "fr": "inquiet", "en": ["worried", "anxious"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:secret", "fr": "secret", "en": ["secret", "secretive"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:favori", "fr": "favori", "en": ["favorite", "favourite"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:courageux", "fr": "courageux", "en": ["courageous", "brave"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:paresseux", "fr": "paresseux", "en": ["lazy"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:ennuyeux", "fr": "ennuyeux", "en": ["boring"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:sportif", "fr": "sportif", "en": ["athletic", "sporty"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:actif", "fr": "actif", "en": ["active"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:travailleur", "fr": "travailleur", "en": ["hardworking", "hard-working"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:génial", "fr": "génial", "en": ["great", "brilliant", "awesome"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:drôle", "fr": "drôle", "en": ["funny"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:triste", "fr": "triste", "en": ["sad"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:rapide", "fr": "rapide", "en": ["fast", "quick", "rapid"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:faible", "fr": "faible", "en": ["weak"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:pénible", "fr": "pénible", "en": ["annoying", "tiresome", "difficult"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:modeste", "fr": "modeste", "en": ["modest"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:lent", "fr": "lent", "en": ["slow"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:fort", "fr": "fort", "en": ["strong"], "sec": "3B", "topic": "Personality adjectives", "kind": "adj"}, {"id": "v:méchant", "fr": "méchant", "en": ["mean", "cruel", "nasty"], "sec": "3B", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:brave", "fr": "brave", "en": ["brave", "courageous"], "sec": "3B", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:anxieux", "fr": "anxieux", "en": ["anxious", "nervous"], "sec": "3B", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:fatigué", "fr": "fatigué", "en": ["tired"], "sec": "3B", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:calme", "fr": "calme", "en": ["calm"], "sec": "3B", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:préféré", "fr": "préféré", "en": ["favorite", "preferred", "favourite"], "sec": "3B", "topic": "Synonyms and antonyms", "kind": "adj"}, {"id": "v:la chanson", "fr": "la chanson", "en": ["song"], "sec": "3B", "topic": "Synonyms and antonyms", "kind": "noun"}, {"id": "v:plus", "fr": "plus", "en": ["plus"], "sec": "3B1", "topic": "Operations", "kind": "other"}, {"id": "v:moins", "fr": "moins", "en": ["minus"], "sec": "3B1", "topic": "Operations", "kind": "other"}, {"id": "v:fois", "fr": "fois", "en": ["times"], "sec": "3B1", "topic": "Operations", "kind": "other"}, {"id": "v:divisé par", "fr": "divisé par", "en": ["divided by"], "sec": "3B1", "topic": "Operations", "kind": "other"}, {"id": "v:font", "fr": "font", "en": ["equals", "make"], "sec": "3B1", "topic": "Operations", "kind": "verb"}];
  // END NOTES DATA
  // The user's own mistakes from their graded class papers (Unités 1–3B1), grouped by the rule behind them.
  // status: 'weak' still cost points on the latest papers, 'better' fixed on later papers but slipped since.
  // items: [what you wrote, right answer(s) split by |, English (or null), why (defaults to rule), ask (overrides "Corrigez")].
  // Each area is a grammar topic 'm-<id>' and a lesson card <id> on the Rules page.
  const AREAS = [
    { id: 'nums', status: 'weak', title: "Numbers: no et in 81, 91, 201",
      seen: "Both Devoir 3B papers (about 3½ points): quatre-vingt-et-un, deux cent et un, and six cents for 680.",
      rule: "et only in 21, 31, 41, 51, 61 and 71. Never in 81, 91, 101 or 201. Hyphens only between two numbers under 100.",
      points: ["**et** only in 21, 31, 41, 51, 61, 71: vingt et un, soixante et onze. No hyphens around et.", "**81, 91, 101, 201 have no et**: quatre-vingt-un, quatre-vingt-onze, cent un, deux cent un.", "**cent / vingt take -s** only when multiplied and at the very end: six cent quatre-vingts (680), deux cents, but deux cent un.", "**cent alone** never has -s: tes cent examens. **mille** never changes.", "**de + un = d'un**: besoin d'un million."],
      items: [["quatre-vingt-et-un", "quatre-vingt-un", "81"], ["quatre-vingt-et-onze", "quatre-vingt-onze", "91"], ["deux cent et un", "deux cent un", "201"], ["trois cent et un", "trois cent un", "301"],
        ["trente et quatre", "trente-quatre", "34", "et only in 21, 31… 71. Everything else under 100 takes a hyphen."], ["680 = six cents", "six cent quatre-vingts", "680", "680 is 600 + 80: cent loses its -s because a number follows it; quatre-vingts ends the number and keeps its -s."],
        ["tes cents examens", "tes cent examens", "your hundred exams", "One hundred is cent, no -s: it isn't multiplied."], ["trente-et-une fille", "trente et une filles", "thirty-one girls", "No hyphens around et, and thirty-one girls is plural."],
        ["cinq cent mille quatre-vingt", "cinq cent mille quatre-vingts", "500,080", "quatre-vingts ends the number, so it keeps its -s."], ["J'ai besoin de un million.", "J'ai besoin d'un million.", "I need a million.", "de + un → d'un."]] },
    { id: 'imper', status: 'weak', title: "The imperative (commands)",
      seen: "−7 on the Unité 2 test: you kept the subject (Nous n'ayons…, Tu ne rentre…) and the -s (Donnes !, Étudies !).",
      rule: "A command has no subject pronoun. The tu form of -er verbs drops its -s: Donne ! The -s stays in questions: Téléphones-tu ?",
      points: ["**No subject**: Mange ! Parlons ! Voyagez ! (never tu mange, nous parlons, vous voyagez).", "**tu form of -er verbs drops the -s**: Donne ! Étudie ! Ne téléphone pas !", "**The -s stays in a question**: Téléphones-tu à des amis ?", "**être**: sois, soyons, soyez. **avoir**: aie, ayons, ayez. Ne sois pas en retard !", "**Negative**: ne … pas around the verb: Ne rentre pas ! N'ayons pas peur !"],
      items: [["Donnes les devoirs !", "Donne les devoirs !", "Give the homework! (tu)", "tu command of an -er verb: no -s. You wrote Donnes ! on the Unité 2 test."], ["Ne téléphones pas !", "Ne téléphone pas !", "Don't call! (tu)", "Negative tu command of an -er verb: still no -s."], ["Étudies le français !", "Étudie le français !", "Study French! (tu)", "tu command of an -er verb: no -s. You wrote Étudies ! on the Unité 2 test."],
        ["Tu ne rentre pas avant !", "Ne rentre pas avant !", "Don't come back before! (tu)", "A command has no subject: drop tu."], ["Nous n'ayons pas raison !", "N'ayons pas raison !", "Let's not be right!", "A command has no subject: drop nous."],
        ["Vous assistez au cours à treize heures pile !", "Assistez au cours à treize heures pile !", "Attend class at 1 p.m. sharp! (vous)", "A command has no subject: drop vous."], ["N'as pas en retard !", "Ne sois pas en retard !", "Don't be late! (tu)", "être en retard, and the imperative of être is sois, soyons, soyez."],
        ["Oublies la première classe !", "Oublie le premier cours !|Oublie la première classe !", "Forget the first class! (tu)", "tu command of an -er verb: no -s."], ["Téléphone-tu à des amis ?", "Téléphones-tu à des amis ?", "Do you call friends?", "A question, not a command: the tu form keeps its -s."],
        ["Ne habitons pas à Boston !", "N'habitons pas à Boston !", "Let's not live in Boston!", "ne → n' before a vowel."], ["Recontre des amis !", "Rencontre des amis !", "Meet some friends! (tu)", "rencontrer: r-e-n-c-o-n-t-r-e-r."]] },
    { id: 'elide', status: 'weak', title: "Elision: j', qu', n', d', mon amie",
      seen: "All through Unité 2: Je adore, Je oublie, Est-ce que elle, Que aimes-tu, parce que il, Ma histoire.",
      rule: "Before a vowel or silent h: je → j', que → qu', ne → n', de → d', le / la → l'. ma / ta / sa → mon / ton / son.",
      points: ["**je → j'**: j'adore, j'oublie, j'arrive, j'étudie.", "**que → qu'**: est-ce qu'elle, qu'aimes-tu, parce qu'il.", "**ne → n'**, **de → d'**, **le / la → l'**: n'habitons pas, un cours d'art, l'après-midi.", "**ma / ta / sa → mon / ton / son** before a vowel, even for a feminine noun: mon amie, mon histoire."],
      items: [["Je adore le français.", "J'adore le français.", "I love French."], ["Je oublie les devoirs.", "J'oublie les devoirs.", "I forget the homework."], ["Est-ce que elle étudie ?", "Est-ce qu'elle étudie ?", "Is she studying?"],
        ["Est-ce que je arrive ?", "Est-ce que j'arrive ?", "Am I arriving?"], ["Que aimes-tu ?", "Qu'aimes-tu ?", "What do you like?"], ["Que étudient-ils ?", "Qu'étudient-ils ?", "What are they studying?"],
        ["parce que il travaille", "parce qu'il travaille", "because he works"], ["un cours de art", "un cours d'art", "an art class"], ["Je rencontre ma amie.", "Je rencontre mon amie.", "I meet my friend (f.).", "ma → mon before a vowel, even for a girl."],
        ["Ma histoire", "Mon histoire", "My story", "histoire starts with a silent h: mon, not ma."], ["le après-midi", "l'après-midi", "the afternoon"]] },
    { id: 'neg', status: 'weak', title: "de after a negative (and before an adjective)",
      seen: "pas des crayons, pas un frère, pas des amis, des bons professeurs, trois des chanteurs: 2A.2, the Unité 2 test and 3A.",
      rule: "After ne … pas, un / une / des → de (d'). Before a plural adjective: de. After a number or beaucoup: no article.",
      points: ["**After a negative**, un / une / des become **de / d'**: Je n'ai pas de frère. Il n'y a pas de crayons. N'ayez pas d'amis inutiles.", "**Before a plural adjective**: de bons professeurs, de petits animaux.", "**After a number**: no article: trois chanteurs. **beaucoup de** + noun: beaucoup de livres.", "A plural noun still needs an article: Tu rencontres **des** amis."],
      items: [["Je n'ai pas un frère.", "Je n'ai pas de frère.", "I don't have a brother."], ["Il n'y a pas des crayons.", "Il n'y a pas de crayons.", "There are no pencils."], ["N'ayez pas des amis inutiles !", "N'ayez pas d'amis inutiles !", "Don't have useless friends!"],
        ["N'aie pas de la chance !", "N'aie pas de chance !", "Don't be lucky! (tu)"], ["Ne regardent-elles pas des tableaux ?", "Ne regardent-elles pas de tableaux ?", "Don't they look at paintings?"],
        ["Nous avons des bons professeurs.", "Nous avons de bons professeurs.", "We have good teachers.", "Plural adjective before the noun: de, not des."], ["J'ai des petits animaux.", "J'ai de petits animaux.", "I have small animals.", "Plural adjective before the noun: de, not des."],
        ["beaucoup de des livres", "beaucoup de livres", "a lot of books", "beaucoup de + noun, no article."], ["Il y a trois des chanteurs.", "Il y a trois chanteurs.", "There are three singers.", "No article after a number."],
        ["Tu rencontres amis.", "Tu rencontres des amis.", "You meet friends.", "A plural noun still needs an article: des amis."]] },
    { id: 'famille', status: 'weak', title: "Family: beau / belle (step) vs demi (half)",
      seen: "Mixed up again and again in 3A; your margin note said step = demi. demi-père, demi-mère, demi-fille aren't words.",
      rule: "Step and in-law = beau / belle: beau-père, belle-mère, belle-fille, beau-frère. demi means half: demi-frère, demi-sœur.",
      points: ["**Step / in-law = beau, belle**: beau-père (stepfather), belle-mère, belle-fille (stepdaughter), beau-frère (brother-in-law).", "**demi = half** only: demi-frère, demi-sœur.", "**Grandchildren**: petit-fils, petite-fille. Grandparents: les grands-parents.", "**cadet / aîné go after the noun**: ma sœur cadette.", "**Possessives**: notre / votre / leur + one thing, nos / vos / leurs + several: leur poisson, leurs cousines, vos parents."],
      items: [["mon demi-père", "mon beau-père", "my stepfather"], ["ma demi-mère", "ma belle-mère", "my stepmother"], ["ma demi-fille", "ma belle-fille", "my stepdaughter"], ["ma grande-fille", "ma petite-fille", "my granddaughter"],
        ["Le mari de ma sœur est beau-frère.", "Le mari de ma sœur est mon beau-frère.", "My sister's husband is my brother-in-law."], ["Ma fille est petite-fille de ma mère.", "Ma fille est la petite-fille de ma mère.", "My daughter is my mother's granddaughter."],
        ["ma cadette sœur", "ma sœur cadette", "my younger sister", "cadet / aîné go after the noun."], ["Votres parents", "Vos parents", "Your parents", "votre → vos in the plural."], ["leurs poisson", "leur poisson", "their fish", "One fish: leur. leurs only with a plural noun."],
        ["leurs cousine", "leurs cousines", "their cousins (f.)"], ["Nous parlons à votre tante.", "Nous parlons à notre tante.", "We talk to our aunt.", "our = notre."],
        ["Ma mère et mon père sont les parents de ma fille.", "Ma mère et mon père sont les grands-parents de ma fille.", "My mother and father are my daughter's grandparents."]] },
    { id: 'fem', status: 'weak', title: "Feminines and agreement (3B)",
      seen: "Devoir 3B (65/75): nerveux, courageux, forte left masculine or singular; Henri est avocate; c'est différente.",
      rule: "Change every adjective with the person: nerveux → nerveuse, fort → fortes. After c'est, the adjective stays masculine: c'est amusant.",
      points: ["**Change every word** when you switch to the feminine: une bonne enseignante douce, une vieille artiste fière.", "**-eux → -euse**: nerveuse, courageuse, généreuse. **-al → -aux** in the plural: géniaux.", "**Plural feminine**: + s on the feminine: fortes, vieilles, grosses.", "**After c'est** (it is), the adjective stays masculine: c'est différent, c'est amusant.", "**Check who it is**: Henri est avocat; Elles sont copines."],
      items: [["Cette femme d'affaires est nerveux.", "Cette femme d'affaires est nerveuse.", "This businesswoman is nervous."], ["La dentiste est courageux.", "La dentiste est courageuse.", "The dentist (f.) is brave."], ["Elles ne sont pas forte.", "Elles ne sont pas fortes.", "They (f.) aren't strong."],
        ["Henri est avocate.", "Henri est avocat.", "Henri is a lawyer.", "Henri is a man: avocat."], ["C'est différente.", "C'est différent.", "It's different.", "After c'est (it is), the adjective stays masculine."], ["Ils sont copines.", "Elles sont copines.", "They (f.) are friends."],
        ["des problèmes importantes", "des problèmes importants", "important problems", "problème is masculine."], ["mille vieille chattes", "mille vieilles chattes", "a thousand old cats (f.)"], ["cent grosse travailleuses", "cent grosses travailleuses", "a hundred fat workers (f.)"],
        ["des hommes génials", "des hommes géniaux", "great men", "-al → -aux."], ["Les professeurs espagnols est ici.", "Les professeurs espagnols sont ici.", "The Spanish teachers are here."], ["un bon enseignant douce", "une bonne enseignante douce", "a good, gentle teacher (f.)"]] },
    { id: 'nouns', status: 'weak', title: "Noun genders you keep missing",
      seen: "le sac à dos (4+ times), la bibliothèque (3+), le lycée, une horloge, une note: Unité 1 through the group quiz.",
      rule: "Learn these with their article: le sac à dos, la bibliothèque, le lycée, une horloge, une note, le problème, une année.",
      points: ["**Masculine**: le sac à dos, le lycée, le problème, un garçon.", "**Feminine**: la bibliothèque, une horloge, une note, une année, une soirée.", "Say them out loud with the article, never on their own."],
      items: [["la sac à dos", "le sac à dos", "the backpack"], ["le bibliothèque", "la bibliothèque", "the library"], ["la lycée", "le lycée", "the high school"], ["un horloge", "une horloge", "a clock"], ["un note", "une note", "a grade"],
        ["une garçon", "un garçon", "a boy"], ["la problème", "le problème", "the problem"], ["Passe un bon an !", "Passe une bonne année !", "Have a good year!", "Wishing someone a year: une année."], ["l'année prochain", "l'année prochaine", "next year", "année is feminine."]] },
    { id: 'cestil', status: 'better', title: "C'est, il est or il y a",
      seen: "Right on the later C'est / Il est handouts, but it came back in 3A: Elle est ma sœur, Ils sont les enfants.",
      rule: "un / une / des, a possessive or a name after “is” → C'est / Ce sont. Il / Elle est + adjective, or + job with no article. There is / are → Il y a.",
      points: ["**C'est / Ce sont** + un, une, des, a possessive or a name: C'est une copine. C'est ma sœur. Ce sont des étudiants. C'est Bart Simpson.", "**Il / Elle est** + adjective, or + job with no article: Elle est polie. Je suis chanteur.", "**There is / there are = Il y a**, never c'est: Il y a une feuille de papier.", "**Who is it?** = Qui est-ce ?"],
      items: [["Elle est une copine.", "C'est une copine.|C'est une amie.", "She is a friend."], ["Il est un problème difficile.", "C'est un problème difficile.", "It's a difficult problem."], ["Je suis un chanteur.", "Je suis chanteur.", "I am a singer.", "No article with a job after je suis / il est."],
        ["Elle est ma sœur.", "C'est ma sœur.", "She is my sister."], ["Ils sont des étudiants indépendants.", "Ce sont des étudiants indépendants.", "They are independent students."], ["Ce sont des étudiants français dans la salle.", "Il y a des étudiants français dans la salle.", "There are French students in the room."],
        ["C'est une feuille de papier sur la table.", "Il y a une feuille de papier sur la table.", "There is a sheet of paper on the table."], ["Il est Bart Simpson.", "C'est Bart Simpson.", "It's Bart Simpson.", "A name after “it is”: C'est."], ["Qui c'est ?", "Qui est-ce ?", "Who is that?"]] },
    { id: 'si', status: 'better', title: "Si, not oui · moi non plus",
      seen: "2A.2 and the Unité 2 test: Oui to a negative question, Moi non pas, Tu non plus.",
      rule: "Yes to a negative question = Si. A question answered with Si must be negative. Me neither = moi non plus, you neither = toi non plus.",
      points: ["**Si** = yes, answering a **negative** question: Tu ne parles pas français ? Si, je parle français.", "So a question answered with Si must have ne … pas: Ne sommes-nous pas lundi ? Si.", "**Me neither** = moi non plus. **You neither** = toi non plus (not tu)."],
      items: [["Tu ne parles pas français ? Oui, je parle français.", "Si, je parle français.", null, null, "Fix the answer"], ["Il n'y a pas de gymnase ? Oui, bien sûr.", "Si, bien sûr.", null, null, "Fix the answer"],
        ["Tu n'aimes pas les maths ? Oui, j'aime les maths.", "Si, j'aime les maths.", null, null, "Fix the answer"], ["Moi non pas.", "Moi non plus.", "Me neither."], ["Tu non plus.", "Toi non plus.", "You neither."],
        ["Sommes-nous lundi ? Si, nous sommes lundi.", "Ne sommes-nous pas lundi ?", null, "Si answers a negative question, so the question needs ne … pas.", "Fix the question"]] },
    { id: 'verbs', status: 'better', title: "Verbs and their little words (à, de, none)",
      seen: "Unité 2: Je retrouve avec, écoutons aux, téléphone (no à), Qu'as-tu besoin, dans le Boston.",
      rule: "No preposition: chercher, écouter, regarder, retrouver. With à: téléphoner à, assister à. With de: avoir besoin de. à + city.",
      points: ["**No preposition**: chercher (look for), écouter (listen to), regarder (look at), retrouver (meet).", "**à**: téléphoner à, assister à, parler à. à + les = **aux**: aux enseignants.", "**de**: avoir besoin de, avoir envie de. The de moves up in questions: De quoi as-tu besoin ?", "**de + le = du**: le stylo du monsieur. **à + city**: à Boston.", "**Second verb stays in the infinitive**: Nous aimons mieux regarder la télé."],
      items: [["Je retrouve avec l'enseignant.", "Je retrouve l'enseignant.", "I meet the teacher."], ["Nous écoutons aux étudiants.", "Nous écoutons les étudiants.", "We listen to the students.", "écouter takes no preposition."], ["Je cherche pour mon sac.", "Je cherche mon sac.", "I'm looking for my bag.", "chercher = to look for: no pour."],
        ["Ne téléphone pas enseignants !", "Ne téléphone pas aux enseignants !", "Don't call the teachers!", "téléphoner à, and à + les = aux."], ["Qu'as-tu besoin ?", "De quoi as-tu besoin ?", "What do you need?", "avoir besoin de: the de moves to the front."],
        ["N'habite-t-on pas dans le Boston ?", "N'habite-t-on pas à Boston ?", "Don't we live in Boston?", "à + city, no article."], ["C'est le stylo de le monsieur.", "C'est le stylo du monsieur.", "It's the man's pen.", "de + le = du."],
        ["Nous aimons mieux regardons la télé.", "Nous aimons mieux regarder la télé.", "We prefer to watch TV.", "The second verb stays in the infinitive."], ["J'étudie français.", "J'étudie le français.", "I study French.", "Languages and subjects take le / la."],
        ["Avec qui est-ce que travailles-tu ?", "Avec qui travailles-tu ?|Avec qui est-ce que tu travailles ?", "Who do you work with?", "est-ce que + normal order, or inversion. Not both."]] },
    { id: 'avoir', status: 'better', title: "avoir expressions",
      seen: "2B.1: Je suis froid, J'ai 14 années, pas de raison, Ils sont soif.",
      rule: "Age, hot, cold, hunger, thirst, fear, right, wrong, need and feel like all use avoir, with no article: j'ai froid, nous avons raison.",
      points: ["**avoir, not être**: j'ai 14 ans, j'ai froid, j'ai chaud, ils ont soif, elle a peur.", "**No article**: avoir raison, avoir tort, avoir chaud. Negative: Nous n'avons pas raison (no de).", "**need** = avoir besoin de; **feel like** = avoir envie de.", "**Age = ans**, not années.", "Adjectives go with être: nous sommes intelligentes."],
      items: [["Je suis froid.", "J'ai froid.", "I'm cold."], ["J'ai quatorze années.", "J'ai quatorze ans.|J'ai 14 ans.", "I'm fourteen.", "Age: ans, not années."], ["Nous n'avons pas de raison.", "Nous n'avons pas raison.", "We aren't right.", "avoir raison has no article, so there's no de."],
        ["Ils sont soif.", "Ils ont soif.", "They are thirsty."], ["Les enfants avont peur.", "Les enfants ont peur.", "The children are afraid.", "ils / elles ont."], ["Elle ont un examen.", "Elle a un examen.", "She has an exam."],
        ["Owen a besoin de dormir. (feels like)", "Owen a envie de dormir.", "Owen feels like sleeping.", "feel like = avoir envie de; need = avoir besoin de."], ["Ils ont étudier.", "Ils ont besoin d'étudier.", "They need to study."],
        ["Oui, nous avons intelligentes.", "Oui, nous sommes intelligentes.", "Yes, we (f.) are intelligent.", "Adjectives go with être."]] },
    { id: 'ce', status: 'better', title: "ce, cet, cette, ces · quel",
      seen: "2B: ce après-midi (twice), Ce ami, cettes choses, Quels notes, Que mois.",
      rule: "ce + masculine, cet + masculine vowel (cet ami, cet après-midi), cette + feminine, ces + plural. quel agrees: quelle, quels, quelles.",
      points: ["**ce** livre · **cet** ami, cet après-midi (masc. + vowel) · **cette** école · **ces** choses (never cettes).", "**quel** agrees with its noun: quel mois, quelle heure, quels voisins, quelles notes.", "**What do you study?** = Qu'est-ce que tu étudies ? (not just est-ce que)."],
      items: [["ce après-midi", "cet après-midi", "this afternoon"], ["Ce ami", "Cet ami", "This friend"], ["cettes choses", "ces choses", "these things"], ["Quels notes ?", "Quelles notes ?", "Which grades?"],
        ["Que mois ?", "Quel mois ?", "Which month?"], ["Quels nouveau voisin ?", "Quels nouveaux voisins ?", "Which new neighbours?"], ["Est-ce que tu étudies ? (what)", "Qu'est-ce que tu étudies ?", "What do you study?"]] },
    { id: 'words', status: 'better', title: "Mixed-up words and times",
      seen: "Small swaps in every unit: bon / bien, mauvais / mal, tôt / en avance, fier / fort, fou / doux, demander / poser, heure(s).",
      rule: "bien / mal say how you do something; bon / mauvais describe a noun. early = en avance. fort = strong, fier = proud; doux = sweet, fou = crazy.",
      points: ["**bien / mal** go with verbs (il travaille bien); **bon / mauvais** with nouns (un mauvais étudiant).", "**early** = en avance; **late** = en retard. **ask a question** = poser une question.", "**fort** = strong, **fier** = proud. **doux** = sweet, **fou** = crazy.", "**Bonne journée** = have a good day; **à demain** = see you tomorrow; **à tout à l'heure** = see you in a bit.", "**Time**: quatre heures (plural), dix heures quarante-cinq, deux heures de l'après-midi (du soir from about 6 p.m.)."],
      items: [["Il travaille bon.", "Il travaille bien.", "He works well."], ["C'est un mal étudiant.", "C'est un mauvais étudiant.", "He's a bad student."], ["Les élèves travaillent mauvais.", "Les élèves travaillent mal.", "The students work badly."],
        ["Je demande une question.", "Je pose une question.", "I ask a question."], ["Je suis tôt aujourd'hui.", "Je suis en avance aujourd'hui.", "I'm early today."], ["des chaises fières (strong)", "des chaises fortes", "strong chairs", "fier means proud."],
        ["ton chat fou (sweet)", "ton chat doux", "your sweet cat", "fou means crazy."], ["Bonne journée ! (see you tomorrow)", "À demain !", "See you tomorrow!", "Bonne journée means have a good day."], ["dans quatre années", "dans quatre ans", "in four years"],
        ["le jour prochain", "le lendemain", "the next day"], ["un soir (a party)", "une soirée", "a party"], ["une porte (a window)", "une fenêtre", "a window", "une porte is a door."],
        ["dix heures et quarante-cinq", "dix heures quarante-cinq|onze heures moins le quart", "10:45", "No et with minutes past the hour (only et quart, et demie)."], ["deux heures douze du soir", "deux heures douze de l'après-midi", "2:12 p.m.", "du soir starts around 6 p.m."], ["quatre heure", "quatre heures", "four o'clock"]] },
    { id: 'accents', status: 'better', title: "Accents and spelling",
      seen: "zéro cost a point on the first test; très, êtes, généreux, secrètes, pourquoi, professeur and rencontrer slipped after.",
      rule: "Accents are part of the spelling: zéro, très, êtes, généreux, secrète (no accent on the first e), commençons.",
      points: ["**é è ê**: zéro, très, vous êtes, généreux, secrète (just one accent).", "**ç before a, o, u**: commençons.", "**Spelling traps**: pourquoi, professeur (one f, two s), rencontrer, dimanche, italienne, nouveau, coiffeuse."],
      items: [["zero", "zéro", "zero"], ["tres", "très", "very"], ["vous etes", "vous êtes", "you are (vous)"], ["genereux", "généreux", "generous"], ["sècrètes", "secrètes", "secret (f. pl.)"], ["Porquoi", "Pourquoi", "Why"], ["Proffeseur", "Professeur", "Teacher"],
        ["recontrer", "rencontrer", "to meet"], ["commencons", "commençons", "let's begin"], ["dimâche", "dimanche", "Sunday"], ["italiene", "italienne", "Italian (f.)"], ["noveau", "nouveau", "new"], ["coiffieuse", "coiffeuse", "hairdresser (f.)"], ["nouveaus", "nouveaux", "new (m. pl.)"]] },
  ];
  // Topics that later papers show as fixed: [what, evidence].
  const FIXED = [
    ["Adjective agreement and BAGS placement", "Leçon 1B adjective quiz 15/15; Interrogation sur les adjectifs 69¾/75."],
    ["Nationalities in lower case", "américain, italienne: no capital since 1B.2."],
    ["être forms", "On sommes / nous somme were Unité 1. Right ever since."],
    ["-er verb endings", "Workbook 2A.2 49/50; the 14 October test 99/100."],
    ["Possessive connections", "The 3A possessive exercise was all correct."],
  ];
  // Graded papers from the class photos, in order: [paper, got, out of].
  const SCORES = [["1B.2 classwork", 13, 15], ["Leçon 1B quiz", 15, 15], ["Adjectives interrogation", 69.75, 75], ["Test #1 (Unité 1)", 93, 130], ["-ER verbs interrogation", 63.75, 70], ["Workbook 2A.2", 49, 50],
    ["Quiz de groupe", 75, 80], ["Test, 14 octobre", 99, 100], ["Workbook 2B", 39, 40], ["Interrogation 2B1", 81.5, 85], ["Test Unité 2", 88, 100], ["Interrogation 3A", 72, 75], ["Devoir 3B", 70, 75], ["Devoir 3B (2nd)", 65, 75]];
  // Dealt like cards, not picked at random: every one of your mistakes comes up once before any repeats (the user got the same -s one over and over).
  const decks = {};
  function mistakeQ(a) {
    let d = decks[a.id];
    if (!d || !d.length) { d = decks[a.id] = a.items.slice(); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } }
    const [wrong, right, en, why, ask] = d.pop();
    const answers = right.split('|'), tr = en && !ask && Math.random() < 0.35;
    return { topic: 'm-' + a.id, word: 'm-' + a.id, rule: a.id, ask: tr ? 'In French' : ask || 'Corrigez la faute', show: tr ? en : wrong, showLang: tr ? 'en' : 'fr', lang: 'fr', answers,
      why: why || a.rule, hint: a.rule, full: !tr && en ? answers[0] : null, en: !tr && en ? en : null };
  }
  // Whole-year vocab: the notes' words minus the adjectives and jobs ADJ already drills (matched without their article).
  const adjFr = new Set(ADJ.map((a) => a.f[0]));
  // Minor words: show up once in the notes and aren't worth testing (the user asked to drop these). Their progress is kept.
  const MINOR = new Set(['crucial', 'vulgaire', 'dépendant', 'le Sénégal', 'le Québec', 'les États-Unis', "l'Angleterre", "l'Allemagne", "l'Italie", 'la Suisse', 'le Mexique', 'le Japon', 'le Canada', 'être reçu',
    'la justice', 'les criminels', 'les structures', 'les bâtiments', 'les investissements', 'les infos', 'la guitare', 'le sport', 'la chanson']);
  // From the textbook (D'accord! 1 vText, Unité préliminaire → 3B.1): words the notes missed, as [fr, English|..., section, topic, kind].
  // The user: only what the class covered. Textbook words found nowhere in the handouts are cut (months, the date phrases...); progress on them stays in P.
  const BOOK_CUT = new Set(['le prénom', 'De même.', 'Moi aussi', 'Merci beaucoup', 'Pardon', 'Comment écrit-on...?', 'voici', 'voilà',
    'janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre', 'Quelle est la date?', "C'est le premier mai",
    'belge', 'algérien', 'tunisien', 'haïtien', 'malien', "J'aime bien...", "Je n'aime pas tellement...", 'Nous sommes lundi', "Aujourd'hui, c'est mardi",
    'tous les jours', "J'ai 15 ans", 'un enfant unique', 'de taille moyenne', 'entre']);
  const BOOK_WORDS = [
    ['le nom', 'last name|name', '1A', 'Introductions', 'noun'], ['le prénom', 'first name', '1A', 'Introductions', 'noun'], ['De même.', 'likewise', '1A', 'Introductions', 'phrase'],
    ['voici', 'here is|here are', '1A.2', 'Identifying', 'other'], ['voilà', 'there is|there are|here is', '1A.2', 'Identifying', 'other'],
    ['janvier', 'january', '1A.2', 'Months', 'noun'], ['février', 'february', '1A.2', 'Months', 'noun'], ['mars', 'march', '1A.2', 'Months', 'noun'], ['avril', 'april', '1A.2', 'Months', 'noun'],
    ['mai', 'may', '1A.2', 'Months', 'noun'], ['juin', 'june', '1A.2', 'Months', 'noun'], ['juillet', 'july', '1A.2', 'Months', 'noun'], ['août', 'august', '1A.2', 'Months', 'noun'],
    ['septembre', 'september', '1A.2', 'Months', 'noun'], ['octobre', 'october', '1A.2', 'Months', 'noun'], ['novembre', 'november', '1A.2', 'Months', 'noun'], ['décembre', 'december', '1A.2', 'Months', 'noun'],
    ['allemand', 'german', '1B.2', 'Nationalities', 'adj'], ['anglais', 'english', '1B.2', 'Nationalities', 'adj'], ['chinois', 'chinese', '1B.2', 'Nationalities', 'adj'], ['coréen', 'korean', '1B.2', 'Nationalities', 'adj'],
    ['cubain', 'cuban', '1B.2', 'Nationalities', 'adj'], ['espagnol', 'spanish', '1B.2', 'Nationalities', 'adj'], ['indien', 'indian', '1B.2', 'Nationalities', 'adj'], ['irlandais', 'irish', '1B.2', 'Nationalities', 'adj'],
    ['italien', 'italian', '1B.2', 'Nationalities', 'adj'], ['japonais', 'japanese', '1B.2', 'Nationalities', 'adj'], ['mexicain', 'mexican', '1B.2', 'Nationalities', 'adj'], ['polonais', 'polish', '1B.2', 'Nationalities', 'adj'],
    ['portugais', 'portuguese', '1B.2', 'Nationalities', 'adj'], ['russe', 'russian', '1B.2', 'Nationalities', 'adj'], ['belge', 'belgian', '1B.2', 'Nationalities', 'adj'], ['algérien', 'algerian', '1B.2', 'Nationalities', 'adj'],
    ['tunisien', 'tunisian', '1B.2', 'Nationalities', 'adj'], ['haïtien', 'haitian', '1B.2', 'Nationalities', 'adj'], ['malien', 'malian', '1B.2', 'Nationalities', 'adj'], ['québécois', 'from quebec|quebecois', '1B.2', 'Nationalities', 'adj'],
    ['agréable', 'pleasant', '1B.2', 'Adjectives', 'adj'], ['amical', 'friendly', '1B.2', 'Adjectives', 'adj'], ['désagréable', 'unpleasant', '1B.2', 'Adjectives', 'adj'], ['impoli', 'rude|impolite', '1B.2', 'Adjectives', 'adj'],
    ['occupé', 'busy', '1B.2', 'Adjectives', 'adj'], ['poli', 'polite', '1B.2', 'Adjectives', 'adj'], ['sympathique', 'nice|likeable', '1B.2', 'Adjectives', 'adj'], ['amusant', 'fun|funny', '1B.2', 'Adjectives', 'adj'],
    ['égoïste', 'selfish', '1B.2', 'Adjectives', 'adj'], ['élégant', 'elegant', '1B.2', 'Adjectives', 'adj'], ['impatient', 'impatient', '1B.2', 'Adjectives', 'adj'], ['indépendant', 'independent', '1B.2', 'Adjectives', 'adj'],
    ['intelligent', 'intelligent|smart', '1B.2', 'Adjectives', 'adj'], ['intéressant', 'interesting', '1B.2', 'Adjectives', 'adj'], ['optimiste', 'optimistic', '1B.2', 'Adjectives', 'adj'], ['pessimiste', 'pessimistic', '1B.2', 'Adjectives', 'adj'],
    ['patient', 'patient', '1B.2', 'Adjectives', 'adj'], ['réservé', 'reserved', '1B.2', 'Adjectives', 'adj'], ['sincère', 'sincere', '1B.2', 'Adjectives', 'adj'], ['modeste', 'modest', '1B.2', 'Adjectives', 'adj'],
    ["l'école", 'school', '2A', 'School', 'noun'], ["J'aime bien...", 'i like', '2A', 'Opinions', 'phrase'], ["Je n'aime pas tellement...", "i don't like very much|i don't really like", '2A', 'Opinions', 'phrase'],
    ['tous les jours', 'every day', '2B', 'Time', 'phrase'], ['la nuit', 'night', '2B', 'Time', 'noun'], ['une journée', 'day|a day', '2B', 'Time', 'noun'],
    ['un enfant unique', 'only child', '3A', 'Family', 'noun'], ['de taille moyenne', 'medium height|medium-sized|of medium height', '3A.1', 'Appearance', 'phrase'],
    ['un médecin', 'doctor', '3B', 'Professions', 'noun'], ["un homme d'affaires", 'businessman', '3B', 'Professions', 'noun'],
    ['drôle', 'funny', '3B', 'Personality', 'adj'], ['faible', 'weak', '3B', 'Personality', 'adj'], ['fort', 'strong', '3B', 'Personality', 'adj'], ['génial', 'great|awesome', '3B', 'Personality', 'adj'],
    ['à côté de', 'next to', '3B2', 'Place', 'other'], ['à gauche de', 'to the left of', '3B2', 'Place', 'other'], ['à droite de', 'to the right of', '3B2', 'Place', 'other'],
    ['près de', 'close to', '3B2', 'Place', 'other'], ['loin de', 'far from', '3B2', 'Place', 'other'], ['en face de', 'in front of', '3B2', 'Place', 'other'],
    ['devant', 'in front of', '3B2', 'Place', 'other'], ['derrière', 'behind', '3B2', 'Place', 'other'], ['sur', 'on top', '3B2', 'Place', 'other'], ['entre', 'between', '3B2', 'Place', 'other'],
    ['par', 'through', '3B2', 'Place', 'other'], ['chez', 'at the house of', '3B2', 'Place', 'other'], ['pour', 'for', '3B2', 'Place', 'other'],
    ['avant', 'before', '3B2', 'Place', 'other'], ['après', 'after', '3B2', 'Place', 'other'],
    ['méchant', 'mean', '3B', 'Personality', 'adj'], ['pénible', 'annoying|tiresome', '3B', 'Personality', 'adj'], ['triste', 'sad', '3B', 'Personality', 'adj'],
    // Set phrases the user asked to have as "just memorize" reminders; these were in the textbook lists but not the notes.
    ['Moi aussi', 'me too', '1A', 'Introductions', 'phrase'],
    ['Merci beaucoup', 'thank you very much|thanks a lot|thank you so much', '1A', 'Polite phrases', 'phrase'], ['Pardon', 'pardon me|excuse me|sorry', '1A', 'Polite phrases', 'phrase'],
    ['Comment écrit-on...?', 'how do you spell...?|how do you write...?', '1A', 'In class', 'phrase'],
    ['Quelle est la date?', "what is the date?|what's the date?|what's today's date?", '1A.2', 'Dates', 'phrase'], ["C'est le premier mai", "it's may first|it's the first of may|it's may 1st|it is may first", '1A.2', 'Dates', 'phrase'],
    ['Quel jour sommes-nous?', 'what day is it?|what day is it today?', '2B', 'Days', 'phrase'], ['Nous sommes lundi', "it's monday|today is monday|it is monday", '2B', 'Days', 'phrase'],
    ["Aujourd'hui, c'est mardi", "today is tuesday|today it's tuesday", '2B', 'Days', 'phrase'], ["J'ai 15 ans", "i'm 15|i am 15|i'm 15 years old|i am 15 years old", '2B.1', 'Avoir expressions', 'phrase'],
  ].filter(([fr]) => !BOOK_CUT.has(fr)).map(([fr, en, sec, topic, kind]) => ({ id: 'v:' + fr, fr, en: en.split('|'), sec, topic, kind }));
  const notesFr = new Set(WORDS_RAW.map((w) => w.fr.toLowerCase()));
  const WORDS = WORDS_RAW.concat(BOOK_WORDS.filter((b) => !notesFr.has(b.fr.toLowerCase()))).filter((w) => !MINOR.has(w.fr) && !adjFr.has(w.fr) && !adjFr.has(w.fr.replace(/^(un|une|le|la|les) |^l'/, '')));
  // The user asked for preposition traps to count as an important mistake; the textbook flags chercher (2A.1) and lists the à verbs (2B).
  AREAS.push({ id: 'prep', status: 'weak', title: 'Verb + preposition traps',
    seen: 'Unité 2 papers (retrouver avec, écoutons aux, téléphone without à), and your textbook flags chercher pour.',
    rule: 'chercher, regarder, écouter, demander, retrouver already include the preposition. téléphoner à, parler à, assister à, échouer à, rentrer à la maison, à + city. avoir besoin / peur / envie de.',
    points: ['**Built in, no preposition**: chercher (look FOR), regarder (look AT, watch), écouter (listen TO), demander (ask FOR), retrouver (meet up WITH).',
      '**à + person or event**: téléphoner à, parler à, assister à (attend), échouer à (fail). **à + le = au, à + les = aux**: au cours, aux enseignants.',
      '**Places**: rentrer à la maison (go home); habiter à + city: J\'habite à Boston.',
      '**de after avoir expressions**: avoir besoin de, avoir peur de, avoir envie de. de + le = du, de + les = des, de + un = d\'un.',
      '**passer un examen = TAKE an exam.** To pass it is être reçu.'],
    items: [['Je cherche pour mon stylo.', 'Je cherche mon stylo.', "I'm looking for my pen.", 'chercher = look for: the "for" is built in.'],
      ['Nous regardons à la télé.', 'Nous regardons la télé.', "We're watching TV.", 'regarder = look at / watch: no à.'],
      ['Il écoute à la radio.', 'Il écoute la radio.', "He's listening to the radio.", 'écouter = listen to: no à.'],
      ['Elle demande pour un crayon.', 'Elle demande un crayon.', 'She asks for a pencil.', 'demander = ask for: no pour.'],
      ['Je retrouve avec mes amis au café.', 'Je retrouve mes amis au café.', "I'm meeting my friends at the café.", 'retrouver = meet up with: no avec.'],
      ["J'assiste le cours de chimie.", "J'assiste au cours de chimie.", 'I attend chemistry class.', 'assister à, and à + le = au.'],
      ['Tu téléphones ta mère ?', 'Tu téléphones à ta mère ?', 'Are you calling your mother?', 'téléphoner à + the person.'],
      ['Nous parlons le professeur.', 'Nous parlons au professeur.', "We're talking to the teacher.", 'parler à + the person; à + le = au.'],
      ["Il échoue l'examen.", "Il échoue à l'examen.", 'He fails the exam.', 'échouer à + the test.'],
      ['Elle rentre la maison.', 'Elle rentre à la maison.', "She's going home.", 'rentrer à la maison.'],
      ['Je prends un examen demain.', 'Je passe un examen demain.', "I'm taking an exam tomorrow.", 'passer un examen = take an exam.'],
      ["J'habite en Boston.", "J'habite à Boston.", 'I live in Boston.', 'à + city.'],
      ["J'ai besoin un stylo.", "J'ai besoin d'un stylo.", 'I need a pen.', "avoir besoin de; de + un = d'un."],
      ['Tu as peur les chiens ?', 'Tu as peur des chiens ?', 'Are you afraid of dogs?', 'avoir peur de; de + les = des.']] });
  // Rules from the textbook each lesson shows under "From your textbook" (summarised, not copied).
  const BOOK = {
    '1A': ['**tu** for friends, family and people younger than you; **vous** for adults you don\'t know well, people older than you, and any group.'],
    '1A.2': ['**21, 31, 41, 51 + a feminine noun**: et une (vingt et une filles).', '**il y a** + un / une / des or a number, not le / la / les. Negative: **il n\'y a pas de / d\'** with no article.', '**combien de / d\'** + noun = how many. **voici** = here is, **voilà** = there is.'],
    '1B': ['**une personne** is always feminine; **le problème** is masculine.', '**Plurals**: add a silent -s; -eau → -eaux (bureaux), -al → -aux (animaux).', '**A mixed group** takes the masculine plural: les amis.', '**des can\'t be dropped** the way English drops "some".', '**General statements keep the article**: J\'adore le français.', '**la librairie** = bookstore; library = la bibliothèque.'],
    '1B.1': ['**on** takes the il / elle form: On est au café.', '**No "it"**: use il or elle to match the noun (L\'examen ? Il est long.).', '**c\'est + a name** with no article (C\'est Anya); **il / elle est + a job** with no article (Il est acteur).'],
    '1B.2': ['**Nationalities are lowercase**: Il est américain.', '**Ends in -s** (anglais, sénégalais): masc. plural adds nothing, feminine plural adds -es.', '**Adjectives usually go after the noun**: des élèves brillants.', '**Je suis de nationalité canadienne**: nationalité is feminine, so the adjective is too.'],
    '2A': ['**J\'aime bien** = I like; **Je n\'aime pas tellement** = I don\'t like very much.'],
    '2A.1': ['**Prepositions built in**: chercher (look for), regarder (look at), écouter (listen to). See "Verb + preposition traps".', '**aimer / adorer / détester + le / la / les** before a noun, or + an infinitive (only the first verb is conjugated).', '**nous forms**: mangeons, partageons, voyageons; commençons.', '**The present can mean the near future**: Je retrouve le prof demain.'],
    '2A.2': ['**Inversion with il / elle / on** after a vowel adds -t-: Mange-t-il ?', '**Noun subject**: keep the noun, invert its pronoun: Nina arrive-t-elle demain ?', '**Y a-t-il...?** and **Est-ce...?** are the inverted il y a / c\'est.', '**Never mix** est-ce que and inversion.', '**Verb + infinitive**: ne...pas goes around the conjugated verb (Il n\'aime pas étudier).'],
    'IMP': ['**Only the tu form of -er verbs drops the -s**: Regarde ! but Regardez !'],
    '2B.1': ['**ils_ont (z) vs ils sont (s)**: don\'t mix them up.', '**avoir besoin / peur / envie de** + a noun or an infinitive.', '**After a negative**, un / une / des → de / d\': Elle n\'a pas d\'examens.'],
    '2B.2': ['**Always say heure(s)**, even where English drops "o\'clock".', '**No liaison** between est and the number: Il est | onze heures.', '**24-hour time** uses plain numbers, no quart / demie / moins: dix-sept heures six. 21h = vingt et une heures.', '**Written times** use h: 3h25.'],
    '3A': ['**son / sa / ses match the thing owned**, not the owner: son frère = his OR her brother.', '**mon / ton / son before a feminine vowel**: mon amie, ton école.', '**No \'s**: le livre de Paul; de + le = du, de + les = des.'],
    '3A.1': ['**des → de when the adjective comes first**: de bons amis, but des amis sympathiques.', '**Position changes meaning**: le dernier mois (the final month) vs le mois dernier (last month).', '**marron never changes**; châtain is for hair.'],
    '3B1': ['**81 and 91 have no et**: quatre-vingt-un, quatre-vingt-onze.'],
  };
  // Leçon 3B2 (class handout + worksheet + textbook 3B.2): on the mid-year too. The user's worksheet mistakes are in `mistakes` and the `place` area.
  SECTIONS.push({ id: '3B2', unit: 3, title: 'Prepositions of place and moi / toi / lui',
    points: ['**The prepositions sheet**: avec, sans, pour, à côté de (next to), à gauche de (to the left of), à droite de (to the right of), sous (under), sur (on top), près de (close to), loin de (far from), derrière (behind), avant, après, en face de (in front of), par (through). The shneaky one: **devant** = in front of.',
      '**The ones ending in de contract**: de + le = **du**, de + les = **des** (près du bureau, à côté des fenêtres). de la and de l\' stay.',
      '**devant** has no -e. **devant / derrière** are for place; **avant / après** are for time.',
      '**chez** + a person = at their house: chez John, chez moi, chez lui.',
      '**dans** = physically inside (dans la classe, dans la voiture). **en** = more abstract: en France, en 30 minutes, en transit, en 2027.',
      '**moi, toi, lui, elle, nous, vous, eux, elles** go (1) after a preposition: sans lui, pour elle, en face d\'eux; (2) in a double subject: Lui et moi, nous sommes amis; (3) for emphasis: Moi, j\'ai toujours raison.',
      '**eux** = them (masc. or mixed), **elles** = them (all female). de + eux = **d\'eux**.'],
    table: { head: ['Subject', 'After a preposition'], rows: [['je', 'moi'], ['tu', 'toi'], ['il', 'lui'], ['elle', 'elle'], ['nous', 'nous'], ['vous', 'vous'], ['ils', 'eux'], ['elles', 'elles']] },
    examples: [['I am for her and for him.', 'Je suis pour elle et pour lui.'], ["Why doesn't he talk about them?", "Pourquoi est-ce qu'il ne parle pas d'eux ?"], ['These doctors are behind them.', 'Ces médecins sont derrière eux.'],
      ["Me, I don't like to study without you (pl.).", "Moi, je n'aime pas étudier sans vous."], ['Are they at his house?', 'Sont-ils chez lui ?'], ['The students are to the left of the big bird.', 'Les étudiants sont à gauche du grand oiseau.']],
    mistakes: [["La statue est devante l'école.", "La statue est devant l'école."], ['près de le faculty room', 'près du faculty room'], ["à gauche de grand l'oiseau", 'à gauche du grand oiseau'],
      ['Pourquoi est-ce que il ne parle pas...', "Pourquoi est-ce qu'il ne parle pas..."], ['Les médecins (for "these doctors")', 'Ces médecins'], ['Elle est engenieure', 'Elle est ingénieure'],
      ['parce que tu es non discret', "parce que tu n'es pas discret"], ['Elle est une athlète ... forte', "C'est une grande athlète forte"]],
    remember: 'devant has no -e; près de + le = près du; after a preposition use moi, toi, lui, elle, nous, vous, eux, elles.',
    areas: ['place'], drills: [] });
  BOOK['3B2'] = ['**With an adjective, a job takes c\'est un(e)**: C\'est une grande athlète forte, not Elle est une athlète.'];
  AREAS.push({ id: 'place', status: 'weak', title: 'Place words and moi / toi / lui',
    seen: "Your 3B.2 worksheet: devante, près de le faculty room, à gauche de grand l'oiseau.",
    rule: 'Place words ending in de contract (du, des). devant has no -e. After a preposition: moi, toi, lui, elle, nous, vous, eux, elles. chez + person. dans = inside, en = abstract.',
    points: ['**de + le = du, de + les = des**: près du bureau, à côté des fenêtres.', '**devant** (no -e) = in front of; avant = before (time).',
      '**After a preposition**: moi, toi, lui, elle, nous, vous, eux, elles (avec lui, pour eux, devant toi).', '**Double subject or emphasis**: Lui et moi, nous... / Moi, je...',
      '**chez** + person = at their house. **dans** = inside, **en** = countries, time it takes, abstract.'],
    items: [["La statue est devante l'école.", "La statue est devant l'école.", 'The statue is in front of the school.', 'devant has no -e.'],
      ['Le bureau est près de le gymnase.', 'Le bureau est près du gymnase.', 'The office is near the gym.', 'de + le = du.'],
      ["Les élèves sont à gauche de le grand oiseau.", 'Les élèves sont à gauche du grand oiseau.', 'The students are to the left of the big bird.', 'de + le = du, and grand goes before the noun.'],
      ['Elle est à côté de les fenêtres.', 'Elle est à côté des fenêtres.', 'She is next to the windows.', 'de + les = des.'],
      ['Je travaille avec il.', 'Je travaille avec lui.', 'I work with him.', 'After a preposition: lui, not il.'],
      ["C'est pour ils.", "C'est pour eux.", "It's for them.", 'them (masc.) after a preposition = eux.'],
      ['Il et moi sommes amis.', 'Lui et moi, nous sommes amis.|Lui et moi sommes amis.', 'He and I are friends.', 'Two subjects: lui et moi.'],
      ["Je, j'ai toujours raison.", "Moi, j'ai toujours raison.", "Me, I'm always right.", 'Emphasis: Moi, je...'],
      ['Sont-ils à la maison de lui ?', 'Sont-ils chez lui ?', 'Are they at his house?', 'chez + person = at their house.'],
      ['Je suis dans France.', 'Je suis en France.', 'I am in France.', 'en for countries and abstract places.'],
      ['Je suis en la classe.', 'Je suis dans la classe.', 'I am in the classroom.', 'dans = physically inside.'],
      ['Il ne parle pas de eux.', "Il ne parle pas d'eux.", "He doesn't talk about them.", "de + eux = d'eux."],
      ['Je ne parle pas devant tu.', 'Je ne parle pas devant toi.', "I don't speak in front of you.", 'After a preposition: toi, not tu.']] });
  for (const x of SECTIONS) x.book = BOOK[x.id] || [];
  for (const id of ['2A.1', '2B.1']) SECTIONS.find((x) => x.id === id).areas.unshift('prep');
  for (const a of AREAS) { GRAMMAR.push(['m-' + a.id, a.title]); TOPICS.push(['m-' + a.id, a.title]); RULE_OF['m-' + a.id] = [a.id]; Q['m-' + a.id] = () => mistakeQ(a); }

  function question(topics, words) { focus = words || []; return Q[pick(topics)](); }

  // Answer checking: case, spacing and apostrophes don't matter. In French, accents do: "fiere" for "fière" is wrong,
  // flagged with accent: true so the card can say so. English answers ignore accents ("naive" = "naïve").
  const norm = (s) => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/\s*,\s*/g, ' ').replace(/\s+([?!:;])/g, '$1').replace(/[.!?]+$/, '').replace(/\s+/g, ' ').trim();
  const bare = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  const enNorm = (s) => norm(s).replace(/^(a|an|the|to be|to) /, '').replace(/-/g, ' ');
  function check(q, input) {
    if (q.lang === 'num') { const d = (x) => String(x).replace(/\D/g, ''); return { ok: !!d(input) && q.answers.map(d).includes(d(input)), accent: false }; }
    const n = q.lang === 'en' ? enNorm : norm;
    const got = n(input || '');
    if (!got) return { ok: false, accent: false };
    const wants = q.answers.map(n);
    if (wants.includes(got)) return { ok: true, accent: false };
    if (wants.some((w) => bare(w) === bare(got))) return q.lang === 'en' ? { ok: true, accent: false } : { ok: false, accent: true };
    return { ok: false, accent: false };
  }

  // FSRS-4.5, copied from Jenney's Latin Hub (src/fsrs.js). Grades: 1 again, 2 hard, 3 good, 4 easy.
  const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const DECAY = -0.5, FACTOR = 19 / 81, DAY = 86400000, MIN = 60000;
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const initS = (g) => W[g - 1];
  const initD = (g) => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
  const nextD = (D, g) => clamp(W[7] * initD(4) + (1 - W[7]) * (D - W[6] * (g - 3)), 1, 10);
  const sRecall = (D, S, R, g) => S * (1 + Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
  const sForget = (D, S, R) => Math.min(S, W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R)));
  function retrievability(c, now) {
    if (!c || !c.S || !c.last) return 0;
    return Math.pow(1 + (FACTOR * Math.max(0, (now - c.last) / DAY)) / c.S, DECAY);
  }
  const intervalDays = (S, r) => (S / FACTOR) * (Math.pow(r, 1 / DECAY) - 1);
  function review(prev, g, now, r = 0.9) {
    const c = prev ? { ...prev } : { reps: 0, lapses: 0, state: 'new' };
    c.reps++;
    let due;
    if (c.state === 'new' || !c.S) {
      c.S = initS(g); c.D = initD(g); c.state = 'learning';
      due = now + (g === 1 ? MIN : 10 * MIN);
    } else if (c.state === 'learning' || c.state === 'relearning') {
      c.D = nextD(c.D, g);
      if (g === 1) due = now + MIN;
      else { c.state = 'review'; due = now + Math.max(0.5, intervalDays(c.S, r)) * DAY; }
    } else {
      const R = retrievability(c, now);
      c.D = nextD(c.D, g);
      if (g === 1) { c.lapses++; c.S = Math.max(0.1, sForget(c.D, c.S, R)); c.state = 'relearning'; due = now + 5 * MIN; }
      else { c.S = Math.min(365, sRecall(c.D, c.S, R, g)); due = now + Math.max(1, intervalDays(c.S, r)) * DAY * (0.95 + Math.random() * 0.1); }
    }
    c.last = now; c.due = Math.round(due); c.g = g;
    return c;
  }

  // Two saves of the same progress (two devices) → one, keeping the most of each:
  // a word's latest review, the bigger count for each word/topic stat and each day.
  const SYNCED = { hidden: (x) => x.t || 0, cards: (c) => c.last || 0, words: (w) => w.n || 0, topics: (w) => w.n || 0, days: (n) => n || 0 };
  function mergeP(a, b) {
    a = a || {}; b = b || {};
    // "Reset word progress" on one device wins over older copies: their word stats go, and only reviews made after the reset survive.
    const reset = Math.max(a.wordsReset || 0, b.wordsReset || 0);
    const wipe = (x) => ((x.wordsReset || 0) === reset ? x : { ...x, words: {}, cards: Object.fromEntries(Object.entries(x.cards || {}).filter(([, c]) => (c.last || 0) > reset)) });
    a = wipe(a); b = wipe(b);
    const out = { ...b, ...a, t: Math.max(a.t || 0, b.t || 0) };
    if (reset) out.wordsReset = reset;
    for (const [k, score] of Object.entries(SYNCED)) {
      out[k] = {};
      for (const x of [a[k] || {}, b[k] || {}]) for (const id in x) if (!(id in out[k]) || score(x[id]) > score(out[k][id])) out[k][id] = x[id];
    }
    return out;
  }
  const sameP = (a, b) => Object.keys(SYNCED).every((k) => {
    const x = (a && a[k]) || {}, y = (b && b[k]) || {};
    return Object.keys({ ...x, ...y }).every((id) => JSON.stringify(x[id]) === JSON.stringify(y[id]));
  });

  // "Just memorize these": set phrases grouped by situation, each with the trap that's easy to miss. Every phrase is a WORDS entry (by fr).
  const PHRASES = [
    ['Meeting someone', 'tu for a friend, vous for an adult or a teacher.', ['Bonjour', 'Bonsoir', 'Salut', 'Comment t\'appelles-tu?', 'Comment vous appelez-vous?', 'Je m\'appelle', 'enchanté', 'Je te présente', 'Je vous présente', 'Et toi?', 'Et vous?']],
    ['How are you?', 'Comment vas-tu ? (tu) vs Comment allez-vous ? (vous). Answer Je vais bien, not Je suis bien.', ['Ça va?', 'Comment ça va?', 'Comment vas-tu?', 'Comment allez-vous?', 'Ça va bien', 'Ça va mal', 'Je vais bien', 'Je vais mal', 'Pas mal', 'Comme ci, comme ça']],
    ['Goodbye', 'À demain = see you tomorrow, À tout à l\'heure = see you later today, À bientôt = see you soon.', ['Au revoir', 'À plus tard', 'À bientôt', 'À demain', 'À tout à l\'heure', 'Bonne journée']],
    ['Please, thank you, sorry', 'te / tu forms for a friend, vous forms for an adult: S\'il te plaît / S\'il vous plaît, Excuse-moi / Excusez-moi.', ['S\'il te plaît', 'S\'il vous plaît', 'Merci', 'De rien', 'Il n\'y a pas de quoi', 'Je t\'en prie', 'Je vous en prie', 'Excuse-moi', 'Excusez-moi']],
    ['In class', 'Qu\'est-ce que c\'est ? asks about a thing, Qui est-ce ? about a person.', ['Je ne sais pas', 'Je ne comprends pas', 'Comment dis-tu ... en français?', 'Puis-je...?', 'Qu\'est-ce que c\'est?', 'Qui est-ce?', 'Il y a combien de...?']],
    ['Age, day, time', 'Age takes avoir: Quel âge as-tu?, never Quel âge es-tu. Days are lowercase (lundi). Time is always Il est … heure(s).', ['Quel âge as-tu?', 'Quel jour sommes-nous?', 'Quelle heure est-il?', 'À quelle heure?']],
    ['Yes, no, of course', 'Answer yes to a negative question with Si, not Oui: Tu n\'aimes pas les maths ? Si !', ['bien sûr', 'si', 'peut-être', 'pas du tout', 'mais non', 'moi non plus', 'toi non plus', 'n\'est-ce pas?', 'd\'accord?']],
    ['Likes and reasons', 'aimer bien = to like, aimer mieux = to prefer; parce que becomes parce qu\' before a vowel.', ['aimer mieux', 'parce que', 'beaucoup de']],
    ['Feelings with avoir', 'These use avoir, never être: J\'ai faim (not Je suis faim), J\'ai froid, J\'ai raison.', ['avoir faim', 'avoir soif', 'avoir chaud', 'avoir froid', 'avoir sommeil', 'avoir raison', 'avoir tort', 'avoir de la chance', 'avoir besoin de', 'avoir envie de', 'avoir peur de', 'avoir honte de']],
  ].map(([title, tip, frs]) => ({ title, tip, words: frs.map((f) => WORDS.find((w) => w.fr === f)).filter(Boolean), want: frs }));
  const api = { SECTIONS, WORDS, PHRASES, AREAS, FIXED, SCORES, numq, anyNumber, DEVOIR, SYN, ANT, frNum, whyNum, numNoun, mergeP, sameP, FEM, PLURAL, endingOf, LNOUNS, genderTip, SHEET, ADJ, LESSONS, GROUPS, SLOT, BEFORE, NOUNS, TOPICS, VOCAB, GRAMMAR, RULE_OF, Q, review, retrievability, DAY, MIN, question, check, phrase, formFor, byId };
  if (typeof module !== 'undefined') module.exports = api;
  else window.FR = api;
})();
