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
