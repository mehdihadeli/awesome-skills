export type SourceStatus = "official" | "verified" | "community" | "unclassified";

const officialSkillRepos = new Set(["anthropics/skills", "dotnet/skills", "microsoftdocs/mcp", "vercel-labs/agent-skills", "vercel-labs/skills"]);
const officialToolRepos = new Set(["google-gemini/gemini-cli", "microsoft/agent-framework", "openai/openai-agents-python"]);

export function skillSource(repo: string): SourceStatus {
  return officialSkillRepos.has(repo.toLowerCase()) ? "official" : "unclassified";
}

export function directorySource(kind: string, trust: SourceStatus | null, repo: string | null): SourceStatus {
  if (kind === "mcp") return trust ?? "unclassified";
  if (kind === "tools" && repo && officialToolRepos.has(repo.toLowerCase())) return "official";
  return "unclassified";
}