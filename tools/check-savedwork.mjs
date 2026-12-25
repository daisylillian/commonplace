// Saved work checks: export, import, merge, refusals, undo, reserved keys. Run: npm run check:savedwork
// (builds dist/commonplace.html first). Needs Playwright + Chromium (PLAYWRIGHT_BROWSERS_PATH, or CHROMIUM=/path/to/chrome).
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = require("/opt/node22/lib/node_modules/playwright"); } }
let html = readFileSync(new URL("../dist/commonplace.html", import.meta.url), "utf8");
const TAIL = "\nboot();\n})();";
if (!html.includes(TAIL)) throw new Error("dist/commonplace.html: cannot find the end of the page script");
html = html.replace(TAIL, "\nwindow.__sw={swAllowed,swRule,swParse,SW_VER};" + TAIL);
const dir = mkdtempSync(join(tmpdir(), "commonplace-sw-"));
const FILE = join(dir, "test.html");
writeFileSync(FILE, "<!doctype html><html lang=en-GB><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");
const URL_ = "file://" + FILE;
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
let failures = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { failures++; console.log("  ✗ " + m); } };
const J = JSON.stringify;
const ALL_ERRORS = [];
async function fresh(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  if (opts.init) await ctx.addInitScript(opts.init);
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/fonts|ERR_FAILED|net::|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.route("**/fonts.googleapis.com/**", r => r.abort());
  await page.goto(URL_); await page.waitForTimeout(400);
  return { ctx, page, errors };
}
const done = async ({ ctx, errors }, label) => { ok(!errors.length, "no console errors in " + label + (errors.length ? ": " + errors.join("; ") : "")); ALL_ERRORS.push(...errors); await ctx.close(); };
const seed = async (page, S) => { await page.evaluate(S => { for (const [k, v] of Object.entries(S)) localStorage.setItem(k, v); }, S); await page.reload(); await page.waitForTimeout(400); };
const snap = page => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^cp[3-9]?-/.test(k) && !/^cp-(sw-|ver$)/.test(k)) o[k] = localStorage.getItem(k); } return o; });
const get = async (page, k) => J_(await page.evaluate(k => localStorage.getItem(k), k));
const J_ = s => s == null ? undefined : JSON.parse(s);
const openSW = async page => { await page.click(".bp-sw [data-sw-open]"); await page.waitForSelector("#dlg-sw[open]"); };
const pasteImport = async (page, text) => { await page.click("#dlg-sw .sw-paste summary"); await page.fill("#sw-in", text); await page.click('[data-sw="check"]'); };
const msg = page => page.textContent("#sw-m-in");
const apply = async page => { await Promise.all([page.waitForEvent("load"), page.click('[data-sw="apply"]')]); await page.waitForTimeout(900); };
const doc = (data, over = {}) => J({ app: "commonplace", kind: "my-work", format: 1, ver: 1, exportedAt: new Date().toISOString(), from: "https://example.claudeusercontent.com", data, ...over });
const str = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "string" ? v : J(v)]));

// This device (after the page has added its own defaults) and the file to bring in
const KA = { id: "wwtp|Alas", p: "wwtp", q: "Alas", l: "3", t: 1 }, KB = { id: "lp|Burn", p: "lp", q: "Burn", l: "", t: 2 }, KC = { id: "fb|Cold", p: "fb", q: "Cold", l: "9", t: 3 };
const rec = (n, b = 1) => ({ b, d: 100 + n, w: 0, n });
const DEV = str({
  "cp-u-saved": [KA, KB], "cp-u-words": [{ w: "Alas", m: "a cry of grief", h: "" }], "cp-u-eggs": ["s.wwtp"],
  "cp-u-studied": { wwtp: true, lp: false }, "cp-u-rc": { a: rec(2), c: rec(5) },
  "cp-u-notes": { wwtp: { a: "mine", only: "here" } }, "cp-u-self": { "271.x": 2 }, "cp-set": { size: "s", year: "11" }
});
const FIL = str({
  "cp-u-saved": [KB, KC], "cp-u-words": [{ w: "ALAS", m: "other", h: "x" }, { w: "Beta", m: "second", h: "" }], "cp-u-eggs": ["s.wwtp", "s.lp"],
  "cp-u-studied": { wwtp: false, lp: true, fb: true }, "cp-u-rc": { a: rec(7), c: rec(2), e: rec(1) },
  "cp-u-notes": { wwtp: { a: "theirs", new: "file only" }, lp: { z: "extra" } }, "cp-u-self": { "271.x": 3, "271.y": 1 }, "cp-set": { size: "l", year: "10", theme: "dark" }
});

