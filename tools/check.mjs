// Content and view checks. Run: npm run check:views (builds dist/commonplace.html first).
// 1. Quotations: every quotation in the content is an exact fragment of its poem (a line break is written " / ",
//    and "…" may join two exact fragments). Model paragraphs are checked against both poems they compare.
// 2. Views: every view renders at 1280 and 390 with no console errors, no "Something went wrong" and no sideways scroll.
// Needs Playwright + Chromium for part 2 (PLAYWRIGHT_BROWSERS_PATH, or CHROMIUM=/path/to/chrome).
import { readFileSync, writeFileSync, mkdtempSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const ROOT = new URL("../", import.meta.url).pathname;
let failures = 0;
const bad = m => { failures++; console.log("  ✗ " + m); };

/* ---------- 1. quotations ---------- */
console.log("Quotations");
const content = ["src/content/poems", "src/content/unseen"].flatMap(d => readdirSync(ROOT + d).filter(f => f.endsWith(".js")).sort().map(f => d + "/" + f))
  .concat(["src/content/exam.js", "src/content/compare.js", "src/content/weave.js", "src/content/clinic.js", "src/content/glossary.js", "src/content/models-c.js", "src/content/year.js", "src/content/images.js", "src/content/voices.js", "src/content/class-notes.js", "src/content/drills.js", "src/content/word-play.js", "src/content/moves.js", "src/content/beats.js", "src/content/odd-pairs.js", "src/content/stage.js", "src/content/margins.js", "src/content/sixteen.js", "src/content/lessons.js", "src/content/play-notes.js", "src/content/word-help.js"]);
for (const f of readdirSync(ROOT + "src/content").filter(f => f.endsWith(".js"))) if (!["method", "phrases", "index-heads", "dyk", "teachers", "resources", "90-portrait"].includes(f.slice(0, -3)) && !content.includes("src/content/" + f)) bad(`${f} is new content that nothing checks: add it to the list above`);
const code = content.map(f => readFileSync(ROOT + f, "utf8")).join("\n;\n");
const POEMS = [], UNSEEN = [], SETS = [];
const C = new Function("POEMS", "UNSEEN", "UNSEEN_SETS", code + "\n;return {HOOK, SIXTEEN, MOVES, ODD_PAIRS, BEATS, STAGE, MARGINS, WORD_ONE, TURN_ALSO, ENDS, SHADES, TNOTE:typeof TNOTE!=='undefined'?TNOTE:{}, YEAR_DAYS:typeof YEAR_DAYS!=='undefined'?YEAR_DAYS:{}, TERMS:typeof TERMS!=='undefined'?TERMS:[], WEIGH:typeof WEIGH!=='undefined'?WEIGH:[], CLINIC:typeof CLINIC!=='undefined'?CLINIC:[], MODELS_C:typeof MODELS_C!=='undefined'?MODELS_C:[],PAIRS:typeof PAIRS!=='undefined'?PAIRS:[],REPLY:typeof REPLY!=='undefined'?REPLY:{},UPGRADES:typeof UPGRADES!=='undefined'?UPGRADES:[],DRILL_PARTNER,DRILL_THESIS,DRILL_CONTEXT,EMB_WHY,WHO_FAIR,FLY_WARM,IMAGES:typeof IMAGES!=='undefined'?IMAGES:[],SLIP_WAYS:typeof SLIP_WAYS!=='undefined'?SLIP_WAYS:[],WEAVE:typeof WEAVE!=='undefined'?WEAVE:{}};")(POEMS, UNSEEN, SETS);
const norm = s => String(s).replace(/\s+/g, " ").replace(/^[“"‘']+|[”"’']+$/g, "").trim();
const textOf = p => p.stanzas.flat().join(" / ");
const has = (txt, q) => String(q).split(/\s*…\s*/).every(part => { part = norm(part).replace(/[.,;:!?]+$/, ""); return !part || txt.includes(part); });
const BY = {}; [...POEMS, ...UNSEEN].forEach(p => (BY[p.id] = p));
let n = 0;
function quotesIn(t, f, titles) { for (const m of String(t || "").matchAll(/‘([^’]+(?:’[a-z][^’]*)*)’/g)) { const q = m[1]; if (titles.has(q) || /^Sonnet \d+$/.test(q) || q.split(" ").length < 2) continue; f(q); } }
const want = (p, q, where, also) => {
  if (!q) return; n++;
  const txts = [p, ...(also || [])].filter(Boolean).map(textOf);
  if (!txts.some(t => has(t, q))) bad(`${p.id} ${where}: “${q}” is not in the text`);
};
// Through the year (src/content/year.js): each day's lines, and ‘quoted’ words in its note
for (const [k, d] of Object.entries(C.YEAR_DAYS)) { const p = BY[d.p]; if (!p) { bad(`year ${k}: no poem ${d.p}`); continue; } want(p, d.q, "year " + k); quotesIn(d.n, q => want(p, q, "year " + k + " note"), new Set()); }
// Step by step, step 3: the line, the gap and the key word
{ const src = readFileSync(ROOT + "src/core/04-steps-search.js", "utf8"), i = src.indexOf("const SB_Q={"), Q = new Function(src.slice(i, src.indexOf("\n};", i) + 3) + "return SB_Q")();
  for (const p of POEMS) { const q = Q[p.id]; if (!q) { bad(`step 3: no line for ${p.id}`); continue; } want(p, q.q, "step 3");
    const at = parseInt(q.l) - 1; if (!has(p.stanzas.flat().slice(at, at + 3).join(" / "), q.q)) bad(`${p.id} step 3: not at line ${q.l}`);
    for (const w of [q.gap, q.w]) if (!q.q.includes(w)) bad(`${p.id} step 3: “${w}” is not in “${q.q}”`); } }
// Teacher's notes (src/content/class-notes.js)
for (const p of POEMS) { const N = C.TNOTE[p.id]; if (!N) bad(`class-notes: nothing for ${p.id}`); else Object.values(N).forEach(t => quotesIn(t, q => want(p, q, "teacher's note"), new Set())); }
for (const p of [...POEMS, ...UNSEEN]) {
  const L = p.stanzas.flat();
  (p.explode || []).forEach((e, i) => want(p, e.q, "explode " + (i + 1)));
  (p.anchors || []).forEach(a => want(p, a[0], "anchor"));
  (p.ao || []).forEach(s => (s.pts || []).forEach(x => want(p, x.q, s.h)));
  if (p.debate) ["a", "b"].forEach(k => ((p.debate[k] || {}).ev || []).forEach(q => want(p, q, "debate " + k)));
  if (p.turn && p.turn.w) want(p, p.turn.w, "turn");
  if (p.onoff) want(p, p.onoff.q, "context on/off");
  (p.lines || []).forEach(x => { if (!L[x.l - 1]) bad(`${p.id} lines: no line ${x.l}`); });
  if (p.para && p.para.length !== L.length) bad(`${p.id}: ${p.para.length} paraphrase lines for ${L.length} lines`);
  // quotations inside model sentences: anything in ‘…’ that is not a poem title, checked against this poem and its partner
  const titles = new Set([...POEMS, ...UNSEEN].map(x => x.title));
  // explosions beyond the lenses: quotations inside ‘Into writing’ models and the claim it helps prove
  (p.explode || []).forEach((e, i) => [e.into, e.arg].forEach(t => quotesIn(t, (q) => want(p, q, "explode " + (i + 1) + " into writing"), titles)));
  if (p.explode && p.explode.some(e => e.into || e.arg || e.st) && !p.explode.every(e => e.into && e.arg && e.st)) bad(`${p.id}: some explosions lack into, arg or st`);
  const partner = p.model && BY[p.model.w];
  ((p.model && p.model.paras) || []).forEach(para => (para.s || []).forEach(([s]) => {
    for (const m of String(s).matchAll(/‘([^’]+(?:’[a-z][^’]*)*)’/g)) {
      const q = m[1]; if (titles.has(q) || /^Sonnet \d+$/.test(q) || q.split(" ").length < 2) continue;
      want(p, q, "model grade " + para.g, [partner]);
    }
  }));
}
// Section C model answers: quotations from either poem of the pair
C.MODELS_C.forEach(m => { const a = BY[m.a], b = BY[m.b]; if (!a || !b) { bad(`models-c grade ${m.g}: unknown poems`); return; }
  const ttl = new Set([...POEMS, ...UNSEEN].map(x => x.title));
  [m.t1, m.t2].forEach(t => quotesIn(String(t || "").replace(/“/g, "‘").replace(/”/g, "’"), q => want(a, q, "models-c grade " + m.g, [b]), ttl)); });
C.TERMS.forEach(t => { if (t.ex && t.p && BY[t.p]) want(BY[t.p], t.ex, "glossary " + t.t); });
// Weave a comparison: every strong pair has six claims, each proved by exact words from the poem it is about
/* Write back: every borrowed phrase is in its poem. Spot the upgrade: every quotation is in one of its poems */
for (const p of POEMS) { const r = C.REPLY[p.id]; if (!r) { bad("reply: nothing for " + p.id); continue; } r.use.forEach(q => want(p, q, "reply")); }
const TITLES = new Set(POEMS.map(p => p.title));
/* the practice pages for Section B: every ‘quotation’ must be in a poem the item is about, and each round needs one strong partner */
const drillQ = (where, ids, t) => { for (const [, q] of t.matchAll(/‘([^’]+(?:’[a-z][^’]*)*)’/g)) { n++; if (!TITLES.has(q) && !DRILL_WORDS.has(q) && !ids.some(id => has(textOf(BY[id]), q))) bad(`${where}: “${q}” is not in ${ids.join(" or ")}`); } };
const DRILL_WORDS = new Set(["may", "if", "If", "May", "but", "whereas", "this shows", "this suggests", "Use imagery", "Many different ways", "Calmer", "Still", "move", "Both speakers want …"]);
C.DRILL_PARTNER.forEach(r => { r.o.forEach(([w, v, t]) => { if (!BY[w]) bad(`which partner: no poem ${w}`); drillQ(`which partner, ${r.p} on ${r.f}`, [r.p, w], t); }); if (r.o.filter(x => x[1] === 2).length !== 1) bad(`which partner, ${r.p} on ${r.f}: needs exactly one strong choice`); });
C.DRILL_THESIS.forEach(r => r.s.forEach(([t, y]) => { drillQ(`first sentences, ${r.a} and ${r.b}`, [r.a, r.b], t); drillQ(`first sentences, ${r.a} and ${r.b}`, [r.a, r.b], y); }));
/* the notes for the games: each poem has both, and quotes only itself */
POEMS.forEach(p => { if (!C.EMB_WHY[p.id]) bad(`no emblem note for ${p.id}`); else drillQ(`emblem note, ${p.id}`, [p.id], C.EMB_WHY[p.id]); const w = C.WHO_FAIR[p.id]; if (w) { n++; if (!has(textOf(p), w[0])) bad(`which poem are you, ${p.id}: “${w[0]}” is not in the poem`); } });
// Reading closely (src/content/word-play.js): each line is where it says, the poet's word is in it, and the other two are not in the line
const lineAt = (id, l, k = 1) => BY[id].stanzas.flat().slice(l - 1, l - 1 + k).join(" / ");
for (const [id, l, q, w, alt, why] of C.WORD_ONE) { n++; if (!has(lineAt(id, l), q)) bad(`the poet's word, ${id} line ${l}: “${q}” is not there`); if (!q.includes(w)) bad(`the poet's word, ${id} line ${l}: no “${w}”`); alt.forEach(a => { if (q.toLowerCase().includes(a.toLowerCase())) bad(`the poet's word, ${id} line ${l}: “${a}” is in the line`); }); const lc = textOf(BY[id]).toLowerCase(); for (const [, x] of why.matchAll(/‘([^’]+)’/g)) if (!alt.some(a => a.toLowerCase() === x.toLowerCase()) && !lc.includes(x.toLowerCase())) bad(`the poet's word, ${id} line ${l}: “${x}” is neither in the poem nor on a slip`); }
for (const p of POEMS) { const X = C.STAGE[p.id]; n++; if (!X || !lineAt(p.id, X[2]).includes(X[1])) bad(`who is speaking, ${p.id}: “${X && X[1]}” is not in line ${X && X[2]}`); }
for (const X of C.ODD_PAIRS) [["a", "qa"], ["b", "qb"]].forEach(([p, q]) => { n++; if (!BY[X[p]].stanzas.flat().some(l => l.includes(X[q]))) bad(`unlikely pairs, ${X[p]}: “${X[q]}” is not in one line`); });
for (const X of C.BEATS) [[X.l, X.t], [X.l2, X.t2]].forEach(([l, t]) => t && t.forEach((q, i) => { n++; const s = q.replace(/[\^~|]/g, ""); if (lineAt(X.p, l + i) !== s) bad(`tap the beat, ${X.p}: “${s}” is not line ${l + i}`); }));
for (const X of C.SHADES) { n++; if (!has(lineAt(X.p, X.l, 2), X.q)) bad(`four shades, ${X.t}: “${X.q}” is not at line ${X.l}`); }
for (const [id, t, , q] of C.SIXTEEN) { n++; if (!BY[id].stanzas.flat().some(l => l.includes(q))) bad(`sixteenth poem, ${t}: “${q}” is not a line of ${id}`); }
if (C.SIXTEEN.length !== 15) bad("sixteenth poem: one move from each of the fifteen");
// Pictures that move, and the two readers in the margins: a line for every poem, and each quoted line exact
POEMS.forEach(p => { const L = p.stanzas.flat(), m = C.MOVES[p.id], T = textOf(p).toLowerCase(); n++; if (!m || !L.some(l => l.includes(m.q))) bad(`moving pictures: “${m && m.q}” is not a line of ${p.id}`);
  if ((C.MARGINS[p.id] || []).length !== 2) bad(`margins: ${p.id} needs two arguments`); (C.MARGINS[p.id] || []).forEach(([q, ...hands]) => { n++; if (!L.some(l => l.includes(q))) bad(`margins, ${p.id}: “${q}” is not in one line`); hands.forEach(t => { for (const [, x] of t.matchAll(/‘([^’]+(?:’[a-z][^’]*)*)’/g)) { n++; if (!T.includes(x.toLowerCase())) bad(`margins, ${p.id}: ‘${x}’ is not in the poem`); } }); }); });
POEMS.forEach(p => { if (!C.HOOK[p.id]) bad(`lessons: no opening question for ${p.id}`); });
POEMS.forEach(p => { const L = p.stanzas.flat().length; if (!C.ENDS[p.id]) bad(`first and last: nothing for ${p.id}`); else drillQ(`first and last, ${p.id}`, [p.id], C.ENDS[p.id][2]);
  if (!(C.TURN_ALSO[p.id] || []).length) bad(`turns: nothing for ${p.id}`); (C.TURN_ALSO[p.id] || []).forEach(([l, t]) => { if (l < 1 || l > L) bad(`turns, ${p.id}: no line ${l}`); drillQ(`turns, ${p.id} line ${l}`, [p.id], t); for (const [, q] of t.matchAll(/‘([^’]+(?:’[a-z][^’]*)*)’/g)) if (!lineAt(p.id, l, 2).toLowerCase().includes(q.toLowerCase().replace(/[.,!?]+$/, ""))) bad(`turns, ${p.id} line ${l}: “${q}” is not on that line`); }); });
C.DRILL_CONTEXT.forEach(r => [r.s, r.y, r.x || ""].forEach(t => drillQ(`context, ${r.p}`, [r.p], t)));
C.UPGRADES.forEach((u, i) => ["w", "s"].forEach(k => { for (const [, q] of u[k].matchAll(/‘([^’]+)’/g)) { n++; if (!TITLES.has(q) && !u.p.some(id => has(textOf(BY[id]), q))) bad(`upgrade ${i + 1}: “${q}” is not in ${u.p.join(" or ")}`); } }));
/* the index of images: each quotation in its own line, each line under words its heading knows, no line listed twice */
for (const X of C.IMAGES.concat(C.SLIP_WAYS)) { const seen = new Set();
  for (const [id, ln, q, w] of X.l) { n++; const line = (BY[id] ? BY[id].stanzas : []).flat()[ln - 1] || "";
    if (!line.includes(q)) bad(`images ${X.k}: “${q}” is not in line ${ln} of ${id}`);
    if (X.n && !["first", "last", "spoken"].includes(X.k) && !X.has.test(q)) bad(`images ${X.k}: “${q}” does not match its own words`);
    if (w && !"ta".includes(w)) bad(`images ${X.k}: “${q}” needs t or a`);
    if (seen.has(id + "." + ln)) bad(`images ${X.k}: line ${ln} of ${id} twice`); seen.add(id + "." + ln); }
  if (X.cmp) for (const id of X.cmp.slice(0, 2)) if (!X.l.some(l => l[0] === id)) bad(`images ${X.k}: the model compares ${id}, which is not listed`); }
for (const pr of C.PAIRS) { const k = pr.a + "-" + pr.b, w = C.WEAVE[k]; if (!w) { bad("weave: no claims for " + k); continue; }
  if (w.c.length !== 6) bad(`weave ${k}: ${w.c.length} claims, not 6`);
  w.c.forEach((c, i) => { if (c.s.includes("a") !== !!c.qa || c.s.includes("b") !== !!c.qb) bad(`weave ${k} ${i + 1}: proof does not match “${c.s}”`); want(BY[pr.a], c.qa, "weave"); want(BY[pr.b], c.qb, "weave"); });
  for (const m of w.model.matchAll(/‘([^’]+)’/g)) want(BY[pr.a], m[1], "weave model", [BY[pr.b]]); }
C.WEIGH.forEach(x => (x.o || []).forEach(q => want(BY[x.p], q, "weigh")));
{
  const ttl = new Set([...POEMS, ...UNSEEN].map(x => x.title));
  C.CLINIC.forEach(x => {
    for (const m of String(x.fix).matchAll(/‘([^’]+(?:’[a-z][^’]*)*)’/g)) {
      const q = m[1]; if (ttl.has(q) || /^Sonnet \d+$/.test(q) || q.split(" ").length < 2) continue;
      want(BY[x.p], q, "clinic");
    }
  });
}
console.log(`  ${n} quotations checked across ${POEMS.length} anthology and ${UNSEEN.length} unseen poems`);
if (POEMS.length !== 15) bad(`expected 15 anthology poems, found ${POEMS.length}`);

/* ---------- 2. views ---------- */
if (process.env.QUOTES_ONLY) { console.log(failures ? `${failures} problem(s)` : "Quotations OK"); process.exit(failures ? 1 : 0); }
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = null; } }
if (!pw) { console.log("Views: Playwright not found, skipped"); }
else {
  console.log("Views");
  const html = readFileSync(ROOT + "dist/commonplace.html", "utf8");
  const dir = mkdtempSync(join(tmpdir(), "commonplace-views-"));
  const FILE = join(dir, "test.html");
  writeFileSync(FILE, "<!doctype html><html lang=en-GB><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");
  const fixed = ["home", "drills.few", "poems", "pairs", "themes", "quotes", "recall", "play", "play.thread", "play.ransom", "play.match", "play.odd", "play.mm", "play.weave", "play.weave.wwtp-nt", "class", "class.knell-ash-thermos", "classroom.words", "classroom.name", "classroom.tug", "play.blackout.porph", "play.cert", "soon", "soon.fol", "steps.meet.fol", "steps.write.fol", "steps.pair.s07", "steps.teachers", "ko", "write", "ao", "unseen", "cold", "u271", "u272", "toolkit", "hedging", "pitfalls", "mock", "method", "steps", "book", "classroom", "timeline", "quotes.weigh", "quotes.clinic", "write.drc", "play.flyleaf", "play.who", "play.card", "play.grade", "slow.fol", "slow.porph", "face", "face.nt.ws", "face.porph.ss", "reply.fb", "reply.ss", "play.upgrade", "play.word", "play.turn", "play.turn.porph", "play.ends", "play.ends.all", "play.shades", "play.margins", "sixteen", "play.margins.fb", "classroom.sides", "words", "words.fb", "classroom.lesson", "classroom.read", "sheets", "sheets.gaps.fol", "sheets.strips.ss", "sheets.four.porph", "sheets.compare.nt", "sheets.cards.ws", "sheets.bingo", "images", "images.birds", "images.hands", "play.slips", "play.slips.3", "planner", "exam", "drills", "drills.plan", "drills.sprint", "play.beat", "play.heart", "play.stage", "play.stage.ws", "play.stage.all", "play.heart.fol-m9", "play.beat.s29", "drills.partner", "drills.thesis", "drills.build", "drills.context", "drills.mark", "ready", "ready.fol", "examday", "pastq", "models", "routes", "feedback", "teachers", "resources", "umodels"];
  const routes = fixed.concat(POEMS.map(p => "poem." + p.id), POEMS.map(p => "ko." + p.id));
  const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
  for (const w of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    await page.route("**/fonts.googleapis.com/**", r => r.abort());
    await page.route("**/fonts.gstatic.com/**", r => r.abort());
    const errs = [];
    page.on("pageerror", e => errs.push(e.message));
    page.on("console", m => { if (m.type() === "error" && !/fonts|net::|Failed to load resource/.test(m.text())) errs.push(m.text()); });
    await page.goto("file://" + FILE); await page.waitForTimeout(300);
    if (errs.length) bad(`${w}px load: ${errs.join(" | ")}`);
    for (const show of [1, 3]) {
      await page.evaluate(v => { const b = document.querySelector(`[data-act="setShow"][data-v="${v}"]`); if (b) b.click(); }, show);
      for (const r of routes) {
        errs.length = 0;
        await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(80);
        const info = await page.evaluate(() => {
          const m = document.querySelector("#main"), e = m && m.querySelector(".empty b");
          return { sx: document.documentElement.scrollWidth > innerWidth + 1, broke: !!e && e.textContent === "Something went wrong", len: m ? m.innerText.length : 0 };
        });
        if (errs.length) bad(`${w}px show ${show} #${r}: ${errs.slice(0, 2).join(" | ")}`);
        if (info.broke) bad(`${w}px show ${show} #${r}: the view did not render`);
        if (info.sx) bad(`${w}px show ${show} #${r}: the page scrolls sideways`);
        if (info.len < 80) bad(`${w}px show ${show} #${r}: the view is nearly empty`);
      }
    }
    await page.close();
  }
  await browser.close();
  console.log(`  ${routes.length} views at 1280 and 390, Show at Must know and Stretch`);
}
console.log(failures ? `\n${failures} problem${failures === 1 ? "" : "s"}` : "\nAll clear");
process.exit(failures ? 1 : 0);
