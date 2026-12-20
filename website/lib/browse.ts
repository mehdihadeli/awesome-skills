import type { DirectoryLite, SkillLite, ViewId } from "./types";

export const VIEWS: { id: ViewId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "featured", label: "Featured" },
  { id: "trending", label: "Trending" },
  { id: "new", label: "New this week" },
  { id: "latest", label: "Latest" },
  { id: "popular", label: "Most starred" },
];

export const byStars = (a: SkillLite, b: SkillLite) => b.stars - a.stars || a.name.localeCompare(b.name);
export const byNewest = (a: SkillLite, b: SkillLite) => b.added.localeCompare(a.added) || byStars(a, b);
export const byTrend = (a: SkillLite, b: SkillLite) => b.trendScore - a.trendScore || byStars(a, b);
const byName = (a: SkillLite, b: SkillLite) => a.name.localeCompare(b.name);

export type Sort = "stars" | "trending" | "newest" | "name";

export const SORTS: { id: Sort; label: string }[] = [
  { id: "stars", label: "Most stars" },
  { id: "trending", label: "Trending" },
  { id: "newest", label: "Newest" },
  { id: "name", label: "Name" },
];

const comparators: Record<Sort, (a: SkillLite, b: SkillLite) => number> = {
  stars: byStars,
  trending: byTrend,
  newest: byNewest,
  name: byName,
};

// Each named view is a filter plus a default order.
export function applyView(skills: SkillLite[], view: ViewId): { list: SkillLite[]; sort: Sort | null } {
  switch (view) {
    case "featured":
      return { list: skills.filter((skill) => skill.featured), sort: "stars" };
    case "trending":
      return { list: skills, sort: "trending" };
    case "new":
      return { list: skills.filter((skill) => skill.isNew), sort: "newest" };
    case "latest":
      return { list: skills, sort: "newest" };
    case "popular":
      return { list: skills, sort: "stars" };
    default:
      return { list: skills, sort: null };
  }
}

export const sortSkills = (skills: SkillLite[], sort: Sort) => [...skills].sort(comparators[sort]);

type Searchable = Pick<SkillLite, "name" | "slug" | "owner" | "repo" | "summary" | "tags" | "category" | "stars">;

function score(skill: Searchable, token: string, categoryName: string) {
  const name = skill.name.toLowerCase();
  let points = 0;
  if (name.startsWith(token)) points += 10;
  else if (name.includes(token)) points += 6;
  if (skill.tags.some((tag) => tag === token)) points += 6;
  else if (skill.tags.some((tag) => tag.includes(token))) points += 4;
  if (skill.repo.toLowerCase().includes(token)) points += 4;
  if (categoryName.includes(token)) points += 3;
  if (skill.summary.toLowerCase().includes(token)) points += 2;
  return points;
}

// Every word must match something; results are ordered by where it matched, then by stars.
export function searchSkills<T extends Searchable>(skills: T[], query: string, categoryNames: Record<string, string>): T[] {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return skills;

  return skills
    .map((skill) => {
      const categoryName = (categoryNames[skill.category] ?? "").toLowerCase();
      const scores = tokens.map((token) => score(skill, token, categoryName));
      return { skill, total: scores.every((points) => points > 0) ? scores.reduce((sum, points) => sum + points, 0) : 0 };
    })
    .filter(({ total }) => total > 0)
    .sort((a, b) => b.total - a.total || b.skill.stars - a.skill.stars)
    .map(({ skill }) => skill);
}

export function searchDirectories(items: DirectoryLite[], query: string, categoryNames: Record<string, string>): DirectoryLite[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return items
    .map((item) => {
      const name = item.name.toLowerCase();
      const rest = [item.summary, item.byline, categoryNames[item.category] ?? "", ...item.tags].join(" ").toLowerCase();
      let score = 0;
      for (const word of words) {
        if (name.includes(word)) score += 3;
        else if (rest.includes(word)) score += 1;
        else return { item, score: -1 };
      }
      return { item, score };
    })
    .filter(({ score }) => score >= 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}
