// Refreshes data/github.json (stars and repo facts), data/history.json (daily star counts
// used for trending), data/candidates.json (repositories outside the catalogue found by topic
// searches) and data/skill-bundles/ (sub-skill lists). READMEs and SKILL.md load live.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { directoryRepo, loadDirectoryFiles } from "./directories.mjs";
import { refreshDiscovery } from "./github-skills.mjs";
import { DATA_DIR, loadCategories, loadSkillFiles, validateSkills } from "./skills.mjs";

const API = "https://api.github.com";
const HISTORY_DAYS = 60;
const CONCURRENCY = 6;

// Topic searches for repositories outside the catalogue that may belong on the trending page.
// Their star counts are snapshotted daily, like catalogue repositories.
const DISCOVERY_QUERIES = [
  "topic:agent-skills stars:>50",
  "topic:claude-skills stars:>50",
  "topic:claude-code stars:>50",
  "topic:ai-agents stars:>50",
  "topic:mcp stars:>50",
  "topic:coding-agent stars:>50",
  "topic:agentic-ai stars:>50",
  "topic:ai-for-beginners stars:>50",
  "topic:generative-ai-for-beginners stars:>50",
  "topic:machine-learning-for-beginners stars:>50",
];
const DISCOVERY_PER_QUERY = 50;
const CANDIDATE_LIMIT = 120;
const CANDIDATE_MAX_AGE_DAYS = 21;

