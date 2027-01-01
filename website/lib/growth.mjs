// Star growth shared by the trending page and the GitHub discovery tab. Has no imports so Node can test it directly.
const DAY = 86_400_000;
export const GROWTH_WINDOW_DAYS = 7;
// Repositories must gain at least this many stars per day to be listed.
export const MIN_DAILY_GROWTH = 10;

// Average stars gained per day since the oldest snapshot from the last week. When snapshots are missing
// from that week, the closest earlier snapshot sets the baseline and the average is scaled to a day.
export function dailyGrowth(history, stars) {
  if (!history) return null;
  const days = Object.keys(history).sort();
  if (days.length < 2) return null;

  const latest = days[days.length - 1];
  const target = new Date(Date.parse(latest) - (GROWTH_WINDOW_DAYS - 1) * DAY).toISOString().slice(0, 10);
  const baseline = [...days].reverse().find((day) => day <= target) ?? days[0];
  const age = (Date.parse(latest) - Date.parse(baseline)) / DAY;
  return age >= 1 ? Math.round((stars - history[baseline]) / age) : null;
}
