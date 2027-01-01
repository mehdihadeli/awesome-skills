"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { compact, full, plural } from "@/lib/format";
import { githubProfileUrl } from "@/lib/owner-links.mjs";
import { nextCount, takePage } from "@/lib/paging.mjs";
import type { SkillRepository } from "@/lib/types";
import { btnQuiet, hueStyle, tagChip } from "@/lib/ui";
import { CategoryIcon } from "./CategoryIcon";
import { CategoryMenu } from "./CategoryMenu";
import { GitHubIcon, StarIcon } from "./Icons";
import { SourceBadge } from "./SourceBadge";

type SortId = "signals" | "stars";
type Layout = "table" | "cards";

// Wording for the per-repository count: the column heading and the unit after the number.
export type RepositoryNoun = { heading: string; singular: string; plural: string };
const SKILL_NOUN: RepositoryNoun = { heading: "Skills", singular: "skill", plural: "skills" };

const fieldClass = "min-h-10 max-w-full rounded-xl border border-line-strong bg-surface px-3 text-sm font-medium text-ink";

const SORTS: { id: SortId; label: string; hint: string }[] = [
  {
    id: "signals",
    label: "Weighted rank",
    hint: "Stars damped by a power curve, then adjusted for skill depth, freshness, editorial tier and official source.",
  },
  { id: "stars",
    label: "GitHub stars",
    hint: "Ordered by the GitHub star count on each repository, refreshed once a day.",
  },
];

// Average stars gained per day; an em dash when the star history is too short to tell.
function GrowthValue({ value, short = false }: { value: number | null; short?: boolean }) {
  if (value === null) {
    return (
      <span className="text-muted">
        —<span className="sr-only"> not enough history</span>
      </span>
    );
  }
  const unit = short ? "/day" : " a day";
  const cls = short ? "whitespace-nowrap text-sm font-semibold" : "font-semibold";
  if (value < 0) return <span className={`${cls} text-muted`}>−{full(Math.abs(value))}{unit}</span>;
  return <span className={`${cls} text-accent-fg`}>+{full(value)}{unit}</span>;
}

function RepositoryCard({ repo, rank, showGrowth, noun }: { repo: SkillRepository; rank: number; showGrowth: boolean; noun: RepositoryNoun }) {
  return (
    <article
      style={hueStyle(repo.categories[0]?.hue)}
      className="group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-5 text-ink transition duration-200 hover:border-accent-fg/60 hover:shadow-lift has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-fg motion-safe:hover:-translate-y-0.5"
    >
      <div className="flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={repo.avatar}
          alt=""
          width={28}
          height={28}
          loading="lazy"
          className="size-7 rounded-full bg-subtle outline -outline-offset-1 outline-black/10 dark:outline-white/10"
        />
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          <p className="truncate text-sm text-muted">
            <a
              href={githubProfileUrl(repo.owner)}
              rel="noreferrer"
              title={`${repo.owner} on GitHub`}
              className="relative z-10 block truncate rounded-sm transition hover:text-accent-fg focus-visible:ring-2 focus-visible:ring-accent-fg/40 focus-visible:outline-none"
            >
              {repo.owner}
            </a>
          </p>
          {repo.official && <SourceBadge status="official" iconOnly />}
        </div>
        <span className="nums inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-accent-soft px-2 text-xs font-bold text-accent-soft-fg">
          <span className="sr-only">Rank </span>
          {rank}
        </span>
      </div>

      <div className="flex flex-1 flex-col pb-5">
        <h3 className="mt-4 text-xl leading-tight font-bold tracking-tight [font-stretch:92%]" title={repo.name}>
          <Link href={repo.href} className="line-clamp-2 outline-none after:absolute after:inset-0 after:content-['']">
            {repo.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{repo.summary}</p>
        {repo.categories.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Categories">
            {repo.categories.slice(0, 3).map((category) => (
              <li key={category.id} style={hueStyle(category.hue)} className={`${tagChip} inline-flex items-center gap-1.5 pe-3`}>
                <CategoryIcon id={category.id} className="size-3 shrink-0" />
                {category.name}
              </li>
            ))}
          </ul>
        )}
        {repo.entries > 1 && <p className="mt-3 text-xs text-muted">{plural(repo.entries, "entry", "entries")} in the catalogue</p>}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
        <p className="nums flex flex-wrap items-center gap-1.5 font-semibold">
          <StarIcon className="size-4 text-accent-fg" />
          {compact(repo.stars)}
          <span className="sr-only"> stars</span>
          {showGrowth && <GrowthValue value={repo.dailyGrowth} short />}
        </p>
        <p className="flex min-w-0 items-center gap-1.5 text-muted">
          <span className="cat-dot size-2 shrink-0 rounded-full" aria-hidden="true" />
          <span className="truncate">{plural(repo.skillCount, noun.singular, noun.plural)}</span>
        </p>
      </div>
    </article>
  );
}

