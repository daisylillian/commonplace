# Handoff: how Commonplace works

The page is one HTML fragment, `dist/commonplace.html`, joined from `src/` in the order of `src/manifest.txt` by `tools/build.mjs`. The script is one IIFE split across pieces: `src/core/00-open.js` opens it, `src/init.js` closes it with `boot();`.

## Map of `src/`
| Piece | What it holds |
|---|---|
| `markup/00-head.html`, `markup/01-body.html` | Title, fonts; the bar, `#main`, footer, dialogs (`#dlg` explode, `#sdlg` search, `#dlg-sw` My work) |
| `styles/01-commonplace.css` | The whole look from the first prototype: tokens, light/dark, the book, every base class |
| `styles/02-savedwork.css` | My work dialog and storage warning |
| `styles/03-guide.css` | Tone line, AO tabs, facts and wax-seal secrets, content notes |
| `styles/04-exam-teach.css` | Exam room, organisers (with A4 print), Teachers (`x-` classes), pupils' Resources (`rs-` classes) |
| `styles/05-delight.css` | Play shelf, games, manicule hunt, ribbon, Test soon, night page, secrets (`d-` classes) |
| `styles/06-steps.css` | Step by step (overrides the `.sb…` rules in the main sheet) |
| `styles/07-shell.css` | The masthead, tabs and Menu, Settings panel, ex libris ways in, quieter italic labels, folding panels, Next step, Present |
| `core/00-open.js` | Opens the IIFE; `lsGet`/`lsSet`; `POEMS`, `UNSEEN`, `UNSEEN_SETS`, `HEADS` |
| `content/poems/NN-id.js` | One anthology poem each (shape: `docs/CONTENT-SCHEMA.md`) |
| `content/unseen/NN-sNN.js` | One unseen pair each (set `s00` is the prototype's sample) |
| `content/method.js` … `teachers.js` | `METHOD`, `EXAM` and the exam constants, `PAIRS` and comparison banks, `TERMS`, `TEACH`/`RESOURCES` |
| `content/90-portrait.js` | `BYRON`, the portrait on the ‘When We Two Parted’ page |
| `content/models-c.js` | `MODELS_C`: Section C model answers (27.1 and 27.2, grades 3/5/7/9) for one unseen pair |
| `content/resources.js` | `PUPIL_RES`: the pupils' Resources shelves (Watch, Read, Listen, Practise), empty until Daisy adds links; the item shape is in the file's comment |
| `features/savedwork-version.js` | `SW_VER`, `cp-ver` |
| `core/05-adapter.js` | Builds each poem's card layer and `p.page` from the content, so the views never read content fields directly |
| `core/01-app-core.js` | Storage (`S`, `U`, `save()`), routing (`VIEWS`, `SECTION`, `SUB`, `SECS`), events (`ACT`, `IN`, `CH`), the tools bar, review items |
| `core/02-unseen-emblems.js` | Emblems for the twenty-two unseen poems, and `SPOT`, the drawings for steps and games (23 Dec 2026) |
| `core/02-third-edition.js` | Emblems (`EMB`, `emb()`), the explosion dialog and its units, the shape on the page, voice map, pair Venn, Recall |
| `views/03-views.js` | The prototype's views, generalised: home, poems, poem page (`fullPanels`), cold read, Method, games, write, unseen, classroom, book, help |
| `views/04-poetry.js` | `toneSVG`, `aoPanels`, `factsHTML` and secrets |
| `views/05-exam-teach.js` | `exam`, `pastq`, `models`, `routes`, `feedback`, `ko`, `teachers` (with the teacher printables, `TEACH_RES`), `resources` (pupils), `umodels` |
| `features/delight.js` | `play` (blackout, red thread, ransom notes, certificate), the manicule hunt, the ribbon bookmark (`U.notes.ribbon`), the drawn emblem, gold stars, the night page, the footer seal, the pressed flower, Cold call in Classroom |
| `features/testsoon.js` | `soon`: I have a test soon (Do Now, cover and recall, one model, next step) |
| `features/firstread.js` | First reading (unstudied poems open cold) and content notes (`CN`) |
| `core/04-steps-search.js` | Step by step (pick a poem or an unseen pair; five steps: Meet it, Feel it, Three lines, Write, Compare; teacher notes) and search |
| `content/clinic.js` | `WEIGH` (claims, three exact lines, the one that argues back) and `CLINIC` (over-confident sentences, a repair, why) |
| `features/shelf.js`, `styles/08-shelf.css` | Play games: Emblem match, Odd one out, Matchmaker (`play.match`, `play.odd`, `play.mm`) |
| `features/almanac.js`, `styles/09-almanac.css` | Third pass: anthology line of the day (`lotdPool`), rival readings (`rvHTML`), `timeline`, Your trail (on `book`), `quotes.weigh`, `quotes.clinic`, `write.drc`, the flyleaf (`play.flyleaf`, `flyCard`), typed and tapped secrets, flair |
| `features/savedwork.js` | My work: export, import with merge and preview, undo, storage warning |

## Routes
Tabs (one row, `TABS` in `01-app-core.js`; below 1100px they fold into a Menu). Anthology: `poems`, `poem.<id>`, `pairs`, `themes`, `quotes`, `recall` (Games), `play[.blackout.<id>|.thread|.ransom|.cert]`, `ko[.<id>]`, `write`, `ao`. Unseen: `unseen`, `cold`, `u271`, `u272`, `toolkit`, `hedging`, `pitfalls`, `umodels` (Section C model answers), `mock`. Exam room: `exam`, `pastq`, `models`, `routes`, `feedback`. Also `soon[.<poem>|.any|.uns]`, `method`, `steps[.<step>[.<poem or set>]]`, `book`, `classroom`, `help`, `teachers`, `resources`.

## Storage
`cp-set` (settings `S`) and `cp-u-<field>` for each pupil-work field in `U_FIELDS` (saved, words, notes, ex, rc, studied, meth, plan, u271, u272, mock, bookNotes, self, sbs, eggs). New features store under `U.notes` (blackout poems, exam plans, game scores) or `U.self` (ticks), so saved work already covers them. `U.eggs` holds secrets found (`s.<poem>`) and manicules (`h.1`–`h.7`). Reserved: `cp-ver`, `cp-sw-undo`, `cp-sw-return`. The prototype's `commonplace.v1` is migrated once.

## Checks
- `tools/check.mjs`: every quotation (explosions, anchors, AO points, debates, turns, context, model paragraphs, glossary examples) against the poem text; then every view at 1280 and 390, at Must know and Stretch.
- `tools/check-journeys.mjs`: eight real-click journeys (explode, keep and undo, notes after reload, Show and Recall, secrets and content notes, a Play game, Weigh the evidence with the timeline and a secret, unseen on a phone).
- `tools/check-savedwork.mjs`: export, import, merge, undo, refusals, storage warning.
- `tools/shots.mjs`: before/after images of the emblems, title page, doors and Play shelf.

## Patterns
- Long pages fold: `foldPanels` (in `views/04-poetry.js`) turns any view with four or more `section.panel` headings into `<details>`; `FOLD_OPEN` sets which start open.
- `U.eggs` ids: `s.<poem>` sealed secrets, `h.1`–`h.7` manicules, and the flyleaf's `x.…` keys listed with their riddles in `D_FLY` (`features/delight.js`); `x.illum` marks all found and unlocks the Illuminated setting (`S.illum`).
- Third-pass storage, all under `U.notes`: `trail` (list of "key\ttitle\tiso" strings, newest first, max 30), `seen` (poem ids opened), `drc.<poem>.d|r|c`, `clinic.c<n>`.
- Classroom boards are `BOARDS` ([key, label, group]); the poem picker (`V.clsP`) drives every board in `CLS_POEM`. `doNow(p)` builds a Do Now for any poem. Model answers on the board: the explosion board reveals the model notes per lens (`CLS_LENS`, `V.clsLens`); `model` shows the poem's model paragraphs (`V.clsMk`, `V.clsMg`, `V.clsMl`); `essay` shows `MODELS_B` through `xAnnotate` and shares `V.xAo` with Exam room's Model answers; the unseen board shows `u.models` (27.1) and the paired set's `model` (27.2). `play.grade` (Guess the grade, `ggView` in `almanac.js`) keeps its best score in `U.notes.play.grade`.
- The footer has no links: `ABOUT_LINKS` (help, teachers, resources) appear in the Menu and in Settings. The copy number (x.copy) sits in My book's kicker.
- The footer knot (`#col-knot`, a button holding `KNOT`) unties to open the history (x.seal). The crest and school name turn Fisher More purple only while hovered or focused (CSS only, no class), as in Hereafter.
- `planner` (revision planner) stores `U.notes.rp.date` and `U.notes.rp.done.<task>`; it is linked from Exam room and Test soon. Classroom has `bingo` (Method bingo, from `TERMS`). The title page drifts a seasonal item (`alDrift`), hidden under calm motion.
- Play also has `play.card` (revision postcards; notes under `U.notes.cards.c_<poem>_<line>`) and `play.who` (Which poem are you?, `AL_WHO_Q`/`AL_WHO_A`; ‘Porphyria’s Lover’ is deliberately never a result). My book shows the seals (`alSeals`), computed from saved work, nothing new stored. An earned seal is drawn by a wax-blob SVG in `.al-seals li.on .al-seal` (09-almanac.css). The title underline (`alUnder` → `alUlDraw`) measures each line of `.head .h2` with ranges and draws one `.al-ul` per line (`.al-wrap` loosens a wrapped title's leading); it redraws without animating on resize and when fonts arrive.
- Wrapped views: `VIEWS.quotes` and `VIEWS.write` are wrapped in `almanac.js` to add their modes strip; `VIEWS.book` gains Your trail.

## Known gaps
- Some unseen publication dates and the 2026 past questions are marked unverified.
- Hereafter's `Reference/` teaching files were not found; exam copy was checked against the Section B and C teaching notes instead.

## Eighth pass (22–23 Oct)
- Credits: removed completely (Daisy, 23 Oct). Each poem still records `source` and `rights`.
- Twelfth pass (28 Oct): no names and no file or website sources on the page. Anthology poems keep `source:"AQA anthology (2015), p. N"`; unseen poems have `source:""`. Their provenance, kept here only: sets s01–s11 from Daisy's notes (AQA Style Unseen Poems.md), except Famous and Childhood Tracks (Missing Poems.md, 22 Oct 2026); set s00 from AQA's 'Building skills and confidence with unseen poetry' (2024), with Hardy's spelling 'Travelling'. `rights:"daisy"` became `"cleared"`.
- Explosions go beyond the lenses (`exBeyond` in `02-third-edition.js`): It helps prove (`arg`), Earlier/Later links read from the Link lens's line numbers (`exChain`), the methods named with `TERMS` definitions, the best partner poem, Into writing (`into`), and at Stretch the rival readings (`rv`), the zoom word (`w`) and a question to argue (`st`). Every anthology and unseen explosion has `arg`, `into` and `st`; `tools/check.mjs` checks their quotations and fails if a poem has some but not all.
- Dotted words open a meaning slip under their own line (`ACT.word`, `.wpop`), with an invisible tap pad on touch screens; gloss keys match whatever the case (`glKey`).
- Blackout's Clear the page clears at once with an Undo toast (`toastUndo(msg,act)`): the artifact frame blocks `confirm()`, so never use browser dialogs.
- `QUOTES_ONLY=1 node tools/check.mjs` runs the quotation check alone (fast, no browser).
- Phones (≤640px): the bar shows Show, Step by step, Search and Settings only (`07-shell.css`); `#mobtools` and the More toggle are hidden. Year, Recall and Present are in Settings (`dispPanel`), whose toggles use `.dp-tg`.
- How to use: `HELP` and `HELP_KEYS` in `03-views.js`, a filter on `#hp-q`, `?` opens it; it is the last button in the tools row (`#tools > [data-go="help"]`, hidden at 1140px and below, where the Menu and Settings carry it).
- `src/content/dyk.js`: `DYK`, one fact per poet, shown in the context panel (`.dyk`). Keep facts checkable and different from each poem's `facts`.
- New secrets in `almanac.js` (typed: kite, orbit, vines, movie; emblem taps on cmg, lfy, fol); `AL_TYPED` lets the typed ones fire from Search + Enter.

## Tenth pass (23 Oct): the masthead in Hereafter's proportions
- Header: the bare shield crest at 42px (34px on phones) with a gilt rule before the hand and name, as in Hereafter; title 1.6rem; the tabs keep to one row. Rules at the end of `07-shell.css`.
- Tools above 1100px use Hereafter's size (.7rem); the Show hint hides at 1300px and below, the Class label at 1180px, How to use at 1140px, so the row never wraps. Present and Recall carry Hereafter's ring, filled when on.
- Content notes keep dark ink on their cream slip in both themes (`.cnote`), with room for the ribbon bookmark.

## Thirteenth pass (15 Nov): every poem and pair gets its turn
- Chosen from a ranked list by an adviser (Fable 5.2); no new storage keys and no saved-work shape change.
- Resources: each `PUPIL_RES` shelf has `here` (`{t,d,go}`), drawn by `resHere()` in `05-exam-teach.js` under the teacher's items as "☞ In this book". The shelf counts include them.
- Line of the day (`lotdPick`, `03-views.js`): once two or more poems are in `U.notes.seen`, it picks from unopened poems only and marks the line "new to you" (a link to the poem).
- Mock: any complete unseen pair (`V.mockSet`, chips and Surprise me; the link between the pair is folded away). Answers save under `U.mock.<set>.a|b`; the sample pair keeps the old `U.mock.s1` path. Self-assessment keys are `mock271_<set>` / `mock272_<set>` (plain `mock271`/`mock272` for s00).
- Past questions: entries with `note:"unverified"` (the 2026 Section B and C papers) sit in a "Not yet confirmed" fold (`.x-unv`).
- `DYK` now covers all fifteen (`lfy`: Jane Austen's House residency, 2015; `cmg`: the posthumous *2nd*, 2002; both from Daisy's context notes).
- Two typed secrets: `leveret` (x.hare, ‘The Farmer’s Bride’) and `suns` (x.suns, ‘Eden Rock’): the flyleaf has 31. Styles at the end of `09-almanac.css`.
- Rights: Daisy confirmed (15 Nov) that the unseen poems in s01–s11 are cleared. `rights:"cleared"` shows no badge on the site (only "Public domain" and "Permission pending" show).

## Fix (15 Nov): hinge answers no longer always A
- The authored `mcq` answers sit mostly first (poems 1 to 5) or second. Check yourself already shuffled through `order`; the Classroom hinge board and the Games "Check yourself" round showed options in authored order. Both now shuffle: the hinge board keeps one order per question in `V.clsHo` (keyed `poem.index`) so revealing the answer does not reorder the board; Games shuffles in `qOptions`. Content is unchanged, so the `a` index still names the right option.


## Shared tools: the kit (2 Dec 2026)
`tools/build.mjs`, `tools/live-check.mjs`, `tools/from-artifact.py`, `tools/sync-kit.mjs`, the CI workflow, its Playwright setup and `.gitattributes` are kit files from `daisylillian/revision-kit` (each starts "Kit file"; the list and their hashes are in `kit.lock.json`). Change them in the kit, then run `npm run sync-kit` in every site with the kit cloned beside it; CI's `npm run kit-check` fails if one is edited here. `site.json` holds the site's links, storage prefix and quotation source. They read the site name from `package.json`. `npm run live-check -- <saved artifact>` says whether the live page is this build, an earlier commit (and lists what is merged but not live), or no recent build (`--save` writes `live-copy.html`). CI skips commits that change only `docs/` and Markdown files.

## Consistency set (2 Dec 2026)
Small changes so the three sites behave alike (audit: https://claude.ai/artifact/Kp1HRfvr5qMHHK8TxsJr6h). How to use is no longer a page: `openHelp()` (in `src/views/03-views.js`) draws `helpHTML()` into `<dialog id="hdlg">`; `go("help")`, `data-go="help"`, the ? key and an old `#help` hash all open it over the current page (the hash is put back with `replaceState`). The first group is "Start here", as in Hereafter. Classroom: Board mode, Full screen, Copy text (`ACT.clsCopy`) and Print (`ACT.clsPrint`, prints only `#board`), plus `.board-exit` in board mode. Settings: Your work before About the book. Journeys: "How to use opens over the page" and "Classroom board controls". `#help` is out of the view list in `tools/check.mjs`.

## Header and toolbar set (2 Dec 2026)
The three sites' headers now behave alike. Here: toolbar labels (Show, Class) and the Menu word use Hereafter's spaced capitals, like the buttons (Daisy, 2 Dec 2026). The hint after Show (`.showhint`) shows only while the tools strip fits on one row (`fitHint()` in `01-app-core.js`, run from `drawTools`, resize and font load); the old width rules that hid it, the Class label and How to use at tablet widths are gone, so How to use and both labels stay in the strip above 640px.
The Settings panel opens rightwards (`fitPanel()`, run from `drawTools` and resize) when Settings sits near the left edge on tablets.

- **Proportions (6 Dec 2026).** On phones (max 640px) buttons are full tap targets as in Hereafter (44px; small buttons, chips and the toolbar 40px) and the toolbar capitals are Hereafter's size (about 11.9px). Rules at the end of the stylesheet that holds the toolbar style.

## Through the year set (7 Dec 2026)
Seasonal touches on all three sites, each in its own look (Hereafter: blood-red bulbs and holly; Reckoning: gaslight bulbs on the red thread). Here: `src/features/year.js` hangs `#yr` from the foot of `.bar` on certain days (`yrToday()`): crayon advent lights 1 Dec to 6 Jan (24 bulbs, one more lit each day to the 24th; today's bulb, `ACT.yrDoor`, opens door n: a line from the fifteen, `yrDoorLine(n)` walks the anthology 4 poems at a time, middle anchor then last, with Which poem? under a `<details>`), then the paper star opens Christmas or New Year (31 Dec, 1 Jan); other days hang the poem's emblem (`ACT.yrDay`): Halloween 24–31 Oct, Valentine's 7–14 Feb, the week up to Mothering Sunday (Easter minus 21 days, `yrEaster`) and up to Father's Day (third Sunday in June). Day content is `YEAR_DAYS` in `src/content/year.js`, checked by `tools/check.mjs`. Cards use the flyleaf card (`#fly-card`) with their own words; `flyleafView` is wrapped to add a Through the year list. Found ids live in `U.notes.yr` (covered by saved work). Styles `src/styles/10-year.css` (calm and reduced motion: still; hidden in print). Lit bulbs glow with a crayon halo; the trim hides while the menu or a panel is open. Over Christmas `yr-xmas` on `<html>` adds a crayon holly sprig to the bookplate (`.bookplate::after`). The existing seasonal drift on the title page is unchanged. To see another day, set the browser's date (Playwright `page.clock.setFixedTime`).

## Menu like Hereafter's (7 Dec 2026)
Daisy asked for every site's Menu to work like Hereafter's. Here: `menuHTML()` in `01-app-core.js` (called from `init.js`) builds a Title page button (`.m-top`, `data-tab="home"`), then one `.mg` per `TABS` group plus About the book (`ABOUT_LINKS`): a heading button (`.mg-h`, `data-act="mgTog"`, `aria-expanded`, chevron) and its cards (`.mg-l`, the same `.ntab` buttons with `<small>` lines). `ACT.menu` calls `mgOpenCurrent()`, so each time the Menu opens only the group holding the current page is open (the first group on the Title page). Escape closes it and returns focus to the Menu button. Styles in `07-shell.css`: spaced capitals for headings, cards three to a row, two on phones (360–640px), one below 360px, current page in gilt. Journey: "the Menu folds like Hereafter's".

## Cross-site set A (11 Dec 2026)
Names and wayfinding aligned with the sister sites: My book is My notebook (tab, Menu, How to use; the page keeps its title My commonplace book); Play is Scrapbook (route id stays `play`); Your trail along the top of every page (`#crumbs`, `crumbs()` at the end of `src/features/almanac.js`, this visit only, not saved work); Learn the poems heads the Menu; How to use opens with "Choose your year and how much to show". Version 20. Shared vocabulary from now on: **My notebook** (kept lines and notes), **Save or move my work** (the saving dialog), **How much to show** and **year** together as How to use's first step.

## Shared pages, set 1 (12 Dec 2026)
A page now arrives with Hereafter's quiet .24s fade (`@keyframes arrive` in `01-commonplace.css`) instead of rising.

## Advent lights on phones (12 Dec 2026)
On phones (640px and under) the side ornaments hide and the page drops a little lower when the advent lights hang, so the bulbs clear the cover (12 Dec 2026).

## Set C part 2: shared tools (12 Dec 2026)
Quotes: one-tap pills for Poem, Theme and Method (the commonest methods; search finds the rest), Core lines only and Kept only. A core line is one of the poem's `anchors` (☆, `quoteBank()` marks one moment per anchor). Card buttons: Explode, Read it, Keep, Copy. Explosion lenses carry AO tags on anthology poems (none on the unseen). Games: three groups (`GHUB`): Remember it (Review today first), Make something (the Scrapbook pieces), Think like an examiner (Guess the grade, Weigh the evidence, Interpretation clinic).

## Set D: Classroom and teacher notes (12 Dec 2026)
Classroom: A line and Explode a line (were Big quotation, Explosion board). We have read (`V.clsT`, `clsTaught()`): tick the poems taught and the boards offer only those (poem picker, pairs). Teacher notes live in one place, Step by step's teacher notes (Daisy, 12 Dec 2026): the For teachers lesson moves are `teachMoves()`, folded into `sbTeachers()`; `#teachers` opens `steps.teachers`.

## Tap areas (16 Dec 2026)
Today's advent light has a 32px tap area on phones (the bulb does not move). The Open buttons in How to use are 28px tall; the Method and Read cold copy says steps "open", not "unlock".

## Phone and motion check (16 Dec 2026)
- `tools/check-a11y.mjs` (kit 1.1.0, `npm run check:a11y`, its own CI job) walks the page at 390px from the title page, opens every fold, and fails on a control with no name, a control under 24 × 24px that is not inline in text, a console error, or anything still animating with reduced motion on. Deliberate exceptions live in `site.json` `a11y.small`, each with its reason.
- Fixes it asked for: every `summary` at least 24px tall, the ✳ and ☞ beside each poem line 24px tall (icons unchanged), poem-title buttons (`button.h3`) and the plan heading picker 24px (in `src/styles/07-shell.css`).

## Visual polish pass (17 Dec 2026)
- Dark theme: the title page's main way in (`.way.pri`) is a deeper rose (#B5473F) behind white type; the pale rose was 2.6:1.

## Craft pass (22 Dec 2026)
- **The fifteen poems** on the title page: `fifteenHTML()` and `threadRow()` in `src/core/02-third-edition.js`, styles in `src/styles/11-threads.css`. Three lines of five emblems; the rose and cornflower threads cross and open round each poem, and a studied poem's space is washed gilt (`U.studied`, already saved).
- Emblems also sit in the pair circles (`vennHTML`) and beside the strong routes on Themes. On phones, Open and Plan sit side by side on Pairs.
- Journey: "the fifteen poems on the title page".

## Quality pass (22 Dec 2026)
Improving what was there, no new tools.
- **Always in reach** (`src/features/reach.js`, `src/styles/13-reach.css`). Where the tabs fold into the Menu (1100 px and narrower, or a very short window), a fixed strip `#reach` appears once the header has scrolled away: Menu with the page's name, Search, Top. Menu goes to the top and opens the real menu; closed with the button or Escape, it returns to the same place. Wider, the brand row scrolls away and the tabs and tools stay: `headPin()` measures the row and `--bar-pin` lifts `.bar`; `--stick` is what stays plus 14. A Top button appears after a screen or so. No storage.
- **Your trail on a phone** is one line that swipes sideways, scrolled to this page.
- **Emblems**: `EMB_WASH` (`src/core/02-third-edition.js`) puts a flat rub of rose, cornflower or gilt under each drawing, a little off the line; six were redrawn (wwtp, er, fol, mad, bywm, cmg). Washes sit in `.em-w`, outside the crayon filter, and take no part in the drawing-in animation. Styles in `src/styles/12-emblems.css`. A new emblem needs a wash too.
- **Section B door**: `DOOR_TIE`, two people joined by the tangled threads. `KNOT` stays in the footer.
- **Next step** at the foot of the main pages: `NEXT_PAGE` and `pageNext(r)` in `reach.js`. Poem pages keep `nextStepHTML`.
- Room under headings for the drawn underline; one emblem per poem page (header on a wide screen, taped on a phone); the shape strip on Write wraps on a phone.

## Improving what exists (23 Dec 2026)
Every page of the four sites looked at again on a laptop and a phone, light and dark, and the weak parts redone. No new tools and nothing new saved.
- **Drawings** (`src/core/02-unseen-emblems.js`): an emblem for each of the twenty-two unseen poems (added to `EMB` and `EMB_WASH`), and `SPOT`, small drawings for the five steps, every game and the flyleaf, drawn with `spot(id, cls)`. The same two crayons and the same washes as the anthology’s emblems.
- **Step by step** opens on the title page’s two threads climbing through five loops (`sbArt()` in `src/core/04-steps-search.js`); a loop fills when its step has its three ticks. The poems and the unseen pairs are cards with their emblems.
- **Search** finds pages, themes, games and glossary words as well, and ranks them: a title that matches beats a line that mentions the word (`score` in `04-steps-search.js`). A theme or a game opens where it lives.
- **The timeline** names its eras along the top and gives each poet’s life a bar with the year of the poem marked (`src/features/almanac.js`). The Poems page now has a button to it: it could only be opened from Search, Resources and the guide.
- **Section tabs on a phone** (Unseen, Exam room) keep to one line, swiped sideways, with the open one in view (`subStrip` in `src/core/01-app-core.js`), as on Reckoning and Tidings.
- **Poem cards**, Pairs, Themes, the Toolkit, Write, Resources and the revision planner laid out again, quieter: one rule where there were several, one accent to a card. The Method’s diagram has a layout of its own on a phone.
- **Look closer**: the quotation stays in view while a pupil writes in the five boxes (`src/features/pinquote.js` sets `--pin-h`).
- **Reading in the dark**: small grey and coloured text raised to at least 4.5:1 (`src/styles/01-commonplace.css`), and the Next step cards stand out again.
- Pitfalls no longer name department files. Eden Rock is dated 1988, from *A Field of Vision* (it said “not verified”).
- No coloured stripes down the left edge of a box: a box is ruled all round. Two things that look like one stay, because they belong to the book: the cloth spines of the poem cards and the red margin of the page.

## More its own, and new tools (24 Dec 2026)
- **Index entries** (`src/content/index-heads.js`, `INDEX_HEADS`; drawn by `ixEntry()` in `src/core/01-app-core.js`): beside a page's name, “Of memory. See also Quotations, Scrapbook”, the way a commonplace book was indexed. The cross-references are links. The plain heading stays the heading.
- **Index of first lines** (`firstLines()` in `src/views/03-views.js`): a fourth way to show the Poems page (`S.pv==="first"`), alphabetical, with Cover the titles to make it a test.
- **The pencil in the explosion** (`exRing`, `exPencil` in `src/core/02-third-edition.js`): the word to look at (`w` in the poem file) is ringed, with a handwritten note. It fades with the help: Guided gives the note, Icons asks about the word, Alone leaves the page clean.
- **Notebook**: a kept line is a slip of paper taped in (`.entry` in `src/styles/14-hand.css`).
- **The last owner** (`OWNER` in `index-heads.js`, `ownerHTML()` in `almanac.js`): a bookplate on the flyleaf, and a letter that turns up in pieces as secrets are found. She is made up, and the page says so.
- **Weave a comparison** (`src/features/weave.js`, content in `src/content/weave.js`, routes `play.weave` and `play.weave.<a>-<b>`): the ten strong pairs in `PAIRS`, six claims each, sorted into one poem, the other or both. Each answer weaves a band of cloth. The best score is `dPlay().weave_<a>_<b>` and the sentence is `U.notes.weave.<a>_<b>`, both under the existing notes rules. `check:views` checks every proof against the poems.
- **Faults found**: a line with no notes of its own opened an explosion with an empty quotation; it shows the line now. Your trail listed Step by step pages by their icon (“☞Read”); it uses the step and the poem (`dPlace()`).
- **Settings panel** (`fitPanel()` in `src/core/01-app-core.js`): kept inside the window at the left edge, and never taller than the space below it.

## The Christmas round (25 Dec 2026)
The list being worked through is `docs/CHRISTMAS-LIST.md`: read it first when picking this up again.
- **Leaves** (`features/leaves.js`, `styles/15-leaves.css`): the notes on a poem page are leaves behind tabs (`LEAVES` says which panels are on which). `#poem.fol.context` and `ACT.jump` open a leaf. Every leaf stays in the page, so print and "one long page" show them all. Nothing is saved (`V.leaf`, `V.mom`, `V.side`).
- **Poem or notes on a phone**: `sideBar(id,label)` before a `.pg.lf-two` (or `.lf-pg`) with `data-side` gives any page that sets a poem beside a task a switch, and a corner button once the switch has scrolled away.
- **Sections that fold**: `FOLD_SECS` in `leaves.js` lists the views whose `section.home-sec` blocks fold under their own headings, and how many stay open.
- Labels inside the page are EB Garamond small capitals; buttons and the toolbar keep the typewriter capitals (Daisy, 2 Dec).
- **Scale** (`styles/18-scale.css`, joined last on purpose): from 821px the type is a size smaller on a page as wide as before. Daisy's windows are about 1520 by 650 and 949 by 640 CSS pixels: look at both, and at 390.
- **Every new exercise** starts with a comment that says its route, its content file and what it saves. All of them save under `U.notes`, so the saved-work rules did not change. New routes go in four places: the search list in `core/04-steps-search.js`, `HELP` in `views/03-views.js`, `fixed` in `tools/check.mjs`, and `a11y.routes` in `site.json`.

| Where | What | File in `src/features/` |
|---|---|---|
| `#slow.<id>`, `core/02-plates.js` | Read it slowly, while the crayon plate is drawn | `slow.js` |
| Set it moving (poem page, How the plates move) | A plate acts out one line, once | `moving.js` |
| `#images`, `#play.slips` | Index of images; Sorting the slips, a daily puzzle | `images.js` |
| `#face.<a>.<b>`, `#reply.<id>`, `#play.upgrade` | Facing pages; Write back; Spot the upgrade | `facing.js` |
| `#class.<w>-<w>-<w>`, `#classroom.words`, `.name`, `.tug` | Class words, Name the poem, Tug of thread, a teacher's note for each poem | `classwords.js` |
| `#drills`, `#ready`, `#examday` | Practice for Section B, the patchwork, the day itself | `drills.js` |
| `#drills.sprint` | 28.2 in ten minutes | `sprint.js` |
| `#drills.few` | The poems to know best. The sets of four are worked out in the page from `drVerdict`, not listed | `few.js` |
| `#play` | The Scrapbook wall | `scraps.js` |
| `#play.word`, `.turn`, `.ends`, `.shades`, `#words.<id>` | Reading closely, and each poem's words | `words.js` |
| `#classroom.lesson`, `#sheets` | A whole lesson in six steps; sheets to print | `lessons.js`, `sheets.js` |
| Margins on a poem, `#play.margins` | Winifred and R. disagree; the pupil takes a side | `margins.js` |
| `#sixteen` | The pupil's own poem and drawing | `sixteen.js` |
| `#play.beat`, `#play.heart`, `#play.stage` | Tap the beat; By heart; Who is speaking to whom? | `beat.js`, `heart.js`, `stage.js` |
| Pairs, at Stretch | Pairs nobody expects | `oddPairHTML()` in `views/03-views.js` |

- **What you have written** (`gather.js`, on `#book`): reads `U.notes` and `U.plan` and saves nothing. When a tool starts to save pupils' writing somewhere new, add its path to `GT_FROM`, or the notebook will not show it.
- **Word help** (`wordhelp.js`, `content/word-help.js`): a `MutationObserver` on `#main` dots the first use of each hard word after any redraw. It leaves out poems, quotations, headings, controls and the pages in `WHP_PAGES`. The setting is `S.wh`.
- **Focus** (`focusWas()` and `focusBack()` in `core/01-app-core.js`): a redraw used to drop keyboard focus. Any code that redraws part of a page itself must put the focus back.
- **Print and high contrast**: `33-print.css`, `34-contrast.css`, and the two print listeners at the end of `reach.js`. Phone rules need `@media screen and`, or they also apply to an A4 sheet.
- **A plan for each poem** (`PLAN_EACH` in `views/03-views.js`, live since version 58; leave it on, or pupils' waiting plans are hidden): `U.plan` is the plan in hand and the rest wait in `U.notes.plans`. `swLinePlans()` in `savedwork.js` lines up two devices on import, so a plan for one poem never mixes with a plan for another. `check:savedwork` section 7 and one journey test it.
