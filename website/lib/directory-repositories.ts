import { getDirectoryCategories, getDirectoryItems } from "./directories";
import { DIRECTORY_INFO } from "./directory-config";
import { repositoryScore } from "./repositories";
import { TIER_ORDER } from "./tiers";
import type { DirectoryItem, DirectoryKind, SkillRepository } from "./types";

// Learning entries rank by their GitHub docs repository; non-GitHub entries have no repo and are skipped.
const RANKED_KINDS: DirectoryKind[] = ["mcp", "tools", "agents", "learning"];

// Groups a directory's catalogue entries by source repository and ranks them like the skill repositories.
// skillCount holds the number of catalogue entries, which is the count each card shows.
export function getDirectoryRepositories(kind: DirectoryKind): SkillRepository[] {
  if (!RANKED_KINDS.includes(kind)) return [];

  const now = Date.now();
  const categories = getDirectoryCategories(kind);
  const order = new Map(categories.map((category, index) => [category.id, index]));
  const byRepo = new Map<string, DirectoryItem[]>();
  for (const item of getDirectoryItems(kind)) {
    if (!item.repo) continue;
    const list = byRepo.get(item.repo);
    if (list) list.push(item);
    else byRepo.set(item.repo, [item]);
  }

  const repos: SkillRepository[] = [];
  for (const [repo, items] of byRepo) {
    const stars = Math.max(...items.map((item) => item.stars ?? 0));
    if (stars <= 0) continue;

    // A repository-level entry (no sub-path) describes the whole repository, so it leads the row; then the higher tier.
    const cover = [...items].sort(
      (a, b) =>
        Number(a.path !== null) - Number(b.path !== null) ||
        TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier) ||
        a.name.localeCompare(b.name),
    )[0];
    const pushedAt = items.reduce<string | null>((latest, item) => {
      if (!item.pushedAt) return latest;
      return !latest || item.pushedAt > latest ? item.pushedAt : latest;
    }, null);
    const cornerstone = items.filter((item) => item.tier === "cornerstone").length;
    const official = items.some((item) => item.sourceStatus === "official");
    const counts = new Map<string, number>();
    for (const item of items) counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    const [owner, name] = repo.split("/");
    const skillCount = items.length;

    repos.push({
      repo,
      owner,
      name,
      avatar: cover.avatar ?? `https://github.com/${owner}.png?size=96`,
      summary: cover.summary,
      stars,
      skillCount,
      categories: [...counts]
        .sort(([first, firstCount], [second, secondCount]) => secondCount - firstCount || (order.get(first) ?? 0) - (order.get(second) ?? 0))
        .map(([id]) => {
          const category = categories.find((item) => item.id === id);
          return { id, name: category?.name ?? id, hue: category?.hue ?? 293 };
        }),
      entries: items.length,
      href: `${DIRECTORY_INFO[kind].href}${cover.slug}/`,
      githubUrl: `https://github.com/${repo}`,
      official,
      score: repositoryScore({ stars, skillCount, pushedAt, cornerstone, official }, now),
      dailyGrowth: null,
    });
  }

  return repos.sort((a, b) => b.stars - a.stars || b.skillCount - a.skillCount || a.repo.localeCompare(b.repo));
}