export function RepositoryTable({
  repos,
  pageSize,
  layout = "table",
  showGrowth = false,
  noun = SKILL_NOUN,
}: {
  repos: SkillRepository[];
  pageSize?: number;
  layout?: Layout;
  // Adds a Growth column with average stars gained per day. Off by default so other pages keep their columns.
  showGrowth?: boolean;
  // Count wording for non-skill catalogues; defaults to skills.
  noun?: RepositoryNoun;
}) {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState<SortId>("signals");
  const firstPage = pageSize ?? Number.POSITIVE_INFINITY;
  const [shown, setShown] = useState(firstPage);
  // Changing the category or sort starts again from the first page.
  const changeFilter = (next: string) => {
    setFilter(next);
    setShown(firstPage);
  };
  const changeSort = (next: SortId) => {
    setSort(next);
    setShown(firstPage);
  };

  const categories = useMemo(() => {
    const map = new Map<string, { id: string; name: string; hue: number; count: number; top: string; topScore: number }>();
    for (const repo of repos) {
      for (const category of repo.categories) {
        const item = map.get(category.id) ?? { ...category, count: 0, top: repo.name, topScore: Number.NEGATIVE_INFINITY };
        item.count += 1;
        if (repo.score > item.topScore) {
          item.top = repo.name;
          item.topScore = repo.score;
        }
        map.set(category.id, item);
      }
    }
    return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [repos]);

  const list = useMemo(() => {
    const filtered = filter === "all" ? repos : repos.filter((repo) => repo.categories.some((category) => category.id === filter));
    return [...filtered].sort((a, b) =>
      sort === "stars"
        ? b.stars - a.stars || b.skillCount - a.skillCount || a.repo.localeCompare(b.repo)
        : b.score - a.score || b.stars - a.stars || a.repo.localeCompare(b.repo),
    );
  }, [filter, repos, sort]);
  const activeHint = SORTS.find((item) => item.id === sort)?.hint;
  const page = takePage(list, shown);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <CategoryMenu options={categories} total={repos.length} value={filter} onChange={changeFilter} />
        <label className="flex items-center gap-2 text-sm text-muted">
          Sort
          <select
            className={fieldClass}
            value={sort}
            onChange={(event) => changeSort(event.target.value as SortId)}
          >
            {SORTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-2 text-xs text-muted">{activeHint}</p>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {pageSize === undefined
          ? plural(list.length, "repository", "repositories")
          : `Showing ${full(page.items.length)} of ${plural(list.length, "repository", "repositories")}`}
      </p>
      {layout === "cards" ? (
        <ul aria-label="Catalogue repositories" className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {page.items.map((repo, index) => (
            <li key={repo.repo}>
              <RepositoryCard repo={repo} rank={index + 1} showGrowth={showGrowth} noun={noun} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[42rem] border-collapse text-left">
            <caption className="sr-only">Catalogue repositories ranked by GitHub stars or weighted rank</caption>
            <thead className="bg-subtle text-xs font-semibold tracking-wide text-muted uppercase">
              <tr>
                <th scope="col" className="w-14 px-4 py-3">#</th>
                <th scope="col" className="px-4 py-3">Repository</th>
                <th scope="col" className="px-4 py-3 text-right">{noun.heading}</th>
                <th scope="col" className="px-4 py-3 text-right">Stars</th>
                {showGrowth && <th scope="col" className="px-4 py-3 text-right">Growth</th>}
              </tr>
            </thead>
            <tbody>
              {page.items.map((repo, index) => (
                <tr key={repo.repo} className="border-t border-line align-top">
                  <td className="nums px-4 py-4 text-sm font-semibold text-muted">{index + 1}</td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <Link href={repo.href} className="font-bold tracking-tight hover:text-accent-fg">
                        {repo.name}
                      </Link>
                      <a
                        href={githubProfileUrl(repo.owner)}
                        rel="noreferrer"
                        title={`${repo.owner} on GitHub`}
                        className="rounded-sm text-sm text-muted transition hover:text-accent-fg focus-visible:ring-2 focus-visible:ring-accent-fg/40 focus-visible:outline-none"
                      >
                        {repo.owner}
                      </a>
                      {repo.official && <SourceBadge status="official" iconOnly />}
                      <a href={repo.githubUrl} aria-label={`${repo.repo} on GitHub`} className="inline-flex text-muted hover:text-accent-fg">
                        <GitHubIcon className="size-3.5" />
                      </a>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{repo.summary}</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Categories">
                      {repo.categories.map((category) => (
                        <li
                          key={category.id}
                          style={hueStyle(category.hue)}
                          className="cat-tile inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium"
                        >
                          <CategoryIcon id={category.id} className="size-3 shrink-0" />
                          {category.name}
                        </li>
                      ))}
                    </ul>
                    {repo.entries > 1 && <p className="mt-2 text-xs text-muted">{plural(repo.entries, "entry", "entries")} in the catalogue</p>}
                  </td>
                  <td className="nums px-4 py-4 text-right font-semibold whitespace-nowrap">
                    {full(repo.skillCount)}
                    <span className="block text-xs font-normal text-muted">{noun.plural}</span>
                  </td>
                  <td className="nums px-4 py-4 text-right whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <StarIcon className="size-3.5 text-accent-fg" />
                      {compact(repo.stars)}
                      <span className="sr-only"> stars</span>
                    </span>
                  </td>
                  {showGrowth && (
                    <td className="nums px-4 py-4 text-right whitespace-nowrap">
                      <GrowthValue value={repo.dailyGrowth} />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {page.remaining > 0 && (
        <div className="mt-6 text-center">
          <button type="button" className={btnQuiet} onClick={() => setShown(nextCount(shown, pageSize))}>
            Show {full(Math.min(pageSize ?? 0, page.remaining))} more ({full(page.remaining)} left)
          </button>
        </div>
      )}
    </div>
  );
}
