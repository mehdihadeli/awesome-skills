import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheckIcon, CommunityIcon, FolderIcon, GitHubIcon, SearchIcon, ShieldIcon } from "@/components/Icons";
import { Rating } from "@/components/Rating";
import { getSkills } from "@/lib/catalog";
import { getDirectoryItems } from "@/lib/directories";
import { TIER_INFO, TIER_ORDER } from "@/lib/tiers";
import { REPO_URL } from "@/lib/site";
import { hueStyle } from "@/lib/ui";

export const metadata: Metadata = {
  title: "How we curate",
  description: "Where every number on a listing comes from, how the one-to-three star editorial rating works, and what a listing does not promise.",
};

const sections = [
  { href: "#signals", label: "On every detail page" },
  { href: "#omitted", label: "Left out on purpose" },
  { href: "#sources", label: "Sources and authors" },
  { href: "#tiers", label: "Star ratings" },
  { href: "#joining", label: "How an entry joins" },
  { href: "#ordering", label: "How lists are ordered" },
  { href: "#search", label: "Search" },
  { href: "#limits", label: "What a listing is not" },
  { href: "#report", label: "Report a problem" },
];

type OriginId = "github" | "snapshot" | "catalog" | "editors";

const ORIGINS: Record<OriginId, { label: string; hue: number; detail: string }> = {
  github: { label: "GitHub", hue: 250, detail: "Read from the repository's public GitHub data." },
  snapshot: { label: "Snapshot", hue: 200, detail: "Calculated from our own daily copies of GitHub data." },
  catalog: { label: "Catalog", hue: 165, detail: "Written in the Markdown file for the entry." },
  editors: { label: "Editors", hue: 293, detail: "A judgment call, labeled as one." },
};

const signals: { name: string; origin: OriginId; body: string }[] = [
  {
    name: "Stars",
    origin: "github",
    body: "Stars on the source repository. A repository that holds many skills gives every one of them the same number, so read it as attention for the whole project, not demand for this skill.",
  },
  {
    name: "Stars this week",
    origin: "snapshot",
    body: "The change between our stored star counts, scaled to seven days. At least two days of history are needed; otherwise the weekly figure is unavailable.",
  },
  {
    name: "Forks, language and license",
    origin: "github",
    body: "Exactly what GitHub reports. When a repository declares no license, the page says “Not set” instead of guessing.",
  },
  {
    name: "Last push and Updated",
    origin: "github",
    body: "The most recent push to the repository. The header shows it as “Updated 3 months ago”, counted from the day the site was last built, and the Details list shows the exact date. It does not say when this particular skill last changed.",
  },
  {
    name: "Contributors",
    origin: "github",
    body: "The number of people GitHub lists as contributors to the whole repository, anonymous ones included. In a collection it counts everyone behind every skill, not just this one. The page hides it when GitHub did not return a count.",
  },
  {
    name: "Listed",
    origin: "catalog",
    body: "The day the entry was added here. It is not the day the project was created.",
  },
  {
    name: "Editorial rating",
    origin: "editors",
    body: "One to three stars, shown beside the tier name: Cornerstone is three, Reliable is two, Emerging is one. Our opinion of the listing, explained below and never derived from the numbers above. These stars are separate from the GitHub star count.",
  },
];

const omitted = [
  {
    name: "Install counts",
    body: "We do not have a reliable, consistent source for install counts across the catalog, so we do not display them. Other directories may report activity collected through their own tools.",
  },
  {
    name: "Per-skill commit history",
    body: "Repository data is read for the whole repository. We do not claim to know who maintains one folder inside a large collection, or how many people contributed to it.",
  },
  {
    name: "Security guarantees",
    body: "A source label, a health check, or an editorial rating cannot establish that an entry is safe to install or use.",
  },
];

const steps = [
  { title: "Proposal", body: "Someone opens a pull request that adds one Markdown file to the skills, MCP, tools or agents folder: the source repository where there is one, a summary, a category, tags, and setup steps taken from the project's own documentation." },
  { title: "Format checks", body: "Automated checks look for required fields, a real category, duplicate repositories, valid dates, and well-formed setup steps. They catch broken entries, not unsafe ones." },
  { title: "Editorial review", body: "The proposed description, source and tier can be discussed in the pull request. The tier is recorded in the listing; it is an editorial judgment, not a security certification." },
  { title: "Scheduled refresh", body: "A daily workflow attempts to refresh GitHub facts and README text. If a refresh fails for a repository, previous values can remain and may be out of date." },
  { title: "Removal", body: "An entry can be removed by pull request, for example when its repository disappears, is archived without a successor, or its maintainer asks." },
];

