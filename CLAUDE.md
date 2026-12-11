# French Hub

French vocab + grammar practice for the user's class, built as a sibling of the Latin hub (github.com/shxbainu/latin-hub) but with its own look. Vanilla JS, no build step, no dependencies.

- Repo: github.com/shxbainu/french-hub (public, push to `main` deploys).
- GitHub Pages: https://shxbainu.github.io/french-hub/ — the user's main copy (they don't use the Claude page). "Sign in with Google to sync" in the sidebar: Firebase project `study-hubs-shxba` (Spark, free; Google sign-in on, authorized domain shxbainu.github.io; Firestore rules: only `users/{uid}/**` for that signed-in uid). Progress doc: `users/<uid>/progress/french` (physics-hub uses `.../physics`). Firebase compat SDK 10.12.2 from jsdelivr; the config in index.html is public by design.
- Claude page (artifact): https://claude.ai/artifact/VECt1ZhzgoB1TwYkihLJCp, declared capabilities `db` + `user`. Progress syncs to their Claude account; the user doesn't use it, so republishing is optional. After every change, republish it with the Artifact tool: `file_path` = `index.html`, `files: {"french.js": "french.js"}`, `url` = the link above, no `capabilities` (keeps db + user).

## Commands
- `node test.js`: checks phrases against the class sheet, answer checking (accents), every question generator ×400, FSRS steps.
- Preview: `.claude/launch.json` one level up runs `python3 -m http.server 5391 -d french-hub` (name `french-hub`), open http://localhost:5391/.
- Extract and syntax-check the inline script: pull the last `<script>` of index.html into a file, `node --check` it.

