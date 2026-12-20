"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { byTrend, searchDirectories, searchSkills } from "@/lib/browse";
import { compact } from "@/lib/format";
import { BASE_PATH } from "@/lib/site";
import type { DirectoryKind, DirectoryLite, SkillLite } from "@/lib/types";
import { hueStyle } from "@/lib/ui";
import { CategoryIcon } from "./CategoryIcon";
import { CodeIcon, CommunityIcon, FolderIcon, PlugIcon, SearchIcon, StarIcon } from "./Icons";

type Index = {
  skills: SkillLite[];
  categoryNames: Record<string, string>;
  categoryHues: Record<string, number>;
  directories: Record<DirectoryKind, { items: DirectoryLite[]; categoryNames: Record<string, string>; categoryHues: Record<string, number> }>;
};
type Kind = "skills" | DirectoryKind;
type Result = { kind: Kind; slug: string; name: string; summary: string; category: string; stars: number | null; emoji?: string | null };

const kinds: { kind: Kind; label: string; icon: typeof CodeIcon }[] = [
  { kind: "skills", label: "Skills", icon: CodeIcon },
  { kind: "mcp", label: "MCP servers", icon: PlugIcon },
  { kind: "tools", label: "Tools", icon: FolderIcon },
  { kind: "agents", label: "Agents", icon: CommunityIcon },
];

