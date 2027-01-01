import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { DATA_DIR, loadCategories } from "../scripts/skills.mjs";
import { discoveryCategories } from "./discovery-categories.mjs";
import { discoveryGrowth, isStale } from "./discovery.mjs";
import type { DiscoveredRepo, GithubDiscovery } from "./types";

type StoredRepo = Omit<DiscoveredRepo, "growth"> & {
  history?: { date: string; stars: number }[];
};

type Snapshot = {
  fetchedAt: string;
  queries: string[];
  repos: StoredRepo[];
};

const EMPTY: GithubDiscovery = { fetchedAt: null, stale: false, repos: [] };

// Reads the committed GitHub discovery snapshot and adds growth per repository; star history stays on the server.
export function getGithubDiscovery(now: number = Date.now()): GithubDiscovery {
  const file = path.join(DATA_DIR, "github-skills.json");
  if (!existsSync(file)) return EMPTY;

  const snapshot = JSON.parse(readFileSync(file, "utf8")) as Snapshot;
  const catalogue = loadCategories();
  const repos = snapshot.repos.map(({ history, ...repo }) => ({
    ...repo,
    growth: discoveryGrowth({ stars: repo.stars, history }),
    categories: discoveryCategories(repo, catalogue),
  }));

  return { fetchedAt: snapshot.fetchedAt, stale: isStale(snapshot.fetchedAt, now), repos };
}
