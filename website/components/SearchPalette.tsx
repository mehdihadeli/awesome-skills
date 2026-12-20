"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { searchSkills } from "@/lib/browse";
import { compact } from "@/lib/format";
import { BASE_PATH } from "@/lib/site";
import type { SkillLite } from "@/lib/types";
import { hueStyle } from "@/lib/ui";
import { CategoryIcon } from "./CategoryIcon";
import { SearchIcon, StarIcon } from "./Icons";

type Index = { skills: SkillLite[]; categoryNames: Record<string, string> };

const kbd = "inline-flex min-w-6 items-center justify-center rounded-md border border-line-strong/40 bg-surface px-1.5 text-xs font-medium";

export function SearchPalette({
  trending,
  hues,
  total,
  limit = 5,
}: {
  trending: SkillLite[];
  hues: Record<string, number>;
  total: number;
  limit?: number;
}) {
  const router = useRouter();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<Index | null>(null);
  const [active, setActive] = useState(0);

  // The full index is only fetched once someone focuses or types.
  const load = () => {
    if (index) return;
    fetch(`${BASE_PATH}/search-index.json`)
      .then((response) => response.json() as Promise<Index>)
      .then(setIndex)
      .catch(() => undefined);
  };

  const trimmed = query.trim();
  const shown = useMemo(() => {
    if (!trimmed) return trending.slice(0, limit);
    return index ? searchSkills(index.skills, trimmed, index.categoryNames) : [];
  }, [trimmed, index, trending, limit]);
  const loading = trimmed.length > 0 && index === null;
  const current = Math.min(active, Math.max(shown.length - 1, 0));

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      if (target && (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName))) return;
      event.preventDefault();
      input.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (shown.length === 0) return;
      setActive((current + (event.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = shown[current];
      if (target) router.push(`/skills/${target.slug}/`);
      else if (trimmed) router.push(`/skills/?q=${encodeURIComponent(trimmed)}`);
    }
  };

  const status = loading ? "Searching" : trimmed ? `${shown.length} ${shown.length === 1 ? "match" : "matches"}` : "Trending now";

  return (
    <div className="overflow-hidden rounded-[1.25rem] border border-line-strong bg-surface shadow-lift">
      <label className="flex min-h-15 items-center gap-3 border-b border-line px-5 focus-within:bg-subtle">
        <SearchIcon className="size-5 shrink-0 text-muted" />
        <span className="sr-only">Search {total} skills</span>
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-expanded="true"
          aria-controls={`${id}-list`}
          aria-activedescendant={shown[current] ? `${id}-opt-${current}` : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          enterKeyHint="go"
          value={query}
          placeholder="Search by name, tag or category"
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
          onFocus={load}
          onChange={(event) => {
            load();
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
        />
        <span className={kbd} aria-hidden="true">
          /
        </span>
      </label>

      <div className="flex items-center justify-between gap-3 px-5 pt-3 pb-1 text-sm font-semibold text-muted">
        <span aria-live="polite">{status}</span>
        {trimmed ? (
          <Link className="text-accent-fg underline underline-offset-4" href={`/skills/?q=${encodeURIComponent(trimmed)}`}>
            See all results
          </Link>
        ) : (
          <span className="font-normal">by stars gained this week</span>
        )}
      </div>

      <ul id={`${id}-list`} role="listbox" aria-label="Results" className="p-2">
        {shown.map((skill, i) => (
          <li
            key={skill.slug}
            id={`${id}-opt-${i}`}
            role="option"
            aria-selected={i === current}
            style={hueStyle(hues[skill.category])}
            className="flex cursor-pointer items-center gap-3.5 rounded-xl px-3 py-2.5 aria-selected:bg-accent-soft"
            onMouseMove={() => i !== current && setActive(i)}
            onClick={() => router.push(`/skills/${skill.slug}/`)}
          >
            <span className="cat-tile grid size-10 shrink-0 place-items-center rounded-xl">
              <CategoryIcon id={skill.category} className="size-5" />
            </span>
            <span className="grid min-w-0 flex-1">
              <span className="truncate font-bold">{skill.name}</span>
              <span className="truncate text-sm text-muted">{skill.summary}</span>
            </span>
            <span className="nums flex shrink-0 items-center gap-1.5 font-semibold">
              <StarIcon className="size-4 text-accent-fg" />
              {compact(skill.stars)}
            </span>
          </li>
        ))}
        {shown.length === 0 && !loading && (
          <li className="px-3 py-5 text-muted">Nothing matches “{trimmed}”. Try a category name instead.</li>
        )}
      </ul>

      <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line bg-subtle px-5 py-3 text-xs text-muted" aria-hidden="true">
        <span className="inline-flex items-center gap-1.5">
          <span className={kbd}>↑</span>
          <span className={kbd}>↓</span> to move
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className={kbd}>Enter</span> to open
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className={kbd}>/</span> to search from anywhere
        </span>
      </div>
    </div>
  );
}
