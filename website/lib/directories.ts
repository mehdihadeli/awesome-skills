import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { directoryRepo, KINDS, loadDirectoryCategories, loadDirectoryFiles, validateDirectory } from "../scripts/directories.mjs";
import { DATA_DIR } from "../scripts/skills.mjs";
import { DEPLOYMENT_LABEL } from "./directory-config";
import { directorySource } from "./sources";
import type { Category, DirectoryItem, DirectoryKind, DirectoryLite } from "./types";

type RepoFacts = {
  stars: number;
  forks: number;
  language: string | null;
  license: string | null;
  pushedAt: string | null;
  defaultBranch?: string;
  archived: boolean;
  contributors?: number | null;
  owner: string;
  avatar: string;
};

const DAY = 86_400_000;
const NEW_WINDOW_DAYS = 7;

function build() {
  const now = Date.now();
  const categories = loadDirectoryCategories();
  const githubFile = path.join(DATA_DIR, "github.json");
  const github: { repos: Record<string, RepoFacts> } = existsSync(githubFile) ? JSON.parse(readFileSync(githubFile, "utf8")) : { repos: {} };
  const ownersFile = path.join(DATA_DIR, "owners.json");
  const ownerTypes: Record<string, "user" | "organization"> = existsSync(ownersFile) ? JSON.parse(readFileSync(ownersFile, "utf8")) : {};

  const result = {} as Record<DirectoryKind, { items: DirectoryItem[]; categories: Category[] }>;

  for (const kind of KINDS) {
    const entries = loadDirectoryFiles(kind);
    const errors = validateDirectory(kind, entries, categories[kind]);
    if (errors.length > 0) throw new Error(`Invalid ${kind} files:\n${errors.join("\n")}`);

    const items: DirectoryItem[] = entries.map(({ slug, data, body }) => {
      const repo = directoryRepo(kind, data);
      const facts = repo ? github.repos[repo] : undefined;
      const ownerType = repo ? (ownerTypes[repo.split("/")[0].toLowerCase()] ?? null) : null;
      const byline = data.vendor ?? "";
      const badges =
        kind === "mcp"
          ? [(data.transports ?? []).map((item) => (item === "http" ? "HTTP" : item === "sse" ? "SSE" : item)).join(" · ")]
          : kind === "tools"
            ? [DEPLOYMENT_LABEL[data.deployment ?? "self-hosted"], data.pricing ?? ""]
            : [];

      return {
        kind,
        sourceStatus: directorySource(kind, data.trust ?? null, repo ?? null),
        slug,
        name: data.name,
        summary: data.summary,
        category: data.category,
        tags: data.tags ?? [],
        tagHues: [],
        tier: data.tier,
        added: data.added,
        isNew: now - Date.parse(data.added) <= NEW_WINDOW_DAYS * DAY,
        stars: facts?.stars ?? null,
        byline,
        avatar: facts?.avatar ?? (repo ? `https://github.com/${repo.split("/")[0]}.png?size=96` : null),
        emoji: data.emoji ?? null,
        badges: badges.filter(Boolean),
        body,
        repo: repo ?? null,
        ownerType,
        path: data.path ?? null,
        url: repo ? `https://github.com/${repo}${data.path ? `/tree/${facts?.defaultBranch ?? "main"}/${data.path}` : ""}` : null,
        homepage: data.homepage ?? null,
        docs: data.docs ?? null,
        language: data.language ?? facts?.language ?? null,
        forks: facts?.forks ?? null,
        license: data.license ?? facts?.license ?? null,
        pushedAt: facts?.pushedAt ?? null,
        contributors: facts?.contributors ?? null,
        archived: facts?.archived ?? false,
        trust: data.trust ?? null,
        transports: data.transports ?? [],
        auth: data.auth ?? null,
        endpoint: data.endpoint ?? null,
        setup: data.setup ?? null,
        server: data.server ?? null,
        tools: data.tools ?? [],
        deployment: data.deployment ?? null,
        languages: data.languages ?? [],
        pricing: data.pricing ?? null,
        why: data.why ?? null,
      };
    });

    // Popular first when GitHub data exists; entries without facts fall back to the newest.
    items.sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1) || b.added.localeCompare(a.added) || a.name.localeCompare(b.name));

    // Golden-angle steps over the sorted tag list give every distinct tag its own hue.
    const tagHue = new Map([...new Set(items.flatMap((item) => item.tags))].sort().map((tag, index) => [tag, Math.round((index * 137.508) % 360)]));
    for (const item of items) item.tagHues = item.tags.map((tag) => tagHue.get(tag) ?? 293);

    const counts = new Map<string, number>();
    for (const item of items) counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    result[kind] = { items, categories: categories[kind].map((category) => ({ ...category, count: counts.get(category.id) ?? 0 })) };
  }

  return result;
}

let cache: ReturnType<typeof build> | undefined;
const directory = () => (cache ??= build());

export const getDirectoryItems = (kind: DirectoryKind) => directory()[kind].items;
export const getDirectoryItem = (kind: DirectoryKind, slug: string) => directory()[kind].items.find((item) => item.slug === slug);
export const getDirectoryCategories = (kind: DirectoryKind) => directory()[kind].categories;

export function toDirectoryLite(item: DirectoryItem): DirectoryLite {
  const { kind, sourceStatus, slug, name, summary, category, tags, tagHues, tier, added, isNew, stars, byline, avatar, emoji, repo, ownerType, badges } = item;
  return { kind, sourceStatus, slug, name, summary, category, tags, tagHues, tier, added, isNew, stars, byline, avatar, emoji, repo, ownerType, badges };
}

export function getRelatedItems(item: DirectoryItem, limit = 3) {
  return getDirectoryItems(item.kind)
    .filter((other) => other.slug !== item.slug)
    .map((other) => ({ other, points: (other.category === item.category ? 3 : 0) + other.tags.filter((tag) => item.tags.includes(tag)).length }))
    .filter(({ points }) => points > 0)
    .sort((a, b) => b.points - a.points || (b.other.stars ?? 0) - (a.other.stars ?? 0))
    .slice(0, limit)
    .map(({ other }) => other);
}
