// GitHub topics that place a repository outside the catalogue in a directory kind's discovery list.
export const DIRECTORY_DISCOVERY_TOPICS = {
  mcp: ["mcp", "model-context-protocol", "mcp-server", "mcp-servers"],
  tools: ["coding-agent", "agent-framework", "agent-frameworks", "agent-tools", "agent-memory"],
  agents: ["ai-agents", "autonomous-agents", "agentic-ai", "computer-use", "browser-agent"],
  learning: ["ai-for-beginners", "generative-ai-for-beginners", "machine-learning-for-beginners"],
};

export function matchesTrendingKind(repo, kind) {
  return repo.inCatalogue && repo.kinds.includes(kind);
}

// GitHub candidates outside the catalogue count as skill discoveries; catalogue repos must be skills.
export function matchesSkillDiscovery(repo) {
  return !repo.inCatalogue || matchesTrendingKind(repo, "skills");
}

// Catalogue repos must have an entry of the kind; outside-catalogue candidates must match the kind's topics.
export function matchesDirectoryDiscovery(repo, kind) {
  return repo.inCatalogue ? matchesTrendingKind(repo, kind) : repo.topicKinds.includes(kind);
}

// Directory kinds whose discovery topics appear in a candidate's GitHub topics.
export function topicKindsFor(topics = []) {
  return Object.keys(DIRECTORY_DISCOVERY_TOPICS).filter((kind) =>
    DIRECTORY_DISCOVERY_TOPICS[kind].some((topic) => topics.includes(topic)),
  );
}