import type { Metadata } from "next";
import Link from "next/link";
import { TrendingTable } from "@/components/TrendingTable";
import { getMeta } from "@/lib/catalog";
import { longDate } from "@/lib/format";
import { NEW_SKILL_ISSUE_URL } from "@/lib/site";
import { getTrendingRepos } from "@/lib/trending";

export const metadata: Metadata = {
  title: "Trending GitHub repositories",
  description:
    "The AI repositories growing fastest on GitHub, from the catalogue and daily topic discovery, ranked by stars gained per day with a plain-English summary of what each one does.",
};

export default function TrendingPage() {
  const repos = getTrendingRepos();
  const { generatedAt } = getMeta();

  return (
    <div className="wrap py-10 sm:py-14">
      <p className="eyebrow text-accent-fg">Catalogue momentum</p>
      <h1 className="display title-page mt-3">
        Trending GitHub <em className="title-accent">repositories</em>
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        The {repos.length} AI repositories growing fastest on GitHub, from the catalogue and the repositories we discover each day, and what each one does.
      </p>
      {generatedAt && (
        <p className="mt-4 text-sm text-muted">
          Updated <time dateTime={generatedAt}>{longDate(generatedAt)}</time>.
        </p>
      )}
      <div className="mt-10">
        <TrendingTable repos={repos} />
      </div>
      <section aria-labelledby="about-trending" className="mt-16 border-t border-line pt-10">
        <h2 id="about-trending" className="display title-section">
          How we <em className="title-accent">rank</em> growth
        </h2>
        <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-muted">
          <p>
            Growth is the average number of GitHub stars a repository gained per day since the oldest snapshot from the last week. Repositories
            without at least two daily snapshots, or growing by fewer than 10 stars a day, are left off the list.
          </p>
          <p>
            The list combines two sources. Repositories that back a catalogue entry are tracked from the first day they are listed. Repositories
            outside the catalogue are discovered by topic searches on GitHub, such as agent skills, Claude skills, MCP and AI agents, and start
            appearing here once a second daily snapshot gives them a growth rate. Those rows are marked as not in the catalogue yet, with a link to
            suggest them.
          </p>
          <p>
            Every catalogue repository links to a{" "}
            <Link href="/skills/" className="font-semibold text-accent-fg underline decoration-accent-fg/30 underline-offset-4 hover:decoration-accent-fg">
              skill
            </Link>
            ,{" "}
            <Link href="/mcp/" className="font-semibold text-accent-fg underline decoration-accent-fg/30 underline-offset-4 hover:decoration-accent-fg">
              MCP server
            </Link>
            ,{" "}
            <Link href="/tools/" className="font-semibold text-accent-fg underline decoration-accent-fg/30 underline-offset-4 hover:decoration-accent-fg">
              tool
            </Link>{" "}
            or{" "}
            <Link href="/agents/" className="font-semibold text-accent-fg underline decoration-accent-fg/30 underline-offset-4 hover:decoration-accent-fg">
              agent
            </Link>{" "}
            page with install steps and more detail. Know a repository that belongs here?{" "}
            <a href={NEW_SKILL_ISSUE_URL} className="font-semibold text-accent-fg underline decoration-accent-fg/30 underline-offset-4 hover:decoration-accent-fg">
              Suggest a resource
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