console.log("1. Export: shape, allowed keys, reserved keys");
{ const t = await fresh();
  await seed(t.page, { ...DEV, "cp10-x": "1", "cp2-x": "1", "cp-sw-undo": "{}", "cp-sw-return": "{}", "cp-sw-other": "1", "lf-mine": "[]", "cp4-extra": "kept" });
  await openSW(t.page);
  ok(await t.page.isVisible(".bp-sw [data-sw-open]") && /my work/i.test(await t.page.textContent(".bp-sw [data-sw-open]")), "Save or move my work is on the ex libris (and in Settings)");
  const [dl] = await Promise.all([t.page.waitForEvent("download"), t.page.click('[data-sw="save"]')]);
  ok(/^commonplace-my-work-\d{4}-\d\d-\d\d\.json$/.test(dl.suggestedFilename()), "file name " + dl.suggestedFilename());
  const d = JSON.parse(readFileSync(await dl.path(), "utf8")), ks = Object.keys(d.data);
  ok(d.app === "commonplace" && d.kind === "my-work" && d.format === 1 && d.ver === 1 && d.count === ks.length && typeof d.exportedAt === "string" && d.from === "file" && /Commonplace/.test(d.note) && !/Hereafter|Macbeth/i.test(readFileSync(await dl.path(), "utf8")), "document shape and naming");
  ok(ks.every(k => /^cp[3-9]?-./.test(k) && typeof d.data[k] === "string") && ks.join() === [...ks].sort().join(), "only allowed keys, string values, sorted");
  ok(["cp-set", "cp-u-saved", "cp-u-words", "cp-u-eggs", "cp-u-notes", "cp4-extra"].every(k => ks.includes(k)), "work and settings present");
  ok(!ks.some(k => /^cp10-|^cp2-|^cp-sw-|^lf-/.test(k)) && !ks.includes("cp-ver"), "cp-ver, cp-sw-…, cp10-, cp2- and other apps' keys never exported");
  ok(await t.page.evaluate(() => { const a = window.__sw.swAllowed; return a("cp-u-saved") && a("cp-set") && a("cp3-a") && a("cp9-z") && !a("cp10-a") && !a("cp1-a") && !a("cp2-a") && !a("cp-ver") && !a("cp-sw-undo") && !a("cp-sw-x") && !a("cp-") && !a("lf-a") && !a(5); }), "swAllowed accepts cp-, cp3-…cp9- and refuses the rest");
  await done(t, "export"); }

console.log("2. Import into an empty browser");
{ const t = await fresh(); await t.page.evaluate(() => { location.hash = "#home"; });
  await openSW(t.page); await pasteImport(t.page, doc(FIL));
  ok(await t.page.isVisible("#sw-h-prev"), "preview shown");
  const prev = await t.page.textContent(".sw-prev"); ok(/Kept lines and words/.test(prev) && /Notes and drafts/.test(prev) && /Progress and review/.test(prev) && /Secrets/.test(prev) && /Settings/.test(prev), "categories listed");
  await apply(t.page);
  const s = await snap(t.page);
  ok(J(J_(s["cp-u-saved"]).map(x => x.id)) === J([KB.id, KC.id]) && J_(s["cp-u-words"]).length === 2 && J_(s["cp-u-eggs"]).length === 2, "saved, words and eggs came in");
  ok(J(J_(s["cp-u-studied"])) === FIL["cp-u-studied"] && J(J_(s["cp-u-rc"])) === FIL["cp-u-rc"] && J(J_(s["cp-u-notes"])) === FIL["cp-u-notes"], "studied, review records and notes came in unchanged");
  const set = J_(s["cp-set"]); ok(set.size === "l" && set.theme === "dark" && set.year === "10", "settings came in (this device held only defaults)");
  ok(await t.page.evaluate(() => document.documentElement.dataset.size) === "l", "text size applied after the reload");
  await t.page.waitForFunction(() => /Your work is in/.test(document.querySelector("#toast").textContent), null, { timeout: 4000 }).then(() => ok(true, "return message shown with toast()"), () => ok(false, "return message shown with toast()"));
  ok(!(await t.page.evaluate(() => localStorage.getItem("cp-sw-return"))) && !!(await t.page.evaluate(() => localStorage.getItem("cp-sw-undo"))), "return key cleared, undo copy kept");
  await openSW(t.page); await pasteImport(t.page, doc(FIL));
  ok(/Nothing new/.test(await t.page.textContent("#sw-sum")) && await t.page.isDisabled('[data-sw="apply"]'), "the same file again: nothing new");
  await done(t, "empty import"); }

