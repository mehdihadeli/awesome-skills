"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useRef, type KeyboardEvent } from "react";
import type { SkillRepository, TrendingRepo } from "@/lib/types";
import { chip } from "@/lib/ui";
import { GithubDiscoveryTable } from "./GithubDiscoveryTable";
import { RepositoryTable, type RepositoryNoun } from "./RepositoryTable";

export type BestKind = "skills" | "mcp" | "tools" | "agents" | "learning";

type Tab = "repos" | "github";

// Wording of the GitHub discovery list for each kind.
const LABEL: Record<BestKind, string> = {
  skills: "skill repositories",
  mcp: "MCP server repositories",
  tools: "tool repositories",
  agents: "agent repositories",
  learning: "learning repositories",
};

const PAGE = 12;

const tabClass = `${chip} aria-selected:border-accent-fg aria-selected:bg-accent-soft aria-selected:text-accent-soft-fg`;

type Props = {
  kind: BestKind;
  // Plural title used in the heading and tab labels, e.g. "skills" or "MCP servers".
  title: string;
  repositories: SkillRepository[];
  discovery: TrendingRepo[];
  // Directory wording for the repositories tab; skills use the default wording and show growth.
  noun?: RepositoryNoun;
  className?: string;
};

export function BestSection({ kind, title, repositories, discovery, noun, className = "mt-16" }: Props) {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const refs = useRef<(HTMLAnchorElement | null)[]>([]);

  const TABS: { id: Tab; label: string }[] = [
    { id: "repos", label: `Best ${title}` },
    { id: "github", label: "GitHub discovery" },
  ];
  const tab: Tab = params.get("best") === "github" ? "github" : "repos";

  // The tab lives in the address as best=github; the Best tab leaves the address without it.
  const hrefFor = (id: Tab) => {
    const next = new URLSearchParams(params.toString());
    if (id === "github") next.set("best", "github");
    else next.delete("best");
    const search = next.toString();
    return `${pathname}${search ? `?${search}` : ""}`;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = TABS.findIndex((item) => item.id === tab);
    let target: number | null = null;
    if (event.key === "ArrowRight") target = (index + 1) % TABS.length;
    else if (event.key === "ArrowLeft") target = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = TABS.length - 1;
    if (target === null) return;
    event.preventDefault();
    refs.current[target]?.focus();
    router.push(hrefFor(TABS[target].id), { scroll: false });
  };

  return (
    <section aria-labelledby={`best-${kind}-title`} className={className}>
      <h2 id={`best-${kind}-title`} className="display title-section">
        Best <em className="title-accent">{title}</em>
      </h2>
      <div role="tablist" aria-label={`Best ${title} view`} className="mt-5 flex flex-wrap gap-2" onKeyDown={onKeyDown}>
        {TABS.map((item, index) => (
          <Link
            key={item.id}
            ref={(element) => {
              refs.current[index] = element;
            }}
            id={`best-tab-${item.id}`}
            href={hrefFor(item.id)}
            role="tab"
            aria-selected={tab === item.id}
            aria-controls={`best-${kind}-panel`}
            tabIndex={tab === item.id ? 0 : -1}
            scroll={false}
            className={tabClass}
          >
            {item.label}
          </Link>
        ))}
      </div>
      <div id={`best-${kind}-panel`} role="tabpanel" aria-labelledby={`best-tab-${tab}`} className="mt-5">
        {tab === "repos" ? (
          <RepositoryTable repos={repositories} pageSize={PAGE} layout="cards" showGrowth={kind === "skills"} noun={noun} />
        ) : (
          <GithubDiscoveryTable
            kind={kind}
            label={LABEL[kind]}
            discovery={discovery}
            backHref={hrefFor("repos")}
            backLabel={`See Best ${title}`}
          />
        )}
      </div>
    </section>
  );
}
