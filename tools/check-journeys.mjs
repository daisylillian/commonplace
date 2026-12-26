// Journey checks: real clicks through the routes a pupil takes. Run: npm run check:journeys (builds dist/commonplace.html first).
// JOURNEY=name runs one journey; JOURNEY_SHARD=i/n runs every nth journey (CI splits them across three runners).
// Needs Playwright + Chromium (PLAYWRIGHT_BROWSERS_PATH, or CHROMIUM=/path/to/chrome).
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { pw = require("/opt/npm-tools/node_modules/playwright"); }
const html = readFileSync(new URL("../dist/commonplace.html", import.meta.url), "utf8");
const dir = mkdtempSync(join(tmpdir(), "commonplace-jy-"));
const FILE = join(dir, "test.html");
writeFileSync(FILE, "<!doctype html><html lang=en-GB><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
let failures = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { failures++; console.log("  ✗ " + m); } };
const until = async (page, fn, arg) => { try { await page.waitForFunction(fn, arg, { timeout: 3000 }); return true; } catch { return false; } };
const store = (page, k) => page.evaluate(k => localStorage.getItem(k), k);

async function fresh(width = 1280, ctx0) {
  const ctx = ctx0 || await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/fonts|net::|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.route("**/fonts.g*.com/**", r => r.abort());
  await page.goto("file://" + FILE); await page.waitForTimeout(300);
  return { ctx, page, errors };
}

/* a poem page shows one leaf at a time: open one by its tab (leaves.js) */
const leaf = (page, k) => page.click(`.lf-tabs [data-v="${k}"]`);

