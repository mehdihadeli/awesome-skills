export const PAGE_SIZE = 20;

// Returns the first `count` items and how many are still hidden behind "load more".
export function takePage(items, count) {
  const shown = items.slice(0, Math.max(0, count));
  return { items: shown, remaining: Math.max(0, items.length - shown.length) };
}

// The visible count after one more "load more" step.
export function nextCount(count, step = PAGE_SIZE) {
  return count + step;
}