export function HeaderSearch({ variant = "header", initialSkills = [], initialHues = {}, initialDirectories = [], initialDirectoryHues = {} }: { variant?: "header" | "home"; initialSkills?: SkillLite[]; initialHues?: Record<string, number>; initialDirectories?: DirectoryLite[]; initialDirectoryHues?: Partial<Record<DirectoryKind, Record<string, number>>> }) {
  const router = useRouter();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const requested = useRef(false);
  const [index, setIndex] = useState<Index | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [filter, setFilter] = useState<Kind | "all">("all");
  const trimmed = query.trim();
  const results: Result[] = [
    ...(trimmed ? (index ? searchSkills(index.skills, trimmed, index.categoryNames).slice(0, variant === "home" && filter === "skills" ? 5 : 3) : []) : (index ? [...index.skills].sort(byTrend) : initialSkills).slice(0, variant === "home" && filter === "all" ? 2 : 5))
      .map((skill) => ({ ...skill, kind: "skills" as const })),
    ...((trimmed && index) || (!trimmed && variant === "home") ? (["mcp", "tools", "agents"] as DirectoryKind[]).flatMap((kind) => {
      const items = index?.directories[kind].items ?? initialDirectories.filter((item) => item.kind === kind);
      return (trimmed && index ? searchDirectories(items, trimmed, index.directories[kind].categoryNames) : items).slice(0, variant === "home" ? filter === "all" && !trimmed ? 1 : filter === kind ? 5 : 3 : 3);
    }) : []),
  ].filter((item) => variant !== "home" || filter === "all" || item.kind === filter);
  const expanded = variant === "home" || open;

  useEffect(() => {
    if (expanded && active >= 0) list.current?.querySelector(`[id="${id}-option-${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, expanded, id]);

  useEffect(() => {
    if (variant !== "home") return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey || target?.isContentEditable || /^(input|textarea|select)$/i.test(target?.tagName ?? "")) return;
      event.preventDefault();
      input.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [variant]);

  const load = () => {
    if (requested.current) return;
    requested.current = true;
    setFailed(false);
    fetch(`${BASE_PATH}/search-index.json`)
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json() as Promise<Index>;
      })
      .then(setIndex)
      .catch(() => {
        requested.current = false;
        setFailed(true);
      });
  };

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");
    setActive(-1);
    router.push(href);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      if (variant !== "home") setOpen(false);
      setActive(-1);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!results.length) return;
      event.preventDefault();
      setOpen(true);
      setActive((current) => event.key === "ArrowDown" ? (current + 1) % results.length : (current <= 0 ? results.length - 1 : current - 1));
    } else if (event.key === "Enter" && (trimmed || active >= 0)) {
      event.preventDefault();
      const target = results[active >= 0 ? active : 0];
      if (target) navigate(`/${target.kind}/${target.slug}/`);
    }
  };

  return (
    <div className={variant === "home" ? "w-full overflow-hidden rounded-[1.25rem] border border-line-strong bg-surface shadow-lift" : "relative w-full lg:w-56 xl:w-64"} onBlur={(event) => {
      if (variant !== "home" && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <label className={variant === "home" ? "flex min-h-15 items-center gap-3 border-b border-line px-5 focus-within:bg-subtle" : "flex h-10 items-center gap-2 rounded-lg border border-line bg-subtle px-3 focus-within:border-accent-fg focus-within:bg-surface"}>
        <SearchIcon className={`${variant === "home" ? "size-5" : "size-4"} shrink-0 text-muted`} />
        <span className="sr-only">Search skills, MCP servers, tools, and agents</span>
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={expanded}
          aria-controls={`${id}-results`}
          aria-activedescendant={expanded && active >= 0 && results[active] ? `${id}-option-${active}` : undefined}
          autoComplete="off"
          placeholder="Search all catalogs..."
          value={query}
          onFocus={() => { load(); setOpen(true); }}
          onChange={(event) => { setQuery(event.target.value); setActive(-1); setOpen(true); load(); }}
          onKeyDown={onKeyDown}
          className={`min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted ${variant === "home" ? "text-base" : "text-sm"}`}
        />
        {variant === "home" && <span aria-hidden="true" className="inline-flex min-w-6 items-center justify-center rounded-md border border-line-strong/40 bg-surface px-1.5 text-xs font-medium">/</span>}
      </label>
      {expanded && (
        <div className={variant === "home" ? "bg-surface" : "absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-line bg-surface shadow-lift lg:inset-x-auto lg:inset-e-0 lg:w-96"}>
          <p className={variant === "home" ? "px-5 pt-3 pb-1 text-sm font-semibold text-muted" : "px-4 pt-3 text-xs font-semibold text-muted"}>{trimmed ? "Search results" : variant === "home" && filter !== "skills" ? "Explore resources" : "Trending now"}</p>
          <div ref={list} id={`${id}-results`} role="listbox" aria-label="Search results" className={variant === "home" ? "max-h-80 overflow-y-auto p-2" : "max-h-80 overflow-y-auto p-1"}>
            {kinds.map(({ kind, label, icon: Icon }) => {
              const matches = results.filter((result) => result.kind === kind);
              if (!matches.length) return null;
              return (
                <div key={kind} role="group" aria-label={label}>
                  {(variant !== "home" || trimmed || filter !== "all") && <p aria-hidden="true" className="px-3 pt-2 pb-1 text-xs font-semibold text-muted">{label}</p>}
                  {matches.map((item) => {
                    const position = results.indexOf(item);
                    return (
                      <div
                        key={`${item.kind}-${item.slug}`}
                        id={`${id}-option-${position}`}
                        role="option"
                        aria-selected={position === active}
                        className={variant === "home" ? "flex cursor-pointer items-center gap-3.5 rounded-xl px-3 py-2.5 aria-selected:bg-accent-soft hover:bg-subtle" : "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 aria-selected:bg-accent-soft hover:bg-subtle"}
                        onMouseDown={(event) => event.preventDefault()}
                        onMouseMove={() => setActive(position)}
                        onClick={() => navigate(`/${item.kind}/${item.slug}/`)}
                      >
                        <span style={hueStyle(item.kind === "skills" ? (index?.categoryHues[item.category] ?? initialHues[item.category]) : (index?.directories[item.kind].categoryHues[item.category] ?? initialDirectoryHues[item.kind]?.[item.category]))} className={variant === "home" ? "cat-tile grid size-10 shrink-0 place-items-center rounded-xl" : "cat-tile grid size-9 shrink-0 place-items-center rounded-lg"}>
                          {item.emoji ? <span aria-hidden="true">{item.emoji}</span> : <CategoryIcon id={item.category} className={variant === "home" ? "size-5" : "size-4"} />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{item.name}</span>
                          <span className="block truncate text-xs text-muted">{item.summary}</span>
                        </span>
                        <span className="flex shrink-0 flex-col items-end gap-1">
                          {item.stars !== null && <span className="nums flex items-center gap-1 text-xs font-semibold"><StarIcon className="size-3.5 text-accent-fg" />{compact(item.stars)}</span>}
                          <span title={label} aria-label={label} className="text-muted"><Icon className="size-3.5" /></span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
          {(variant !== "home" || trimmed || filter !== "all" && filter !== "skills") && <p className="px-4 pb-2 text-sm text-muted" aria-live="polite">
            {failed ? "Search unavailable. Try again." : !index ? "Searching..." : results.length ? `${results.length} ${results.length === 1 ? "suggestion" : "suggestions"}` : "No matches found"}
          </p>}
          {variant === "home" ? (
            <div className="flex flex-wrap gap-1 border-t border-line bg-subtle px-3 py-2" role="group" aria-label="Filter search results by type">
              {([{ kind: "all" as const, label: "All" }, ...kinds]).map(({ kind, label }) => (
                <button key={kind} type="button" aria-pressed={filter === kind} onClick={() => { setFilter(kind); setActive(-1); load(); }} className="min-h-9 rounded-lg px-3 text-sm font-semibold text-muted hover:text-ink aria-pressed:bg-surface aria-pressed:text-ink">
                  {label}
                </button>
              ))}
            </div>
          ) : trimmed ? (
            <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-line px-4 py-3 text-xs font-semibold">
              <span className="text-muted">View all:</span>
              {kinds.map(({ kind, label }) => <Link key={kind} className="text-accent-fg hover:underline" href={`/${kind}/?q=${encodeURIComponent(trimmed)}`} onClick={() => { setOpen(false); setQuery(""); }}>{label}</Link>)}
            </div>
          ) : (
            <Link className="block border-t border-line px-4 py-3 text-sm font-semibold text-accent-fg hover:bg-subtle" href="/skills/" onClick={() => setOpen(false)}>
              Browse all skills
            </Link>
          )}
        </div>
      )}
    </div>
  );
}