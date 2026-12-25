# Art style: Commonplace

From Daisy's mood board (`poetry_visual_reference.pdf` in her notes folder) and the first prototype. The images on the mood board are other people's work: steer by them, never copy or embed them.

- **The book**: a navy cloth-bound commonplace book. Cream dot-grid paper, a red margin rule, a gilt edge. Kept lines are marked with ☞ (the manicule) and quotations sit on slipped-in paper strips.
- **The scrapbook layer**: washi tape (`--tape-a`), torn paper slips (`--slip`), cut-out ransom-note letters, blackout poetry, gold stars, a red thread joining things that belong together.
- **Line**: one-line crayon drawings. Each poem has one emblem, drawn as a single SVG path through the `#cp-crayon` filter (bell, fountain, hair, palm, pond, envelope, hare, seed, teacups, plough, tape, shoes, swans, chapatti, rope). One motif per image. Since 23 Dec 2026 each unseen poem has one too, and so has every step of Step by step and every game (`src/core/02-unseen-emblems.js`): two crayons, cornflower for the thing and rose for what matters in it, over a loose wash.
- **Colour**: only the tokens in `src/styles/01-commonplace.css` (`--paper --ink --navy --rose --cornflower --gilt --mark …`), so light and dark both work. Each poem has one accent (`colour` in its content file).
- **Type**: EB Garamond for display, Newsreader for reading, IBM Plex Mono for labels, Caveat for handwriting in the margin. Atkinson Hyperlegible for Clear reading.
- **Motion**: small and kind (a line drawing itself, a slip settling, a seal opening). Everything stops under Calmer motion and `prefers-reduced-motion`.
- **The two threads**: rose for one voice, cornflower for the other. They cross on the title page (one thread row for every five poems) and make the two circles of a pair. Use the same two colours whenever two things are compared.
- **Icons**: ✳ explodes a line; ☞ keeps it.
- **The fifteen plates** (25 Dec 2026, `src/core/02-plates.js`): one wax-crayon scene for each poem, 320 by 200, drawn in code. `PLATE[id]` is a list of layers `[stanza, svg]`; Read it slowly (`#slow.<id>`) adds the layers as the stanzas pass, so a plate must make sense at every stage and show only what the poem says. Colour comes from `--pl-*` (the same crayons by daylight and lamplight). Figures are plain silhouettes (`plMan`), with no faces, and never show harm: Porphyria’s plate stops at the fire, the storm and her hair. Every plate needs a line in `PLATE_ALT`.
