import { test } from "node:test";
import assert from "node:assert/strict";
import { dailyGrowth, GROWTH_WINDOW_DAYS, MIN_DAILY_GROWTH } from "../lib/growth.mjs";

test("Should_ReturnNull_When_FewerThanTwoSnapshots", () => {
  assert.equal(dailyGrowth(undefined, 1000), null);
  assert.equal(dailyGrowth({ "2026-11-01": 1000 }, 1000), null);
});

test("Should_ReturnAverageDailyGain_When_WeekOfSnapshotsExists", () => {
  const history = { "2026-11-01": 1000, "2026-11-08": 1070 };
  assert.equal(dailyGrowth(history, 1070), 10);
});

test("Should_ExposeWeekWindowAndFloor_When_Imported", () => {
  assert.equal(GROWTH_WINDOW_DAYS, 7);
  assert.equal(MIN_DAILY_GROWTH, 10);
});
