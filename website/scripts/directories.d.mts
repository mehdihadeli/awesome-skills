import type { CategoryRecord, SetupGuide, Tier } from "./skills.mjs";

export type DirectoryKind = "mcp" | "tools" | "agents" | "learning";
export const KINDS: readonly DirectoryKind[];

export type Trust = "official" | "verified" | "community";
export type Transport = "stdio" | "http" | "sse";
export type Auth = "none" | "api-key" | "oauth" | "token";
export type Deployment = "self-hosted" | "hosted" | "hybrid";

export type McpTool = { name: string; description: string };
export type McpServerSpec = {
  name: string;
  command?: string;
  args?: string[];
  env?: Record<string, string>;
  url?: string;
  headers?: Record<string, string>;
  httpStart?: string;
  httpNote?: string;
};

export type DirectoryData = {
  name: string;
  category: string;
  summary: string;
  tier: Tier;
  tags?: string[];
  added: string;
  repo?: string;
  path?: string;
  homepage?: string;
  docs?: string;
  vendor?: string;
  language?: string;
  // MCP servers
  trust?: Trust;
  transports?: Transport[];
  auth?: Auth;
  endpoint?: string;
  setup?: SetupGuide;
  server?: McpServerSpec;
  tools?: McpTool[];
  // Tools
  deployment?: Deployment;
  languages?: string[];
  pricing?: string;
  license?: string;
  why?: string;
  // Optional icon shown on the card.
  emoji?: string;
};

export type DirectoryFile = { slug: string; file: string; data: DirectoryData; body: string };

export function loadDirectoryCategories(): Record<DirectoryKind, CategoryRecord[]>;
export function loadDirectoryFiles(kind: DirectoryKind): DirectoryFile[];
export function directoryRepo(kind: DirectoryKind, data: DirectoryData): string | undefined;
export function validateDirectory(kind: DirectoryKind, entries: DirectoryFile[], categories: CategoryRecord[]): string[];
