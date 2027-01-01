"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { applyView, searchSkills, SORTS, sortSkills, VIEWS, type Sort } from "@/lib/browse";
import { plural } from "@/lib/format";
import { getJob, matchesJob } from "@/lib/jobs";
import type { Category, SkillLite, SkillRepository, TrendingRepo, ViewId } from "@/lib/types";
import { btnQuiet, hueStyle, selectable, tagToggle, topCategoryTags } from "@/lib/ui";
import { BestSkills } from "./BestSkills";
import { BrowseByCategory } from "./BrowseByCategory";
import { BrowseByJob } from "./BrowseByJob";
import { FeaturedSkills } from "./FeaturedSkills";
import { FilterIcon, SearchIcon } from "./Icons";
import { SkillCard } from "./SkillCard";

type Props = { skills: SkillLite[]; categories: Category[]; repositories: SkillRepository[]; discovery: TrendingRepo[] };

const PAGE = 12;
const isView = (value: string | null): value is ViewId => VIEWS.some((view) => view.id === value);
const isSort = (value: string | null): value is Sort => SORTS.some((sort) => sort.id === value);
const isJob = (value: string | null): value is string => value !== null && getJob(value) !== undefined;
// The Best skills tab owns the best param; filter state never reads or writes it.
const withoutBest = (search: string) => {
  const next = new URLSearchParams(search);
  next.delete("best");
  return next.toString();
};