## Files
- `french.js`: data and logic, a classic-script IIFE exporting `window.FR` and `module.exports`. `ADJ` (via `A(id, f[4], en[], group, extra)`, extra: `on`, `before`, `alt`, `note`, `hair`, tagged `lesson: '3A1'` or `'3B'`; 3B adds groups `adj3b` and `job` (professions, `on: ''` so they stay out of adjective drills, drilled in `cest`: il est avocat / c'est un bon avocat), `LESSONS`, `NOUNS`, `LNOUNS` (vowel-initial nouns from the class sheets only, for the `gender` drill; the user wants no outside words, with `genderTip` ending rules), `BEFORE` (the 11 BAGS words), topics `VOCAB` / `GRAMMAR`, `RULE_OF`, question generators `Q[topic]`, `question(topics, focusWords)`, `check(q, input)`, FSRS-4.5 `review` / `retrievability`.
- `index.html`: all UI, inline CSS + script. Tiny DOM builder `h('tag.cls', attrs, ...kids)` (text nodes only, no innerHTML). Pages: Dashboard (`Home`), Vocab (Learn: Meet → Match → Recall; Review; Practice a set (`PracticeTab`: tick lessons / groups from `GROUPS`, kind Mixed / Meaning / All four forms, runs `Review(ids, false, kinds)`, no schedule change; a Learn button runs `Learn(ids, more)` over the set, new words first, 5 at a time; ticks saved as `vsets`); All words), Grammar (picker + drill with help panel), Quiz (`Sheet`, nav right under Dashboard, full quiz or one part: a whole worksheet like the class handouts, built from `SHEET` in french.js: fix the mistake, two adjectives, opposites, feminine plural, translation, noun gender, traps, il est / c’est (`TRAPS`: hair colour vs colour, les cheveux, bel vs beaux, marron); checked all at once), Endings (`Endings`: every masc. → fem. and plural pattern from `FEM` / `PLURAL` in french.js, `endingOf(a)` classifies each word by its real forms; Learn cards show the pattern), Rules (`RULES`). `QCard` is the question card, `Run` the deck.
- `.github/workflows/pages.yml`: runs tests, copies index.html + french.js, swaps `french.js?v=dev` for the commit SHA (cache-bust; Safari once paired a new page with a stale script), deploys.

- Leçon 3B1 (numbers 60 – 1,000,000) is grammar-only, not in `LESSONS` (no vocab words): `frNum(n)` spells numbers the way the class sheet does (traditional hyphens: only between two numbers under 100; et un / et onze for 21–71; vingt / cent take -s only when they end the number and are multiplied, so quatre-vingt mille; mille invariable; millions + de / d’ only when the number ends in million(s), `numNoun`), `whyNum` explains the rules a number uses. Drills `num` (digits ↔ French, `lang: 'num'` answers compare digits only) and `numop` (plus / moins / fois / divisé par … font), quiz parts IX and X, Rules card `num`.

## Progress: never lose it
- Stored in `P = { words, topics, days, cards, t }` under localStorage `frhub:progress`, inside Claude at db doc `data/users/<uid>/french-progress`, and on GitHub Pages in the Firestore doc above. Sync merges, never overwrites: `FR.mergeP` keeps each card's latest `last`, the bigger `n` per word/topic, the bigger count per day; `sync()` pulls, merges, pushes (on sign-in, 1.5 s after a save, and on tab focus).
- Never rename these keys or the doc path, never change the shape of `P` destructively; add fields only. Learn saves each word's FSRS card as soon as it's answered in Recall (not at the summary).

## Decisions the user made
- Must be a dashboard (navy sidebar + home with tiles), stretched to the full screen width; text scales with a fluid root font (`clamp(15px, 0.62vw + 6.5px, 23px)`, everything in rem).
- Copy the Latin hub's feel: smooth card animations, wrong answer types itself in with the mistake highlighted, "type it again" retype box, translations after answers, misses return 3 cards later.
- Drill all four forms (+ bel/nouvel/vieil) so they can be memorized.
- Accents count in French answers (fiere ≠ fière → "Accent missing", must retype); English answers ignore accents.
- Rule reminders: "Remember" list on the dashboard and a `.remind` line on quiz cards (`REMIND`, `REMIND_OF`, `remindFor`). The user likes the BAGS reminder; keep it.
- Meeting a BAGS word shows a bigger "Goes BEFORE the noun" badge, no examples (the user said examples were too much).

## Next
The user will send more lessons as screenshots or a PDF. Add each to `LESSONS`, tag its words with `lesson`, and add drills only when the lesson brings a new grammar point. Add test cases for any new forms.

## Study page + Devoir 3B (test format)
- The user said the class Devoir 3B is "what the quiz will be like". `DEVOIR` in french.js lists its six parts: `prof` (clue + name → "Monique est architecte."), `syn` (put in the feminine + a synonym, groups in `SYN`), `ant` (question → opposite, pairs in `ANT`), `numadj` (number + noun + adjectives → feminine: "300 bons musiciens favoris" → "trois cents bonnes musiciennes favorites"), `numop`, `trad3b`. Prompt-only words (brave, anxieux, lent, chien → chienne) come from the Devoir itself.
- Quiz page: one row, a toggle (Devoir 3B | Class quiz) + a Part dropdown (the user hated rows of pills: keep it compact); Devoir part keys are `d:<topic>` (numop is in both lists).
- Study page (`Study`, nav "Study (test)"): practice test button, a mixed drill, and sections (professions, adjectives, numbers, translation) with Learn / forms / drill buttons and collapsible rule cards (`jobs`, `synant`, `cest`, `num`). Drills use `startGrammar(topics, len, words, 'study', label)`.
- Numbers page (`Numbers`, nav "Numbers"): endless drill from `numq(mode, max, tricky)`: mode Mixed / Digits → French / French → digits / Operations, range 100 / 1,000 / 1,000,000 / 99 million, "Focus on the traps" (70% from `NUM_TRAPS`: 70s, 90s, et un vs 81, quatre-vingts, deux cents vs deux cent un, mille, quatre-vingt mille, millions). Records under topics `num` / `numop`. A side cheat sheet (`numSide`: weird numbers spelled by frNum + one-line rules) stays beside the setup and the drill.

## Your mistakes (report card, lessons, drills)
- `AREAS` in french.js: the user's real mistakes from their graded class papers (from `../french-notes-synthesis.md`), 14 areas (nums, imper, elide, neg, famille, fem, nouns, cestil, si, verbs, avoir, ce, words, accents). Each has `status` ('weak' = still on the latest papers, 'better' = fixed on later papers but slipped), `seen` (evidence), `rule`, `points` (lesson bullets, `**bold**`), `items` ([wrong, right|alt, English|null, why, ask]). `FIXED` = topics later papers show fixed; `SCORES` = every graded paper.
- Each area is a grammar topic `m-<id>` (pushed onto GRAMMAR / TOPICS / RULE_OF / Q at load): "Corrigez la faute" on what they wrote, or 35% of the time translate the English. Records under `P.topics['m-<id>']`. `statusOf(a)` in index.html moves an area to "Looks fixed" at 90%+ over 12+ answers, and a 'better' one back to weak under 70% over 8+.
- Dashboard: stat strip, Next up, "Your report card" (Still costing points / Getting better / Looks fixed, Drill + Lesson per row), Remember (weak areas + BAGS), Class scores, Lesson drills (non-m- topics). Rules page is "Rules & lessons": section "Your repeat mistakes" (one `areaCard` lesson per area: status, points, "What you wrote" strikethrough → fix, drill) then 3A / 3B / 3B1, with a sticky "On this page" list (scrollspy). Beside a drill the card hides the fixes (they'd give the answers away) and the remind line is skipped.
- Answer checking ignores commas and a space before ? ! : ; (French typography).
- UI: icons are authored SVG paths in `ICONS` / `icon(name)` (no emoji); sidebar nav grouped Practise / Learn.