const JOURNEYS = {
  async "title page to a poem and an explosion"() {
    const { ctx, page, errors } = await fresh();
    await page.click('.door[data-go="poems"]');
    ok(await until(page, () => location.hash === "#poems"), "the Love and Relationships door opens the poems");
    await page.click('.card h3 [data-go="poem.fol"]');
    ok(await until(page, () => location.hash === "#poem.fol"), "a poem card opens Follower");
    const cold = await page.$('[data-act="markStudied"]'); if (cold) await cold.click();
    await leaf(page, "moments");
    await page.click('.mom.on [data-act="explode"]');
    ok(await until(page, () => document.querySelector("#dlg").open), "✳ Explode opens the five lenses");
    ok(await page.$$eval("#dlg .lens", l => l.length) === 5, "five lenses show");
    await page.click('#dlg [data-act="allLens"]');
    ok(await page.$$eval("#dlg .lens .lmodel", m => m.every(x => !x.hidden)), "all five model notes open");
    await page.keyboard.press("Escape");
    ok(await until(page, () => !document.querySelector("#dlg").open), "Escape closes it");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "keep a line and find it in the book"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "poem.wwtp"; }); await page.waitForTimeout(200);
    await leaf(page, "moments");
    const q = await page.getAttribute('.mom.on [data-act="keep"]', "data-q");
    await page.click('.mom.on [data-act="keep"]');
    ok(await page.getAttribute('.mom.on [data-act="keep"]', "aria-pressed") === "true", "☞ Keep presses");
    await page.waitForTimeout(400);
    ok((await store(page, "cp-u-saved") || "").includes(q.split(" / ")[0]), "the kept line is saved under cp-u-saved");
    await page.evaluate(() => { location.hash = "book"; }); await page.waitForTimeout(200);
    ok((await page.textContent("#main")).includes(q.split(" / ")[0]), "the book shows the kept line");
    await page.evaluate(() => { location.hash = "poem.wwtp"; }); await page.waitForTimeout(200);
    await page.click('.mom.on [data-act="keep"][aria-pressed="true"]');
    ok(await until(page, () => !document.querySelector("#toast").hidden && !!document.querySelector('#toast [data-act="undoKeep"]')), "removing a line offers Undo");
    await page.click('#toast [data-act="undoKeep"]'); await page.waitForTimeout(400);
    ok((await store(page, "cp-u-saved") || "").includes(q.split(" / ")[0]), "Undo puts the line back");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "notes survive a reload"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "poem.mad"; }); await page.waitForTimeout(200);
    const cold = await page.$('[data-act="markStudied"]'); if (cold) await cold.click();
    const box = async () => { for (const t of await page.$$eval(".lf-tabs [role=tab]", l => l.map(x => x.dataset.v))) { await leaf(page, t); const l = page.locator("#main textarea:visible"); if (await l.count()) return l.first(); } };
    const ta = await box();
    await ta.fill("A tape measure is a metaphor for growing up.");
    await page.waitForTimeout(600);
    await page.reload(); await page.waitForTimeout(300);
    ok((await (await box()).inputValue()).includes("tape measure"), "the note is still there after a reload");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "Show and Recall change the page"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "poem.nt"; }); await page.waitForTimeout(200);
    const vis = () => page.$$eval('#main [data-d="3"]', l => l.filter(x => x.offsetParent).length);
    await leaf(page, "aos");
    ok(await vis() === 0, "Must know hides the Stretch layer");
    await page.click('#tools [data-act="setShow"][data-v="3"]');
    await leaf(page, "readings");
    ok(await until(page, () => [...document.querySelectorAll('#main [data-d="3"]')].some(x => x.offsetParent)), "+ Stretch shows it");
    await page.click("#t-recall");
    ok(await until(page, () => !!document.querySelector("#main .recall-ban")), "Recall puts up its banner");
    ok(JSON.parse(await store(page, "cp-set")).recall === true, "Recall is remembered");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "secrets and content notes"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "poem.porph"; }); await page.waitForTimeout(200);
    ok(!!(await page.$("#main .cnote")), "Porphyria’s Lover has a content note");
    await page.click('[data-act="cnFold"]');
    ok(!(await page.$("#main .cnote")), "the note folds away");
    await leaf(page, "context");
    const seal = await page.$('[data-act="secret"]');
    ok(!!seal, "the poem has a sealed secret");
    if (seal) { await seal.click(); await page.waitForTimeout(400);
      ok(await page.$eval(".secret-x", e => !e.hidden), "the seal opens");
      ok((await store(page, "cp-u-eggs") || "").includes("s.porph"), "the find is saved"); }
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "the leaves of a poem page, on a laptop and a phone"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "poem.fol.context"; }); await page.waitForTimeout(200);
    ok(await page.isVisible("#lf-context") && !(await page.isVisible("#lf-whole")), "a link to a section opens its leaf");
    await page.focus("#lf-t-context"); await page.keyboard.press("ArrowRight");
    ok(await page.isVisible("#lf-pairs"), "the right arrow turns to the next leaf");
    await leaf(page, "moments"); await page.click(".mom:not(.on) .mom-h >> nth=1");
    ok(await page.$$eval(".mom.on", l => l.length) === 1, "opening one key line closes the last");
    await page.setViewportSize({ width: 390, height: 844 });
    ok(!(await page.isVisible(".pcard")), "on a phone the notes stand alone");
    await page.click('.mom.on [data-act="showLines"]');
    ok(await until(page, () => !!document.querySelector(".pcard")?.offsetParent), "Show on the poem turns to the poem");
    await page.evaluate(() => scrollTo(0, 900)); await page.waitForTimeout(200);
    await page.click(".lf-flip");
    ok(await page.isVisible("#lf-moments"), "the button in the corner turns back to the notes");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "read a poem slowly, keep a line, then find the keepsake"() {
    const { ctx, page, errors } = await fresh();
    ok(await page.$$eval(".t3 li", l => l.length) === 3, "the title page offers three things for today");
    await page.evaluate(() => { location.hash = "slow.fol"; }); await page.waitForTimeout(200);
    const off = () => page.$$eval(".sl .pl[data-off]", l => l.length);
    const before = await off();
    await page.click(".sl-l >> nth=1");
    ok(await page.getAttribute(".sl-l >> nth=1", "aria-pressed") === "true", "tapping a line keeps it");
    await page.keyboard.press("ArrowRight"); await page.keyboard.press("ArrowRight");
    ok(await off() < before, "the picture grows as the stanzas pass");
    while (await page.$(".sl-go .pri")) await page.click(".sl-go .pri");
    await page.fill(".sl-end textarea", "The drawing shows the plough, but not the shame.");
    await page.waitForTimeout(400); await page.reload(); await page.waitForTimeout(300);
    while (await page.$(".sl-go .pri")) await page.click(".sl-go .pri");
    ok(/not the shame/.test(await page.inputValue(".sl-end textarea")), "the last answer is saved");
    await page.evaluate(() => { location.hash = "poem.fol"; }); await page.waitForTimeout(200);
    ok(await page.isVisible(".pl-fig .plate"), "the poem page opens with its picture");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "the daily puzzle and the index of images"() {
    const { ctx, page, errors } = await fresh();
    /* the same page with the dealer in reach, so that the journey can know the answer */
    const F2 = join(dir, "slips.html"); writeFileSync(F2, readFileSync(FILE, "utf8").replace("\nboot();", "\nwindow.__deal=slDeal;window.__day=slDay;boot();"));
    await page.goto("file://" + F2 + "#play.slips"); await page.waitForTimeout(300);
    const G = await page.evaluate(() => { const D = window.__deal(window.__day()); return D.S.map(s => [s.h, s.q]); });
    ok(await page.evaluate(() => { for (let d = 20812; d < 21177; d++) if (!window.__deal(d)) return false; return true; }), "a puzzle can be dealt on every day of a year");
    const pick = async qs => { for (const q of qs) await page.locator(".pslip", { hasText: q }).filter({ hasText: new RegExp("^\\s*" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*$") }).first().click(); };
    const of = h => G.filter(g => g[0] === h).map(g => g[1]);
    await pick([...of(0).slice(0, 3), of(1)[0]]); await page.click('[data-act="slTry"]');
    ok(/Three of those/.test(await page.textContent("#sh-msg")), "three right and one stranger gets a hint");
    await page.click('[data-act="slClear"]');
    for (const h of [0, 1]) { await pick(of(h)); await page.click('[data-act="slTry"]'); }
    ok(await page.$$eval(".sl-row", l => l.length) === 2, "two headings are filed");
    await page.waitForTimeout(400); await page.reload(); await page.waitForTimeout(300);
    ok(await page.$$eval(".sl-row", l => l.length) === 2, "and are still filed after a reload");
    await pick(of(2)); await page.click('[data-act="slTry"]');
    ok(await page.isVisible("#sl-share") && await page.$$eval(".sl-row", l => l.length) === 4, "the last heading files itself, and there is a line to copy");
    await page.evaluate(() => { location.hash = "images.birds"; }); await page.waitForTimeout(200);
    await page.click('.im-ls li:first-child [data-v="t"]');
    ok(/One reading: apart/.test(await page.textContent(".im-ls li:first-child .im-a")), "a line gives its reading once the pupil has decided");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "facing pages, write back and spot the upgrade"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "face.nt.ws"; }); await page.waitForTimeout(300);
    await page.click('[data-k="i-birds"]'); await page.waitForTimeout(100);
    ok(/ominous bird/.test(await page.textContent(".fc-p.a .on")) && /pair of wings/.test(await page.textContent(".fc-p.b .on")), "a thread marks the two lines that answer each other");
    ok(await page.$eval(".fa", e => e.getAttribute("d").length > 5), "and the thread is drawn");
    await page.selectOption("#fc-b", "fol"); ok(await until(page, () => location.hash === "#face.nt.fol"), "a new right-hand poem opens that pair");
    await page.click('[data-act="faceSwap"]'); ok(await until(page, () => location.hash === "#face.fol.nt"), "Swap turns the pair round");
    await page.evaluate(() => { location.hash = "reply.fb"; }); await page.waitForTimeout(200);
    await page.click('[data-act="replyStart"]'); await page.click(".rp-u >> nth=0");
    ok(/Nobody has asked me anything\. like a mouse/.test(await page.inputValue(".rp-paper textarea")), "a first line and a borrowed phrase go into the letter");
    await page.waitForTimeout(400); await page.reload(); await page.waitForTimeout(300);
    ok(/like a mouse/.test(await page.inputValue(".rp-paper textarea")), "the letter is saved");
    await page.evaluate(() => { location.hash = "play.upgrade"; }); await page.waitForTimeout(200);
    for (let i = 0; i < 7; i++) { await page.click('[data-act="upPick"][data-v="s"]'); await page.click('[data-act="upWhy"] >> nth=0'); await page.click('[data-act="upNext"]'); }
    ok(await page.isVisible(".up-own textarea"), "seven pairs lead to a sentence of the pupil's own");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "the patchwork, the exercises for Section B and the day itself"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "ready.fol"; }); await page.waitForTimeout(300);
    await page.selectOption('[data-ch="rdPick"]', "mad");
    const q = i => page.locator('[data-in="rdQ"]').nth(i);
    await q(0).fill("a second pair of hand"); await q(1).fill("My mother said"); await page.click('[data-act="rdSew"]');
    ok(/Nearly\. Line 2 says/.test(await page.textContent(".dr-qs")) && /That is not in/.test(await page.textContent(".dr-qs")), "a slip is shown beside the poem's own words, and an invented line is turned away");
    await q(0).fill("Anchor kite"); await q(1).fill("anchor. kite."); await page.click('[data-act="rdSew"]');
    ok(/same place/.test(await page.textContent(".dr-qs")), "the same quotation does not count twice");
    await q(1).fill("TO FALL OR FLY"); await q(1).press("Enter"); await page.waitForTimeout(200);
    ok(await page.isVisible('.rd-p.on.cur') && /‘Anchor\. Kite’/.test(await page.textContent(".rd-qs")), "two right quotations sew the patch in, in the poem's own words");
    await page.waitForTimeout(400); await page.reload(); await page.waitForTimeout(300);
    ok(await page.locator(".rd-p.on").count() === 1, "the patch is still there after a reload");
    await page.evaluate(() => { const n = JSON.parse(localStorage.getItem("cp-u-notes")); n.ready.fol.t -= 15 * 864e5; localStorage.setItem("cp-u-notes", JSON.stringify(n)); }); await page.reload(); await page.waitForTimeout(300);
    ok(await page.locator(".rd-p.loose").count() === 1 && /working loose/.test(await page.textContent(".rd-n")), "after two weeks its stitches loosen");
    await page.evaluate(() => { location.hash = "drills.plan"; }); await page.waitForTimeout(200);
    await page.selectOption('[data-ch="dpPick"]', { index: 1 }); await page.fill('[data-in="dpS"]', "In this essay I will compare them."); await page.click('[data-act="dpCheck"]');
    ok(await page.locator(".dr-say li").count() >= 3, "a thin sentence gets questions, not a mark");
    await page.evaluate(() => { location.hash = "drills.partner"; }); await page.waitForTimeout(200);
    for (let i = 0; i < 6; i++) { await page.click(".pt-o >> nth=0"); await page.click('[data-act="ptNext"]'); }
    ok(/strong choices/.test(await page.textContent(".d-win")), "six partners lead to a result");
    await page.evaluate(() => { location.hash = "drills.thesis"; }); await page.waitForTimeout(200);
    await page.click(".th-s >> nth=0"); await page.click(".th-s:not(.got) >> nth=0");
    ok(await page.locator(".th-y").count() === 3 && await page.isVisible(".th-own textarea"), "each first sentence is explained, then the pupil writes one");
    await page.evaluate(() => { location.hash = "drills.build"; }); await page.waitForTimeout(200);
    while (await page.locator(".bd-s").count()) await page.click(".bd-s >> nth=0");
    ok(await page.isVisible(".bd-r"), "a paragraph can be built to the end");
    await page.evaluate(() => { location.hash = "drills.context"; }); await page.waitForTimeout(200);
    for (let i = 0; i < 8; i++) { await page.click('[data-act="cxPick"] >> nth=0'); await page.click('[data-act="cxNext"]'); }
    ok(/4 of 8/.test(await page.textContent(".d-win")), "half of the context sentences earn their place");
    await page.evaluate(() => { location.hash = "examday"; }); await page.waitForTimeout(200);
    await page.fill('[data-ch="edAt"]', "09:00"); await page.click('[data-act="edEx"]');
    ok(/9\.00 to 9\.56/.test(await page.textContent(".ed-b")) && /until 11\.49/.test(await page.textContent(".ed-b")), "the times move with the start and the extra time");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "a plan kept for each poem, a question that fits it, and a game that ends in view"() {
    const { ctx, page, errors } = await fresh();
    await page.setViewportSize({ width: 1520, height: 650 });
    await page.evaluate(() => { location.hash = "write"; }); await page.waitForTimeout(300);
    const q = () => page.textContent(".wr-q"), th = '[data-store="plan.thesis"]';
    ok(/When We Two Parted/.test(await q()), "the question names the poem chosen");
    await page.fill(th, "Both grieve in silence."); await page.fill('[data-store="plan.m1.idea"]', "Silence"); await page.waitForTimeout(400);
    await page.selectOption("#pl-named", "fol"); await page.waitForTimeout(200);
    const each = /const PLAN_EACH=true/.test(await page.content());
    ok(/Follower/.test(await q()) && (!each || await page.inputValue(th) === ""), "a new poem brings its own question" + (each ? " and an empty plan" : ""));
    const one = await q(); await page.click('[data-act="plQ"]'); ok(await q() !== one, "Another question changes it");
    if (each) {
    await page.fill(th, "The son leads."); await page.waitForTimeout(400);
    await page.selectOption("#pl-named", "wwtp"); await page.waitForTimeout(200); await page.reload(); await page.waitForTimeout(300);
    ok(await page.inputValue(th) === "Both grieve in silence." && await page.inputValue('[data-store="plan.m1.idea"]') === "Silence", "the first plan comes back, and survives a reload");
    await page.selectOption("#pl-named", "fol"); await page.waitForTimeout(200); ok(await page.inputValue(th) === "The son leads.", "and so does the second"); ok(await page.locator(".pl-kept .link").count() === 1, "the other plan is listed"); await page.click(".pl-kept .link"); ok(await page.inputValue(th) === "Both grieve in silence.", "and opens from the list");
    await page.selectOption("#pl-named", "er"); await page.waitForTimeout(150); await page.selectOption("#pl-named", "fol"); await page.waitForTimeout(150); ok(await page.evaluate(() => !(JSON.parse(localStorage.getItem("cp-u-notes")).plans || {}).er), "a poem looked at and left empty is not kept");
    }
    await page.evaluate(() => { location.hash = "steps.lines.fol"; }); await page.waitForTimeout(300);
    ok(/But .*______|______/.test(await page.textContent(".sbgq")) && /two words flip/.test(await page.textContent(".sb3l .key")) && /But today/.test(await page.textContent(".sb3l .key")), "step 3 has the right line, its meaning and a real gap");
    await page.evaluate(() => { location.hash = "play.odd"; }); await page.waitForTimeout(300);
    for (let i = 0; i < 24 && await page.$(".sh-q"); i++) { await page.click(".sh-q >> nth=0"); await page.click('[data-act="shOddNext"]'); }
    ok(await page.$eval(".d-win", e => { const r = e.getBoundingClientRect(); return r.top > 60 && r.bottom <= innerHeight; }), "the stars at the end of a game are on the screen");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "class words, name the poem and tug of thread"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "classroom.words"; }); await page.waitForTimeout(300);
    await page.selectOption('.cw-pick [data-k="a"]', "17"); await page.selectOption('.cw-pick [data-k="s"]', "3"); await page.selectOption('.cw-pick [data-k="l"]', "2");
    const words = await page.textContent(".cw-w");
    await page.click('[data-act="boardMode"]');
    await page.evaluate(() => { location.hash = "home"; }); await page.waitForTimeout(300);
    ok(await page.isVisible(".bar"), "leaving the Classroom leaves board mode");
    await page.fill("#cw-in", words.toUpperCase()); await page.press("#cw-in", "Enter");
    ok(await until(page, () => /Porphyria.s Lover and The Farmer.s Bride/.test(document.querySelector("#v-class .lede")?.textContent || "")), "the three words open the same work");
    await page.click('[data-act="cwGo"] >> nth=0');
    ok(await until(page, () => location.hash === "#face.porph.fb") && await page.getAttribute('[data-act="setShow"][data-v="2"]', "aria-pressed") === "true", "the first task opens, at the level the teacher set");
    await page.waitForTimeout(400); await page.reload(); await page.waitForTimeout(300);
    ok(/Weave the two together/.test(await page.textContent("#cw-bar")), "the list stays on the page, and after a reload");
    await page.click('[data-act="cwEnd"]'); ok(!(await page.$("#cw-bar")), "and it can be put away");
    await page.evaluate(() => { location.hash = "class.knell-knell-knell"; });
    ok(await until(page, () => /fit together/.test(document.querySelector("#v-class")?.textContent || "")), "words that don't belong together say so");
    await page.evaluate(() => { location.hash = "classroom.tug"; }); await page.waitForTimeout(200);
    for (let i = 0; i < 4; i++) await page.click('[data-act="tug"][data-v="1"]');
    ok(/Blue wins/.test(await page.textContent("#board")), "four pulls win the tug");
    await page.click('[data-act="clsB"][data-v="name"]'); await page.click('[data-act="nmMore"]'); await page.click('[data-act="nmShow"]');
    ok(await page.evaluate(() => !document.querySelector("#board [data-off]")), "Tell us finishes the picture");
    await page.click(".cls-read summary"); await page.click('.cls-read [data-v="fol"]'); await page.click('[data-act="clsB"][data-v="quote"]');
    ok(await page.$$eval("#cls-p option", o => o.length) === 1, "the boards keep to the poems the class has read");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "weigh the evidence, the timeline and a secret"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "quotes.weigh"; }); await page.waitForTimeout(200);
    await page.click(".al-opt");
    ok(await until(page, () => !!document.querySelector(".al-why")), "a pick in Weigh the evidence explains itself");
    await page.click('[data-act="wgNext"]');
    ok((await page.textContent(".al-c-k")).includes("Claim 2"), "Next claim moves on");
    await page.evaluate(() => { location.hash = "poems"; }); await page.waitForTimeout(200);
    await page.click('#main [data-go="timeline"]');
    ok(await until(page, () => location.hash === "#timeline" && document.querySelectorAll(".tl-row").length === 15), "the Poems page opens the timeline, with all fifteen poems");
    for (const k of ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"]) await page.keyboard.press(k);
    ok(await until(page, () => (localStorage.getItem("cp-u-eggs") || "").includes("x.volta")), "the Konami code finds the volta");
    await page.evaluate(() => { location.hash = "book"; }); await page.waitForTimeout(300);
    ok((await page.textContent(".al-trail")).includes("The timeline"), "Your trail remembers the timeline");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "model answers on the board, and guess the grade"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "classroom"; }); await page.waitForTimeout(200);
    await page.click('[data-act="clsB"][data-v="explode"]');
    await page.click('[data-act="clsLensAll"]');
    ok(await page.$$eval(".cls-notes > div", d => d.length) === 5, "the explosion board shows all five model notes");
    await page.click('[data-act="clsB"][data-v="model"]');
    await page.click('[data-act="clsMl"]');
    ok(!!(await page.$(".cls-model.ann .tag")), "model paragraphs label each sentence");
    await page.click('[data-act="clsB"][data-v="essay"]');
    ok(!!(await page.$(".cls-essay .x-s")), "the model essays board shows a full answer");
    await page.evaluate(() => { location.hash = "play.grade"; }); await page.waitForTimeout(200);
    await page.click(".gg-opts .al-opt");
    ok(await until(page, () => !!document.querySelector(".al-why")), "a guess reveals the grade");
    await page.click('[data-act="ggNext"]');
    ok((await page.textContent(".al-c-k")).includes("Paragraph 2"), "Next paragraph moves on");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "unseen on a phone"() {
    const { ctx, page, errors } = await fresh(390);
    await page.evaluate(() => { location.hash = "unseen"; }); await page.waitForTimeout(200);
    ok((await page.textContent("#main")).includes("Those Winter Sundays"), "the unseen bank lists the sets");
    ok(await page.evaluate(() => { const t = [...document.querySelectorAll("#subnav button")].filter(b => b.offsetParent); return t.length > 5 && new Set(t.map(b => Math.round(b.getBoundingClientRect().top))).size === 1; }), "the tabs of the section keep to one line");
    await page.evaluate(() => { location.hash = "umodels"; }); await page.waitForTimeout(200);
    ok(await page.evaluate(() => { const c = document.querySelector('#subnav [aria-current="true"]').getBoundingClientRect(); return c.left >= 0 && c.right <= innerWidth; }), "the last tab slides into view when its page opens");
    await page.evaluate(() => { location.hash = "cold"; }); await page.waitForTimeout(200);
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Read cold fits a phone");
    await page.evaluate(() => { location.hash = "u272"; }); await page.waitForTimeout(200);
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "28.2 fits a phone");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "the Menu folds like Hereafter's"() {
    const { ctx, page, errors } = await fresh(390);
    await page.evaluate(() => { location.hash = "exam"; }); await page.waitForTimeout(200);
    await page.click("#menu-btn");
    ok(await page.isVisible('#menu [data-go="exam"]') && !(await page.isVisible('#menu [data-go="poems"]')), "the Menu opens on the group that holds this page, the rest folded");
    await page.locator("#menu .mg", { has: page.locator('[data-go="poems"]') }).locator(".mg-h").click();
    await page.click('#menu [data-go="poems"]');
    await page.waitForTimeout(200);
    ok(await page.evaluate(() => location.hash === "#poems") && await page.isHidden("#menu"), "a card opens its page and the Menu closes");
    await page.click("#menu-btn"); await page.keyboard.press("Escape");
    ok(await page.isHidden("#menu") && await page.evaluate(() => document.activeElement.id === "menu-btn"), "Escape closes the Menu and returns to its button");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "weave a comparison: six claims make a cloth, and the sentence is kept"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "play.weave"; }); await page.waitForTimeout(200);
    ok(await page.$$eval(".wv-sw", s => s.length) === 10, "ten pairs to choose from");
    await page.click('[data-go="play.weave.wwtp-nt"]'); await page.waitForTimeout(200);
    for (let i = 0; i < 6; i++) { await page.click('.wv-o.ab'); ok(await page.isVisible(".wv-q"), "the proof is quoted"); await page.click('[data-act="wvNext"]'); }
    ok(await page.$$eval(".wv-w", w => w.length) === 24 && await page.$$eval(".wv-knot", k => k.length) === 4, "a whole cloth, with a knot for each wrong answer");
    await page.fill(".wv-side textarea", "Both speakers remember."); await page.waitForTimeout(700);
    await page.evaluate(() => { location.hash = "play.weave"; }); await page.waitForTimeout(200);
    ok(/Best: 2 of 6/.test(await page.textContent(".wv-sw.done")), "the pair shows its best score");
    await page.reload(); await page.waitForTimeout(300);
    ok(await page.evaluate(() => Object.keys(localStorage).some(k => /^cp-u-notes/.test(k) && localStorage[k].includes("Both speakers remember."))), "the sentence is kept");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "what a pupil makes is pasted into the Scrapbook, and missed lines come round again"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "play"; }); await page.waitForTimeout(200);
    ok(await page.locator(".sc-l.none .sc-i").count() === 4, "an empty Scrapbook shows what could go in it");
    await page.evaluate(() => { location.hash = "play.blackout.nt"; }); await page.waitForTimeout(200);
    await page.click('[data-act="dBoAll"]'); for (const i of [3, 9, 20]) await page.click(`.d-w[data-i="${i}"]`);
    ok(!(await page.isVisible("#d-bo-q")), "the question waits until the poem has been read"); await page.click('[data-act="dBoRead"]');
    await page.fill("#d-bo-q textarea", "Without the quarrel it is only weather."); await page.waitForTimeout(700);
    await page.evaluate(() => { location.hash = "play"; }); await page.waitForTimeout(200);
    ok(await page.locator(".sc-i.bo").count() === 1 && /Neutral Tones/.test(await page.textContent(".sc-i.bo")), "a blackout poem is pasted in");
    await page.evaluate(() => { location.hash = "recall"; }); await page.waitForTimeout(200);
    const seen = await page.$$eval(".ghub .gstub", b => b.map(x => x.querySelector("b").textContent)), art = await page.$$eval(".ghub .gstub", b => b.every(x => x.querySelector("svg.spot")));
    ok(new Set(seen).size === seen.length && art, "every game is listed once, with its drawing");
    await page.click('[data-g="which"]'); ok(!(await page.$(".ghub")), "a game has the page to itself");
    let rounds = 0; for (; rounds < 20 && !(await page.$(".useit")); rounds++) { await page.click(".opt >> nth=0"); await page.click('[data-act="gNext"]'); }
    ok(rounds > 8 && /of 8 first time/.test(await page.textContent(".qz")), "missed lines come round again, and the score is for first tries");
    await page.click('[data-act="gameEnd"]'); ok(await page.isVisible(".ghub"), "and back to all the games");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "reading closely: the missing word, four shades, the turn, the endings and the word list"() {
    const { ctx, page, errors } = await fresh(); const to = async h => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(200); };
    await to("play.word"); let k = 0;
    for (; k < 30 && !(await page.$(".d-win")); k++) { await page.click(".wd-w >> nth=0"); ok(await page.isVisible(".wd-why"), "the word is explained"); await page.click('[data-act="wdOneNext"]'); }
    ok(k >= 8 && k < 30 && /of 8 first time/.test(await page.textContent(".d-hand")), "eight lines, and the missed ones again");
    await to("play.shades");
    for (let i = 0; i < 30 && !(await page.$(".wd-fit")); i++) await page.click(".wd-bank .wd-w >> nth=0");
    ok(await page.locator(".wd-s.on").count() === 4, "four words end up in order, with help after three tries"); await page.click(".wd-s >> nth=0"); ok(await page.isVisible('[data-act="wdShNext"]'), "and one is fitted to a line");
    await to("play.turn.fol"); await page.click('.wd-l[data-n="22"]'); ok(/hears it too/.test(await page.textContent("#sh-msg")), "the guide's own turn is recognised");
    await page.fill(".wd-ta textarea", "At first he follows, but from line 22 his father does."); await page.waitForTimeout(700);
    await to("play.turn.er"); await page.click('.wd-l[data-n="3"]'); ok(/somewhere else/.test(await page.textContent("#sh-msg")) && await page.locator(".wd-l.tn").count() === 1, "another answer is compared, and kept if it can be argued");
    await to("play.ends"); await page.click(".wd-e >> nth=1"); ok(await page.isVisible('[data-act="wdEndsNext"]'), "an ending is chosen"); await to("play.ends.all"); ok(await page.locator(".wd-ar").count() === 15, "all fifteen, side by side");
    await to("words.fb"); await page.fill(".wd-r textarea >> nth=0", "panna"); await page.waitForTimeout(700); await page.reload(); await page.waitForTimeout(300);
    ok(await page.inputValue(".wd-r textarea >> nth=0") === "panna", "a pupil's own version of a word is kept"); await to("play.turn.fol"); await page.click('.wd-l[data-n="22"]'); ok(/his father does/.test(await page.inputValue(".wd-ta textarea")), "and so is the sentence about the turn");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "a whole lesson runs from the board, and the sheets print"() {
    const { ctx, page, errors } = await fresh(); const to = async h => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(200); };
    for (const k of ["meet", "pair", "again"]) {
      await to("classroom.lesson"); await page.click(`[data-act="lsKind"][data-v="${k}"]`);
      ok((await page.$$eval(".ls-plan td:first-child", t => t.reduce((n, x) => n + +x.textContent, 0))) === 50, `${k}: the plan adds up to fifty minutes`);
      await page.click('[data-act="lsStart"]');
      for (let i = 0; i < 5; i++) { ok((await page.textContent("#board")).trim().length > 20, `${k}, step ${i + 1}: something on the board`); await page.click('.ls [data-act="lsGo"][data-d="1"]'); }
      ok(await page.locator(".ls-t .ok").count() === 5, "the bar shows how far the lesson has got"); await page.click(".ls-tn summary"); const w = (await page.textContent(".ls-tn b")).split(" · ").join("-");
      await page.click('.ls-now [data-act="lsEnd"]'); await to("class." + w); ok(await page.locator(".cw-l li").count() >= 3, `${k}: the homework words open a list`); }
    await to("classroom.lesson"); await page.click('[data-act="lsStart"]'); await page.click('.ls [data-act="boardMode"]'); await page.keyboard.press("PageDown"); await page.waitForTimeout(100);
    ok(await page.getAttribute(".ls-t li:nth-child(2) button", "aria-current") === "step", "a clicker moves the lesson on in board mode"); await page.keyboard.press("Escape"); await page.waitForTimeout(100);
    for (const k of ["notes", "gaps", "strips", "four", "compare", "cards", "bingo"]) for (const p of ["porph", "lp", "ss"]) { await to(`sheets.${k}.${p}`); ok(await page.locator(".pr-pg").count() >= 1 && !/undefined|NaN/.test(await page.textContent(".pr-all")), `the ${k} sheet for ${p}`); }
    await to("sheets.gaps.fol"); await page.click('[data-act="prTog"][data-k="ans"]'); ok(await page.locator(".pr-gap").count() === await page.locator(".pr-ans li").count(), "every gap has its answer"); await page.emulateMedia({ media: "print" }); ok(!(await page.isVisible(".pr-o")) && await page.isVisible(".pr-pg"), "only the sheets print");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "every picture moves and comes to rest, the margins argue, and a sixteenth poem is written and drawn"() {
    const { ctx, page, errors } = await fresh(); const to = async h => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(200); };
    const ids = ["wwtp", "lp", "porph", "s29", "nt", "lfy", "fb", "wa", "er", "fol", "mad", "bywm", "ws", "ss", "cmg"];
    for (const id of ids) { await to("poem." + id + ".whole"); await page.click('.pl-fig [data-act="plMove"]'); const n = await page.evaluate(() => document.querySelector(".pl-fig svg").getAnimations({ subtree: true }).length);
      ok(n >= 3, `${id}: the picture moves (${n} parts)`); ok(await page.locator(".pl-say q").count() === 1, `${id}: and says which line it is acting out`); }
    await page.evaluate(() => document.querySelector(".pl-fig svg").getAnimations({ subtree: true }).forEach(a => a.finish())); ok(await page.evaluate(() => !document.querySelector(".pl-fig svg").getAnimations({ subtree: true }).length), "then it is the still drawing again");
    await page.emulateMedia({ reducedMotion: "reduce" }); ok(!(await page.isVisible('[data-act="plMove"]')), "no button under reduced motion"); await page.emulateMedia({ reducedMotion: "no-preference" });
    await to("poem.fol"); await page.click('[data-act="pt"][data-k="marg"]'); ok(await page.locator(".ln .arg").count() === 2, "two arguments in the margins of the poem"); await page.click('[data-act="mgOpen"]'); await page.click('[data-act="mgSide"][data-v="r"]'); await page.fill(".ln .arg .ta", "Because of ‘expert’.");
    await to("play.margins.fol"); ok(await page.getAttribute('[data-act="mgSide"][data-v="r"]', "aria-pressed") === "true" && /expert/.test(await page.inputValue(".arg .ta")), "the side taken and the reason are kept");
    await to("sixteen"); await page.selectOption('[data-ch="s16M"]', "er"); await page.click('[data-act="s16Start"]'); await page.keyboard.type("nobody listening to it"); await page.fill('[data-k="t"]', "Sunday");
    ok(/Four chairs[^]*nobody listening/.test(await page.textContent("#s16-txt")) && /Sunday/.test(await page.textContent("#s16-txt")), "the poem is set on the page as it is typed");
    const pad = await page.locator("#s16-pad").boundingBox(); await page.mouse.move(pad.x + 40, pad.y + 40); await page.mouse.down(); await page.mouse.move(pad.x + 120, pad.y + 80, { steps: 6 }); await page.mouse.up(); ok(await page.locator("#s16-pad path").count() === 1, "a crayon stroke is drawn");
    await page.click('[data-act="s16X"]'); ok(await page.locator("#s16-pad path").count() === 0, "cleared"); await page.click('[data-act="s16Re"]'); ok(await page.locator("#s16-pad path").count() === 1, "and brought back"); await page.waitForTimeout(700); await page.reload(); await page.waitForTimeout(500);
    ok(await page.locator("#s16-pad path").count() === 1 && /Sunday/.test(await page.textContent("#s16-txt")), "poem and drawing are still there after a reload"); await to("poems"); ok(/Sunday/.test(await page.textContent(".d-p16")), "it stands after the fifteen");
    await to("play.flyleaf"); await page.fill(".own-in", "Amina"); await to("home"); ok(/Ex libris Amina/.test(await page.textContent(".bookplate")), "the bookplate names its owner");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "28.2 in ten minutes, the beat of a line, and what is still shaky"() {
    const { ctx, page, errors } = await fresh(); const to = async h => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(200); };
    await to("drills.sprint"); for (const i of [0, 2]) await page.click(`[data-act="sprM"][data-i="${i}"]`); ok(await page.locator(".spr-r textarea").count() === 2, "two methods, two boxes");
    const [a, b] = await page.locator(".spr-po h3").allTextContents(); await page.fill(".spr-r textarea >> nth=0", `In ‘${a}’ the word ‘one’ suggests a feeling that is calm, whereas ‘${b}’ uses ‘two’ to suggest something much louder.`); await page.click('[data-act="sprCheck"]');
    ok(await page.locator(".spr-r .dr-v").count() === 1 && /Nothing written yet/.test(await page.textContent(".spr-r .dr-say")), "a full comparison passes and an empty one is noticed"); ok(await page.locator(".spr-g").count() === 2, "the guide's own notes on the pair appear");
    await to("play.beat.nt"); for (const n of [1, 3]) await page.click(`.bt-s[data-n="${n}"]`); await page.click('[data-act="btPlay"]'); await page.waitForTimeout(500); ok(await page.locator(".bt-s.now").count() === 1, "the beat moves along the line"); await page.click('[data-act="btPlay"]'); ok(await page.locator(".bt-s.now").count() === 0, "and stops");
    await page.click('[data-act="btShow"]'); ok(/leaned on 2 of the/.test(await page.textContent(".bt-r")), "the pupil's reading is set beside one way of saying it"); await page.fill(".bt-r textarea", "The stresses fall on ‘wrings’ and ‘wrong’."); await page.waitForTimeout(700);
    await to("recall"); await page.click('[data-g="which"]'); for (let i = 0; i < 8; i++) { const right = await page.evaluate(() => { const o = [...document.querySelectorAll("#main .opt")]; return o.length; }); ok(right > 1, "question " + (i + 1)); await page.keyboard.press("1"); await page.waitForTimeout(60); await page.evaluate(() => document.activeElement && document.activeElement.blur()); await page.keyboard.press("Enter"); await page.waitForTimeout(60); }
    await page.click('[data-act="gameEnd"]'); const n = await page.locator(".shk-l>section").count(); ok(n >= 1, `${n} poems named as shaky`); await page.click('[data-act="shaky"]'); ok(/Shaky lines/.test(await page.textContent("h2.h2")) && await page.locator(".dots i").count() >= 4, "they can be practised, with other poems mixed in");
    await page.reload(); await page.waitForTimeout(400); await to("play.beat.nt"); await page.click('[data-act="btShow"]'); ok(/wrings/.test(await page.inputValue(".bt-r textarea")), "the sentence about the beat is kept");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "a line learnt by heart, who is speaking to whom, and a pair nobody expects"() {
    const { ctx, page, errors } = await fresh(); const to = async h => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(200); };
    await to("play.heart.nt-m5"); const gaps = []; for (let i = 0; i < 4; i++) { gaps.push(await page.locator(".ht-g").count()); await page.click('.ht-m .btn.pri'); }
    ok(gaps[0] === 0 && gaps[1] > 0 && gaps[2] > gaps[1] && gaps[3] === 15, `words go a few at a time (${gaps.join(", ")})`); ok(!(await page.textContent(".ht-c")).includes("deadest"), "at the last step the line is nowhere on the card");
    await page.fill(".ht-t", "the smile on your mouth was the deadest thing"); await page.click('[data-act="htCheck"]'); ok(/There is more of it/.test(await page.textContent("#sh-msg")), "half of it is recognised as half");
    await page.fill(".ht-t", "The smile on your mouth was the deadest thing alive enough to have strength to die"); await page.click('[data-act="htCheck"]'); ok(/Word for word/.test(await page.textContent("#sh-msg")) && await page.locator(".ht-k li").count() === 1, "the whole line is marked learnt, and listed");
    await to("play.stage.porph"); await page.click('[data-act="sgPick"][data-v="here"]'); await page.waitForTimeout(1200); ok(await page.getAttribute(".sg-set", "data-at") === "front" && /No pain felt she/.test(await page.textContent("#sh-msg")), "the figures move to the guide's answer, with the words that show it");
    await to("play.stage.ws"); await page.click('[data-act="sgPick"][data-v="gone"]'); await page.waitForTimeout(1200); ok(/You could argue that/.test(await page.textContent("#sh-msg")), "another answer that can be argued is allowed"); await to("play.stage.all"); ok(await page.locator(".sg-all li").count() === 15, "all fifteen in three groups");
    await to("themes"); await page.focus('[data-act="themeHead"] >> nth=2'); await page.keyboard.press("Enter"); await page.waitForTimeout(150); ok(await page.evaluate(() => document.activeElement.dataset.act === "themeHead" && document.activeElement.getAttribute("aria-pressed") === "true"), "a redraw leaves the keyboard on the button that was pressed");
    await page.focus('#main [data-go^="poem."]'); await page.keyboard.press("Enter"); await page.waitForTimeout(250); ok(await page.evaluate(() => document.activeElement !== document.body), "and a new page starts at its heading");
    await page.click('.show-bar [data-v="3"], [data-act="setShow"][data-v="3"] >> nth=0'); await to("pairs"); await page.fill("#odp textarea", "Love is what a person refuses to do."); await page.click('[data-act="oddShow"]'); ok(/One way to argue it/.test(await page.textContent("#odp")), "an unlikely pair, with one way to argue it"); await page.waitForTimeout(700);
    await page.reload(); await page.waitForTimeout(400); ok(/refuses/.test(await page.inputValue("#odp textarea")), "the argument is kept"); await to("play.heart.nt-m5"); ok(await page.locator(".ht-k li").count() === 1, "and so is the line");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "the poems to know best, writing gathered in the notebook, and a hard word explained"() {
    const { ctx, page, errors } = await fresh(); const to = async h => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(250); };
    await to("drills.few"); const thr = c => page.locator(".few-ring>svg path" + c).count();
    await page.click('[data-act="fewTap"][data-p="nt"]'); ok(await thr("") === 15 - await page.locator('.few-t li:has-text("No partner yet")').count(), "every poem that has a partner has a line to it");
    await page.click('[data-act="fewShow"]'); ok(await page.locator(".few-n.on").count() === 4 && await thr(".r") === 15 && /All fifteen/.test(await page.textContent("#few-msg")), "four poems give all fifteen a strong partner");
    const one = await page.$$eval(".few-n.on", L => L.map(x => x.dataset.p).join()); ok(one.includes("nt"), "and the pupil's own choice is kept if it can be");
    await page.click('[data-act="fewShow"]'); ok(await page.$$eval(".few-n.on", L => L.map(x => x.dataset.p).join()) !== one, "another four is different"); await page.reload(); await page.waitForTimeout(400); ok(await page.locator(".few-n.on").count() === 4, "the choice is kept");
    await to("play.stage"); await to("write"); await page.fill('[data-store="plan.thesis"]', "Both speakers grieve in silence."); await page.waitForTimeout(400); await to("play.beat.wwtp");
    await to("poem.fol.context"); await page.evaluate(() => { const t = document.querySelector('[data-store="notes.fol.ao2"]'); t.value = "The verb makes him a ship."; t.dispatchEvent(new Event("input", { bubbles: true })); }); await page.waitForTimeout(400);
    await to("book"); const gt = await page.textContent("#gt"); ok(/2 pieces/.test(gt) && /grieve in silence/.test(gt) && /makes him a ship/.test(gt), "both sentences are in the notebook"); await page.click('.gt-g:has-text("Follower") [data-go="poem.fol"]'); await page.waitForTimeout(300); ok(/#poem\.fol/.test(page.url()), "and Open goes back to the poem");
    await to("themes"); const w = page.locator(".whp:visible").first(), name = await w.textContent(); await w.click(); ok((await page.textContent(".whp-pop")).toLowerCase().includes(name.toLowerCase()), "a dotted word says what it means"); await page.click(".whp-pop .btn");
    await page.keyboard.press("Escape"); ok(!(await page.$(".whp-pop")), "Escape closes it"); ok(await page.evaluate(() => JSON.parse(localStorage.getItem("cp-u-words")).length) === 1, "and the word is kept"); ok(!(await page.$(".poem .whp, blockquote .whp, h2 .whp")), "poems, quotations and headings are left alone");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "a Play game plays through"() {
    const { ctx, page, errors } = await fresh();
    await page.evaluate(() => { location.hash = "play.mm"; }); await page.waitForTimeout(200);
    for (let i = 0; i < 8; i++) {
      await page.click('.d-opt[data-act="shMmPick"]');
      ok(!(await page.$('[data-act="shMmNext"]')), "a partner needs a reason"); await page.click('[data-act="shMmWhy"]');
      await page.click('[data-act="shMmNext"]');
    }
    ok(await page.$$eval(".d-win .d-st", s => s.length) === 8, "a result with eight star slots appears");
    ok(/of 8/.test(await page.textContent("#main")), "the score shows");
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "no sideways scroll");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
    await ctx.close();
  },
  async "Classroom board controls"() {
    for (const w of [1280, 390]) {
      const { ctx, page, errors } = await fresh(w);
      await page.evaluate(() => { location.hash = "classroom"; }); await page.waitForTimeout(200);
      ok((await page.$$eval(".cls-top > .row button", b => b.map(x => x.textContent.trim()))).join(",") === "Board mode,Full screen,Copy text,Print", `${w}px: the four board controls, in order`);
      await page.click('.cls-top [data-act="boardMode"]');
      ok(await page.evaluate(() => document.documentElement.dataset.board !== undefined && getComputedStyle(document.querySelector(".bar")).display === "none"), `${w}px: Board mode hides the bar`);
      await page.click(".board-exit");
      ok(await page.evaluate(() => document.documentElement.dataset.board === undefined), `${w}px: Leave board mode leaves it`);
      ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
      await ctx.close();
    }
  },
  async "How to use opens over the page"() {
    for (const w of [1280, 390]) {
      const { ctx, page, errors } = await fresh(w);
      await page.evaluate(() => { location.hash = "poems"; }); await page.waitForTimeout(200);
      await page.keyboard.press("?");
      ok(await until(page, () => document.querySelector("#hdlg").open), `${w}px: ? opens How to use as a dialog`);
      ok(await page.evaluate(() => location.hash === "#poems" && !!document.querySelector("#v-poems")), `${w}px: the page underneath stays put`);
      ok(await page.$$eval("#hdlg details.hp-g", d => d.length >= 5 && d[0].open), `${w}px: the groups show, the first one open`);
      await page.fill("#hp-q", "overlay");
      ok(await page.$$eval("#hdlg .hp-g:not(.hp-sec)", d => d.filter(x => !x.hidden).length >= 1 && d.some(x => x.hidden)), `${w}px: searching narrows the guide`);
      await page.keyboard.press("Escape"); await page.keyboard.press("Escape");
      ok(await until(page, () => !document.querySelector("#hdlg").open), `${w}px: Escape closes it (the first press clears the search box)`);
      await page.evaluate(() => { location.hash = "help"; });
      ok(await until(page, () => document.querySelector("#hdlg").open && location.hash === "#poems"), `${w}px: an old #help link opens the guide over the same page`);
      const to = await page.getAttribute("#hdlg details[open] .hp-go", "data-go");
      await page.click("#hdlg details[open] .hp-go");
      ok(await until(page, t => !document.querySelector("#hdlg").open && location.hash === "#" + t, to), `${w}px: an Open link closes the guide and goes there`);
      ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${w}px: no sideways scroll`);
      ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
      await ctx.close();
    }
  },
  async "the fifteen poems on the title page"() {
    for (const w of [1280, 390]) {
      const { ctx, page, errors } = await fresh(w);
      await page.evaluate(() => { location.hash = "home"; }); await page.waitForTimeout(200);
      ok(await page.$$eval(".f15 .f15-p", b => b.length === 15 && b.every(x => x.getAttribute("aria-label"))), `${w}px: fifteen emblems, each named`);
      ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${w}px: no sideways scroll`);
      const to = await page.locator(".f15 .f15-p").nth(6).getAttribute("data-go");
      await page.locator(".f15 .f15-p").nth(6).click();
      ok(await until(page, t => location.hash === "#" + t, to), `${w}px: an emblem opens its poem`);
      ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : ""));
      await ctx.close();
    }
  },
  async "always in reach: Menu, Search and Top"() {
    const { ctx, page, errors } = await fresh(390);
    await page.evaluate(() => { location.hash = "quotes"; }); await page.waitForTimeout(300);
    ok(await page.evaluate(() => document.getElementById("reach").hidden), "the strip is hidden while the header is in view");
    await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" }));
    ok(await until(page, () => !document.getElementById("reach").hidden), "scrolled down: Menu, Search and Top are in reach");
    await page.click('[data-reach="menu"]');
    ok(await until(page, () => scrollY === 0 && !document.getElementById("menu").hidden), "Menu opens the real menu");
    await page.keyboard.press("Escape");
    ok(await until(page, () => Math.abs(scrollY - 1500) < 4), "closed without choosing: back to the same place");
    await page.click('[data-reach="search"]');
    ok(await until(page, () => document.getElementById("sdlg").open), "Search opens");
    await page.keyboard.press("Escape");
    await page.click('[data-reach="top"]');
    ok(await until(page, () => scrollY === 0 && document.getElementById("reach").hidden), "Top goes to the top");
    ok(await page.evaluate(() => document.querySelectorAll("#main .nextstep").length === 1), "the page ends with one Next step");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : "")); await ctx.close();
    { const { ctx, page, errors } = await fresh(1280);
      await page.evaluate(() => { location.hash = "quotes"; }); await page.waitForTimeout(300);
      await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" })); await page.waitForTimeout(200);
      ok(await page.evaluate(() => { const r = document.getElementById("tabs").getBoundingClientRect(); return r.top >= 0 && r.bottom < 80; }), "1280px: the tabs stay in view");
      ok(!errors.length, "no errors"); await ctx.close(); }
  },
};

let names = Object.keys(JOURNEYS);
if (process.env.JOURNEY) names = names.filter(n => n.includes(process.env.JOURNEY));
if (process.env.JOURNEY_SHARD) { const [i, n] = process.env.JOURNEY_SHARD.split("/").map(Number); names = names.filter((_, k) => k % n === i - 1); }
for (const n of names) { console.log(n); try { await JOURNEYS[n](); } catch (e) { failures++; console.log("  ✗ threw: " + e.message.split("\n")[0]); } }
await browser.close();
console.log(failures ? `\n${failures} failure${failures === 1 ? "" : "s"}` : `\n${names.length} journeys passed`);
process.exit(failures ? 1 : 0);