function resolveToken() {
  const fromEnv = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (fromEnv) return fromEnv;
  try {
    return execFileSync("gh", ["auth", "token"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
}

const token = resolveToken();
if (!token) console.warn("No GitHub token found. Unauthenticated requests are limited to 60 per hour.");

const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "awesome-skills-sync",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function github(pathname, extra = {}) {
  const response = await fetch(`${API}${pathname}`, { headers: { ...headers, ...extra } });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText} for ${pathname}`);
  return response;
}

function readJson(file, fallback) {
  const full = path.join(DATA_DIR, file);
  return existsSync(full) ? JSON.parse(readFileSync(full, "utf8")) : fallback;
}

function writeJson(file, value) {
  writeFileSync(path.join(DATA_DIR, file), `${JSON.stringify(value, null, 2)}\n`);
}

function sortKeys(object) {
  return Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b)));
}

async function mapLimit(items, limit, task) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: Math.min(limit, queue.length) }, async () => {
      while (queue.length > 0) await task(queue.shift());
    }),
  );
}

// One-item pages make the last page number in the Link header equal the contributor count.
async function countContributors(repo) {
  const response = await github(`/repos/${repo}/contributors?per_page=1&anon=1`);
  const last = /[?&]page=(\d+)>; rel="last"/.exec(response.headers.get("link") ?? "");
  if (last) return Number(last[1]);
  const list = await response.json();
  return Array.isArray(list) ? list.length : null;
}

function cleanDescription(text) {
  if (typeof text !== "string") return null;
  const cleaned = text.replace(/\s+/g, " ").trim();
  return cleaned ? cleaned.slice(0, 400) : null;
}

function repoFacts(repo, contributors) {
  return {
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    language: repo.language ?? null,
    license: repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION" ? repo.license.spdx_id : null,
    pushedAt: repo.pushed_at,
    defaultBranch: repo.default_branch,
    archived: repo.archived,
    contributors,
    topics: repo.topics ?? [],
    owner: repo.owner.login,
    avatar: repo.owner.avatar_url,
    fetchedAt: new Date().toISOString(),
  };
}

const SKILL_FILE_NAME = "SKILL.md";

// Lists the SKILL.md files one folder below <folder> (<folder>/<name>/SKILL.md) and reads each name and description.
async function fetchBundle(repo, folder, branch) {
  const tree = await (await github(`/repos/${repo}/git/trees/${branch}?recursive=1`)).json();
  if (tree.truncated) throw new Error("the repository tree is too large to list");
  const prefix = `${folder}/`;
  const suffix = `/${SKILL_FILE_NAME}`;
  const paths = tree.tree
    .filter((node) => node.type === "blob" && node.path.startsWith(prefix) && node.path.endsWith(suffix))
    .map((node) => node.path)
    .filter((file) => !file.slice(prefix.length, -suffix.length).includes("/"))
    .sort();

  const items = new Array(paths.length);
  await mapLimit(paths.map((file, index) => ({ file, index })), CONCURRENCY, async ({ file, index }) => {
    const raw = await (await github(`/repos/${repo}/contents/${file}`, { Accept: "application/vnd.github.raw+json" })).text();
    const meta = matter(raw).data;
    const folderName = file.slice(prefix.length, -suffix.length);
    items[index] = {
      name: typeof meta.name === "string" && meta.name.trim() ? meta.name.trim() : folderName,
      description: typeof meta.description === "string" ? meta.description.trim().slice(0, 400) : "",
      path: file,
    };
  });
  return items;
}

const entries = loadSkillFiles();
const errors = validateSkills(entries, loadCategories());
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

mkdirSync(path.join(DATA_DIR, "skill-bundles"), { recursive: true });

const previous = readJson("github.json", { repos: {} });
const history = readJson("history.json", {});
const repos = { ...previous.repos };
const today = new Date().toISOString().slice(0, 10);
const failures = [];

await mapLimit(entries, CONCURRENCY, async ({ slug, data }) => {
  try {
    const repo = await (await github(`/repos/${data.repo}`)).json();
    const key = data.repo;
    const contributors = await countContributors(key).catch(() => previous.repos[key]?.contributors ?? null);

    repos[key] = repoFacts(repo, contributors);

    history[key] = { ...(history[key] ?? {}), [today]: repo.stargazers_count };

    // A bundle is a folder holding many sub-skills; each one's name and description are cached for the skill page.
    const bundleFile = path.join(DATA_DIR, "skill-bundles", `${slug}.json`);
    if (data.skillBundle) {
      try {
        const bundle = await fetchBundle(data.repo, data.skillBundle, repo.default_branch);
        writeFileSync(bundleFile, `${JSON.stringify(bundle, null, 2)}\n`);
      } catch (error) {
        failures.push(`${data.repo} (${data.skillBundle}): ${error.message}`);
      }
    } else {
      rmSync(bundleFile, { force: true });
    }

    console.log(`${key.padEnd(44)} ${String(repo.stargazers_count).padStart(7)} stars`);
  } catch (error) {
    failures.push(`${data.repo}: ${error.message}`);
  }
});

// MCP servers, tools, agents and learning resources only need the repository facts shown on their cards and pages.
const skillRepos = new Set(entries.map(({ data }) => data.repo));
const directoryRepos = new Set(
  ["mcp", "tools", "agents", "learning"].flatMap((kind) => loadDirectoryFiles(kind).map(({ data }) => directoryRepo(kind, data))).filter((repo) => repo && !skillRepos.has(repo)),
);

await mapLimit([...directoryRepos], CONCURRENCY, async (key) => {
  try {
    const repo = await (await github(`/repos/${key}`)).json();
    const contributors = await countContributors(key).catch(() => previous.repos[key]?.contributors ?? null);
    repos[key] = repoFacts(repo, contributors);
    history[key] = { ...(history[key] ?? {}), [today]: repo.stargazers_count };
    console.log(`${key.padEnd(44)} ${String(repo.stargazers_count).padStart(7)} stars`);
  } catch (error) {
    failures.push(`${key}: ${error.message}`);
  }
});

const listed = new Set([...skillRepos, ...directoryRepos]);
for (const key of Object.keys(repos)) if (!listed.has(key)) delete repos[key];

const cutoff = new Date(Date.now() - HISTORY_DAYS * 86_400_000).toISOString().slice(0, 10);
for (const key of Object.keys(history)) {
  if (!listed.has(key)) {
    delete history[key];
    continue;
  }
  history[key] = sortKeys(Object.fromEntries(Object.entries(history[key]).filter(([day]) => day >= cutoff)));
}

// Repositories outside the catalogue found through topic searches. Kept in candidates.json with their
// own star history so the trending page can rank them before they are added to the catalogue.
async function refreshCandidates(catalogueRepos) {
  const previous = readJson("candidates.json", { repos: {} }).repos ?? {};
  const found = new Map();
  for (const query of DISCOVERY_QUERIES) {
    try {
      const response = await github(`/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=${DISCOVERY_PER_QUERY}`);
      const body = await response.json();
      for (const item of body.items ?? []) {
        if (!catalogueRepos.has(item.full_name)) found.set(item.full_name, item.stargazers_count);
      }
    } catch (error) {
      failures.push(`search ${query}: ${error.message}`);
    }
  }

  const keys = [...new Set([...Object.keys(previous), ...found.keys()])]
    .filter((key) => !catalogueRepos.has(key))
    .map((key) => ({ key, stars: found.get(key) ?? previous[key]?.stars ?? 0 }))
    .sort((a, b) => b.stars - a.stars)
    .slice(0, CANDIDATE_LIMIT)
    .map(({ key }) => key);

  const next = {};
  await mapLimit(keys, CONCURRENCY, async (key) => {
    const old = previous[key];
    try {
      const repo = await (await github(`/repos/${key}`)).json();
      const merged = { ...(old?.history ?? {}), [today]: repo.stargazers_count };
      next[key] = {
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language ?? null,
        license: repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION" ? repo.license.spdx_id : null,
        pushedAt: repo.pushed_at,
        defaultBranch: repo.default_branch,
        archived: repo.archived,
        description: cleanDescription(repo.description),
        topics: repo.topics ?? [],
        owner: repo.owner.login,
        avatar: repo.owner.avatar_url,
        homepage: repo.homepage || null,
        firstSeen: old?.firstSeen ?? today,
        lastSeen: found.has(key) ? today : (old?.lastSeen ?? today),
        history: sortKeys(Object.fromEntries(Object.entries(merged).filter(([day]) => day >= cutoff))),
      };
    } catch (error) {
      if (old) next[key] = old;
      failures.push(`${key} (candidate): ${error.message}`);
    }
  });

  const freshAfter = new Date(Date.now() - CANDIDATE_MAX_AGE_DAYS * 86_400_000).toISOString().slice(0, 10);
  const kept = Object.fromEntries(Object.entries(next).filter(([, candidate]) => candidate.lastSeen >= freshAfter));
  writeJson("candidates.json", { generatedAt: new Date().toISOString(), repos: sortKeys(kept) });
  console.log(`Tracked ${Object.keys(kept).length} discovery candidates outside the catalogue`);
}

await refreshCandidates(listed);
await refreshDiscovery({ github, catalogue: listed, today, failures, log: console.log });

writeJson("github.json", { generatedAt: new Date().toISOString(), repos: sortKeys(repos) });
writeJson("history.json", sortKeys(history));

if (failures.length > 0) {
  console.warn(`\nCould not refresh ${failures.length} repositories (previous values kept):`);
  console.warn(failures.map((failure) => `  ${failure}`).join("\n"));
}
