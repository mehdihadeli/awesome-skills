import { DIRECTORY_INFO } from "@/lib/directory-config";
import type { DirectoryKind, SkillRepository, TrendingRepo } from "@/lib/types";
import { BestSection, type BestKind } from "./BestSection";
import type { RepositoryNoun } from "./RepositoryTable";

const NOUNS: Partial<Record<DirectoryKind, RepositoryNoun>> = {
  mcp: { heading: "Servers", singular: "server", plural: "servers" },
  tools: { heading: "Tools", singular: "tool", plural: "tools" },
  agents: { heading: "Agents", singular: "agent", plural: "agents" },
  learning: { heading: "Courses", singular: "course", plural: "courses" },
};

type Props = { kind: DirectoryKind; repositories: SkillRepository[]; discovery: TrendingRepo[] };

// Best section for the MCP and tools pages: a "Best" tab and a "GitHub discovery" tab, as on the skills page.
export function BestDirectory({ kind, repositories, discovery }: Props) {
  const noun = NOUNS[kind];
  if (!noun || repositories.length === 0) return null;

  return (
    <BestSection
      kind={kind as BestKind}
      title={DIRECTORY_INFO[kind].plural}
      repositories={repositories}
      discovery={discovery}
      noun={noun}
      className="mt-16 border-t border-line pt-10"
    />
  );
}
