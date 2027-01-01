import type { ReactNode, SVGProps } from "react";

const glyphs: Record<string, ReactNode> = {
  // stacked library shelf
  collections: (
    <>
      <rect x="3" y="4" width="5" height="16" rx="1" />
      <rect x="10" y="4" width="5" height="16" rx="1" />
      <path d="m17 5 4 1-3.5 14-4-1z" />
    </>
  ),
  // branching flow
  workflows: (
    <>
      <circle cx="6" cy="5" r="2" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="12" r="2" />
      <path d="M6 7v10M8 12h8" />
    </>
  ),
  // palette
  design: (
    <>
      <path d="M12 3a9 9 0 0 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.3-1-1.6-1-2.5 0-.9.8-1.6 1.8-1.6H18a3 3 0 0 0 3-3C21 6.5 17 3 12 3Z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10" cy="7.5" r="1" />
      <circle cx="15" cy="7.5" r="1" />
    </>
  ),
  // megaphone
  growth: (
    <>
      <path d="M3 11v2l14 5V6L3 11Z" />
      <path d="M17 9a4 4 0 0 1 0 6" />
      <path d="M6 14v3a2 2 0 0 0 2 2h1" />
    </>
  ),
  // shield with check
  quality: (
    <>
      <path d="M12 3 4 6v6c0 4.5 3.4 7.8 8 9 4.6-1.2 8-4.5 8-9V6z" />
      <path d="m8.5 12 2.5 2.5L16 10" />
    </>
  ),
  // code brackets
  languages: (
    <>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
    </>
  ),
  // terminal prompt
  tooling: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </>
  ),
  // gauge
  efficiency: (
    <>
      <path d="M4 15a8 8 0 1 1 16 0" />
      <path d="m12 15 4-4" />
    </>
  ),
  // open book
  research: (
    <>
      <path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z" />
    </>
  ),
};

const fallback: ReactNode = (
  <>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
    <circle cx="12" cy="12" r="3" />
  </>
);

const aliases: Record<string, string> = {
  "developer-tools": "tooling",
  "docs-knowledge": "research",
  "web-data": "research",
  utilities: "tooling",
  "agent-frameworks": "workflows",
  "coding-agents": "tooling",
  observability: "quality",
  sandboxes: "collections",
  memory: "collections",
  programming: "languages",
  writing: "research",
  productivity: "efficiency",
};

export function CategoryIcon({ id, ...props }: { id: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable={false}
      {...props}
    >
      {glyphs[aliases[id] ?? id] ?? fallback}
    </svg>
  );
}
