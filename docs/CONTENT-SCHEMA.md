# Commonplace: content schema

All content lives in `src/content/`. Each file is a **fragment of one IIFE** (no `import`/`export`, no top-level `"use strict"`). The arrays below are declared once in `src/core/00-open.js`; content files only `push` into them or assign one constant. Write in **standard British English**. Use curly quotes ‘ ’ “ ” and the en dash – in copy. Use `’` only if needed; plain UTF-8 is fine.

## Golden rules
1. **Every quotation must match the poem text exactly** (case and punctuation as printed, apart from the line break). A quotation that runs over a line break is written with ` / ` where the break falls, for example `"His eye / Narrowed and angled at the ground"`. `tools/check.mjs` fails the build otherwise. Ellipses (`…`) may join two exact fragments from the same poem.
2. **Readings are labelled as readings** (“may”, “suggests”, “one reading”), and facts are facts. Do not invent AQA rules. Official AOs and marks are facts, and paragraph shapes are teaching heuristics.
3. Pupil-facing copy never says “for SEND/EAL pupils” or “for lower attainers”. Use “Way in”, “Step up” and “Stretch” instead.
4. Write it short, warm and concrete, for a Year 10 reader. Ban filler phrases such as “delve”, “tapestry” and “a testament to”.
5. The level tags `d:1|2|3` mean 1 = Way in (grade 3–4 secure), 2 = Core (5–6), 3 = Stretch (7–9).

## Themes (`HEADS`, in core)
`I` Intimacy and desire · `D` Distance and loss · `P` Power and autonomy · `F` Family and identity · `M` Memory and change.

## Poem file: `src/content/poems/NN-id.js`
```js
POEMS.push({
  id:"fol", n:10,                        // anthology order 1–15
  title:"Follower", poet:"Seamus Heaney", life:"1939–2013", pub:"1966",
  book:"Death of a Naturalist",          // collection, if known
  era:"Modern",                          // Romantic | Victorian | Edwardian | Modern | Contemporary
  rights:"cleared",                      // "pd" public domain | "cleared" used with confirmed permission (22 Oct 2026)
  source:"AQA anthology (2015), p. 17",
  heads:["F","M"],                       // 1–3 theme keys, strongest first
  mx:{I:0,D:1,P:1,F:2,M:2},              // 0–2 strength per theme (drives the theme matrix)
  emblem:"plough",                       // one-word motif for the art (see ART below)
  colour:"#8A5A2B",                      // one accent hex for this poem's tab and art (mid-tone, readable on cream and navy)
  form:"Six quatrains, mostly iambic tetrameter, with half-rhyme (ABAB)",
  stanzas:[["My father worked with a horse-plough,", "…"], ["…"]],   // EXACT text, line breaks as printed
  // line numbers run continuously from 1 across stanzas
  gloss:{"headrig":["the strip at the end of a field where the plough turns","must"], "sock":["the pointed blade of the plough",""]},
  para:["My dad ploughed with a horse,", "…"],   // one plain-English paraphrase per line, same count as lines
  tone:[ // the tone-turn graph: one point per stanza (or per key line for one-stanza poems). v = -2 (darkest) … 2 (warmest)
    {at:1, v:2, w:"admiring"}, {at:5, v:2, w:"awed"}, {at:13, v:0, w:"clumsy"}, {at:21, v:-1, w:"uneasy"}],
  turn:{l:22, w:"But today", why:"The child behind becomes the father behind: the hierarchy flips."},
  whole:{ // AO1: the whole poem first
    happens:"One or two sentences: what literally happens.",
    voice:"Who speaks, to whom, and how they sound.",
    tone:"Tone at the start → at the end.",
    idea:"The big idea in one sentence (the 'so what').",
    frame:"Sentence starter a pupil can finish, e.g. ‘Heaney presents love for a parent as …’"
  },
  ao:[ // AO-labelled sections, in this order: Language (AO2), Structure (AO2), Form (AO2), Context (AO3), Ideas & interpretations (AO1)
    {ao:"AO2", h:"Language", pts:[{q:"An expert.", l:5, t:"Analysis, 2–4 sentences.", d:1}]},
    {ao:"AO2", h:"Structure", pts:[{q:"But today", l:22, t:"…", d:2}]},
    {ao:"AO2", h:"Form", pts:[{t:"No-quote point allowed for form.", d:2}]},
    {ao:"AO3", h:"Context", pts:[{t:"Context that changes a reading, tied back to the poem.", d:1}]},
    {ao:"AO1", h:"Interpretations", pts:[{t:"Reading A …", d:3}, {t:"Reading B …", d:3}]}
  ],
  explode:[ // 5–8 best quotations, explosion method. Each lens 1–3 sentences. 'l' is the Link lens.
    {q:"His shoulders globed like a full sail strung", l:"2",
     m:"Meaning…", i:"Imagery…", f:"Feeling…", a:"Writer's aims…", k:"Link…", w:"single key word to zoom on, e.g. globed"}
  ],
  debate:{q:"Is the ending tender or resentful?", a:{h:"Tender", pts:["…"], ev:["…exact quote…"]}, b:{h:"Resentful", pts:["…"], ev:["…"]}},
  facts:["Short surprising fact (true, sourced in the notes).", "…"],       // 3–5 'fun facts'
  pairs:[{w:"wa", idea:"parent–child separation", diff:"one sentence on the key difference"}],   // 2–3 best comparison partners
  anchors:[["An expert.", 5], ["broad shadow", 20], ["will not go away", 24]],   // 3–5 must-learn quotations
  mcq:[{q:"Question?", o:["A","B","C","D"], a:1, why:"Why that answer."}],     // 4 checks
  model:{q:"Compare how poets present … in ‘Follower’ and in one other poem from ‘Love and relationships’.", w:"wa",
    paras:[{g:"4", t:"A grade 4 style paragraph."}, {g:"6", t:"…"}, {g:"8", t:"…"}],   // models at three levels, one paragraph each, comparing with poem w
    fix:"One sentence: what lifts the 4 to a 6."},
  lines:[{l:24, w:"The killer last line", t:"why the ending matters"}],   // optional extra annotations
  secret:"An easter egg: a tiny true or playful detail revealed on a hidden click (one sentence)."
});
```

