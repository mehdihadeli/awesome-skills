// Collects GitHub discovery data for the Best skills section: repositories found through skill topic
// searches that are not in the catalogue. Writes data/github-skills.json with a 30-day star history per repository.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DATA_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "data");
const DAY = 86_400_000;

export const DISCOVERY_QUERIES = [
  "topic:agent-skills stars:>=10",
  "topic:claude-skills stars:>=10",
  "topic:agent-skill stars:>=10",
  "topic:ai-agent-skills stars:>=10",
  "topic:copilot-skills stars:>=10",
  "topic:skills topic:ai stars:>=10",
];
export const SKILL_TOPICS = [
  "agent-skills",
  "claude-skills",
  "agent-skill",
  "ai-agent-skills",
  "copilot-skills",
  "claude-code",
  "ai-agents",
  "coding-agent",
  "agentic-ai",
  "mcp",
];
export const RESULT_LIMIT = 2000;
export const HISTORY_DAYS = 30;
// GitHub search returns at most 1000 results per query: 10 pages of 100.
export const PAGE_SIZE = 100;
export const SEARCH_PAGES = 10;

const SCORE_WEIGHTS = { stars: 0.55, recency: 0.3, topics: 0.15 };
const RECENCY_HALF_LIFE_DAYS = 180;
const TOPIC_CAP = 3;

function dayOffset(day, offsetDays) {
  return new Date(Date.parse(day) + offsetDays * DAY).toISOString().slice(0, 10);
}

// Weighted rank from stars (log-scaled against the largest result), recency of the last push and topic matches.
export function discoveryScore({ stars, pushedAt, matchedTopics }, maxStars, now = Date.now()) {
  const starTerm = maxStars > 0 ? Math.log1p(stars) / Math.log1p(maxStars) : 0;
  const pushed = Date.parse(pushedAt);
  const ageDays = Number.isNaN(pushed) ? null : Math.max(0, (now - pushed) / DAY);
  const recencyTerm = ageDays === null ? 0 : 0.5 ** (ageDays / RECENCY_HALF_LIFE_DAYS);
  const topicTerm = Math.min(matchedTopics, TOPIC_CAP) / TOPIC_CAP;
  const score =
    SCORE_WEIGHTS.stars * starTerm + SCORE_WEIGHTS.recency * recencyTerm + SCORE_WEIGHTS.topics * topicTerm;
  return Math.round(score * 10_000) / 10_000;
}

// Drops catalogue repositories, archived or forked repositories, those without a description and duplicates.
export function selectDiscovered(items, catalogue) {
  const known = new Set([...catalogue].map((name) => name.toLowerCase()));
  const seen = new Set();
  const selected = [];
  for (const item of items) {
    const key = String(item.full_name ?? "").toLowerCase();
    if (!key || seen.has(key) || known.has(key)) continue;
    if (item.archived || item.fork) continue;
    if (!item.description || !item.description.trim()) continue;
    seen.add(key);
    selected.push(item);
  }
  return selected;
}

// One entry per day, same-day values overwritten, the last HISTORY_DAYS days kept in ascending order.
export function mergeHistory(previous, today, stars) {
  const byDay = new Map((previous ?? []).map((entry) => [entry.date, entry.stars]));
  byDay.set(today, stars);
  const cutoff = dayOffset(today, -(HISTORY_DAYS - 1));
  return [...byDay.entries()]
    .filter(([date]) => date >= cutoff)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([date, value]) => ({ date, stars: value }));
}

function license(item) {
  const spdx = item.license?.spdx_id;
  return spdx && spdx !== "NOASSERTION" ? spdx : null;
}

// Normalised records with history carried over from the previous snapshot, sorted by score and capped.
export function buildRepos({ items, catalogue, previous = [], today, now = Date.now() }) {
  const selected = selectDiscovered(items, catalogue);
  const maxStars = selected.reduce((max, item) => Math.max(max, item.stargazers_count ?? 0), 0);
  const previousByKey = new Map(previous.map((repo) => [repo.fullName.toLowerCase(), repo]));

  const repos = selected.map((item) => {
    const fullName = item.full_name;
    const stars = item.stargazers_count ?? 0;
    const topics = item.topics ?? [];
    const matchedTopics = topics.filter((topic) => SKILL_TOPICS.includes(topic)).length;
    const pushedAt = item.pushed_at ?? null;
    const prior = previousByKey.get(fullName.toLowerCase());
    return {
      fullName,
      name: item.name,
      owner: item.owner?.login ?? fullName.split("/")[0],
      description: item.description.trim(),
      topics,
      stars,
      forks: item.forks_count ?? 0,
      language: item.language ?? null,
      license: license(item),
      pushedAt,
      homepage: item.homepage || null,
      url: item.html_url ?? `https://github.com/${fullName}`,
      score: discoveryScore({ stars, pushedAt, matchedTopics }, maxStars, now),
      history: mergeHistory(prior?.history, today, stars),
    };
  });

  return repos
    .sort((a, b) => b.score - a.score || b.stars - a.stars || a.fullName.localeCompare(b.fullName))
    .slice(0, RESULT_LIMIT);
}

function readSnapshot() {
  const file = path.join(DATA_DIR, "github-skills.json");
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null;
}

// Pages through one search query until a short page or SEARCH_PAGES is reached.
async function searchAll(github, query) {
  const items = [];
  for (let page = 1; page <= SEARCH_PAGES; page += 1) {
    const body = await (
      await github(
        `/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=${PAGE_SIZE}&page=${page}`,
      )
    ).json();
    const batch = body.items ?? [];
    items.push(...batch);
    if (batch.length < PAGE_SIZE) break;
  }
  return items;
}

// Runs every discovery query. If any search fails the previous snapshot is kept unchanged.
export async function refreshDiscovery({ github, catalogue, today, failures, log = console.log, now = Date.now() }) {
  const previous = readSnapshot();
  const items = [];
  let failed = false;
  for (const query of DISCOVERY_QUERIES) {
    try {
      items.push(...(await searchAll(github, query)));
    } catch (error) {
      failed = true;
      failures.push(`discovery ${query}: ${error.message}`);
    }
  }

  if (failed) {
    log("GitHub discovery refresh incomplete; previous snapshot kept.");
    return;
  }

  const repos = buildRepos({ items, catalogue, previous: previous?.repos ?? [], today, now });
  const snapshot = { fetchedAt: new Date(now).toISOString(), queries: DISCOVERY_QUERIES, repos };
  writeFileSync(path.join(DATA_DIR, "github-skills.json"), `${JSON.stringify(snapshot, null, 2)}\n`);
  log(`Tracked ${repos.length} discovered skill repositories`);
}
