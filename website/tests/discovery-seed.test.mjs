import { test } from "node:test";
import assert from "node:assert/strict";
import { seedDiscovery, seedHistory } from "../scripts/discovery-seed.mjs";

const TODAY = "2027-01-01";

function snapshot(repos) {
  return { fetchedAt: "2027-01-01T13:46:10.162Z", queries: [], repos };
}

test("Should_AddMissingCandidateDatesInAscendingOrder_When_Seeding", () => {
  const seeded = seedHistory([{ date: TODAY, stars: 120 }], { "2026-12-31": 110, "2026-12-30": 100 }, TODAY);
  assert.deepEqual(seeded, [
    { date: "2026-12-30", stars: 100 },
    { date: "2026-12-31", stars: 110 },
    { date: TODAY, stars: 120 },
  ]);
});

test("Should_KeepDiscoveryValue_When_DateShared", () => {
  const seeded = seedHistory([{ date: TODAY, stars: 120 }], { [TODAY]: 999 }, TODAY);
  assert.deepEqual(seeded, [{ date: TODAY, stars: 120 }]);
});

test("Should_DropDates_When_OlderThan30Days", () => {
  const seeded = seedHistory([], { "2026-12-02": 50, "2026-12-03": 60 }, TODAY);
  assert.deepEqual(seeded, [{ date: "2026-12-03", stars: 60 }]);
});

test("Should_LeaveRepositoryUnchanged_When_NoCandidateHistory", () => {
  const repo = { fullName: "Acme/Solo", history: [{ date: TODAY, stars: 5 }] };
  const snap = snapshot([repo]);
  const seeded = seedDiscovery(snap, { repos: {} });
  assert.deepEqual(seeded, snap);
});

test("Should_MatchCandidateCaseInsensitively_And_KeepSnapshotFields_When_Seeding", () => {
  const snap = snapshot([{ fullName: "Acme/Tool", stars: 120, history: [{ date: TODAY, stars: 120 }] }]);
  const candidates = { repos: { "acme/tool": { history: { "2026-12-31": 110 } } } };
  const seeded = seedDiscovery(snap, candidates);
  assert.equal(seeded.fetchedAt, snap.fetchedAt);
  assert.equal(seeded.repos[0].stars, 120);
  assert.deepEqual(seeded.repos[0].history, [
    { date: "2026-12-31", stars: 110 },
    { date: TODAY, stars: 120 },
  ]);
});
