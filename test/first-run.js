/* ===========================================================================
 * first-run.js — what a brand-new install actually meets
 * ---------------------------------------------------------------------------
 * The invariant: onboarding is skipped only for someone who has really used
 * the app. "Really used" means a ticked check or a written field — a VALUE —
 * never the mere presence of a key.
 *
 * Why this needs a gate. Every week blob is pre-seeded with one `false` entry
 * per scheduled occurrence, so a fresh install opens with roughly eighty check
 * ids already in it. `hasLoggedData()` used to ask `Object.keys(checks).length`,
 * which is true for everybody from the first paint, so `maybeShowOnboarding()`
 * took the "established user, don't interrupt them" branch and wrote
 * `onboarded: true` before the modal had ever been seen. The cost was invisible
 * and total: nobody could ever name themselves, choose a path, load the sample
 * data or start blank, and every new install was somebody else's starter plan
 * under the name "Player One".
 *
 * It is the same shape as the weekly-score bug in test/week-denominator.js —
 * a key is there because the app wrote it, not because the user did — which is
 * why both files exist rather than one comment somewhere.
 *
 * `hasLoggedData` is defined in app.js, which needs a DOM, so rather than load
 * it this file pins the PREDICATE itself against the real pre-seeded shape and
 * asserts the shipped source still uses it.
 * ======================================================================== */
const assert = require("assert/strict");
const fs = require("fs");
const path = require("path");

const APP = fs.readFileSync(path.join(__dirname, "..", "public", "app.js"), "utf8");

// The predicate, lifted verbatim in behaviour from app.js's hasLoggedData().
function hasLoggedData(weeks) {
  return Object.keys(weeks || {}).some((k) => {
    const w = weeks[k];
    if (!w) return false;
    const ticked = Object.values(w.checks || {}).some(Boolean);
    const written = Object.values(w.fields || {}).some((v) => String(v == null ? "" : v).trim() !== "");
    return ticked || written;
  });
}

/* --- 1. the real first-run shape: many keys, no values -------------------- */
{
  // 80 pre-seeded occurrence ids, every one false — measured from a wiped
  // sandbox database on a Thursday, which is what the app itself writes.
  const checks = {};
  for (let i = 0; i < 80; i++) checks[`quest-discipline-q-seed${i}-d${i % 7}`] = false;
  const weeks = { "2026-11-08": { checks, fields: {} } };

  assert.equal(Object.keys(checks).length, 80, "the fixture must have the keys that caused this");
  assert.equal(hasLoggedData(weeks), false,
    "eighty untouched checkboxes are not a history — this is the whole file");
}

/* --- 2. one real tick is a history ---------------------------------------- */
{
  const weeks = { "2026-11-08": { checks: { "quest-discipline-q-a-d4": true }, fields: {} } };
  assert.equal(hasLoggedData(weeks), true, "a single ticked box means the app is in use");
}

/* --- 3. a written field counts too ---------------------------------------- */
{
  assert.equal(hasLoggedData({ w: { checks: {}, fields: { wins: "Held the mornings." } } }), true);
  assert.equal(hasLoggedData({ w: { checks: {}, fields: { "hours-study-0": 2.5 } } }), true,
    "numbers are values; a logged 2.5 hours is data");
}

/* --- 4. empty and whitespace-only fields are not data ---------------------- */
{
  assert.equal(hasLoggedData({ w: { checks: {}, fields: { wins: "", misses: "   ", notes: null } } }), false,
    "a field the app created but nobody filled is not a history, for the same " +
    "reason an untouched checkbox is not");
}

/* --- 5. empty / malformed input ------------------------------------------- */
{
  assert.equal(hasLoggedData({}), false);
  assert.equal(hasLoggedData(null), false);
  assert.equal(hasLoggedData({ w: null }), false);
  assert.equal(hasLoggedData({ w: {} }), false);
}

/* --- 6. the shipped source still asks about values ------------------------- */
{
  const fn = APP.slice(APP.indexOf("function hasLoggedData()"), APP.indexOf("function isCustomized()"));
  assert.ok(fn.length > 50, "hasLoggedData() is gone or moved — nothing left to check");
  assert.ok(/Object\.values\(w\.checks \|\| \{\}\)\.some\(Boolean\)/.test(fn),
    "hasLoggedData() must test check VALUES, not Object.keys(...).length — the " +
    "key count is true on every fresh install and silently retires onboarding");
  assert.ok(!/Object\.keys\(w\.checks[^)]*\)\.length/.test(fn),
    "the key-count test must not come back");

  // And the gate it feeds must still be the thing that decides.
  const gate = APP.slice(APP.indexOf("function maybeShowOnboarding()"), APP.indexOf("function finishOnboarding()"));
  assert.ok(/hasLoggedData\(\) \|\| isCustomized\(\)/.test(gate),
    "maybeShowOnboarding() must still consult hasLoggedData()");
  assert.ok(/openModal\("onboardModal"\)/.test(gate),
    "maybeShowOnboarding() must still be able to open the modal");
}

/* --- 7. the modal it guards still carries the things it is for ------------- */
{
  const HTML = fs.readFileSync(path.join(__dirname, "..", "public", "index.html"), "utf8");
  const modal = HTML.slice(HTML.indexOf('id="onboardModal"'), HTML.indexOf('id="editSectionModal"'));
  assert.ok(modal.indexOf('id="onboardCallsign"') >= 0,
    "the name field is the reason this bug mattered — it must still be in the modal");
  assert.ok(modal.indexOf('id="onboardPaths"') >= 0, "the path chooser must still be there");
  assert.ok(modal.indexOf('id="onboardSkip"') >= 0, "Start blank must still be reachable");
}

console.log("First run: OK — eighty untouched checkboxes are not a history, so a new install still gets to name itself");