export function Browser({ skills, categories, repositories, discovery }: Props) {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "");
  const [job, setJob] = useState(isJob(params.get("job")) ? (params.get("job") as string) : "");
  const [tag, setTag] = useState(params.get("tag") ?? "");
  const [view, setView] = useState<ViewId>(isView(params.get("view")) ? (params.get("view") as ViewId) : "all");
  const [sort, setSort] = useState<Sort | "auto">(isSort(params.get("sort")) ? (params.get("sort") as Sort) : "auto");
  const [limit, setLimit] = useState(PAGE);
  const written = useRef(withoutBest(params.toString()));
  const top = useRef<HTMLDivElement>(null);

  // A link elsewhere on the page (header, footer) can change the address while this view stays mounted.
  useEffect(() => {
    const search = withoutBest(params.toString());
    if (search === written.current) return;
    written.current = search;
    setQuery(params.get("q") ?? "");
    setCategory(params.get("category") ?? "");
    setJob(isJob(params.get("job")) ? (params.get("job") as string) : "");
    setTag(params.get("tag") ?? "");
    setView(isView(params.get("view")) ? (params.get("view") as ViewId) : "all");
    setSort(isSort(params.get("sort")) ? (params.get("sort") as Sort) : "auto");
    setLimit(PAGE);
  }, [params]);

  // Keep the address bar shareable without adding history entries on every keystroke.
  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set("q", query.trim());
    if (category) next.set("category", category);
    if (job) next.set("job", job);
    if (tag) next.set("tag", tag);
    if (view !== "all") next.set("view", view);
    if (sort !== "auto") next.set("sort", sort);
    written.current = next.toString();
    const best = new URLSearchParams(window.location.search).get("best");
    if (best) next.set("best", best);
    const search = next.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}`);
  }, [query, category, job, tag, view, sort]);

  const names = useMemo(() => Object.fromEntries(categories.map((item) => [item.id, item.name])), [categories]);
  const hues = useMemo(() => Object.fromEntries(categories.map((item) => [item.id, item.hue])), [categories]);

  const topTags = useMemo(() => {
    const counts = new Map<string, number>();
    const tagHues = new Map<string, number>();
    for (const skill of skills)
      skill.tags.forEach((item, index) => {
        counts.set(item, (counts.get(item) ?? 0) + 1);
        tagHues.set(item, skill.tagHues[index]);
      });
    return [...counts]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 14)
      .map(([name]) => ({ name, hue: tagHues.get(name) }));
  }, [skills]);

  const featured = useMemo(() => sortSkills(skills.filter((skill) => skill.featured), "stars"), [skills]);

  const categoryTags = useMemo(() => topCategoryTags(categories, skills), [skills, categories]);

  const { list, effective } = useMemo(() => {
    const base = applyView(skills, view);
    let result = base.list;
    if (category) result = result.filter((skill) => skill.category === category);
    if (job) result = result.filter((skill) => matchesJob(skill, job));
    if (tag) result = result.filter((skill) => skill.tags.includes(tag));
    if (query.trim()) result = searchSkills(result, query, names);
    // Without a chosen order, a search keeps its relevance order and a view keeps its own.
    const order = sort === "auto" ? (query.trim() ? null : (base.sort ?? "stars")) : sort;
    return { list: order ? sortSkills(result, order) : result, effective: order };
  }, [skills, view, category, job, tag, query, sort, names]);

  const filtered = Boolean(query.trim() || category || job || tag || view !== "all");
  const pendingJump = useRef(false);

  // Jump back to the search controls when a section below applies a filter.
  useEffect(() => {
    if (!pendingJump.current) return;
    pendingJump.current = false;
    if (!top.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    const y = top.current.getBoundingClientRect().top + window.scrollY - header - 16;
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }, [category, job, view]);
  const fromSection = (action: () => void) => {
    pendingJump.current = true;
    action();
  };
  const reset = () => {
    setQuery("");
    setCategory("");
    setJob("");
    setTag("");
    setView("all");
    setSort("auto");
    setLimit(PAGE);
  };
  const change =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setLimit(PAGE);
    };
  const ranked = effective === "stars";
  const activeFilters = (category ? 1 : 0) + (tag ? 1 : 0);

  const filters = (
    <div className="grid gap-7">
      <div>
        <h2 className="mb-3 text-sm font-bold">Category</h2>
        <div className="grid gap-1">
          <CategoryButton label="All categories" count={skills.length} pressed={category === ""} onClick={() => change(setCategory)("")} />
          {categories.map((item) => (
            <CategoryButton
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
            <span className="sr-only">Search skills</span>
            <input
              className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
              type="search"
              value={query}
              autoComplete="off"
              placeholder="Search by name, tag or category"
              onChange={(event) => change(setQuery)(event.target.value)}
            />
          </label>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="View">
            {VIEWS.map((item) => (
              <button key={item.id} type="button" className={selectable} aria-pressed={view === item.id} onClick={() => change(setView)(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-muted">
            Sort
            <select
              className="min-h-10 rounded-xl border border-line-strong bg-surface px-3 text-sm font-medium text-ink"
              value={sort}
              onChange={(event) => change(setSort)(event.target.value as Sort | "auto")}
            >
              <option value="auto">Best fit</option>
              {SORTS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <section aria-labelledby="skills-results-title" className="mt-6">
          <h2 id="skills-results-title" className="display title-section">
            {filtered ? (
              <>
                Matching <em className="title-accent">skills</em>
              </>
            ) : (
              <>
                All <em className="title-accent">skills</em>
              </>
            )}
          </h2>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 text-sm text-muted" role="status">
            <span className="nums font-semibold text-ink">{plural(list.length, "skill")}</span>
            {filtered && (
              <button type="button" className="font-semibold text-accent-fg underline underline-offset-4" onClick={reset}>
                Clear filters
              </button>
            )}
          </p>

          {list.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-line-strong p-8 text-center">
              <p className="text-lg font-bold">No skills match these filters.</p>
              <p className="mt-1 text-muted">Try fewer words, another category, or clear the filters.</p>
              <button type="button" className={`${btnQuiet} mt-5`} onClick={reset}>
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {list.slice(0, limit).map((skill, index) => (
                  <li key={skill.slug}>
                    <SkillCard
                      skill={skill}
                      hue={hues[skill.category]}
                      categoryName={names[skill.category]}
                      rank={ranked ? index + 1 : undefined}
                      showDate={effective === "newest"}
                      badge={skill.isNew && effective !== "newest" ? "New" : undefined}
                    />
                  </li>
                ))}
              </ul>
              {list.length > limit && (
                <div className="mt-8 text-center">
                  <button type="button" className={btnQuiet} onClick={() => setLimit(limit + PAGE)}>
                    Show more skills ({list.length - limit} left)
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        <FeaturedSkills skills={featured} hues={hues} names={names} />

        <BestSkills repositories={repositories} discovery={discovery} />

        <BrowseByJob skills={skills} active={job} onPick={(id) => fromSection(() => change(setJob)(job === id ? "" : id))} />

        <BrowseByCategory
          categories={categories}
          tags={categoryTags}
          singular="skill"
          description={`${categories.length} categories covering every part of agent work.`}
          onPick={(id) => fromSection(() => change(setCategory)(id))}
        />
      </div>
    </div>
  );
}

function CategoryButton({ label, count, pressed, onClick, hue }: { label: string; count: number; pressed: boolean; onClick: () => void; hue?: number }) {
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
