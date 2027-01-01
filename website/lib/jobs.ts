import type { SkillLite } from "./types";

// A job is a loose collection of tags that a person in that role would look for.
// Matching stays tag-based so a count always equals what clicking the job shows.
export type Job = {
  id: string;
  label: string;
  // Key understood by JobIcon.
  icon: string;
  hue: number;
  tags: string[];
};

export const JOBS: Job[] = [
  {
    id: "web-design",
    label: "Web design",
    icon: "web-design",
    hue: 320,
    tags: ["design", "ui", "ui-ux", "ui-design", "frontend", "landing-page", "redesign", "dashboard", "mockups", "prototype"],
  },
  {
    id: "coding",
    label: "Coding and review",
    icon: "coding",
    hue: 235,
    tags: ["code-review", "review", "testing", "debugging", "engineering", "tdd", "refactoring", "pull-requests", "performance", "typescript", "coding-habits", "simplicity"],
  },
  {
    id: "design-systems",
    label: "Design systems",
    icon: "design-systems",
    hue: 285,
    tags: ["design-system", "design-systems", "design-tokens", "ui-components", "components", "shadcn", "radix", "tailwind", "design-md", "css", "registry", "wcag", "apple-hig", "material-design", "design-rules"],
  },
  {
    id: "video",
    label: "Video and animation",
    icon: "video",
    hue: 265,
    tags: ["video", "animation", "animations", "remotion", "gsap", "scrolltrigger", "scroll", "motion", "rendering", "media", "demo-video", "launch-video", "screen-recording", "3d", "threejs", "webgl", "interactive"],
  },
  {
    id: "writing",
    label: "Writing and editing",
    icon: "writing",
    hue: 30,
    tags: ["writing", "prose", "editing", "style", "editorial", "content", "citations"],
  },
  {
    id: "marketing",
    label: "Marketing and growth",
    icon: "marketing",
    hue: 55,
    tags: ["marketing", "cro", "copywriting", "campaigns", "growth", "proposals", "agency", "conversion"],
  },
  {
    id: "seo",
    label: "SEO and AI search",
    icon: "seo",
    hue: 200,
    tags: ["seo", "geo", "aeo", "ai-search", "technical-seo", "core-web-vitals", "schema", "backlinks", "e-e-a-t", "llms-txt"],
  },
  {
    id: "social",
    label: "Social media",
    icon: "social",
    hue: 190,
    tags: ["social-media", "content", "publishing", "newsletter", "linkedin", "reels", "twitter", "x", "threads", "cms", "sanity", "wordpress", "groq"],
  },
  {
    id: "email",
    label: "Email",
    icon: "email",
    hue: 15,
    tags: ["email", "transactional-email", "react-email", "deliverability", "resend"],
  },
  {
    id: "documents",
    label: "Documents and slides",
    icon: "documents",
    hue: 180,
    tags: ["documents", "document-processing", "ocr", "redaction", "powerpoint", "presentations", "slides", "extraction"],
  },
  {
    id: "data",
    label: "Data and analytics",
    icon: "data",
    hue: 140,
    tags: ["database", "sql", "analytics", "olap", "data-viz", "visualization", "charts", "d3js", "dataviz", "etl", "data-pipeline", "science", "real-time"],
  },
  {
    id: "ai",
    label: "AI and machine learning",
    icon: "ai",
    hue: 255,
    tags: ["ml", "models", "datasets", "training", "inference", "mlops", "ai-agents", "image-generation", "openai", "foundry", "huggingface", "generative-ui"],
  },
  {
    id: "cloud",
    label: "Cloud and DevOps",
    icon: "cloud",
    hue: 95,
    tags: ["aws", "azure", "cloud", "terraform", "iac", "infrastructure", "serverless", "deployment", "containers", "cloudflare", "workers", "wrangler", "alibaba-cloud", "openapi"],
  },
  {
    id: "security",
    label: "Security",
    icon: "security",
    hue: 5,
    tags: ["security", "security-audit", "static-analysis", "secrets", "vulnerability-detection", "threat-modeling", "dependency-scanning", "codeql", "semgrep", "sarif", "integrity", "drift-detection", "git-safety", "auth", "authentication", "oauth", "env-vars"],
  },
  {
    id: "mobile",
    label: "Mobile apps",
    icon: "mobile",
    hue: 300,
    tags: ["ios", "mobile", "react-native", "expo", "swiftui", "swift", "xcode", "liquid-glass", "simulator"],
  },
  {
    id: "qa",
    label: "Testing and QA",
    icon: "qa",
    hue: 20,
    tags: ["testing", "e2e", "playwright", "qa", "interface", "accessibility", "audit", "pairwise-testing", "combinatorial", "test-optimization", "browser", "review", "simulator"],
  },
  {
    id: "research",
    label: "Research",
    icon: "research",
    hue: 205,
    tags: ["research", "citations", "systematic-review", "academic", "synthesis", "web-scraping", "crawling", "reverse-engineering", "notebooklm", "documentation"],
  },
  {
    id: "agents",
    label: "Agents and automation",
    icon: "agents",
    hue: 275,
    tags: ["agents", "agent-building", "multi-agent", "orchestration", "autonomous", "agent-skills", "mcp", "automation", "harness", "workflow", "planning", "decomposition", "knowledge-graph", "context"],
  },
  {
    id: "dotnet",
    label: ".NET and C#",
    icon: "dotnet",
    hue: 250,
    tags: ["dotnet", "csharp", "aspnet", "ef-core", "msbuild", "roslyn", "architecture", "clean-architecture", "ddd", "cqrs"],
  },
  {
    id: "productivity",
    label: "Productivity",
    icon: "productivity",
    hue: 40,
    tags: ["productivity", "notes", "obsidian", "planning", "crm", "product-management", "relationships", "local-first", "tutoring", "markdown"],
  },
];

const byId = new Map(JOBS.map((job) => [job.id, job]));
const tagSets = new Map(JOBS.map((job) => [job.id, new Set(job.tags)]));

export const getJob = (id: string) => byId.get(id);

export function matchesJob(skill: Pick<SkillLite, "tags">, id: string): boolean {
  const tags = tagSets.get(id);
  return tags ? skill.tags.some((tag) => tags.has(tag)) : false;
}