const ordering = [
  { name: "Most starred", body: "Repository stars, highest first. Ties are broken by name." },
  { name: "Trending", body: "Skills use stars gained per week from our snapshots when available. With too little history, the fallback weights repository stars by how recently the repository was pushed." },
  { name: "Featured", body: "The skill view includes three-star Cornerstone entries, ordered by repository stars. The tier is editorial; the order can change as star counts change." },
  { name: "New and Latest", body: "The day an entry was added here, newest first." },
];

const sectionTitle = "display title-section";
const lead = "mt-4 max-w-2xl text-lg leading-relaxed text-muted";
const link = "font-semibold text-accent-fg underline underline-offset-4";
const section = "scroll-mt-24 border-t border-line pt-12";
const row = "grid gap-x-8 gap-y-2 py-5 sm:grid-cols-[13rem_minmax(0,1fr)]";

function Origin({ id }: { id: OriginId }) {
  const origin = ORIGINS[id];
  return (
    <span style={hueStyle(origin.hue)} title={origin.detail} className="cat-tile inline-flex items-center rounded-md px-2 py-0.5 font-mono text-xs font-medium">
      {origin.label}
    </span>
  );
}

export default function CuratePage() {
  const skills = getSkills();
  const entries = [...skills, ...getDirectoryItems("mcp"), ...getDirectoryItems("tools"), ...getDirectoryItems("agents")];
  const counts = Object.fromEntries(TIER_ORDER.map((id) => [id, entries.filter((entry) => entry.tier === id).length]));

  return (
    <div className="wrap max-w-6xl py-10 sm:py-14">
      <header className="max-w-4xl">
        <p className="eyebrow text-accent-fg">How we curate</p>
        <h1 className="display title-page mt-4">How we <em className="title-accent">curate</em></h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          How resources enter Awesome Skills, where their signals come from, and what our ratings and checks do not tell you.
        </p>
      </header>

      <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
        <a href="#joining" className="group flex items-start gap-3 bg-surface p-5 hover:bg-subtle">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-soft-fg"><FolderIcon className="size-5" /></span>
          <span><span className="block font-bold group-hover:text-accent-fg">Selected entries</span><span className="mt-1 block text-sm text-muted">How resources join the catalog</span></span>
        </a>
        <a href="#signals" className="group flex items-start gap-3 bg-surface p-5 hover:bg-subtle">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-soft-fg"><GitHubIcon className="size-5" /></span>
          <span><span className="block font-bold group-hover:text-accent-fg">Sourced signals</span><span className="mt-1 block text-sm text-muted">What each number measures</span></span>
        </a>
        <a href="#tiers" className="group flex items-start gap-3 bg-surface p-5 hover:bg-subtle">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-soft-fg"><BadgeCheckIcon className="size-5" /></span>
          <span><span className="block font-bold group-hover:text-accent-fg">Editorial ratings</span><span className="mt-1 block text-sm text-muted">Our judgment, not a safety score</span></span>
        </a>
      </div>

      <div className="mt-12 grid gap-10 border-t border-line pt-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-sm font-semibold">On this page</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted lg:flex-col lg:gap-3">
            {sections.map((item) => (
              <li key={item.href}>
                <a className="hover:text-accent-fg" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-[72ch] space-y-16 leading-relaxed">
          <section id="signals" aria-labelledby="signals-title" className="scroll-mt-24">
            <h2 id="signals-title" className={sectionTitle}>
              On every <em className="title-accent">detail page</em>
            </h2>
            <p className={lead}>Each row names where its value comes from, so you know what you can check yourself. Agents have no repository, so they show only the catalog and editorial rows.</p>

            <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm text-muted sm:grid-cols-2" aria-label="Sources">
              {(Object.keys(ORIGINS) as OriginId[]).map((id) => (
                <li key={id} className="flex items-start gap-2">
                  <Origin id={id} />
                  <span>{ORIGINS[id].detail}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-6 divide-y divide-line border-y border-line">
              {signals.map((signal) => (
                <div key={signal.name} className={row}>
                  <dt className="flex flex-wrap items-center gap-3 self-start sm:flex-col sm:items-start sm:gap-2">
                    <span className="font-bold">{signal.name}</span>
                    <Origin id={signal.origin} />
                  </dt>
                  <dd className="text-muted">{signal.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="omitted" aria-labelledby="omitted-title" className={section}>
            <h2 id="omitted-title" className={sectionTitle}>
              Left out on <em className="title-accent">purpose</em>
            </h2>
            <p className={lead}>A smaller set of figures you can verify is more useful than a larger set you have to trust.</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {omitted.map((item) => (
                <li key={item.name} className="rounded-2xl border border-line bg-surface p-5">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="mt-2 text-[0.9375rem] text-muted">{item.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="sources" aria-labelledby="sources-title" className={section}>
            <h2 id="sources-title" className={sectionTitle}>Sources and <em className="title-accent">authors</em></h2>
            <p className={lead}>A source label describes the listed entry, not its quality. Repository owners are not necessarily the authors of every file they host.</p>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              <div className={row}>
                <dt><Link href="/authors/#official" className="inline-flex items-center gap-2 font-bold hover:text-accent-fg">Official <BadgeCheckIcon className="size-4 text-accent-fg" /></Link></dt>
                <dd className="text-muted">The catalog identifies the entry as published by the team behind the project or service. For skills and tools, this is limited to individually identified repositories, including <a className={link} href="https://github.com/vercel-labs/skills">Vercel Labs Skills</a>, <a className={link} href="https://github.com/anthropics/skills">Anthropic skills</a>, <a className={link} href="https://github.com/dotnet/skills">.NET skills</a>, <a className={link} href="https://github.com/MicrosoftDocs/mcp">Microsoft Learn MCP</a>, <a className={link} href="https://github.com/vercel-labs/agent-skills">Vercel agent skills</a>, <a className={link} href="https://github.com/google-gemini/gemini-cli">Gemini CLI</a>, <a className={link} href="https://github.com/microsoft/agent-framework">Microsoft Agent Framework</a>, and <a className={link} href="https://github.com/openai/openai-agents-python">OpenAI Agents SDK</a>. For MCP servers, it reflects the publisher classification recorded in the entry.</dd>
              </div>
              <div className={row}>
                <dt><Link href="/authors/#community" className="inline-flex items-center gap-2 font-bold hover:text-accent-fg">Community <CommunityIcon className="size-4 text-accent-fg" /></Link></dt>
                <dd className="text-muted">Non-official entries, including independent publishers and entries whose publisher relationship we have not established. This label does not verify the author or imply anything about quality.</dd>
              </div>
            </dl>
            <p className="mt-5 text-muted">Labels are editorial metadata, not proof of identity, endorsement, a code audit, or a guarantee of ongoing maintenance. Report an incorrect attribution through the issue link below. We do not automatically classify every repository owned by a named organization.</p>
            <Link href="/authors/" className={`${link} mt-5 inline-block`}>Browse catalog sources and authors</Link>
          </section>

          <section id="tiers" aria-labelledby="tiers-title" className={section}>
            <h2 id="tiers-title" className={sectionTitle}>
              Star <em className="title-accent">ratings</em>
            </h2>
            <p className={lead}>
              Every skill, MCP server, tool and agent carries one to three stars, one for each tier. The rating is our judgment of a listing&apos;s value to someone choosing it. It is labeled as editorial wherever it appears, is set by hand, and is separate from GitHub stars, so a popular project can sit in any tier.
            </p>

            <div className="mt-6 flex h-2.5 overflow-hidden rounded-full bg-subtle" aria-hidden="true">
              {TIER_ORDER.map((id) => (
                <span key={id} style={{ ...hueStyle(TIER_INFO[id].hue), flexGrow: counts[id] }} className="cat-dot" />
              ))}
            </div>

            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {TIER_ORDER.map((id) => {
                const tier = TIER_INFO[id];
                return (
                  <li key={id} style={hueStyle(tier.hue)} className="flex flex-col rounded-2xl border border-line bg-surface p-5">
                    <p className="flex items-center gap-2 text-sm text-muted">
                      <span className="cat-dot size-2.5 rounded-full" aria-hidden="true" />
                      <span className="nums">
                        {counts[id]} {counts[id] === 1 ? "listing" : "listings"}
                      </span>
                    </p>
                    <h3 className="display mt-3 text-2xl">{tier.label}</h3>
                    <p className="mt-2">
                      <Rating tier={id} className="size-5" />
                    </p>
                    <p className="mt-3 font-semibold">{tier.tagline}</p>
                    <p className="mt-3 text-[0.9375rem] text-muted">{tier.criteria}</p>
                  </li>
                );
              })}
            </ol>
            <p className="mt-6 text-muted">
              Ratings describe how well a listing serves its purpose. They say nothing about security, and a three-star entry still deserves a read before you install it. For an MCP server, also check which credentials and permissions it asks for. For an agent, read its instructions before you give it access to your code.
            </p>
          </section>

          <section id="joining" aria-labelledby="joining-title" className={section}>
            <h2 id="joining-title" className={sectionTitle}>
              How an entry <em className="title-accent">joins</em>
            </h2>
            <p className={lead}>The catalog is selected, not crawled. Entries are maintained as Markdown in the repository, where changes can be reviewed.</p>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {steps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 py-5 sm:grid-cols-[2.25rem_11rem_minmax(0,1fr)] sm:gap-x-6">
                  <span className="nums font-mono text-sm text-accent-fg">{index + 1}</span>
                  <h3 className="font-bold">{step.title}</h3>
                  <p className="col-start-2 mt-2 text-muted sm:col-start-3 sm:mt-0">{step.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-muted">Entries should identify a reachable source or an author, explain their purpose, and include relevant setup information. Review considers the fit and clarity of the listing; format checks and repository signals are not a security review. We do not claim to install, execute, or audit every submission. A missing source, misleading attribution, or credible security concern can prompt correction or removal.</p>
            <a className={`${link} mt-5 inline-block`} href={`${REPO_URL}/blob/main/CONTRIBUTING.md`}>
              Read the contribution guide
            </a>
            <p className="mt-3 text-sm text-muted">
              Inspect the <a className={link} href={`${REPO_URL}/blob/main/website/scripts/validate.mjs`}>validator</a> and <a className={link} href={`${REPO_URL}/blob/main/website/scripts/sync.mjs`}>refresh script</a>.
            </p>
          </section>

          <section id="ordering" aria-labelledby="ordering-title" className={section}>
            <h2 id="ordering-title" className={sectionTitle}>
              How lists are <em className="title-accent">ordered</em>
            </h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {ordering.map((item) => (
                <div key={item.name} className={row}>
                  <dt className="font-bold">{item.name}</dt>
                  <dd className="text-muted">{item.body}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-muted">See the <a className={link} href={`${REPO_URL}/blob/main/website/lib/browse.ts`}>sorting and search implementation</a> and <a className={link} href={`${REPO_URL}/blob/main/website/lib/catalog.ts`}>trend calculation</a>.</p>
          </section>

          <section id="search" aria-labelledby="search-title" className={section}>
            <h2 id="search-title" className={`${sectionTitle} flex items-center gap-3`}>
              <SearchIcon className="size-6 shrink-0 text-accent-fg" /> Search
            </h2>
            <p className="mt-4 text-muted">
              Search matches words against names, categories, summaries and tags. Skill search also checks repository names and uses stars to break ties; directory search checks the author or vendor and ranks name matches higher. Every word must match. Matching runs in your browser, so your query is not sent to a search service.
            </p>
          </section>

          <section id="limits" aria-labelledby="limits-title" className={section}>
            <h2 id="limits-title" className={sectionTitle}>
              What a listing <em className="title-accent">is not</em>
            </h2>
            <div className="mt-6 flex items-start gap-3 rounded-lg border border-line bg-subtle p-5">
              <ShieldIcon className="mt-0.5 size-5 shrink-0 text-accent-fg" />
              <p>A listing is not a security audit, an endorsement, or a promise that it works in your setup. We have not installed and run every entry, and we do not monitor them continuously.</p>
            </div>
            <p className="mt-4 text-muted">
              Treat a skill&apos;s instructions like third-party code. Before installing, read its source, check which permissions and dependencies it asks for, and confirm the current license. For MCP servers and tools, also review their credentials and network access.
            </p>
          </section>

          <section id="report" aria-labelledby="report-title" className={section}>
            <h2 id="report-title" className={sectionTitle}>
              Report a <em className="title-accent">problem</em>
            </h2>
            <p className="mt-4 text-muted">
              If a number looks wrong, a tier seems unfair, or an entry should come down, open an issue with the repository and what you found. A pull request that fixes the file works too.
            </p>
            <a className={`${link} mt-4 inline-block`} href={`${REPO_URL}/issues`}>
              Open an issue
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