console.log("3. Merge: each kind, keeping this device's on a clash, then undo");
{ const t = await fresh(); await seed(t.page, DEV);
  const before = await snap(t.page);
  await openSW(t.page); await pasteImport(t.page, doc(FIL));
  ok(await t.page.$$eval("input[data-swr]", r => r.length) >= 6, "choice radios shown for the notes and settings clashes");
  await apply(t.page);
  const s = await snap(t.page), n = J_(s["cp-u-notes"]), set = J_(s["cp-set"]);
  ok(J(J_(s["cp-u-saved"]).map(x => x.id)) === J([KA.id, KB.id, KC.id]), "saved: de-duplicated by id, this device first");
  ok(J_(s["cp-u-words"]).length === 2 && J_(s["cp-u-words"])[0].m === "a cry of grief" && J_(s["cp-u-words"])[1].w === "Beta", "words: de-duplicated by lower-case word (ALAS = Alas)");
  ok(J(J_(s["cp-u-eggs"]).sort()) === J(["s.lp", "s.wwtp"]), "eggs: a set");
  const st = J_(s["cp-u-studied"]); ok(st.wwtp === true && st.lp === true && st.fb === true, "studied: true wins");
  const rc = J_(s["cp-u-rc"]); ok(rc.a.n === 7 && rc.c.n === 5 && rc.e.n === 1, "review records: the larger n wins for each");
  ok(n.wwtp.a === "mine" && n.wwtp.only === "here" && n.wwtp.new === "file only" && n.lp.z === "extra", "notes: joined, a clash keeps this device's");
  ok(J_(s["cp-u-self"])["271.x"] === 2 && J_(s["cp-u-self"])["271.y"] === 1, "other nested objects join the same way");
  ok(set.size === "s" && set.year === "11" && set.theme === "dark", "settings: clash keeps this device's, a default is replaced by the file's");
  // undo restores exactly
  await openSW(t.page); await t.page.click('[data-sw="undo"]');
  ok(/Press again/.test(await t.page.textContent("#sw-m-undo")), "undo asks first");
  await Promise.all([t.page.waitForEvent("load"), t.page.click('[data-sw="undo"]')]); await t.page.waitForTimeout(700);
  const after = await snap(t.page);
  const diff = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(k => before[k] !== after[k] && k !== "cp-u-sbs");   // the page itself adds sbs.chk when a view draws, not the import
  ok(!diff.length, "undo restores every key exactly" + diff.map(k => "\n      " + k + ": " + before[k] + " -> " + after[k]).join(""));
  ok(!(await t.page.evaluate(() => localStorage.getItem("cp-sw-undo"))), "safety copy removed after undo");
  await done(t, "merge keep"); }

console.log("4. Merge: the pupil chooses the file's, per category");
{ const t = await fresh(); await seed(t.page, DEV);
  await openSW(t.page); await pasteImport(t.page, doc(FIL));
  await t.page.check('input[data-swr="settings"][value="file"]');
  await apply(t.page);
  let s = await snap(t.page), n = J_(s["cp-u-notes"]), set = J_(s["cp-set"]);
  ok(set.size === "l" && set.year === "10" && n.wwtp.a === "mine", "the file's for Settings only: settings replaced, notes kept");
  await t.page.evaluate(() => { for (const k of Object.keys(localStorage)) localStorage.removeItem(k); }); await seed(t.page, DEV);
  await openSW(t.page); await pasteImport(t.page, doc(FIL));
  await t.page.click('[data-sw="allfile"]');
  ok(/will change/.test(await t.page.textContent("#sw-sum")), "summary updates: " + (await t.page.textContent("#sw-sum")).slice(0, 50));
  await apply(t.page);
  s = await snap(t.page); n = J_(s["cp-u-notes"]); set = J_(s["cp-set"]);
  ok(n.wwtp.a === "theirs" && n.wwtp.only === "here" && n.wwtp.new === "file only" && set.size === "l" && J_(s["cp-u-self"])["271.x"] === 3, "the file's for everything: clashing leaves replaced, the rest joined");
  ok(J_(s["cp-u-rc"]).a.n === 7 && J_(s["cp-u-studied"]).wwtp === true, "rules for review records and studied do not depend on the choice");
  await done(t, "merge file"); }

