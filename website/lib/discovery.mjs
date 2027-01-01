import { dailyGrowth, MIN_DAILY_GROWTH } from "./growth.mjs";

// The discovery snapshot is flagged once it is older than this many days.
export const STALE_AFTER_DAYS = 14;
const DAY = 86_400_000;

// Turns the stored `{ date, stars }` list into the date-keyed map that dailyGrowth reads.
export function historyMap(history) {
  return Object.fromEntries((history ?? []).map((entry) => [entry.date, entry.stars]));
}

export function discoveryGrowth(repo) {
  return dailyGrowth(historyMap(repo.history), repo.stars);
}

// A missing or unreadable fetch time is not flagged; only a dated snapshot can go stale.
export function isStale(fetchedAt, now = Date.now()) {
  const time = fetchedAt ? Date.parse(fetchedAt) : Number.NaN;
  if (Number.isNaN(time)) return false;
  return now - time > STALE_AFTER_DAYS * DAY;
}

const byName = (a, b) => a.fullName.localeCompare(b.fullName);

// Rows below the growth floor (or without growth yet) are never listed, whichever order is chosen.
export function discoveryRows(repos, sort = "growth") {
  return repos
    .filter((repo) => repo.growth !== null && repo.growth >= MIN_DAILY_GROWTH)
    .sort((a, b) =>
      sort === "score"
        ? b.score - a.score || b.stars - a.stars || byName(a, b)
        : b.growth - a.growth || b.score - a.score || b.stars - a.stars || byName(a, b),
    );
}
