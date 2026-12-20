const fullFormat = new Intl.NumberFormat("en");
const shortDateFormat = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });
const longDateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

// 499k, 12.3k, 1.2M: one decimal below 100k, none above.
export const compact = (value: number) => {
  const short = (divisor: number, digits: number, suffix: string) => `${(value / divisor).toFixed(digits).replace(/\.0$/, "")}${suffix}`;
  if (value >= 1e6) return short(1e6, 1, "M");
  if (value >= 1e3) return short(1e3, value >= 1e5 ? 0 : 1, "k");
  return String(value);
};
export const full = (value: number) => fullFormat.format(value);

// UTC keeps server and browser renders identical.
export const shortDate = (iso: string) => shortDateFormat.format(new Date(iso));
export const longDate = (iso: string) => longDateFormat.format(new Date(iso));

// "today", "5 days ago", "3 months ago". Calendar-free approximations are enough for a freshness hint.
export function ago(iso: string, now = Date.now()) {
  const days = Math.max(0, Math.floor((now - Date.parse(iso)) / 86_400_000));
  if (days < 1) return "today";
  const unit = (count: number, name: string) => `${count} ${name}${count === 1 ? "" : "s"} ago`;
  if (days < 30) return unit(days, "day");
  if (days < 365) return unit(Math.floor(days / 30), "month");
  return unit(Math.floor(days / 365), "year");
}

export function plural(count: number, one: string, other = `${one}s`) {
  return `${full(count)} ${count === 1 ? one : other}`;
}
