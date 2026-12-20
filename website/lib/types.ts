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

export type ViewId = "all" | "featured" | "trending" | "new" | "latest" | "popular";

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
  // Vendor for MCP servers and tools, author for agents.
  byline: string;
  avatar: string | null;
  emoji: string | null;
  // Short facts shown on the card, such as trust level or how the tool is deployed.
  badges: string[];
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
  // Agents
  opening: string | null;
  questions: string[];
};
