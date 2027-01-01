import type { DirectoryKind, TrendingKind, TrendingRepo } from "./types";

export const DIRECTORY_DISCOVERY_TOPICS: Record<"mcp" | "tools" | "agents" | "learning", string[]>;

export function matchesTrendingKind(repo: TrendingRepo, kind: TrendingKind): boolean;

export function matchesSkillDiscovery(repo: TrendingRepo): boolean;

export function matchesDirectoryDiscovery(repo: TrendingRepo, kind: DirectoryKind): boolean;

export function topicKindsFor(topics?: string[]): DirectoryKind[];