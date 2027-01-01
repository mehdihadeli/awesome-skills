// Backfills the GitHub discovery history from star counts already recorded in candidates.json, so growth can show
// before the daily refresh has two snapshots. Run once with `node scripts/discovery-seed.mjs`.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { HISTORY_DAYS } from "./github-skills.mjs";

const DATA_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "data");
const DAY = 86_400_000;

function dayOffset(day, offsetDays) {
  return new Date(Date.parse(day) + offsetDays * DAY).toISOString().slice(0, 10);
}

// Candidate dates fill gaps only; existing discovery values win on shared dates.
export function seedHistory(history, candidateHistory, today) {
  const byDay = new Map(Object.entries(candidateHistory ?? {}));
  for (const entry of history ?? []) byDay.set(entry.date, entry.stars);
  const cutoff = dayOffset(today, -(HISTORY_DAYS - 1));
  return [...byDay.entries()]
    .filter(([date]) => date >= cutoff)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([date, stars]) => ({ date, stars }));
}

// Only history arrays change; the repository list, order and fetchedAt stay as they were.
export function seedDiscovery(snapshot, candidates) {
  const today = snapshot.fetchedAt.slice(0, 10);
  const byKey = new Map(Object.entries(candidates.repos ?? {}).map(([key, repo]) => [key.toLowerCase(), repo]));
  const repos = snapshot.repos.map((repo) => {
    const candidate = byKey.get(repo.fullName.toLowerCase());
    if (!candidate?.history) return repo;
    return { ...repo, history: seedHistory(repo.history, candidate.history, today) };
  });
  return { ...snapshot, repos };
}

function run() {
  const snapshotFile = path.join(DATA_DIR, "github-skills.json");
  const snapshot = JSON.parse(readFileSync(snapshotFile, "utf8"));
  const candidates = JSON.parse(readFileSync(path.join(DATA_DIR, "candidates.json"), "utf8"));
  const seeded = seedDiscovery(snapshot, candidates);
  writeFileSync(snapshotFile, `${JSON.stringify(seeded, null, 2)}\n`);
  const listed = seeded.repos.filter((repo) => repo.history.length >= 2).length;
  console.log(`Seeded discovery history for ${listed} of ${seeded.repos.length} repositories`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) run();
