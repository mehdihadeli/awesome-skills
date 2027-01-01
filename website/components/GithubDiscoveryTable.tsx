"use client";

import Link from "next/link";
import { useState } from "react";
import { compact, full, plural } from "@/lib/format";
import { nextCount, takePage } from "@/lib/paging.mjs";
import { MIN_DAILY_GROWTH } from "@/lib/growth.mjs";
import { githubProfileUrl } from "@/lib/owner-links.mjs";
import type { TrendingKind, TrendingRepo } from "@/lib/types";
import { btnQuiet } from "@/lib/ui";
import { StarIcon } from "./Icons";

const PAGE = 12;

function DiscoveryCard({ repo, rank, kind }: { repo: TrendingRepo; rank: number; kind: TrendingKind }) {
  // The catalogue link points at this kind's entry, so each section links to its own page.
  const catalogueHref = repo.inCatalogue ? repo.entryHrefs[kind] : undefined;
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-5 text-ink transition duration-200 hover:border-accent-fg/60 hover:shadow-lift has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-fg motion-safe:hover:-translate-y-0.5">
      <div className="flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://github.com/${repo.owner}.png?size=96`}
          alt=""
          width={28}
          height={28}
          loading="lazy"
          className="size-7 rounded-full bg-subtle outline -outline-offset-1 outline-black/10 dark:outline-white/10"
        />
        <p className="min-w-0 flex-1 truncate text-sm text-muted">
          <a
            href={githubProfileUrl(repo.owner)}
            rel="noreferrer"
            title={`${repo.owner} on GitHub`}
            className="relative z-10 block truncate rounded-sm transition hover:text-accent-fg focus-visible:ring-2 focus-visible:ring-accent-fg/40 focus-visible:outline-none"
          >
            {repo.owner}
          </a>
        </p>
        <span className="nums inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-accent-soft px-2 text-xs font-bold text-accent-soft-fg">
          <span className="sr-only">Rank </span>
          {rank}
        </span>
      </div>

      <div className="flex flex-1 flex-col pb-5">
        <h3 className="mt-4 text-xl leading-tight font-bold tracking-tight [font-stretch:92%]" title={repo.name}>
          <a href={repo.githubUrl} rel="noreferrer" className="line-clamp-2 outline-none after:absolute after:inset-0 after:content-['']">
            {repo.name}
          </a>
        </h3>
        <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{repo.summary}</p>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
        <p className="nums flex flex-wrap items-center gap-1.5 font-semibold">
          <StarIcon className="size-4 text-accent-fg" />
          {compact(repo.stars)}
          <span className="sr-only"> stars</span>
          <span className="ms-1 text-xs font-medium text-accent-fg">+{full(repo.dailyGrowth)}/day</span>
        </p>
        <p className="flex min-w-0 items-center gap-1.5 text-muted">
          <span className={`size-2 shrink-0 rounded-full ${repo.inCatalogue ? "bg-accent-fg" : "bg-line-strong"}`} aria-hidden="true" />
          {catalogueHref ? (
            <Link
              href={catalogueHref}
              className="relative z-10 truncate rounded-sm transition hover:text-accent-fg focus-visible:ring-2 focus-visible:ring-accent-fg/40 focus-visible:outline-none"
            >
              In catalogue
            </Link>
          ) : (
            <span className="truncate">{repo.inCatalogue ? "In catalogue" : "Not in catalogue"}</span>
          )}
        </p>
      </div>
    </article>
  );
}

type Props = {
  kind: TrendingKind;
  // Plural wording for the repositories, e.g. "skill repositories".
  label: string;
  discovery: TrendingRepo[];
  backHref: string;
  backLabel: string;
};

export function GithubDiscoveryTable({ kind, label, discovery, backHref, backLabel }: Props) {
  const [shown, setShown] = useState(PAGE);
  const page = takePage(discovery, shown);

  return (
    <div>
      <p className="text-sm text-muted">
        Trending {label} ranked by average stars gained per day. Minimum +{MIN_DAILY_GROWTH} a day.
      </p>

      {discovery.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-line-strong p-8 text-center">
          <p className="text-lg font-bold">No trending {label} reach +{MIN_DAILY_GROWTH} a day yet.</p>
          <p className="mt-1 text-muted">Growth needs at least two daily snapshots.</p>
          <Link href={backHref} scroll={false} className="mt-5 inline-flex font-semibold text-accent-fg underline underline-offset-4">
            {backLabel}
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-4 text-sm text-muted" aria-live="polite">
            Showing {full(page.items.length)} of {plural(discovery.length, "repository", "repositories")}
          </p>
          <ul aria-label={`Trending ${label} sorted by growth`} className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {page.items.map((repo, index) => (
              <li key={repo.repo}>
                <DiscoveryCard repo={repo} rank={index + 1} kind={kind} />
              </li>
            ))}
          </ul>
          {page.remaining > 0 && (
            <div className="mt-6 text-center">
              <button type="button" className={btnQuiet} onClick={() => setShown(nextCount(shown, PAGE))}>
                Load {full(Math.min(PAGE, page.remaining))} more ({full(page.remaining)} left)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
