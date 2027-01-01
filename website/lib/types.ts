import type { Auth, Deployment, DirectoryKind, McpServerSpec, McpTool, Transport, Trust } from "../scripts/directories.mjs";
import type { CategoryRecord, SetupGuide, Tier } from "../scripts/skills.mjs";
import type { SourceStatus } from "./sources";

export type { Tier };

export type Category = CategoryRecord & { count: number };

// Everything a list, card or search result needs. Kept small because it is shipped to the browser.
export type SkillLite = {
  slug: string;
  name: string;
  repo: string;
  owner: string;
  avatar: string;
  category: string;
  summary: string;
  tags: string[];
  // One hue per tag, parallel to `tags`; every distinct tag in the catalog has its own.
  tagHues: number[];
  tier: Tier;
  stars: number;
  language: string | null;
  added: string;
  featured: boolean;
  isNew: boolean;
  weeklyStars: number | null;
  trendScore: number;
  // The collection entry this skill belongs to, when its repository ships a bundle or is listed as a collection.
  collection: { slug: string; name: string } | null;
};

// One sub-skill inside a bundle, read from its SKILL.md front matter.
export type BundleSkill = {
  name: string;
  description: string;
  path: string;
  url: string;
};

export type Skill = SkillLite & {
  url: string;
  forks: number;
  license: string | null;
  pushedAt: string | null;
  defaultBranch: string;
  archived: boolean;
  contributors: number | null;
  install: string | null;
  setup: SetupGuide | null;
  cloneCommand: string;
  zipUrl: string;
  homepage: string | null;
  body: string;
  skillPath: string | null;
  // Folder of the SKILL.md inside its repository, used to resolve its relative links.
  skillBase: string;
  // Sub-skills of a bundle entry (skillBundle), or null when the entry is a single skill.
  skillBundle: BundleSkill[] | null;
  rank: number;
};

export type CatalogMeta = {
  total: number;
  totalStars: number;
  generatedAt: string | null;
  trendingBasis: "stars" | "activity";
};

export type ViewId = "all" | "featured" | "new" | "latest" | "popular";

// MCP servers, tools and agents share one shape; fields that belong to one kind are null for the others.
export type { DirectoryKind };

export type DirectoryLite = {
  kind: DirectoryKind;
  sourceStatus: SourceStatus;
  slug: string;
  name: string;
  summary: string;
  category: string;
  tags: string[];
  tagHues: number[];
  tier: Tier;
  added: string;
  isNew: boolean;
  stars: number | null;
  // Vendor, or provider for learning resources.
  byline: string;
  avatar: string | null;
  emoji: string | null;
  // Source repository as owner/repo, used to link the owner on GitHub.
  repo: string | null;
  // Whether the repository owner is a GitHub user or organization; null when unknown.
  ownerType: "user" | "organization" | null;
  // Short facts shown on the card, such as trust level or how the tool is deployed.
  badges: string[];
};

// A repository in the trending table, ranked by stars gained per day.
export type TrendingKind = "skills" | DirectoryKind;

export type TrendingRepo = {
  repo: string;
  owner: string;
  name: string;
  summary: string;
  stars: number;
  // Average stars gained per day between the snapshots in the latest week; always at least the minimum growth on this page.
  dailyGrowth: number;
  kinds: TrendingKind[];
  // Catalogue entry for the repository, or null for a discovered repository not in the catalogue yet.
  href: string | null;
  // Catalogue skill page for the repository, or null when it has no skill entry.
  skillHref: string | null;
  // Catalogue page of the repository's entry for each kind; empty for discovered repositories.
  entryHrefs: Partial<Record<TrendingKind, string>>;
  // Directory kinds matched by GitHub topics; only set for discovered repositories outside the catalogue.
  topicKinds: DirectoryKind[];
  githubUrl: string;
  inCatalogue: boolean;
};

// A repository holding catalogue skills, ranked by stars on the repositories page.
export type SkillRepository = {
  repo: string;
  owner: string;
  name: string;
  avatar: string;
  summary: string;
  stars: number;
  // Skills in the repository's bundle, or the number of its catalogue entries when each skill stands alone.
  skillCount: number;
  categories: { id: string; name: string; hue: number }[];
  // Catalogue entries the repository has; more than one when it is listed skill by skill.
  entries: number;
  // Catalogue page for the repository's main entry.
  href: string;
  githubUrl: string;
  official: boolean;
  // Weighted rank score: stars damped, then skill depth, freshness, editorial tier and official source.
  score: number;
  // Average stars gained per day over the latest week, or null when the star history has fewer than two snapshots.
  dailyGrowth: number | null;
};

// A skill repository found on GitHub by topic search; growth is stars gained per day, or null when history is too short.
export type DiscoveredRepo = {
  fullName: string;
  name: string;
  owner: string;
  description: string;
  topics: string[];
  stars: number;
  forks: number;
  language: string | null;
  license: string | null;
  pushedAt: string | null;
  homepage: string | null;
  url: string;
  score: number;
  growth: number | null;
  // Catalogue categories matched from topics and description by keyword rules; empty when none match.
  categories: { id: string; name: string; hue: number }[];
};

// The committed GitHub discovery snapshot; stale when fetched more than 14 days ago.
export type GithubDiscovery = {
  fetchedAt: string | null;
  stale: boolean;
  repos: DiscoveredRepo[];
};

export type DirectoryItem = DirectoryLite & {
  body: string;
  repo: string | null;
  path: string | null;
  url: string | null;
  homepage: string | null;
  docs: string | null;
  language: string | null;
  forks: number | null;
  license: string | null;
  pushedAt: string | null;
  contributors: number | null;
  archived: boolean;
  // MCP servers
  trust: Trust | null;
  transports: Transport[];
  auth: Auth | null;
  endpoint: string | null;
  setup: SetupGuide | null;
  server: McpServerSpec | null;
  tools: McpTool[];
  // Tools
  deployment: Deployment | null;
  languages: string[];
  pricing: string | null;
  why: string | null;
};
