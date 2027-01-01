import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { DATA_DIR, loadCategories, loadSkillFiles, validateSkills } from "../scripts/skills.mjs";
import { byNewest, byStars, byTrend } from "./browse";
import type { BundleSkill, CatalogMeta, Category, Skill, SkillLite } from "./types";

type RepoFacts = {
  stars: number;
  forks: number;
  language: string | null;
  license: string | null;
  pushedAt: string | null;
  defaultBranch: string;
  archived: boolean;
  contributors?: number | null;
  owner: string;
  avatar: string;
};

type History = Record<string, Record<string, number>>;

const DAY = 86_400_000;
const NEW_WINDOW_DAYS = 7;

function readJson<T>(file: string, fallback: T): T {
  const full = path.join(DATA_DIR, file);
  return existsSync(full) ? (JSON.parse(readFileSync(full, "utf8")) as T) : fallback;
}

// Stars gained over about a week, scaled when the oldest snapshot is younger than that.
function weeklyStars(history: Record<string, number> | undefined, stars: number, today: string): number | null {
  if (!history) return null;
  const days = Object.keys(history).sort();
  const target = new Date(Date.parse(today) - 7 * DAY).toISOString().slice(0, 10);
  const baseline = [...days].reverse().find((day) => day <= target) ?? days[0];
  if (!baseline) return null;

  const age = (Date.parse(today) - Date.parse(baseline)) / DAY;
  if (age < 2) return null;
  return Math.max(0, Math.round(((stars - history[baseline]) * 7) / age));
}

function build() {
  const now = Date.now();
  const categories = loadCategories();
  const entries = loadSkillFiles();

  const errors = validateSkills(entries, categories);
  if (errors.length > 0) throw new Error(`Invalid skill files:\n${errors.join("\n")}`);

  const github = readJson<{ generatedAt: string | null; repos: Record<string, RepoFacts> }>("github.json", {
    generatedAt: null,
    repos: {},
  });
  const history = readJson<History>("history.json", {});
  const today = (github.generatedAt ?? new Date(now).toISOString()).slice(0, 10);

  const skills: Skill[] = entries.map(({ slug, data, body }) => {
    const facts = github.repos[data.repo];
    const [owner] = data.repo.split("/");
    const stars = facts?.stars ?? 0;
    const pushedAt = facts?.pushedAt ?? null;
    const daysSincePush = pushedAt ? Math.max(0, (now - Date.parse(pushedAt)) / DAY) : 365;
    const weekly = weeklyStars(history[data.repo], stars, today);
    const defaultBranch = facts?.defaultBranch ?? "main";
    const bundleItems = data.skillBundle ? readJson<Omit<BundleSkill, "url">[] | null>(`skill-bundles/${slug}.json`, null) : null;

    return {
      slug,
      name: data.name,
      repo: data.repo,
      owner: facts?.owner ?? owner,
      avatar: facts?.avatar ?? `https://github.com/${owner}.png?size=96`,
      category: data.category,
      summary: data.summary,
      tags: data.tags ?? [],
      tagHues: [],
      stars,
      language: facts?.language ?? null,
      added: data.added,
      featured: data.tier === "cornerstone",
      isNew: now - Date.parse(data.added) <= NEW_WINDOW_DAYS * DAY,
      weeklyStars: weekly,
      // Fallback when no week of history exists yet: favor active repositories with a big audience.
      trendScore: weekly ?? stars * 0.5 ** (daysSincePush / 14),
      tier: data.tier,
      url: `https://github.com/${data.repo}`,
      forks: facts?.forks ?? 0,
      license: facts?.license ?? null,
      pushedAt,
      defaultBranch,
      archived: facts?.archived ?? false,
      contributors: facts?.contributors ?? null,
      // Headline command: an explicit `install`, else the first step of the first method that is a one-line command.
      install: data.install ?? data.setup?.methods.find((method) => method.kind !== "ci" && method.kind !== "manual")?.steps[0]?.run ?? null,
      setup: data.setup ?? null,
      cloneCommand: `git clone https://github.com/${data.repo}.git`,
      zipUrl: `https://github.com/${data.repo}/archive/refs/heads/${defaultBranch}.zip`,
      homepage: data.homepage ?? null,
      body,
      skillPath: data.skillPath ?? null,
      skillBase: data.skillPath ? path.posix.dirname(data.skillPath) : "",
      skillBundle: bundleItems?.map((item) => ({ ...item, url: `https://github.com/${data.repo}/blob/${defaultBranch}/${item.path}` })) ?? null,
      rank: 0,
      collection: null,
    };
  });

  skills.sort(byStars).forEach((skill, index) => (skill.rank = index + 1));

  // Link each promoted skill back to the collection entry in the same repository.
  const byRepo = new Map<string, Skill[]>();
  for (const skill of skills) {
    const list = byRepo.get(skill.repo);
    if (list) list.push(skill);
    else byRepo.set(skill.repo, [skill]);
  }
  for (const skill of skills) {
    const others = (byRepo.get(skill.repo) ?? []).filter((other) => other.slug !== skill.slug);
    const member = skill.skillPath ? others.find((other) => other.skillBundle?.some((item) => item.path === skill.skillPath)) : undefined;
    const parent = member ?? others.find((other) => other.skillBundle !== null || other.category === "collections");
    skill.collection = parent ? { slug: parent.slug, name: parent.name } : null;
  }

  // Golden-angle steps over the sorted tag list give every distinct tag its own hue, spread far apart.
  const tagHue = new Map([...new Set(skills.flatMap((skill) => skill.tags))].sort().map((tag, index) => [tag, Math.round((index * 137.508) % 360)]));
  for (const skill of skills) skill.tagHues = skill.tags.map((tag) => tagHue.get(tag) ?? 293);

  const withHistory = skills.filter((skill) => skill.weeklyStars !== null).length;
  const meta: CatalogMeta = {
    total: skills.length,
    totalStars: skills.reduce((sum, skill) => sum + skill.stars, 0),
    generatedAt: github.generatedAt,
    trendingBasis: withHistory >= skills.length / 2 ? "stars" : "activity",
  };

  const counts = new Map<string, number>();
  for (const skill of skills) counts.set(skill.category, (counts.get(skill.category) ?? 0) + 1);
  const withCounts: Category[] = categories.map((category) => ({ ...category, count: counts.get(category.id) ?? 0 }));

  return { skills, categories: withCounts, meta };
}