### Additional poem fields (added 22 Oct, required)
```js
  formfacts:[["Stanzas","6 quatrains, 24 lines"],["Rhyme","ABAB, often half-rhyme"],["Rhythm","…"],["Shape","…"],["Voice","…"]],
  formwhy:{"4":"Why the form matters, said simply (grade 4).","56":"…","7":"…","89":"The subtlest reading of the form (grades 8–9)."},
  method:["Step 1 run on this poem …","Step 2 …","Step 3 …","Step 4 …","Step 5 …","Step 6 …"],   // the six-step Method applied to this poem (see the prototype's WWTP_PAGE.method)
  onoff:{q:"exact quote", ao2:"AO2 sentence on it", bolted:"A 'bolted-on' context sentence (the weak kind)", changes:"Context that changes the reading (the strong kind)"},
// in each explode item add:  methods:["metaphor","enjambment"],  must:true|false   (must = one of the must-know lines)
// in each explode item add:  rv:{a:"One reading: …", b:"Another reading: …"}   (two rival readings, 20–40 words each, labelled as readings)
// in each explode item add (anthology and unseen, all or none per poem):
//   arg:"It helps prove: one sentence, 15–30 words, a claim a pupil could use as a topic sentence",
//   into:"Into writing: a 2–3 sentence model (55–90 words), quotations in ‘ ’ exact; no context in unseen poems",
//   st:"A Stretch question to argue, 16 words at most"
// in each ao point add:      h:"Short title"  (2–5 words)
// in each pairs item add:    sim:"what is similar", frame:"A comparative sentence starter for this pair"
// model paras use annotated sentences instead of t:
//   paras:[{g:"4", word:"Clear", s:[["Sentence one.","point"],["Sentence two with ‘quote’.","quotation"],["…","AO2 · word-level zoom"]]}, …]
```

## Unseen file: `src/content/unseen/NN-id.js`
```js
UNSEEN.push({
  id:"raincoat", title:"The Raincoat", poet:"Ada Limón", life:"b. 1976", pub:"2018",
  rights:"pd" | "cleared", source:"",   // unseen: left empty, so no file or website shows on the page
  set:"s01", role:"A",            // pair id and A/B
  level:"Accessible" | "Moderate" | "Challenging",
  heads:["F"], form:"…",
  stanzas:[["…"]], gloss:{...},
  first:[ // the guided first reading, using the ONE METHOD's 6 steps (see core METHOD); one prompt + a model answer each
    {s:1, ask:"…", ans:"…"}, …6 items],
  q1:"In ‘The Raincoat’, how does the poet present the speaker’s feelings about …? [24 marks]",
  plan:["bullet", "bullet", "bullet"],            // a 3–4 point plan
  model1:[{g:"4", t:"…"}, {g:"7", t:"…"}],         // model paragraphs
  pits:["A common trap in this poem."],
  explode:[{q:"…", m:"…", i:"…", f:"…", a:"…", k:"…"}]   // 2–3 explosions
});
UNSEEN_SETS.push({id:"s01", a:"raincoat", b:"sundays", idea:"parental love and unrecognised sacrifice",
  q2:"In both ‘The Raincoat’ and ‘Those Winter Sundays’ the speakers describe … . What are the similarities and/or differences between the methods the poets use to present these feelings? [8 marks]",
  grid:[["method", "poem A use", "poem B use"]], model2:"An 8-mark model (about 150–200 words)."});
```

