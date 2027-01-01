// Keyword rules that give GitHub discovery repositories catalogue categories.
// Each rule list is matched against the repository topics and description, lowercased.
// A keyword matches whole words only, with an optional plural "s"; keywords that start or end
// with a symbol (".net", "c#") skip the boundary on that side.
const CATEGORY_KEYWORDS = {
  collections: ["awesome", "collection", "collections", "curated", "bundle", "bundles"],
  workflows: ["workflow", "spec-driven", "tdd", "test-driven", "methodology", "planning"],
  design: ["design", "ui", "ux", "css", "tailwind", "figma", "diagram", "typography", "design-system", "shadcn"],
  quality: ["review", "code-review", "testing", "test", "tests", "lint", "linting", "qa", "quality", "static-analysis"],
  languages: ["typescript", "javascript", "python", "rust", "golang", "java", "php", "ruby", "react", "vue", "svelte", "django", "flask", "fastapi"],
  tooling: ["cli", "installer", "marketplace", "plugin", "mcp", "package-manager"],
  efficiency: ["token", "tokens", "compression", "compress", "context-window", "context-engineering"],
  research: ["research", "documentation", "docs", "paper", "papers", "literature"],
  dotnet: ["dotnet", ".net", "c#", "csharp", "blazor", "nuget", "maui", "aspnet"],
  "agent-building": ["agent-sdk", "agent-framework", "multi-agent", "orchestration", "orchestrator", "langchain", "langgraph", "crewai", "autogen", "llamaindex"],
  "web-apps": ["frontend", "backend", "fullstack", "full-stack", "web", "webapp", "web-app", "website", "api", "express", "nextjs"],
  "data-ai": ["database", "sql", "postgres", "sqlite", "data-science", "data-analysis", "machine-learning", "ml", "rag", "embedding", "vector", "dataset", "llm", "pandas"],
  "cloud-ops": ["aws", "azure", "gcp", "kubernetes", "k8s", "docker", "devops", "terraform", "bicep", "ci-cd", "deploy", "deployment", "cloud", "observability", "monitoring", "helm", "serverless", "infrastructure"],
  security: ["security", "secure", "vulnerability", "pentest", "penetration-testing", "threat", "threat-model", "audit", "secrets", "owasp", "supply-chain", "cve"],
  growth: ["marketing", "seo", "copywriting", "newsletter", "growth", "sales", "social-media", "lead-generation"],
  documents: ["pdf", "docx", "pptx", "xlsx", "spreadsheet", "document", "documents"],
  mobile: ["mobile", "ios", "android", "react-native", "flutter", "swift", "swiftui", "kotlin", "jetpack-compose", "expo"],
  productivity: ["productivity", "note", "notes", "todo", "obsidian", "calendar", "email", "inbox", "notion", "second-brain"],
};

// Builds one regular expression source for a keyword, adding word boundaries only where the keyword starts or ends with a letter or digit.
function toPattern(word) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const start = /^[a-z0-9]/.test(word) ? "(?<![a-z0-9])" : "";
  const end = /[a-z0-9]$/.test(word) ? "s?(?![a-z0-9])" : "";
  return `${start}${escaped}${end}`;
}

const PATTERNS = new Map(
  Object.entries(CATEGORY_KEYWORDS).map(([id, words]) => [id, new RegExp(words.map(toPattern).join("|"))]),
);

// Returns the catalogue categories a discovered repository matches, in catalogue order; empty when no rule matches.
export function discoveryCategories(repo, categories) {
  const text = `${repo.topics.join(" ")} ${repo.description}`.toLowerCase();
  return categories
    .filter((category) => PATTERNS.get(category.id)?.test(text))
    .map(({ id, name, hue }) => ({ id, name, hue }));
}

export { CATEGORY_KEYWORDS };