let cache: ReturnType<typeof build> | undefined;
const catalog = () => (cache ??= build());

export const getSkills = () => catalog().skills;
export const getSkill = (slug: string) => catalog().skills.find((skill) => skill.slug === slug);
export const getCategories = () => catalog().categories;
export const getCategory = (id: string) => catalog().categories.find((category) => category.id === id);
export const getMeta = () => catalog().meta;

const README_NAMES = ["README.md", "readme.md", "Readme.md", "README.MD", "README"];
const README_LIMIT = 80_000;
const SKILL_FILE_LIMIT = 200_000;
const DOCS_REVALIDATE = 86_400;

export type SkillDocs = { readme: string | null; readmeTruncated: boolean; skillFile: string | null };

async function fetchRaw(repo: string, branch: string, file: string): Promise<string | null> {
  const response = await fetch(`https://raw.githubusercontent.com/${repo}/${branch}/${file}`, { next: { revalidate: DOCS_REVALIDATE } }).catch(() => null);
  return response?.ok ? response.text() : null;
}

// Fetched from the repository at build or revalidation time; null when the file cannot be read.
export async function getSkillDocs(skill: Skill): Promise<SkillDocs> {
  let readme: string | null = null;
  for (const name of README_NAMES) {
    readme = await fetchRaw(skill.repo, skill.defaultBranch, name);
    if (readme !== null) break;
  }
  const skillRaw = skill.skillPath ? await fetchRaw(skill.repo, skill.defaultBranch, skill.skillPath) : null;

  const readmeText = readme?.replaceAll(" -a <agent>", "") ?? null;
  return {
    readme: readmeText?.slice(0, README_LIMIT) ?? null,
    readmeTruncated: (readmeText?.length ?? 0) > README_LIMIT,
    skillFile: skillRaw === null ? null : matter(skillRaw).content.trim().slice(0, SKILL_FILE_LIMIT),
  };
}

export function toLite(skill: Skill): SkillLite {
  return {
    slug: skill.slug,
    name: skill.name,
    repo: skill.repo,
    owner: skill.owner,
    avatar: skill.avatar,
    category: skill.category,
    summary: skill.summary,
    tags: skill.tags,
    tagHues: skill.tagHues,
    tier: skill.tier,
    stars: skill.stars,
    language: skill.language,
    added: skill.added,
    featured: skill.featured,
    isNew: skill.isNew,
    weeklyStars: skill.weeklyStars,
    trendScore: skill.trendScore,
    collection: skill.collection,
  };
}

export function getCollections() {
  const skills = getSkills();
  return {
    featured: skills.filter((skill) => skill.featured),
    trending: [...skills].sort(byTrend),
    newThisWeek: skills.filter((skill) => skill.isNew).sort(byNewest),
    latest: [...skills].sort(byNewest),
    popular: skills,
  };
}

export function getRelated(skill: Skill, limit = 4) {
  return getSkills()
    .filter((other) => other.slug !== skill.slug)
    .map((other) => ({
      other,
      points: (other.category === skill.category ? 3 : 0) + other.tags.filter((tag) => skill.tags.includes(tag)).length,
    }))
    .filter(({ points }) => points > 0)
    .sort((a, b) => b.points - a.points || b.other.stars - a.other.stars)
    .slice(0, limit)
    .map(({ other }) => other);
}

// The collection entry a skill belongs to, or null when it stands alone.
export function getCollectionFor(skill: Skill) {
  return skill.collection ? (getSkill(skill.collection.slug) ?? null) : null;
}
