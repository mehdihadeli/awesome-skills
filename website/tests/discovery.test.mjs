import { test } from "node:test";
import assert from "node:assert/strict";
import { discoveryGrowth, discoveryRows, historyMap, isStale } from "../lib/discovery.mjs";

const repo = (fullName, fields = {}) => ({ fullName, stars: 500, score: 0.5, growth: 20, ...fields });
const names = (rows) => rows.map((row) => row.fullName);

test("Should_ExcludeRepository_When_GrowthBelowFloor", () => {
  const rows = discoveryRows([repo("a/below", { growth: 9 }), repo("a/floor", { growth: 10 })]);
  assert.deepEqual(names(rows), ["a/floor"]);
});

test("Should_ExcludeRepository_When_GrowthUnknown", () => {
  const rows = discoveryRows([repo("a/none", { growth: null }), repo("a/known")]);
  assert.deepEqual(names(rows), ["a/known"]);
});

test("Should_OrderByGrowth_When_GrowthSortChosen", () => {
  const rows = discoveryRows([repo("a/slow", { growth: 12 }), repo("a/fast", { growth: 80 }), repo("a/mid", { growth: 40 })], "growth");
  assert.deepEqual(names(rows), ["a/fast", "a/mid", "a/slow"]);
});

test("Should_BreakGrowthTieByScore_When_GrowthEqual", () => {
  const rows = discoveryRows([repo("a/low", { growth: 30, score: 0.2 }), repo("a/high", { growth: 30, score: 0.9 })], "growth");
  assert.deepEqual(names(rows), ["a/high", "a/low"]);
});

test("Should_BreakGrowthAndScoreTieByStars_When_BothEqual", () => {
  const rows = discoveryRows([repo("a/small", { growth: 30, score: 0.5, stars: 100 }), repo("a/big", { growth: 30, score: 0.5, stars: 900 })], "growth");
  assert.deepEqual(names(rows), ["a/big", "a/small"]);
});

test("Should_BreakAllTiesByName_When_EverythingEqual", () => {
  const rows = discoveryRows([repo("z/repo"), repo("a/repo")], "growth");
  assert.deepEqual(names(rows), ["a/repo", "z/repo"]);
});

test("Should_OrderByScore_When_ScoreSortChosen", () => {
  const rows = discoveryRows([repo("a/fast", { growth: 90, score: 0.3 }), repo("a/strong", { growth: 15, score: 0.8 })], "score");
  assert.deepEqual(names(rows), ["a/strong", "a/fast"]);
});

test("Should_BreakScoreTieByStars_When_ScoreEqual", () => {
  const rows = discoveryRows([repo("a/small", { score: 0.7, stars: 100 }), repo("a/big", { score: 0.7, stars: 900 })], "score");
  assert.deepEqual(names(rows), ["a/big", "a/small"]);
});

test("Should_ApplyFloorToScoreSort_When_ScoreSortChosen", () => {
  const rows = discoveryRows([repo("a/weak", { growth: 4, score: 0.99 }), repo("a/ok", { growth: 10, score: 0.1 })], "score");
  assert.deepEqual(names(rows), ["a/ok"]);
});

test("Should_ReturnNull_When_NoHistory", () => {
  assert.equal(discoveryGrowth({ stars: 300 }), null);
});

test("Should_ComputeGrowth_When_HistoryListStored", () => {
  const history = [
    { date: "2026-11-01", stars: 100 },
    { date: "2026-11-08", stars: 170 },
  ];
  assert.deepEqual(historyMap(history), { "2026-11-01": 100, "2026-11-08": 170 });
  assert.equal(discoveryGrowth({ stars: 170, history }), 10);
});

test("Should_NotBeStale_When_FetchedFourteenDaysAgo", () => {
  assert.equal(isStale("2026-11-06T00:00:00Z", Date.parse("2026-11-20T00:00:00Z")), false);
});

test("Should_BeStale_When_FetchedMoreThanFourteenDaysAgo", () => {
  assert.equal(isStale("2026-11-05T00:00:00Z", Date.parse("2026-11-20T00:00:00Z")), true);
});

test("Should_NotBeStale_When_FetchTimeMissing", () => {
  assert.equal(isStale(null, Date.parse("2026-11-20T00:00:00Z")), false);
});
