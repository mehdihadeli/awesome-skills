import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BadgeCheckIcon, CommunityIcon, GitHubIcon } from "@/components/Icons";
import { getSkills } from "@/lib/catalog";
import { getDirectoryItems } from "@/lib/directories";
import { DIRECTORY_INFO } from "@/lib/directory-config";
import { skillSource, type SourceStatus } from "@/lib/sources";

export const metadata: Metadata = {
  title: "Sources and authors",
  description: "Browse the repository owners and named authors behind entries in the catalog.",
};

type Entry = { name: string; href: string; kind: string; status: SourceStatus };
type Source = { name: string; url: string | null; entries: Entry[] };

function SourceSection({ id, title, description, sources }: { id: string; title: ReactNode; description: string; sources: Source[] }) {
  const entryCount = sources.reduce((count, source) => count + source.entries.length, 0);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5">
        <div className="max-w-2xl">
          <h2 id={`${id}-title`} className="display title-section">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
        </div>
        <p className="nums font-mono text-xs font-semibold text-muted">{sources.length} {sources.length === 1 ? "source" : "sources"} / {entryCount} {entryCount === 1 ? "entry" : "entries"}</p>
      </div>
      <ul className="grid overflow-hidden rounded-lg border border-line bg-line gap-px md:grid-cols-2">
        {sources.map((source, index) => (
          <li key={source.url ?? source.name} className={`min-w-0 bg-surface p-5 sm:p-6 ${index === sources.length - 1 && sources.length % 2 !== 0 ? "md:col-span-2" : ""}`}>
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <h3 className="flex min-w-0 items-center gap-2 text-lg leading-tight font-bold">
                <span className="break-all">{source.name}</span>
                <Link href="/curation/#sources" aria-label={`${id === "official" ? "Official" : "Community"} source: how source labels work`} title={`${id === "official" ? "Official" : "Community"} source`} className="shrink-0 text-accent-fg">
                  {id === "official" ? <BadgeCheckIcon className="size-4" /> : <CommunityIcon className="size-4" />}
                </Link>
              </h3>
              <span className="nums font-mono text-xs font-semibold text-muted">{source.entries.length} {source.entries.length === 1 ? "entry" : "entries"}</span>
            </div>
            {source.url ? (
              <a href={source.url} className="mt-2 inline-flex max-w-full items-center gap-1.5 text-sm text-muted hover:text-accent-fg hover:underline">
                <GitHubIcon className="size-3.5 shrink-0" /><span className="break-all">@{source.name}</span>
              </a>
            ) : <p className="mt-2 text-sm text-muted">Named author</p>}
            <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2 text-sm">
              {source.entries.slice(0, 4).map((entry) => (
                <li key={entry.href} className="min-w-0"><Link href={entry.href} className="wrap-break-word text-muted hover:text-accent-fg hover:underline">{entry.name}</Link>{entry.status === "verified" && <span className="text-muted"> (Verified)</span>}</li>
              ))}
            </ul>
            {source.entries.length > 4 && (
              <details className="mt-3 text-sm">
                <summary className="w-fit cursor-pointer font-semibold text-accent-fg">{source.entries.length - 4} more {source.entries.length - 4 === 1 ? "entry" : "entries"}</summary>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2">
                  {source.entries.slice(4).map((entry) => (
                    <li key={entry.href} className="min-w-0"><Link href={entry.href} className="wrap-break-word text-muted hover:text-accent-fg hover:underline">{entry.name}</Link>{entry.status === "verified" && <span className="text-muted"> (Verified)</span>}</li>
                  ))}
                </ul>
              </details>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function AuthorsPage() {
  const sources = new Map<string, Source>();

  function add(name: string, account: string | null, entry: Entry) {
    const key = account ? `github:${account.toLowerCase()}` : `name:${name.toLowerCase()}`;
    const source = sources.get(key) ?? { name: account ?? name, url: account ? `https://github.com/${account}` : null, entries: [] };
    source.entries.push(entry);
    sources.set(key, source);
  }

  for (const skill of getSkills()) {
    add(skill.owner, skill.repo.split("/")[0], { name: skill.name, href: `/skills/${skill.slug}/`, kind: "Skill", status: skillSource(skill.repo) });
  }
  for (const kind of ["mcp", "tools", "agents", "learning"] as const) {
    for (const item of getDirectoryItems(kind)) {
      add(item.byline, item.repo?.split("/")[0] ?? null, { name: item.name, href: `${DIRECTORY_INFO[kind].href}${item.slug}/`, kind: DIRECTORY_INFO[kind].singular, status: item.sourceStatus });
    }
  }

  const group = (official: boolean) => [...sources.values()]
    .map((source) => ({ ...source, entries: source.entries.filter((entry) => (entry.status === "official") === official).sort((first, second) => first.name.localeCompare(second.name)) }))
    .filter((source) => source.entries.length > 0)
    .sort((first, second) => second.entries.length - first.entries.length || first.name.localeCompare(second.name));
  const official = group(true);
  const community = group(false);

  return (
    <div className="wrap max-w-5xl py-10 sm:py-16">
      <header className="border-b border-line pb-8 sm:pb-10">
        <div className="max-w-3xl">
          <p className="eyebrow text-accent-fg">The people behind the catalog</p>
          <h1 className="display title-page mt-4">Sources and <em className="title-accent">authors</em></h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">Explore the publishers and creators behind the skills, MCP servers, tools, agents and learning resources in the catalog.</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">Listings are grouped by GitHub repository owner or named author. A repository owner is not necessarily the author of every entry. <Link href="/curation/#sources" className="font-semibold text-accent-fg underline underline-offset-4">How source labels work</Link></p>
        </div>
        <nav aria-label="Source categories" className="mt-8 flex flex-wrap gap-3">
          <a href="#official" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface px-4 text-sm font-semibold hover:border-accent-fg hover:text-accent-fg">Official <span className="nums text-muted">{official.length}</span></a>
          <a href="#community" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface px-4 text-sm font-semibold hover:border-accent-fg hover:text-accent-fg">Community <span className="nums text-muted">{community.length}</span></a>
        </nav>
      </header>
      <div className="mt-10 space-y-16 sm:mt-12">
        <SourceSection id="official" title={<>Official <em className="title-accent">sources</em></>} description="Entries published by the team behind the project or service. Classification applies to each listing, not every repository owned by the account." sources={official} />
        <SourceSection id="community" title={<>Community <em className="title-accent">sources</em></>} description="Independent creators and other sources, including verified MCP entries." sources={community} />
      </div>
    </div>
  );
}