// Art screenshots: renders the fifteen poem emblems, the title page, the doors and the Play shelf, and reports which look different.
// Run: npm run shots                 compare the working build with dist/commonplace.html as committed at HEAD
//                                    (read with git show; both versions are rendered now, in the same browser)
//      node tools/shots.mjs --ref <rev> [--out <dir>]   compare with another revision; images go to <dir>
//      node tools/shots.mjs --file <page.html>          compare with any built page instead of a revision
// Two modes per piece: "still" (reduced motion, nothing moves) and "frame" (animations paused at 1.5 s).
// Changed pieces get <id>-<mode>-before|after|diff.png in the output folder (default: temp folder, commonplace-shots).
// A piece counts as changed when over 0.1% of its pixels differ, its size differs, or it is missing;
// fewer differing pixels are only noted ("tiny"). Exit codes: 0 no change, 1 changed, 2 error.
// Needs Playwright + Chromium; set CHROMIUM=/opt/pw-browsers/chromium if needed.
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { decodePNG, diffPNG } from "./png.mjs";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = require("/opt/node22/lib/node_modules/playwright"); } }

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const MODES = ["still", "frame"];
const THRESHOLD = 0.001;   // share of pixels that must differ (by more than 24 on any channel)
const POEM_IDS = ["wwtp", "lp", "porph", "s29", "nt", "lfy", "fb", "wa", "er", "fol", "mad", "bywm", "ws", "ss", "cmg"];
const PIECES = [["title", "home", "#main .tp"], ["doors", "home", "#main .doors"], ["play", "play", "#main"]]
  .concat(POEM_IDS.map(id => ["emblem-" + id, "poem." + id, "#main .ph-emb"]));
const args = process.argv.slice(2);
const T0 = Date.now();
let tmp = null, browser = null;

const val = n => {
  const i = args.indexOf(n); if (i < 0) return null;
  const v = args[i + 1]; if (!v || v.startsWith("--")) throw new Error(`${n} needs a value`);
  return v;
};
const raf2 = p => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));

// Writes the page and returns its address.
function prepare(html, label) {
  if (!html.includes("boot();")) throw new Error(`${label} does not look like a built commonplace.html`);
  tmp ??= mkdtempSync(join(tmpdir(), "commonplace-shots-src-"));
  const file = join(tmp, "page-" + readdirSync(tmp).length + ".html");   // one file per page
  writeFileSync(file, "<!doctype html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");
  return pathToFileURL(file).href;
}

// Renders every piece in one mode: Map of piece id to PNG bytes, or null when the piece is missing.
async function render(url, mode) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, colorScheme: "light", reducedMotion: mode === "still" ? "reduce" : "no-preference" });
  ctx.setDefaultTimeout(5000);
  await ctx.addInitScript(() => { try { localStorage.setItem("cp-set", JSON.stringify({ chosen: true, begun: "2026-10-22" })); } catch {} });
  const page = await ctx.newPage();
  await page.route("**/fonts.googleapis.com/**", r => r.abort());
  await page.route("**/fonts.gstatic.com/**", r => r.abort());
  await page.goto(url + "#home");
  const shots = new Map();
  for (const [id, route, sel] of PIECES) {
    try {
      await page.evaluate(r => { location.hash = r; }, route);
      await page.waitForFunction(([r, s]) => location.hash === "#" + r && document.querySelector(s), [route, sel]);
      const el = page.locator(sel).first();
      await el.scrollIntoViewIfNeeded(); await raf2(page);
      if (mode === "frame") await el.evaluate(e => e.getAnimations({ subtree: true }).forEach(a => { a.pause(); a.currentTime = 1500; }));
      await raf2(page);
      shots.set(id, await el.screenshot({ animations: mode === "frame" ? "allow" : "disabled", caret: "hide" }));
    } catch (e) {
      if (e.name !== "TimeoutError") throw e;
      shots.set(id, null);
    }
  }
  await ctx.close();
  return shots;
}
async function renderAll(url) { const r = {}; for (const m of MODES) r[m] = await render(url, m); return r; }

async function main() {
  const REF = val("--ref"), FILE = val("--file"), OUT = val("--out") || join(tmpdir(), "commonplace-shots");
  const current = readFileSync(join(ROOT, "dist", "commonplace.html"), "utf8");
  let old, from;
  if (FILE) { old = readFileSync(FILE, "utf8"); from = FILE; }
  else {
    const rev = REF || "HEAD";
    try { old = execFileSync("git", ["show", rev + ":dist/commonplace.html"], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] }).toString("utf8"); }
    catch (e) { throw new Error(`cannot read dist/commonplace.html at ${rev}: ${String(e.stderr || e.message).trim()}`); }
    from = rev;
  }
  const urlOld = prepare(old, from), urlNew = prepare(current, "dist/commonplace.html");   // fail early, before any rendering
  browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
  const before = await renderAll(urlOld), after = await renderAll(urlNew);
  mkdirSync(OUT, { recursive: true });
  for (const f of readdirSync(OUT)) if (/-(before|after|diff)\.png$/.test(f)) rmSync(join(OUT, f));
  const ids = [...new Set(MODES.flatMap(m => [...before[m].keys(), ...after[m].keys()]))];
  const changed = [], tiny = [];
  for (const id of ids) {
    const why = []; let small = 0;
    for (const m of MODES) {
      const a = before[m].get(id), b = after[m].get(id);
      if (a === undefined || b === undefined) { why.push(`${m} ${a === undefined ? "new" : "removed"}`); continue; }
      if (a === null || b === null) { why.push(`${m} missing${a === null && b === null ? "" : a === null ? " in the old page" : ""}`); continue; }
      const A = decodePNG(a), B = decodePNG(b), d = diffPNG(A, B);
      if (d.sizeChanged) why.push(`${m} size ${A.w}×${A.h} → ${B.w}×${B.h}`);
      else if (d.ratio > THRESHOLD) why.push(`${m} ${(d.ratio * 100).toFixed(1)}%`);
      else { small += d.n; continue; }
      writeFileSync(join(OUT, `${id}-${m}-before.png`), a); writeFileSync(join(OUT, `${id}-${m}-after.png`), b);
      if (d.img) writeFileSync(join(OUT, `${id}-${m}-diff.png`), d.img);
    }
    if (why.length) changed.push(why.every(w => /missing/.test(w)) ? `${id} missing` + (why.some(w => /old page/.test(w)) ? " in the old page" : "") : `${id} (${why.join(", ")})`);
    else if (small) tiny.push(`${id} tiny (${small} px)`);
  }
  console.log(`Comparing the working build with ${from} (rendered now)`);
  console.log(`Illustrations: ${ids.length} compared, ${changed.length} changed` + (changed.length ? ": " + changed.join(", ") : "") + ` (${((Date.now() - T0) / 1000).toFixed(1)} s)`);
  if (tiny.length) console.log(`Note: ${tiny.join(", ")} (under the 0.1% threshold, not counted)`);
  if (changed.length) console.log(`Images: ${OUT}`);
  return changed.length ? 1 : 0;
}

try { process.exitCode = await main(); }
catch (e) { console.error("shots: " + (e && e.message ? e.message.split("\n")[0] : e)); process.exitCode = 2; }
finally {
  if (browser) await browser.close().catch(() => {});
  if (tmp) rmSync(tmp, { recursive: true, force: true });
}