console.log("5. Malformed values, wrong app, newer version, junk");
{ const t = await fresh(); await seed(t.page, { "cp-u-eggs": J(["s.nt"]) });
  const BAD = { "cp-u-saved": J([{ id: 1, p: "x" }]), "cp-u-words": "not json", "cp-u-studied": J({ a: "yes" }), "cp-u-rc": J({ a: { b: 1, d: 1, w: 1, n: "x" } }),
    "cp-u-notes": J(["x"]), "cp-u-plan": J({ a: { b: { c: { d: { e: { f: { g: { h: { i: { j: 1 } } } } } } } } } }), "cp-set": J({ size: { a: 1 } }), "cp-u-eggs": J(["s.lp", 5]),
    "cp10-a": "1", "cp-ver": "9", "cp-sw-undo": "{}", "lf-mine": "[]" };
  await openSW(t.page); await pasteImport(t.page, doc({ ...BAD, "cp-u-meth": J({ wwtp: { u: 2 } }) }));
  const prev = await t.page.textContent(".sw-prev");
  ok(/12 items in the file were left out/.test(prev), "malformed and disallowed values reported as left out: " + (prev.match(/\d+ items in the file were left out/) || ["none"])[0]);
  await apply(t.page);
  const s = await snap(t.page);
  ok(J(J_(s["cp-u-eggs"])) === J(["s.nt"]) && J(J_(s["cp-u-saved"])) === "[]" && J(J_(s["cp-u-studied"])) === "{}" && !("cp10-a" in s) && J_(s["cp-u-meth"]).wwtp.u === 2, "only the well-formed value was written");
  ok((await t.page.evaluate(() => localStorage.getItem("cp-ver"))) === "1", "cp-ver untouched");
  ok(await t.page.evaluate(() => { const r = window.__sw.swParse(JSON.stringify({ app: "commonplace", format: 1, data: { "__proto__": "x", "cp-u-notes": '{"__proto__":{"a":"b"}}' } })); return r.err === "nothing" && ({}).a === undefined; }), "__proto__ is refused");
  for (const [label, text, re] of [
    ["wrong app", doc({ "lf-seen": "[1]" }, { app: "hereafter" }), /another app.*hereafter.*not Commonplace/],
    ["newer version", doc({ "cp-u-eggs": "[]" }, { ver: 2 }), /newer version of Commonplace/],
    ["newer format", doc({ "cp-u-eggs": "[]" }, { format: 2 }), /newer version of Commonplace/],
    ["junk text", "hello, this is not saved work", /doesn’t look like saved work from Commonplace/],
    ["a list", "[1,2,3]", /doesn’t look like saved work/],
    ["no saved work", doc({ "cp-sw-undo": "{}" }), /no saved work from Commonplace/],
    ["empty", "   ", /nothing to check/]]) {
    await openSW(t.page); await t.page.click("#dlg-sw .sw-paste summary").catch(() => {}); await t.page.fill("#sw-in", text); await t.page.click('[data-sw="check"]');
    ok(re.test(await msg(t.page)) && !(await t.page.isVisible(".sw-prev")), label + " refused: " + (await msg(t.page)).slice(0, 70));
    await t.page.keyboard.press("Escape"); }
  const after = await snap(t.page); ok(J_(after["cp-u-eggs"])[0] === "s.nt", "refused imports changed nothing");
  await done(t, "refusals"); }

