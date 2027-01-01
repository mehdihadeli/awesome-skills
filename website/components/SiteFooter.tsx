import Link from "next/link";
import { getMeta } from "@/lib/catalog";
import { ADD_SKILL_URL, REPO_URL } from "@/lib/site";
import { GitHubIcon } from "./Icons";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  const { total } = getMeta();
  return (
    <footer className="mt-20 border-t border-line bg-subtle">
      <div className="wrap">
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] lg:gap-12 lg:py-16">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-xs text-sm leading-6 text-muted">
              A curated catalog of skills, MCP servers, tools, agents and learning resources for building with AI.
            </p>
            <a href={REPO_URL} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent-fg">
              <GitHubIcon className="size-4" />
              View on GitHub
            </a>
          </div>
          <nav aria-label="Explore" className="grid content-start gap-3 text-sm text-muted">
            <h2 className="mb-1 font-semibold text-ink">Explore</h2>
            <Link href="/skills/" className="hover:text-accent-fg">Skills</Link>
            <Link href="/mcp/" className="hover:text-accent-fg">MCP servers</Link>
            <Link href="/tools/" className="hover:text-accent-fg">Tools</Link>
            <Link href="/agents/" className="hover:text-accent-fg">Agents</Link>
            <Link href="/learning/" className="hover:text-accent-fg">Learning</Link>
          </nav>
          <nav aria-label="Discover" className="grid content-start gap-3 text-sm text-muted">
            <h2 className="mb-1 font-semibold text-ink">Discover</h2>
            <Link href="/categories/" className="hover:text-accent-fg">Categories</Link>
            <Link href="/trending/" className="hover:text-accent-fg">Trending repositories</Link>
            <Link href="/repositories/" className="hover:text-accent-fg">Best skill repositories</Link>
            <Link href="/skill-directories/" className="hover:text-accent-fg">Skill directories</Link>
            <Link href="/authors/" className="hover:text-accent-fg">Sources and authors</Link>
          </nav>
          <nav aria-label="Project" className="grid content-start gap-3 text-sm text-muted">
            <h2 className="mb-1 font-semibold text-ink">Project</h2>
            <Link href="/curation/" className="hover:text-accent-fg">How we curate</Link>
            <a href={ADD_SKILL_URL} className="hover:text-accent-fg">Contribute</a>
            <a href={REPO_URL} className="hover:text-accent-fg">GitHub repository</a>
          </nav>
        </div>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line py-5 text-xs text-muted">
          <p>{total} skills in the catalog</p>
          <p>GitHub star counts refresh daily.</p>
        </div>
      </div>
    </footer>
  );
}
