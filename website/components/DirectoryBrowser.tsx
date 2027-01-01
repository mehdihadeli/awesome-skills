"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchDirectories } from "@/lib/browse";
import { DIRECTORY_INFO } from "@/lib/directory-config";
import { plural } from "@/lib/format";
import { TIER_ORDER } from "@/lib/tiers";
import type { Category, DirectoryKind, DirectoryLite, SkillRepository, TrendingRepo } from "@/lib/types";
import { btnQuiet, hueStyle, tagToggle, topCategoryTags } from "@/lib/ui";
import { BestDirectory } from "./BestDirectory";
import { BrowseByCategory } from "./BrowseByCategory";
import { DirectoryCard } from "./DirectoryCard";
import { FeaturedDirectory } from "./FeaturedDirectory";
import { FilterIcon, SearchIcon } from "./Icons";

type Props = {
  kind: DirectoryKind;
  items: DirectoryLite[];
  categories: Category[];
  repositories: SkillRepository[];
  discovery: TrendingRepo[];
};
type Sort = "best" | "stars" | "newest" | "name";

const PAGE = 12;
const SORT_LABEL: Record<Sort, string> = { best: "Best fit", stars: "Most starred", newest: "Newest", name: "Name" };

export function DirectoryBrowser({ kind, items, categories, repositories, discovery }: Props) {
  const info = DIRECTORY_INFO[kind];
  const params = useSearchParams();
  const sorts: Sort[] = kind === "learning" ? ["best", "newest", "name"] : ["best", "stars", "newest", "name"];
  const readSort = () => (sorts.includes(params.get("sort") as Sort) ? (params.get("sort") as Sort) : "best");

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "");
  const [tag, setTag] = useState(params.get("tag") ?? "");
  const [sort, setSort] = useState<Sort>(readSort);
  const [limit, setLimit] = useState(PAGE);
  const written = useRef(params.toString());
  const top = useRef<HTMLDivElement>(null);
  const pendingJump = useRef(false);

  // A link elsewhere on the page can change the address while this view stays mounted.
  useEffect(() => {
    if (params.toString() === written.current) return;
    written.current = params.toString();
    setQuery(params.get("q") ?? "");
    setCategory(params.get("category") ?? "");
    setTag(params.get("tag") ?? "");
    setSort(sorts.includes(params.get("sort") as Sort) ? (params.get("sort") as Sort) : "best");
    setLimit(PAGE);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set("q", query.trim());
    if (category) next.set("category", category);
    if (tag) next.set("tag", tag);
    if (sort !== "best") next.set("sort", sort);
    // The Best tab lives in the address as best=github; keep it while filters change.
    const best = new URLSearchParams(window.location.search).get("best");
    if (best) next.set("best", best);
    const text = next.toString();
    written.current = text;
    window.history.replaceState(null, "", `${window.location.pathname}${text ? `?${text}` : ""}`);
  }, [query, category, tag, sort]);

  const names = useMemo(() => Object.fromEntries(categories.map((item) => [item.id, item.name])), [categories]);
  const hues = useMemo(() => Object.fromEntries(categories.map((item) => [item.id, item.hue])), [categories]);

  const topTags = useMemo(() => {
    const counts = new Map<string, number>();
    const tagHues = new Map<string, number>();
    for (const item of items)
      item.tags.forEach((name, index) => {
        counts.set(name, (counts.get(name) ?? 0) + 1);
        tagHues.set(name, item.tagHues[index]);
      });
    return [...counts]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 14)
      .map(([name]) => ({ name, hue: tagHues.get(name) }));
  }, [items]);

  // Editor's picks use the highest editorial tier available for this directory.
  const featured = useMemo(() => {
    const tier = TIER_ORDER.find((candidate) => items.some((item) => item.tier === candidate));
    if (!tier) return [];
    return items
      .filter((item) => item.tier === tier)
      .sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1) || b.added.localeCompare(a.added) || a.name.localeCompare(b.name));
  }, [items]);

  const categoryTags = useMemo(() => topCategoryTags(categories, items), [categories, items]);

  const list = useMemo(() => {
    let result = items;
    if (category) result = result.filter((item) => item.category === category);
    if (tag) result = result.filter((item) => item.tags.includes(tag));
    if (query.trim()) result = searchDirectories(result, query, names);
    // "Best fit" keeps the catalog order, or the relevance order of a search.
    if (sort === "stars") result = [...result].sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
    if (sort === "newest") result = [...result].sort((a, b) => b.added.localeCompare(a.added) || a.name.localeCompare(b.name));
    if (sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [items, category, tag, query, sort, names]);

  const filtered = Boolean(query.trim() || category || tag);
  const activeFilters = (category ? 1 : 0) + (tag ? 1 : 0);

  // Jump back to the search controls when a category tile applies a filter.
  useEffect(() => {
    if (!pendingJump.current) return;
    pendingJump.current = false;
    if (!top.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    const y = top.current.getBoundingClientRect().top + window.scrollY - header - 16;
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }, [category]);
  const fromSection = (action: () => void) => {
    pendingJump.current = true;
    action();
  };
  const reset = () => {
    setQuery("");
    setCategory("");
    setTag("");
    setSort("best");
    setLimit(PAGE);
  };
  const change =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setLimit(PAGE);
    };

  const filters = (
    <div className="grid gap-7">
      <div>
        <h2 className="mb-3 text-sm font-bold">Category</h2>
        <div className="grid gap-1">
          <FacetButton label="All categories" count={items.length} pressed={category === ""} onClick={() => change(setCategory)("")} />
          {categories.map((item) => (
            <FacetButton
              key={item.id}
              hue={item.hue}
              label={item.name}
              count={item.count}
              pressed={category === item.id}
              onClick={() => change(setCategory)(category === item.id ? "" : item.id)}
            />
          ))}
        </div>
      </div>
      {topTags.length > 0 && (
        <div>
          <h2 className="mb-3 text-sm font-bold">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {topTags.map(({ name, hue }) => (
              <button key={name} type="button" style={hueStyle(hue)} className={tagToggle} aria-pressed={tag === name} onClick={() => change(setTag)(tag === name ? "" : name)}>
                {name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
      <aside aria-label="Filters" className="lg:sticky lg:top-24 lg:self-start">
        <details className="group rounded-2xl border border-line bg-surface lg:hidden">
          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-4 font-semibold [&::-webkit-details-marker]:hidden">
            <FilterIcon className="size-4" />
            Filters
            {activeFilters > 0 && <span className="nums rounded-full bg-accent-soft px-2 text-xs text-accent-soft-fg">{activeFilters}</span>}
          </summary>
          <div className="border-t border-line p-4">{filters}</div>
        </details>
        <div className="hidden lg:block">{filters}</div>
      </aside>

      <div ref={top} className="min-w-0">
        <form role="search" onSubmit={(event) => event.preventDefault()}>
          <label className="flex min-h-13 items-center gap-3 rounded-xl border border-line-strong bg-surface px-4 focus-within:border-accent-fg focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent-fg">
            <SearchIcon className="size-5 shrink-0 text-muted" />
            <span className="sr-only">Search {info.plural}</span>
            <input
              className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
              type="search"
              value={query}
              autoComplete="off"
              placeholder={info.placeholder}
              onChange={(event) => change(setQuery)(event.target.value)}
            />
          </label>
        </form>

        <section aria-labelledby="directory-results-title" className="mt-6">
          <h2 id="directory-results-title" className="display title-section">
            {filtered ? "Matching" : "All"} <em className="title-accent">{info.plural}</em>
          </h2>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="flex flex-wrap items-center gap-x-3 text-sm text-muted" role="status">
              <span className="nums font-semibold text-ink">{plural(list.length, info.singular)}</span>
              {filtered && (
                <button type="button" className="font-semibold text-accent-fg underline underline-offset-4" onClick={reset}>
                  Clear filters
                </button>
              )}
            </p>
            <label className="flex items-center gap-2 text-sm text-muted">
              Sort
              <select
                className="min-h-10 rounded-xl border border-line-strong bg-surface px-3 text-sm font-medium text-ink"
                value={sort}
                onChange={(event) => change(setSort)(event.target.value as Sort)}
              >
                {sorts.map((id) => (
                  <option key={id} value={id}>
                    {SORT_LABEL[id]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {list.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-line-strong p-8 text-center">
              <p className="text-lg font-bold">No {info.plural} match these filters.</p>
              <p className="mt-1 text-muted">Try fewer words, another category, or clear the filters.</p>
              <button type="button" className={`${btnQuiet} mt-5`} onClick={reset}>
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {list.slice(0, limit).map((item) => (
                  <li key={item.slug}>
                    <DirectoryCard item={item} hue={hues[item.category]} categoryName={names[item.category]} />
                  </li>
                ))}
              </ul>
              {list.length > limit && (
                <div className="mt-8 text-center">
                  <button type="button" className={btnQuiet} onClick={() => setLimit(limit + PAGE)}>
                    Show more {info.plural} ({list.length - limit} left)
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        <FeaturedDirectory plural={info.plural} items={featured} hues={hues} names={names} />

        <BestDirectory kind={kind} repositories={repositories} discovery={discovery} />

        <BrowseByCategory
          categories={categories}
          tags={categoryTags}
          singular={info.singular}
          description={`${categories.length} categories covering every kind of ${info.singular}.`}
          onPick={(id) => fromSection(() => change(setCategory)(id))}
        />
      </div>
    </div>
  );
}

function FacetButton({ label, count, pressed, onClick, hue }: { label: string; count: number; pressed: boolean; onClick: () => void; hue?: number }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      style={hueStyle(hue)}
      className="group flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-start text-sm font-medium transition-colors hover:bg-subtle aria-pressed:bg-accent-soft aria-pressed:text-accent-soft-fg"
    >
      {hue !== undefined ? <span className="cat-dot size-2.5 shrink-0 rounded-full" aria-hidden="true" /> : <span className="size-2.5 shrink-0" aria-hidden="true" />}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <span className="nums text-xs text-muted group-aria-pressed:text-accent-soft-fg">{count}</span>
    </button>
  );
}
