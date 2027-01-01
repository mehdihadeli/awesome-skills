import { test } from "node:test";
import assert from "node:assert/strict";
import { buildRepos, discoveryScore, mergeHistory, selectDiscovered } from "../scripts/github-skills.mjs";

const NOW = Date.parse("2026-11-13T00:00:00Z");
const DAY = 86_400_000;
const pushed = (days) => new Date(NOW - days * DAY).toISOString();

function item(fullName, overrides = {}) {
  return {
    full_name: fullName,
    name: fullName.split("/")[1],
    owner: { login: fullName.split("/")[0] },
    description: "A skill pack",
    topics: [],
    stargazers_count: 100,
    forks_count: 1,
    language: "TypeScript",
    license: { spdx_id: "MIT" },
    pushed_at: pushed(1),
    homepage: "",
    html_url: `https://github.com/${fullName}`,
    archived: false,
    fork: false,
    ...overrides,
  };
}

test("Should_ScoreHigherStars_When_OtherTermsEqual", () => {
  const low = discoveryScore({ stars: 10, pushedAt: pushed(1), matchedTopics: 0 }, 1000, NOW);
  const high = discoveryScore({ stars: 1000, pushedAt: pushed(1), matchedTopics: 0 }, 1000, NOW);
  assert.ok(high > low);
});

test("Should_ScoreHalfRecency_When_PushedHalfLifeAgo", () => {
  const recent = discoveryScore({ stars: 0, pushedAt: pushed(0), matchedTopics: 0 }, 0, NOW);
  const old = discoveryScore({ stars: 0, pushedAt: pushed(180), matchedTopics: 0 }, 0, NOW);
  assert.equal(recent, 0.3);
  assert.equal(old, 0.15);
});

test("Should_CapTopicTerm_When_ManyTopicsMatch", () => {
  const three = discoveryScore({ stars: 0, pushedAt: null, matchedTopics: 3 }, 0, NOW);
  const six = discoveryScore({ stars: 0, pushedAt: null, matchedTopics: 6 }, 0, NOW);
  assert.equal(three, 0.15);
  assert.equal(six, 0.15);
});

test("Should_ExcludeCatalogueArchivedForkAndUndescribed_When_Selecting", () => {
  const items = [
    item("Acme/Listed"),
    item("acme/other"),
    item("Acme/Archived", { archived: true }),
    item("Acme/Fork", { fork: true }),
    item("Acme/NoDescription", { description: "   " }),
    item("Acme/Kept"),
  ];
  const selected = selectDiscovered(items, new Set(["Acme/Listed"]));
  assert.deepEqual(
    selected.map((repo) => repo.full_name),
    ["acme/other", "Acme/Kept"],
  );
});

test("Should_DeduplicateCaseInsensitively_When_SameRepoReturnedTwice", () => {
  const selected = selectDiscovered([item("Acme/Kit"), item("acme/kit")], new Set());
  assert.equal(selected.length, 1);
});

test("Should_TrimHistoryToWindow_When_OldEntriesPresent", () => {
  const previous = [
    { date: "2026-09-01", stars: 1 },
    { date: "2026-10-20", stars: 5 },
  ];
  const merged = mergeHistory(previous, "2026-11-13", 9);
  assert.deepEqual(merged, [
    { date: "2026-10-20", stars: 5 },
    { date: "2026-11-13", stars: 9 },
  ]);
});

test("Should_KeepOneEntryPerDay_When_RerunSameDay", () => {
  const first = mergeHistory([], "2026-11-13", 10);
  const second = mergeHistory(first, "2026-11-13", 12);
  assert.deepEqual(second, [{ date: "2026-11-13", stars: 12 }]);
});

test("Should_OrderByScoreThenStarsThenName_When_Building", () => {
  const items = [
    item("b/repo", { stargazers_count: 50 }),
    item("a/repo", { stargazers_count: 50 }),
    item("c/repo", { stargazers_count: 500 }),
  ];
  const repos = buildRepos({ items, catalogue: new Set(), today: "2026-11-13", now: NOW });
  assert.equal(repos[0].fullName, "c/repo");
  assert.deepEqual(
    repos.slice(1).map((repo) => repo.fullName),
    ["a/repo", "b/repo"],
  );
});

test("Should_CarryHistoryFromPreviousSnapshot_When_Building", () => {
  const previous = [{ fullName: "A/Kit", history: [{ date: "2026-11-12", stars: 90 }] }];
  const repos = buildRepos({
    items: [item("a/kit", { stargazers_count: 100 })],
    catalogue: new Set(),
    previous,
    today: "2026-11-13",
    now: NOW,
  });
  assert.deepEqual(repos[0].history, [
    { date: "2026-11-12", stars: 90 },
    { date: "2026-11-13", stars: 100 },
  ]);
});
