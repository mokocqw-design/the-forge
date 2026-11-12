/* ===========================================================================
 * week-denominator.js — what the weekly completion % is a percentage OF
 * ---------------------------------------------------------------------------
 * The invariant this protects:
 *
 *   A week's score is (work done) / (work the week ASKED FOR). The denominator
 *   comes from the quest schedule, never from the ids the week blob happens to
 *   hold.
 *
 * Why it needs a gate. A check id only lands in `week.checks` when you touch
 * that checkbox. For most of this app's life the quest branch of `weekScore`
 * built its denominator by scanning `Object.keys(checks)` for `quest-` ids,
 * which means it was measuring "of the things I started, how many did I
 * finish" — a number that is 100% the instant you finish anything. One tick on
 * a Thursday, against a week that scheduled forty occurrences, scored 100 and
 * handed out the rare "Flawless Week" insignia, a week streak, and a claimable
 * season week. Every long-horizon reward in the app reads this number, so the
 * whole back half of the game was free.
 *
 * The fix is `Forge.weekQuestIds(weekKey, quests)`. These tests are deliberately
 * about the ARITHMETIC rather than about any one reward, because the rewards
 * move and the denominator must not.
 * ======================================================================== */
const assert = require("assert/strict");
const Forge = require("../public/modules.js");

const emptyDays = { Sunday: [], Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [], Saturday: [] };
// 2026-11-08 is a Sunday, so day i of this week is weekday i.
const WEEK = "2026-11-08";

function setup(quests) {
  const settings = { taskModelVersion: 3, dayTemplates: emptyDays, quests };
  return { modules: Forge.migrateModules(settings), quests };
}
function score(week, s) {
  return Forge.weekScore(week, s.modules, { quests: s.quests, weekKey: WEEK });
}

/* --- 1. one tick out of many scheduled is not a finished week -------------- */
{
  const daily = { id: "bed", title: "Make the bed", scheduleType: "weekly", repeatDays: [0, 1, 2, 3, 4, 5, 6], category: "discipline", attr: "Discipline" };
  const s = setup([daily]);
  const ids = Forge.weekQuestIds(WEEK, s.quests);
  assert.equal(ids.length, 7, "a daily ritual asks for seven occurrences in a week");

  const oneTick = { checks: { [Forge.questCheckId(daily, 4)]: true }, fields: {} };
  assert.equal(score(oneTick, s), 14, "1 of 7 is 14%, not 100% — this is the whole point of the file");

  const allSeven = { checks: {}, fields: {} };
  ids.forEach((id) => { allSeven.checks[id] = true; });
  assert.equal(score(allSeven, s), 100, "seven of seven is a finished week");
}

/* --- 2. untouched work still counts against you ---------------------------- */
{
  // Four distinct rituals, one occurrence each, only one of them ever touched.
  const quests = [0, 1, 2, 3].map((d) => ({
    id: "q" + d, title: "Task " + d, scheduleType: "weekly", repeatDays: [d],
    category: "discipline", attr: "Discipline",
  }));
  const s = setup(quests);
  assert.equal(Forge.weekQuestIds(WEEK, s.quests).length, 4);
  const week = { checks: { [Forge.questCheckId(quests[0], 0)]: true }, fields: {} };
  assert.equal(score(week, s), 25, "the three never-opened tasks are still in the denominator");
}

/* --- 3. a quest is only counted on the days it is scheduled ---------------- */
{
  const twice = { id: "mob", title: "Mobility", scheduleType: "weekly", repeatDays: [2, 6], category: "training", attr: "Body" };
  const s = setup([twice]);
  const ids = Forge.weekQuestIds(WEEK, s.quests);
  assert.deepEqual(ids.sort(), [Forge.questCheckId(twice, 2), Forge.questCheckId(twice, 6)].sort(),
    "two repeat days produce exactly two occurrence ids");
  assert.equal(score({ checks: { [Forge.questCheckId(twice, 2)]: true }, fields: {} }, s), 50);
}

/* --- 4. retired and not-yet-started quests leave the denominator ----------- */
{
  const retired = { id: "old", title: "Retired", scheduleType: "weekly", repeatDays: [0, 1, 2, 3, 4, 5, 6], category: "discipline", attr: "Discipline", retiredOn: "2026-11-11" };
  const later = { id: "new", title: "Starts Thursday", scheduleType: "weekly", repeatDays: [0, 1, 2, 3, 4, 5, 6], category: "discipline", attr: "Discipline", startsOn: "2026-11-12" };
  const s = setup([retired, later]);
  const ids = Forge.weekQuestIds(WEEK, s.quests);
  // retired: Sun..Tue active (retiredOn is exclusive) = 3; later: Thu..Sat = 3.
  assert.equal(ids.length, 6, "a week only asks for what was live on each of its days");
}

/* --- 5. a one-off counts in the week it was scheduled for ------------------ */
{
  const once = { id: "once", title: "Call the bank", scheduleType: "once", scheduledDate: "2026-11-10", category: "discipline", attr: "Discipline" };
  const s = setup([once]);
  assert.deepEqual(Forge.weekQuestIds(WEEK, s.quests), [Forge.questCheckId(once)]);
  assert.equal(Forge.weekQuestIds("2026-11-15", s.quests).length, 0, "and in no other week");
}

/* --- 6. a carried one-off ticked in a LATER week still counts there -------- *
 * A one-off's check id carries no date, so when it is completed late the tick
 * lands in whichever week blob was open. The denominator unions the schedule
 * with the quest ids already present, so that completion has a slot instead of
 * pushing the week over 100%.                                                */
{
  const once = { id: "late", title: "Call the bank", scheduleType: "once", scheduledDate: "2026-11-10", category: "discipline", attr: "Discipline" };
  const ritual = { id: "bed", title: "Make the bed", scheduleType: "weekly", repeatDays: [0], category: "discipline", attr: "Discipline" };
  const s = setup([once, ritual]);
  const nextWeek = {
    checks: { [Forge.questCheckId(once)]: true, [Forge.questCheckId(ritual, 0)]: true },
    fields: {},
  };
  const pct = Forge.weekScore(nextWeek, s.modules, { quests: s.quests, weekKey: "2026-11-15" });
  assert.equal(pct, 100, "both are done and neither is double-counted");
  assert.ok(pct <= 100, "a late completion can never push a week past 100%");
}

/* --- 7. no schedule supplied -> the old blob-derived behaviour ------------- *
 * Kept deliberately so pre-v4 weeks and any caller without a schedule still
 * return a number rather than zero. It is the shape of the original bug, which
 * is exactly why every live caller passes `quests` and `weekKey`.            */
{
  const daily = { id: "bed", title: "Make the bed", scheduleType: "weekly", repeatDays: [0, 1, 2, 3, 4, 5, 6], category: "discipline", attr: "Discipline" };
  const s = setup([daily]);
  const week = { checks: { [Forge.questCheckId(daily, 4)]: true }, fields: {} };
  assert.equal(Forge.weekScore(week, s.modules), 100, "documents the fallback; not a target to aim for");
  assert.equal(score(week, s), 14, "and the supplied-schedule path disagrees with it, as it must");
}

/* --- 8. isoPlusDays crosses months and years ------------------------------- */
{
  assert.equal(Forge.isoPlusDays("2026-11-30", 1), "2026-12-01");
  assert.equal(Forge.isoPlusDays("2026-12-31", 1), "2027-01-01");
  assert.equal(Forge.isoPlusDays("2028-02-28", 1), "2028-02-29", "leap year");
}

console.log("Week denominator: OK — a week is scored against what it asked for, not against what you touched");
