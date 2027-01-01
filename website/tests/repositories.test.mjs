import { test } from "node:test";
import assert from "node:assert/strict";
import { dailyGrowth } from "../lib/growth.mjs";

// repositories.ts passes each repository's star history and current stars to dailyGrowth.

test("Should_ReturnDailyGrowth_When_RepositoryHasTwoSnapshots", () => {
  const history = { "2026-11-01": 2000, "2026-11-08": 2070 };
  assert.equal(dailyGrowth(history, 2070), 10);
});

test("Should_ReturnNull_When_RepositoryHasOneSnapshot", () => {
  const history = { "2026-11-01": 2000 };
  assert.equal(dailyGrowth(history, 2070), null);
});

test("Should_ReturnNull_When_RepositoryHasNoHistory", () => {
  assert.equal(dailyGrowth(undefined, 2070), null);
});
