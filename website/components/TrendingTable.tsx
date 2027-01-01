"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { compact, full, plural } from "@/lib/format";
import { REPO_URL } from "@/lib/site";
import { githubProfileUrl } from "@/lib/owner-links.mjs";
import { matchesTrendingKind } from "@/lib/trending-filter.mjs";
import type { TrendingKind, TrendingRepo } from "@/lib/types";
import { GitHubIcon } from "./Icons";

type FilterId = "all" | TrendingKind | "outside";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "skills", label: "Skills" },
  { id: "agents", label: "Agents" },
  { id: "mcp", label: "MCP" },
  { id: "tools", label: "Tools" },
  { id: "learning", label: "Learning" },
  { id: "outside", label: "Not in catalogue" },
];

const KIND_LABEL: Record<TrendingKind, string> = {
  skills: "Skill",
  agents: "Agent",
  mcp: "MCP server",
  tools: "Tool",
  learning: "Learning",
};

const matchesFilter = (repo: TrendingRepo, filter: FilterId) => {
  if (filter === "all") return true;
  if (filter === "outside") return !repo.inCatalogue;
  return matchesTrendingKind(repo, filter);
};

const filterClass =
  "inline-flex min-h-9 items-center rounded-full border border-line bg-surface px-4 text-sm font-semibold text-muted transition-colors hover:border-accent-fg hover:text-accent-fg aria-pressed:border-transparent aria-pressed:bg-accent aria-pressed:text-on-accent";

const suggestUrl = (repo: TrendingRepo) =>
  `${REPO_URL}/issues/new?title=${encodeURIComponent(`Add ${repo.repo}`)}&body=${encodeURIComponent(`Repository: ${repo.githubUrl}\n\nWhy it belongs:\n`)}`;

export function TrendingTable({ repos }: { repos: TrendingRepo[] }) {
  const [filter, setFilter] = useState<FilterId>("all");
  const filters = useMemo(
    () =>
      FILTERS.filter(({ id }) => {
        if (id === "all" || id === "outside") return id === "all" || repos.some((repo) => !repo.inCatalogue);
        return repos.some((repo) => matchesFilter(repo, id));
      }),
    [repos],
  );
  const list = useMemo(() => repos.filter((repo) => matchesFilter(repo, filter)), [filter, repos]);

  return (
    <div>
      <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
        {filters.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={filter === id} className={filterClass} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {plural(list.length, "repository", "repositories")}
      </p>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[42rem] border-collapse text-left">
          <caption className="sr-only">Catalogue repositories ranked by stars gained per day</caption>
          <thead className="bg-subtle text-xs font-semibold tracking-wide text-muted uppercase">
            <tr>
              <th scope="col" className="w-14 px-4 py-3">#</th>
              <th scope="col" className="px-4 py-3">Repository</th>
              <th scope="col" className="px-4 py-3 text-right">Stars</th>
              <th scope="col" className="px-4 py-3 text-right">Growth</th>
            </tr>
          </thead>
          <tbody>
            {list.map((repo, index) => (
              <tr key={repo.repo} className="border-t border-line align-top">
                <td className="nums px-4 py-4 text-sm font-semibold text-muted">{index + 1}</td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    {repo.href ? (
                      <Link href={repo.href} className="font-bold tracking-tight hover:text-accent-fg">
                        {repo.name}
                      </Link>
                    ) : (
                      <a href={repo.githubUrl} target="_blank" rel="noreferrer" className="font-bold tracking-tight hover:text-accent-fg">
                        {repo.name}
                      </a>
                    )}
                    <a
                      href={githubProfileUrl(repo.owner)}
                      rel="noreferrer"
                      title={`${repo.owner} on GitHub`}
                      className="rounded-sm text-sm text-muted transition hover:text-accent-fg focus-visible:ring-2 focus-visible:ring-accent-fg/40 focus-visible:outline-none"
                    >
                      {repo.owner}
                    </a>
                    <a href={repo.githubUrl} aria-label={`${repo.repo} on GitHub`} className="inline-flex text-muted hover:text-accent-fg">
                      <GitHubIcon className="size-3.5" />
                    </a>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{repo.summary}</p>
                  {repo.inCatalogue ? (
                    <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Types">
                      {repo.kinds.map((kind) => (
                        <li key={kind} className="rounded-full bg-subtle px-2 py-0.5 text-xs font-medium text-muted">
                          {KIND_LABEL[kind]}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full border border-dashed border-line-strong px-2 py-0.5 font-medium text-muted">
                        Not in the catalogue yet
                      </span>
                      <a href={suggestUrl(repo)} className="font-semibold text-accent-fg underline decoration-accent-fg/30 underline-offset-4 hover:decoration-accent-fg">
                        Suggest it
                      </a>
                    </p>
                  )}
                </td>
                <td className="nums px-4 py-4 text-right font-semibold whitespace-nowrap">{compact(repo.stars)}</td>
                <td className="nums px-4 py-4 text-right whitespace-nowrap">
                  <span className="font-semibold text-accent-fg">+{full(repo.dailyGrowth)}</span>{" "}
                  <span className="text-xs text-muted">a day</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
