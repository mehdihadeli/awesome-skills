import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { DATA_DIR } from "../scripts/skills.mjs";
import { getCategories, getSkills } from "./catalog";
import { dailyGrowth } from "./growth.mjs";
import { skillSource } from "./sources";
import type { Skill, SkillRepository } from "./types";

const DAY = 86_400_000;

type History = Record<string, Record<string, number>>;

function readHistory(): History {
  const full = path.join(DATA_DIR, "history.json");
  return existsSync(full) ? (JSON.parse(readFileSync(full, "utf8")) as History) : {};
}

// Collection and bundle entries describe the repository as a whole, so they lead its row.
const coversRepo = (skill: Skill) => Number(skill.skillBundle !== null || skill.category === "collections");

export type ScoreInput = {
  stars: number;
  skillCount: number;
  pushedAt: string | null;
  cornerstone: number;
  official: boolean;
};

// Weighted rank score. Stars are damped with a power curve so a huge audience does not drown out
// smaller repositories; skill depth, freshness, editorial tier and official sources adjust it a little.
export function repositoryScore(input: ScoreInput, now = Date.now()): number {
  const depth = input.skillCount >= 10 ? 1.45 : input.skillCount >= 5 ? 1.3 : input.skillCount >= 2 ? 1.15 : 1;
  const ageDays = input.pushedAt ? Math.max(0, (now - Date.parse(input.pushedAt)) / DAY) : Number.POSITIVE_INFINITY;
  const freshness = ageDays < 90 ? 1 : ageDays < 180 ? 0.9 : 0.8;
  const tierBoost = 1 + Math.min(0.2, input.cornerstone * 0.1);
  const trust = input.official ? 1.05 : 1;
  return Math.pow(Math.max(0, input.stars), 0.6) * depth * freshness * tierBoost * trust;
}

function build(): SkillRepository[] {
  const now = Date.now();
  const history = readHistory();
  const categories = getCategories();
  const order = new Map(categories.map((category, index) => [category.id, index]));
  const byRepo = new Map<string, Skill[]>();
  for (const skill of getSkills()) {
    const list = byRepo.get(skill.repo);
    if (list) list.push(skill);
    else byRepo.set(skill.repo, [skill]);
  }

  const repos: SkillRepository[] = [];
  for (const [repo, skills] of byRepo) {
    const stars = Math.max(...skills.map((skill) => skill.stars));
    if (stars <= 0) continue;

    const cover = [...skills].sort((a, b) => coversRepo(b) - coversRepo(a) || a.rank - b.rank)[0];
    const bundleSize = Math.max(...skills.map((skill) => skill.skillBundle?.length ?? 0));
    const skillCount = Math.max(skills.length, bundleSize);
    const pushedAt = skills.reduce<string | null>((latest, skill) => {
      if (!skill.pushedAt) return latest;
      return !latest || skill.pushedAt > latest ? skill.pushedAt : latest;
    }, null);
    const cornerstone = skills.filter((skill) => skill.tier === "cornerstone").length;
    const official = skillSource(repo) === "official";
    const counts = new Map<string, number>();
    for (const skill of skills) counts.set(skill.category, (counts.get(skill.category) ?? 0) + 1);
    const [owner, name] = repo.split("/");

    repos.push({
      repo,
      owner,
      name,
      avatar: cover.avatar,
      summary: cover.summary,
      stars,
      // A repository listed as a bundle reports the skills in its bundle; otherwise each catalogue entry is one skill.
      skillCount,
      categories: [...counts]
        .sort(([first, firstCount], [second, secondCount]) => secondCount - firstCount || (order.get(first) ?? 0) - (order.get(second) ?? 0))
        .map(([id]) => {
          const category = categories.find((item) => item.id === id);
          return { id, name: category?.name ?? id, hue: category?.hue ?? 293 };
        }),
      entries: skills.length,
      href: `/skills/${cover.slug}/`,
      githubUrl: `https://github.com/${repo}`,
      official,
      score: repositoryScore({ stars, skillCount, pushedAt, cornerstone, official }, now),
      dailyGrowth: dailyGrowth(history[repo], stars),
    });
  }

  return repos.sort((a, b) => b.stars - a.stars || b.skillCount - a.skillCount || a.repo.localeCompare(b.repo));
}

let cache: SkillRepository[] | undefined;

export const getRepositories = () => (cache ??= build());