## Other content files (one constant each)
- `src/content/method.js`: `METHOD` (the six steps), `METHOD_RULE`, `HEDGES`, `PITFALLS`.
- `src/content/exam.js`: `EXAM` (facts: marks, AOs, timings), `AOS`, `LADDER_B`, `LADDER_C`, `PASTQ_B` (past questions), `PASTQ_C`, `HYPO_B` (hypothetical questions), `ROUTES` (`{from:"3", to:"4", moves:[…]}` and from 4 to 5), `FEEDBACK` (examiner feedback, `{x:"what goes wrong", fix:"…", d}`), `MODELS_B` (full Section B model answers at grades 3, 5, 7 and 9, annotated with AO tags), `STRETCH`.
- `src/content/compare.js`: `PAIRS` (strong pairs), `BY_METHOD`, `CLUSTER_STRETCH`, `COMPARE_FRAMES` (connective banks).
- `src/content/glossary.js`: `TERMS` (`{t, g:group, d:definition, ex:"exact anthology quote", p:poemId, does, weak, strong}`).
- `src/content/teachers.js`: `TEACH` (practical strategies, including adaptations for SEND and EAL learners and lower attainers, on the Teachers page only), `TEACH_RES` (printables and offline activities, on the Teachers page).
- `src/content/resources.js`: `PUPIL_RES`, the pupils' Resources shelves; each item `{t, src, d, yt:"v:ID"|"l:PLAYLIST", or url, poem?, d2?, d3?}`.
- `src/content/models-c.js`: `MODELS_C`, Section C model answers `{g, a, b, t1, t2, lift}` tagged [AO1] [AO2] [CMP].

### Added in the Christmas round (25 Dec 2026)
Each file opens with a comment that gives its exact shape. `tools/check.mjs` checks every quotation in them, and stops with an error if a new content file is not on its list.
- `images.js`: `IMAGES` (sixteen images and their lines), `SLIP_WAYS`. `voices.js`: `REPLY`, `UPGRADES`. `class-notes.js`: `TNOTE`, a teacher's note for each poem.
- `drills.js`: `DRILL_PARTNER`, `DRILL_THESIS`, `DRILL_CONTEXT`. `play-notes.js`: `EMB_WHY`, `WHO_FAIR`, `FLY_WARM`. `word-play.js`: `WORD_ONE`, `TURN_ALSO`, `ENDS`, `SHADES`. `lessons.js`: `HOOK`, an opening question for each poem.
- `margins.js`: `MARGINS`. `moves.js`: `MOVES`, what each plate acts out. `sixteen.js`: `SIXTEEN`, moves to borrow. `year.js`: `YEAR_DAYS`.
- `beats.js`: `BEATS`, lines cut into syllables. `stage.js`: `STAGE`, who can hear the speaker. `odd-pairs.js`: `ODD_PAIRS`.
- `word-help.js`: `WORD_HELP`, `["form|other form", "plain meaning"]`, for hard words in the guide's own notes. Terms belong in `glossary.js`, which word help also reads.

## `weave.js`: `WEAVE`; `index-heads.js`: `INDEX_HEADS`, `OWNER`
`WEAVE["a-b"]` for each entry in `PAIRS`: six claims `{s:"a"|"b"|"ab", t, qa, qb}` with the exact words that prove each one, and a `model` sentence. `INDEX_HEADS`: page name to `{of, see:[[route, words]]}`. `OWNER`: the bookplate and the letter (`at` = how many secrets bring out each piece).

## ART (emblems)
Each poem has one motif, drawn in-house as an SVG one-line drawing in the scrapbook style (see `docs/ART.md`): wwtp `bell`, lp `fountain`, porph `hair`, s29 `palm`, nt `pond`, lfy `envelope`, fb `hare`, wa `seed`, er `teacups`, fol `plough`, mad `tape`, bywm `shoes`, ws `swans`, ss `chapatti`, cmg `rope`. Each unseen poem has one as well, keyed by the poem’s id, and each game and step has a drawing in `SPOT` (`src/core/02-unseen-emblems.js`). A new poem or game needs a drawing and a wash there.

## Poem ids (anthology order, checked against the AQA anthology for exams from 2017; still current for 2026–27)
1 wwtp When We Two Parted · 2 lp Love’s Philosophy · 3 porph Porphyria’s Lover · 4 s29 Sonnet 29 – ‘I think of thee!’ · 5 nt Neutral Tones · 6 lfy Letters from Yorkshire · 7 fb The Farmer’s Bride · 8 wa Walking Away · 9 er Eden Rock · 10 fol Follower · 11 mad Mother, any distance · 12 bywm Before You Were Mine · 13 ws Winter Swans · 14 ss Singh Song! · 15 cmg Climbing My Grandfather
