import type { CSSProperties } from "react";
import type { Category } from "./types";

// A category's pigment is one CSS variable; the `cat-dot` utility turns it into a color for both themes.
export const hueStyle = (hue: number | undefined): CSSProperties => ({ "--hue": hue ?? 293 }) as CSSProperties;

export const hueMap = (categories: Pick<Category, "id" | "hue">[]) =>
  Object.fromEntries(categories.map((category) => [category.id, category.hue])) as Record<string, number>;

export const nameMap = (categories: Pick<Category, "id" | "name">[]) =>
  Object.fromEntries(categories.map((category) => [category.id, category.name])) as Record<string, string>;

export type CategoryTag = { name: string; hue: number };

// Three most-used tags per category, shown on the category browse tiles. Tag hues come from the items themselves.
export function topCategoryTags<T extends { category: string; tags: string[]; tagHues: number[] }>(
  categories: Pick<Category, "id" | "hue">[],
  items: T[],
): Record<string, CategoryTag[]> {
  const huesByTag = new Map<string, number>();
  const countsByCategory = new Map<string, Map<string, number>>();
  for (const item of items) {
    item.tags.forEach((tag, index) => {
      huesByTag.set(tag, item.tagHues[index]);
      let counts = countsByCategory.get(item.category);
      if (!counts) {
        counts = new Map<string, number>();
        countsByCategory.set(item.category, counts);
      }
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    });
  }
  return Object.fromEntries(
    categories.map((category) => [
      category.id,
      [...(countsByCategory.get(category.id) ?? [])]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, 3)
        .map(([name]): CategoryTag => ({ name, hue: huesByTag.get(name) ?? category.hue })),
    ]),
  ) as Record<string, CategoryTag[]>;
}

const button =
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[0.8rem] border px-[1.15rem] font-semibold transition-colors";
export const btnPrimary = `${button} border-transparent bg-accent text-on-accent hover:brightness-110`;
export const btnQuiet = `${button} border-line-strong/40 bg-surface text-ink hover:border-accent-fg hover:text-accent-fg`;

export const chip =
  "inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-sm font-medium text-ink transition-colors hover:border-accent-fg hover:text-accent-fg";

// Pill toggles for filters and sort options. Pressed state uses the soft accent, like the skills View group.
export const selectable = `${chip} aria-pressed:border-accent-fg aria-pressed:bg-accent-soft aria-pressed:text-accent-soft-fg`;

// Each tag has its own hue: pass hueStyle(tagHue) alongside these classes.
export const tagChip = "cat-tile rounded-md px-2 py-0.5 text-xs font-medium";
export const tagLink =
  "cat-tile inline-flex min-h-9 items-center rounded-full px-3.5 text-sm font-medium transition-[filter] hover:brightness-95 dark:hover:brightness-110";
export const tagToggle = `${tagLink} aria-pressed:bg-[oklch(0.5_0.17_var(--hue))] aria-pressed:text-white!`;
