import Link from "next/link";
import { Suspense } from "react";
import { DirectoryBrowser } from "@/components/DirectoryBrowser";
import { DIRECTORY_INFO } from "@/lib/directory-config";
import { getDirectoryCategories, getDirectoryItems, toDirectoryLite } from "@/lib/directories";
import { getDirectoryRepositories } from "@/lib/directory-repositories";
import { getTrendingRepos } from "@/lib/trending";
import { matchesDirectoryDiscovery } from "@/lib/trending-filter.mjs";
import type { DirectoryKind } from "@/lib/types";

export function DirectoryIndex({ kind }: { kind: DirectoryKind }) {
  const info = DIRECTORY_INFO[kind];
  const items = getDirectoryItems(kind).map(toDirectoryLite);
  const categories = getDirectoryCategories(kind);
  const repositories = getDirectoryRepositories(kind);
  // Only MCP, tools, agents and learning have a GitHub discovery tab beside Best.
  const discovery = kind === "mcp" || kind === "tools" || kind === "agents" || kind === "learning" ? getTrendingRepos().filter((repo) => matchesDirectoryDiscovery(repo, kind)) : [];

  return (
    <div className="wrap py-10 sm:py-14">
      <h1 className="display title-page">{kind === "mcp" ? <>MCP <em className="title-accent">servers</em></> : kind === "tools" ? <>Agent <em className="title-accent">tools</em></> : info.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{info.intro}</p>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
        {Object.values(DIRECTORY_INFO)
          .filter((other) => other.kind !== kind)
          .map((other) => (
            <Link key={other.kind} href={other.href} className="font-medium underline-offset-4 hover:text-accent-fg hover:underline">
              Browse {other.plural}
            </Link>
          ))}
      </p>
      <div className="mt-10">
        <Suspense fallback={<p className="text-muted">Loading {info.plural}…</p>}>
          <DirectoryBrowser kind={kind} items={items} categories={categories} repositories={repositories} discovery={discovery} />
        </Suspense>
      </div>
      <section aria-labelledby={`about-${kind}`} className="mt-16 border-t border-line pt-10">
        <h2 id={`about-${kind}`} className="display title-section">
          {info.about.before} <em className="title-accent">{info.about.accent}</em>
        </h2>
        <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-muted">
          {info.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    </div>
  );
}