console.log("6. Wording, entry points and the storage warning");
{ const t = await fresh(); await openSW(t.page);
  const txt = await t.page.textContent("#dlg-sw");
  ok(/Commonplace/.test(txt) && !/Hereafter|Macbeth|quotation bank|colour|color/i.test(txt.replace(/Colour/g, "")), "dialogue speaks of Commonplace only");
  ok((await t.page.evaluate(() => window.__sw.swParse(JSON.stringify({ app: "commonplace", format: 1, data: {} })).err)) === "nothing", "an empty file is refused");
  await t.page.keyboard.press("Escape");
  ok(await t.page.evaluate(() => document.activeElement.matches(".bp-sw [data-sw-open]")), "focus returns to the button that opened it");
  await t.page.evaluate(() => { location.hash = "#mywork"; }); await t.page.reload(); await t.page.waitForTimeout(900);
  ok(await t.page.isVisible("#dlg-sw[open]") && (await t.page.evaluate(() => location.hash)) === "#home", "#mywork opens the dialogue");
  await done(t, "dialogue");
  const b = await fresh({ init: "Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')}" });
  await b.page.waitForTimeout(300);
  ok(await b.page.isVisible("#sw-warn") && /isn’t being saved/.test(await b.page.textContent("#sw-warn")), "blocked storage shows the warning");
  await b.page.click('#sw-warn [data-sw="hide"]'); ok(!(await b.page.isVisible("#sw-warn")), "the warning can be hidden");
  await done(b, "blocked storage"); }

if (/const PLAN_EACH=true/.test(html)) { console.log("7. A plan for each poem: two devices with different poems in hand");
  const Fo = { named: "fol", partner: "er", thesis: "The son leads." }, Nt = { named: "nt", thesis: "Ponds.", essay: "A long essay.", checks: [true] };
  const names = o => Object.keys(o || {}).sort().join();
  { const t = await fresh(); await seed(t.page, str({ "cp-u-plan": Fo, "cp-u-notes": { fol: { x: "note" } } })); const before = await snap(t.page);
    await openSW(t.page); await pasteImport(t.page, doc(str({ "cp-u-plan": Nt, "cp-u-notes": { plans: { ws: { named: "ws", thesis: "Swans." } } } })));
    ok(!(await t.page.$("#sw-imp input[type=radio]")), "different poems are not a clash"); await apply(t.page);
    const p = await get(t.page, "cp-u-plan"), n = await get(t.page, "cp-u-notes");
    ok(J(p) === J(Fo), "the plan in hand is untouched, with nothing mixed in"); ok(names(n.plans) === "nt,ws" && n.plans.nt.essay === Nt.essay && n.plans.nt.checks[0] === true && n.fol.x === "note", "the file's plans arrive whole beside it");
    await openSW(t.page); await t.page.click('[data-sw="undo"]');
    await Promise.all([t.page.waitForEvent("load"), t.page.click('[data-sw="undo"]')]); await t.page.waitForTimeout(700);
    const back = await snap(t.page); ok(back["cp-u-plan"] === before["cp-u-plan"] && back["cp-u-notes"] === before["cp-u-notes"], "undo puts both back"); await done(t, "plans, different poems"); }
  { const t = await fresh(); await seed(t.page, str({ "cp-u-plan": Fo, "cp-u-notes": { plans: { nt: { named: "nt", thesis: "Mine." } } } }));
    await openSW(t.page); await pasteImport(t.page, doc(str({ "cp-u-plan": Nt, "cp-u-notes": { plans: { fol: { named: "fol", thesis: "Theirs.", focus: "fathers" } } } })));
    ok(await t.page.$("#sw-imp input[type=radio]"), "the same poem planned twice is a clash, and the pupil chooses"); await apply(t.page);
    const p = await get(t.page, "cp-u-plan"), n = await get(t.page, "cp-u-notes");
    ok(p.thesis === Fo.thesis && p.focus === "fathers", "this device's words stay and its empty box is filled from the same poem"); ok(names(n.plans) === "nt" && n.plans.nt.thesis === "Mine." && n.plans.nt.essay === Nt.essay, "and the same for the plan not in hand"); await done(t, "plans, same poems"); }
  { const t = await fresh(); await openSW(t.page); await pasteImport(t.page, doc(str({ "cp-u-plan": Nt }))); await apply(t.page);
    const p = await get(t.page, "cp-u-plan"), n = await get(t.page, "cp-u-notes"); ok(p.thesis === "Ponds." || n.plans.nt.thesis === "Ponds.", "an older file brings its one plan into an empty browser"); await done(t, "plans, older file"); } }

await browser.close();
console.log(failures ? "\n" + failures + " check(s) FAILED" : "\nAll saved-work checks passed");
process.exit(failures ? 1 : 0);
