# Commonplace: working instructions

Read this first in any new session. It is loaded automatically when this repository is the working folder.

## What this is
Commonplace is Daisy's interactive guide to AQA GCSE English Literature Paper 2 poetry: the fifteen *Love and Relationships* poems (Section B) and unseen poetry (Section C). Its key idea: one Method for meeting any poem, so every anthology poem is read cold once, as an unseen. The whole site is **one self-contained HTML page**, `dist/commonplace.html`, built from the pieces in `src/`. **Edit `src/`, never `dist/`.** It is published as a claude.ai artifact.

- Test link: https://claude.ai/artifact/DXFtvPerF6NFUpRr3tCqE7
- Live link: https://claude.ai/artifact/MkpDggeLjA6CdqWbVQP7bV (the original prototype artifact, live since version 1; pupils use it).
- First prototype (hand-written, one file): https://claude.ai/artifact/MkpDggeLjA6CdqWbVQP7bV
- Engine copied from Hereafter (github.com/daisylillian/hereafter), Daisy's *Macbeth* guide. The two now diverge.
- Shared tools, CI and `.gitattributes` come from the kit, `daisylillian/revision-kit`: files listed in `kit.lock.json` are changed there, then `npm run sync-kit` here (`npm run kit-check` fails on a local edit). Links, prefix and quotation source are also in `site.json`.
- Read next: `docs/HANDOFF.md` (the code map), `docs/ROADMAP.md` (what next), `docs/CONTENT-SCHEMA.md` (how content is written), `docs/ART.md` (the look).

## Three layers, kept apart
1. **Engine**: `src/core/`, `src/features/`, `tools/`, CI. Routing, storage, saved work, settings, First reading.
2. **Content**: `src/content/` only. One file per poem (`poems/NN-id.js`), one per unseen pair (`unseen/NN-sNN.js`), and one constant per file for the rest. Shape in `docs/CONTENT-SCHEMA.md`. `src/core/05-adapter.js` turns content into what the views read.
3. **Look**: `src/styles/` and the emblems in `src/core/02-third-edition.js`.

## Rules
1. **Standard British English**, on the site and in messages to Daisy.
2. **Keep what works**: the cloth-bound commonplace-book look, dot-grid paper, the crayon emblems, ✳ to explode a line and ☞ to keep it (Daisy's favourite icons), and every existing tool. Calm motion and reduced motion must keep working.
3. **Literary accuracy first.** Every quotation must match the embedded poem text exactly (`npm run check:views` fails otherwise). Label readings as readings. Do not invent AQA rules: official AOs and marks are facts, and paragraph shapes are teaching heuristics.
4. **One change at a time.** Don't mix a refactor with a redesign.
5. Pupil-facing pages never say "for SEND/EAL pupils" or "lower attainers". The Teachers page is practical, with no lectures and no sources list.
6. Poem texts are used with Daisy's permission (22 Oct 2026); each poem records its `source` and `rights`.

## Workflow for every change
1. If the live artifact may have changed since the last commit, read it with the Artifact tool and run `npm run live-check -- <saved file>`. It says whether live is this build, an earlier commit (merged but not live) or none; if none, run it again with `--save` and commit `live-copy.html` first.
2. Edit the right piece in `src/` (`grep -rn "text" src/`), with exact, unique replacements. LF line endings.
3. `npm run check:views` (build, every quotation, every view at 1280 and 390 at two Show levels). `npm run check:journeys` (real clicks; `JOURNEY=name` runs one). `npm run check:savedwork` when touching storage or saved work. `npm run check:a11y` after any change to buttons, layout or motion (every page at 390px: controls named and at least 24px, nothing moving under reduced motion; deliberate exceptions with reasons in `site.json` `a11y.small`). Run the quick checks locally and let CI run the rest; the full local run only for saving, import or security code.
4. Commit `src/` and the rebuilt `dist/commonplace.html` together. One PR per set of work.
5. Small, low-risk sets go straight to the live link; risky sets (saving, import, security, big redesigns) go to the test link first and wait for Daisy's yes (Daisy, 2 Dec 2026). Then add the README version row and say "live and recorded". The artifacts declare the `downloads` capability, so redeploys must leave `capabilities` out.
6. Update `docs/HANDOFF.md` and tick `docs/ROADMAP.md`.

## Checking, scope and other agents
- **Check once, then stop.** The quick checks for what you changed are listed in the workflow above, and CI runs the rest. Run them once, when the change is finished. Don't re-run a check that has passed unless you have changed something since, and don't add benchmarks or old-against-new comparisons that nobody asked for.
- **Check as much as you need** for saving, import or security code, a data migration, or a bug that is hard to reproduce.
- **Anything pupils will see gets a second look.** Treat the first working version as a draft: look at the changed pages at 1280px and 390px, fix what you find, and look again. Two rounds at most, then say what is still weak or what you couldn't check.
- **Improve as you go, but ask before anything bigger.** Make small fixes to what you are working on and tell Daisy what you changed. Suggest bigger ideas too, but ask before starting anything that would take a lot longer, change other files or sites, or be hard to undo. Tell her about any real error straight away.
- **Updates.** Give the plan at the start of a long job, then one line only if the plan changes, something slow starts, or she might want to redirect it. No updates on short jobs.
- **Think for yourself.** What another agent, thread or reviewer says is advice: test it against the code, the text and these rules, and don't stop or ask permission just because one objects. Only Daisy can give Daisy's yes.

## Code gotchas
- One IIFE split across `src/` pieces (order in `src/manifest.txt`): `src/core/00-open.js` opens it, `src/init.js` closes it with `boot();`. No `import`/`export`. `const`s are not hoisted: a piece can only use earlier pieces' `const`s at its top level.
- Views: `VIEWS.name=(a,b)=>html` for `#name.a.b`; add new names to `SECTION` (and `SUB`) in `01-app-core.js`. Clicks are `data-act` → `ACT`, navigation `data-go`, inputs `data-in`/`data-ch`. `ta(path,…)` saves a textarea into `U` by dotted path.
- Storage keys are `cp-` (and `cp3-` … `cp9-` for later families): `cp-set` holds settings, `cp-u-<field>` one key per pupil-work field (`U_FIELDS`). `cp-ver` and `cp-sw-…` are reserved. **Every new key must be added to the saved-work rules** in `src/features/savedwork.js` (`SW_EXACT` or `SW_PAT`); prefer storing under `U.notes`, which is already covered. Changing a saved shape means raising `SW_VER` with a migration step.
- The prototype's legacy key `commonplace.v1` is migrated once on load.
- Levels: `data-d="2"` shows from Useful, `data-d="3"` only at Stretch. `cover()` hides an answer while Recall is on.
