export const ROOT: string;
export const CONTENTS_DIR: string;
export const SKILLS_DIR: string;
export const DATA_DIR: string;

export type CategoryRecord = { id: string; name: string; blurb: string; hue: number };

export const SETUP_KINDS: readonly SetupKind[];

export const TIERS: readonly Tier[];
export type Tier = "cornerstone" | "reliable" | "emerging";

export type SetupKind = "skills-cli" | "plugin" | "package" | "mcp" | "app" | "ci" | "manual";
export type SetupStep = { run: string; note?: string };
export type SetupMethod = { id: string; label: string; kind: SetupKind; note?: string; steps: SetupStep[] };
export type SetupGuide = { requires?: string; docs?: string; methods: SetupMethod[] };

export type SkillFile = {
  slug: string;
  file: string;
  data: {
    name: string;
    repo: string;
    category: string;
    summary: string;
    tags?: string[];
    added: string;
    tier: Tier;
    install?: string;
    homepage?: string;
    setup?: SetupGuide;
    skillPath?: string;
    skillBundle?: string;
  };
  body: string;
};

export function loadCategories(): CategoryRecord[];
export function loadSkillFiles(): SkillFile[];
export function validateSkills(entries: SkillFile[], categories: CategoryRecord[]): string[];
export function validateSetup(setup: unknown, fail: (message: string) => void): void;
