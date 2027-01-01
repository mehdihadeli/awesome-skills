import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { DATA_DIR } from "../scripts/skills.mjs";
import { getSkills } from "./catalog";
import { getDirectoryItems } from "./directories";
import { DIRECTORY_INFO } from "./directory-config";
import { dailyGrowth, MIN_DAILY_GROWTH } from "./growth.mjs";
import { topicKindsFor } from "./trending-filter.mjs";
import type { DirectoryKind, TrendingKind, TrendingRepo } from "./types";

export { dailyGrowth };

type RepoFacts = { stars: number };
type Candidate = {
  stars: number;
  description: string | null;
  topics?: string[];
  lastSeen: string;
  history: Record<string, number>;
};
type History = Record<string, Record<string, number>>;

// One catalogue entry that points at a repository; a repository can have several.
type Entry = {
  repo: string;
  kind: TrendingKind;
  summary: string;
  href: string;
  stars: number;
  // True for entries that describe the repository as a whole, such as a bundle or a directory listing.
  cover: boolean;
  order: number;
};

const DIRECTORY_KINDS: DirectoryKind[] = ["mcp", "tools", "agents", "learning"];
const KIND_ORDER: TrendingKind[] = ["skills", "agents", "mcp", "tools", "learning"];

function readJson<T>(file: string, fallback: T): T {
  const full = path.join(DATA_DIR, file);
  return existsSync(full) ? (JSON.parse(readFileSync(full, "utf8")) as T) : fallback;
}

function build(): TrendingRepo[] {
  const github = readJson<{ repos: Record<string, RepoFacts> }>("github.json", { repos: {} });
  const history = readJson<History>("history.json", {});
  const candidates = readJson<{ repos: Record<string, Candidate> }>("candidates.json", { repos: {} }).repos;

  const entries: Entry[] = [];
  for (const skill of getSkills()) {
    entries.push({
      repo: skill.repo,
      kind: "skills",
      summary: skill.summary,
      href: `/skills/${skill.slug}/`,
      stars: skill.stars,
      // Collection and bundle entries describe the whole repository, so they lead its description.
      cover: skill.skillBundle !== null || skill.category === "collections",
      order: skill.rank,
    });
  }

  let order = 0;
  for (const kind of DIRECTORY_KINDS) {
    for (const item of getDirectoryItems(kind)) {
      if (!item.repo) continue;
      entries.push({
        repo: item.repo,
        kind,
        summary: item.summary,
        href: `${DIRECTORY_INFO[kind].href}${item.slug}/`,
        stars: item.stars ?? 0,
        cover: true,
        order: ++order,
      });
    }
  }

  const byRepo = new Map<string, Entry[]>();
  for (const entry of entries) {
    const list = byRepo.get(entry.repo);
    if (list) list.push(entry);
    else byRepo.set(entry.repo, [entry]);
  }

  const repos: TrendingRepo[] = [];
  for (const [repo, list] of byRepo) {
    const stars = github.repos[repo]?.stars ?? Math.max(...list.map((entry) => entry.stars));
    if (stars <= 0) continue;

    const growth = dailyGrowth(history[repo], stars);
    if (growth === null || growth < MIN_DAILY_GROWTH) continue;

    const byCover = (a: Entry, b: Entry) => Number(b.cover) - Number(a.cover) || a.order - b.order;
    const best = [...list].sort(byCover)[0];
    const skill = list.filter((entry) => entry.kind === "skills").sort(byCover)[0];
    const entryHrefs: TrendingRepo["entryHrefs"] = {};
    for (const kind of KIND_ORDER) {
      const entry = list.filter((item) => item.kind === kind).sort(byCover)[0];
      if (entry) entryHrefs[kind] = entry.href;
    }
    const [owner, name] = repo.split("/");
    repos.push({
      repo,
      owner,
      name,
      summary: best.summary,
      stars,
      dailyGrowth: growth,
      kinds: KIND_ORDER.filter((kind) => list.some((entry) => entry.kind === kind)),
      href: best.href,
      skillHref: skill?.href ?? null,
      entryHrefs,
      topicKinds: [],
      githubUrl: `https://github.com/${repo}`,
      inCatalogue: true,
    });
  }

  // Repositories found through GitHub topic searches that have not been added to the catalogue yet.
  // They need at least two daily snapshots before a growth rate can be calculated.
  for (const [repo, candidate] of Object.entries(candidates)) {
    if (byRepo.has(repo) || candidate.stars <= 0) continue;
    const growth = dailyGrowth(candidate.history, candidate.stars);
    if (growth === null || growth < MIN_DAILY_GROWTH) continue;

    const [owner, name] = repo.split("/");
    repos.push({
      repo,
      owner,
      name,
      summary: candidate.description ?? "No description provided on GitHub yet.",
      stars: candidate.stars,
      dailyGrowth: growth,
      kinds: [],
      href: null,
      skillHref: null,
      entryHrefs: {},
      topicKinds: topicKindsFor(candidate.topics),
      githubUrl: `https://github.com/${repo}`,
      inCatalogue: false,
    });
  }

  return repos.sort((a, b) => b.dailyGrowth - a.dailyGrowth || b.stars - a.stars || a.repo.localeCompare(b.repo));
}

let cache: TrendingRepo[] | undefined;

export const getTrendingRepos = () => (cache ??= build());
