import type { DirectoryKind } from "./types";

// Copy and labels for the three directories. Plain data, so server and client components can both import it.
export type DirectoryInfo = {
  kind: DirectoryKind;
  href: string;
  nav: string;
  singular: string;
  plural: string;
  title: string;
  intro: string;
  placeholder: string;
  // Heading above the primary call to action on a detail page.
  actionLabel: string;
  about: {
    before: string;
    accent: string;
    paragraphs: string[];
  };
};

export const DIRECTORY_INFO: Record<DirectoryKind, DirectoryInfo> = {
  mcp: {
    kind: "mcp",
    href: "/mcp/",
    nav: "MCP",
    singular: "MCP server",
    plural: "MCP servers",
    title: "MCP servers",
    intro: "Connect your agent to services, documents and developer tools through Model Context Protocol servers.",
    placeholder: "Search by name, vendor or tag",
    actionLabel: "Connect",
    about: {
      before: "About MCP",
      accent: "servers",
      paragraphs: [
        "Model Context Protocol (MCP) servers give your agent a standard way to reach services, documents and developer tools outside its context. Each server exposes a set of tools, resources or prompts that any MCP-compatible client can call.",
        "Every listing shows the transport, authentication and setup steps a server needs. Check which credentials and permissions an MCP server asks for before connecting it to your workspace.",
      ],
    },
  },
  tools: {
    kind: "tools",
    href: "/tools/",
    nav: "Tools",
    singular: "tool",
    plural: "tools",
    title: "Agent tools",
    intro: "Explore frameworks, coding agents and services for building, running and observing agent workflows.",
    placeholder: "Search by name, vendor or tag",
    actionLabel: "Get started",
    about: {
      before: "About agent",
      accent: "tools",
      paragraphs: [
        "Agent tools cover the software around the model: frameworks that add state and tools to the loop, coding agents and CLIs, observability and evaluation platforms, sandboxes, memory, orchestration and hosting.",
        "Choose a tool based on where your agent runs and how you want to observe or control it. Most entries link to the upstream repository and docs so you can check maintenance and licensing before adopting one.",
      ],
    },
  },
  agents: {
    kind: "agents",
    href: "/agents/",
    nav: "Agents",
    singular: "agent",
    plural: "agents",
    title: "Agents",
    intro: "Find reusable agent roles for focused work, from reviewing code to writing and design.",
    placeholder: "Search by role, topic or tag",
    actionLabel: "Use it",
    about: {
      before: "About",
      accent: "agents",
      paragraphs: [
        "An agent is a reusable set of instructions that tells a coding agent how to approach a specific job, from reviewing a pull request to writing documentation or designing an interface.",
        "Agent entries describe a way of working rather than a product. Copy the instructions into your own agent configuration or follow the linked source to see how the role is maintained.",
      ],
    },
  },
  learning: {
    kind: "learning",
    href: "/learning/",
    nav: "Learning",
    singular: "resource",
    plural: "resources",
    title: "AI learning",
    intro: "Explore courses and guides for learning AI, language models, agents and responsible development.",
    placeholder: "Search by topic, provider or tag",
    actionLabel: "Start learning",
    about: {
      before: "About AI",
      accent: "learning",
      paragraphs: [
        "These courses, guides and references cover the foundations of artificial intelligence, machine learning, large language models, agents and responsible AI practice.",
        "Most resources are free to read online and come from established publishers. Browse by category or use the search above to find material for the stage you are at.",
      ],
    },
  },
};

export const TRUST_LABEL = { official: "Official", verified: "Verified", community: "Community" } as const;
export const AUTH_LABEL = { none: "No sign-in", "api-key": "API key", oauth: "OAuth", token: "Access token" } as const;
export const DEPLOYMENT_LABEL = { "self-hosted": "Self-hosted", hosted: "Hosted", hybrid: "Self-hosted or hosted" } as const;
export const TRANSPORT_LABEL = { stdio: "stdio", http: "Streamable HTTP", sse: "SSE" } as const;

export const TRUST_NOTE = {
  official: "Published by the vendor of the service it connects to.",
  verified: "Reviewed by us, but not published by the service's vendor.",
  community: "Published by an independent author. Read the code before you trust it with credentials.",
} as const;
