import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, BadgeCheckIcon, CodeIcon, CommunityIcon, ExternalIcon, FolderIcon, GitHubIcon, PlugIcon, SearchIcon, ShieldIcon, StarIcon } from "@/components/Icons";
import { getMeta } from "@/lib/catalog";
import { getDirectoryItems } from "@/lib/directories";
import { ADD_SKILL_URL, REPO_URL } from "@/lib/site";
import { hueStyle } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Skill directories",
  description: "Why we built Awesome Skills, how our catalogue works, and how other agent skill directories compare.",
};

const directories = [
  {
    name: "skills.sh",
    icon: StarIcon,
    url: "https://skills.sh/",
    hue: 250,
    description: "A leaderboard-led directory from Vercel, with trending, hot, official and topic views.",
    discover: "Leaderboards, trending and topics",
    signals: ["Install activity", "Security audits"],
    review: "Publishes audit results from third-party providers; coverage is not established here.",
    reviewUrl: "https://skills.sh/audits",
  },
  {
    name: "SkillsMP",
    icon: SearchIcon,
    url: "https://skillsmp.com/",
    hue: 200,
    description: "A broad marketplace that aggregates skills from public GitHub repositories.",
    discover: "Search, categories and occupations",
    signals: ["Aggregated GitHub listings"],
    review: "Review method not confirmed.",
    reviewUrl: null,
  },
  {
    name: "Skills Directory",
    icon: ShieldIcon,
    url: "https://www.skillsdirectory.com/",
    hue: 165,
    description: "A large searchable index that grades listed skills for security before install.",
    discover: "Categories, professions and featured skills",
    signals: ["Automated security grades", "Installs"],
    review: "The site says it scans listings with automated static analysis and assigns security grades.",
    reviewUrl: "https://www.skillsdirectory.com/security",
  },
  {
    name: "Awesome Skills marketplace",
    icon: FolderIcon,
    url: "https://awesomeskill.ai/",
    hue: 293,
    description: "A marketplace for skills and other agent resources. Not this catalog, despite the similar name.",
    discover: "Search, latest and featured views",
    signals: ["Marketplace listings"],
    review: "Review method not confirmed.",
    reviewUrl: null,
  },
  {
    name: "Awesome Claude Skills",
    icon: CodeIcon,
    url: "https://awesome-skills.com/",
    hue: 30,
    description: "A curated list of Claude Code skills, each security-reviewed from its source, with stars and recent-update ranking.",
    discover: "Search, categories, stacks and recently updated views",
    signals: ["GitHub stars", "Recent updates", "Source security review"],
    review: "Each skill is security-reviewed from its source. The site publishes its method on a how-we-review page.",
    reviewUrl: "https://awesome-skills.com/how-we-review",
  },
  {
    name: "SkillsLLM",
    icon: CommunityIcon,
    url: "https://skillsllm.com/",
    hue: 120,
    description: "A marketplace of about 8,850 open-source AI skills, MCP servers and agent tools, with GitHub star rankings.",
    discover: "Search, categories, trending and new-this-week views",
    signals: ["GitHub stars", "Recent updates", "Security scan coverage"],
    review: "The site describes its skills as security-vetted and offers a security checker. Scan method is not confirmed here.",
    reviewUrl: "https://skillsllm.com/security-check",
  },
];

const checks = [
  {
    title: "Coverage",
    icon: FolderIcon,
    text: "A large index helps you find a specific skill. A selected catalog is easier to compare. Neither size says how good a skill is.",
  },
  {
    title: "Evidence",
    icon: SearchIcon,
    text: "Find out what a rank measures: installs, repository activity, an automated scan or an editor's judgment. Each answers a different question.",
  },
  {
    title: "Safety",
    icon: ShieldIcon,
    text: "Read the instructions and any scripts before you install. Popularity, selection and scans are signals, not guarantees.",
  },
];

const faqs = [
  {
    question: "What is an agent skill directory?",
    answer: "A place to browse or search for reusable instructions that AI agents load on demand. Directories differ in what they index and how they describe it.",
  },
  {
    question: "Is the Agent Skills standard a directory?",
    answer: "No. The standard defines the SKILL.md format. Directories index skills built on it.",
  },
  {
    question: "Are listed skills safe to install?",
    answer: "Not automatically. A skill is instructions an agent runs, so treat it like any code you did not write.",
  },
];

const bandButton =
  "inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[0.8rem] border px-[1.15rem] font-semibold transition-colors";
const link = "font-semibold text-accent-fg underline decoration-accent-fg/30 decoration-2 underline-offset-4 hover:decoration-accent-fg";

export default function SkillDirectoriesPage() {
  const resources = [
    { label: "Skill listings", href: "/skills/", count: getMeta().total, icon: CodeIcon, hue: 250 },
    { label: "Agents", href: "/agents/", count: getDirectoryItems("agents").length, icon: CommunityIcon, hue: 35 },
    { label: "MCP servers", href: "/mcp/", count: getDirectoryItems("mcp").length, icon: PlugIcon, hue: 165 },
    { label: "Tools", href: "/tools/", count: getDirectoryItems("tools").length, icon: FolderIcon, hue: 200 },
  ];
  return (
    <>
      <section aria-labelledby="hero-title" className="border-b border-line bg-subtle">
        <div className="wrap py-10 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 id="hero-title" className="display title-page">Why <em className="title-accent">Awesome Skills?</em></h1>
              <p className="mt-4 max-w-2xl text-lg text-muted">
                A GitHub-backed catalogue for finding agent skills, roles, MCP servers and tools, with the context to choose between them.
              </p>
            </div>
            <Link href="/skills/" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 font-semibold text-on-accent hover:opacity-90">
              Browse the catalogue <ArrowIcon className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="why-title" className="wrap pt-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <h2 id="why-title" className="display title-section">A different starting point</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Large indexes are useful when you know what you are looking for. We built Awesome Skills for a different starting point: a selected collection you can browse, understand and contribute to in one place.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              We are not the only curated directory, and we do not aim to index every skill. Our focus is a useful set of agent resources with clear sources and a record of how entries are chosen.
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            <div className="flex gap-4 py-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-soft-fg"><FolderIcon className="size-5" /></span>
              <div><h3 className="font-bold">More than skills</h3><p className="mt-1 text-sm leading-relaxed text-muted">Explore skills alongside agent roles, MCP servers and tools, each with its own categories and detail pages.</p></div>
            </div>
            <div className="flex gap-4 py-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-soft-fg"><SearchIcon className="size-5" /></span>
              <div><h3 className="font-bold">Signals with context</h3><p className="mt-1 text-sm leading-relaxed text-muted">GitHub stars describe the repository, not an individual skill. Editorial ratings are our judgment, not a security score.</p></div>
            </div>
            <div className="flex gap-4 py-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-soft-fg"><GitHubIcon className="size-5" /></span>
              <div><h3 className="font-bold">A catalogue you can contribute to</h3><p className="mt-1 text-sm leading-relaxed text-muted">Listings live as Markdown in our repository. Propose a change or inspect the information behind an entry.</p></div>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <Link className={link} href="/curation/">How we curate</Link>
          <a className={`${link} inline-flex items-center gap-1.5`} href={REPO_URL}>View the repository <ExternalIcon className="size-4" /></a>
        </div>
        <nav aria-label="Browse our catalogue" className="mt-10 border-y border-line">
          <ul className="grid grid-cols-2 sm:grid-cols-4">
            {resources.map((resource) => {
              const Icon = resource.icon;
              return (
                <li key={resource.href} className="border-line odd:border-r sm:not-last:border-r">
                  <Link href={resource.href} className="group flex h-full items-center gap-3 px-3 py-5 hover:bg-subtle sm:px-5">
                    <span style={hueStyle(resource.hue)} className="cat-tile grid size-10 shrink-0 place-items-center rounded-lg"><Icon className="size-5" /></span>
                    <span className="min-w-0"><span className="nums block text-xl font-bold">{resource.count}</span><span className="block text-sm text-muted group-hover:text-accent-fg">{resource.label}</span></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </section>

      <section aria-labelledby="directories-title" className="wrap pt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="directories-title" className="display title-section">Other ways to discover skills</h2>
            <p className="mt-2 max-w-2xl text-muted">Different directories serve different needs. Compare what they help you find and the signals they show.</p>
          </div>
          <p className="text-sm text-muted">Sources checked December 18, 2026</p>
        </div>

        <ul className="mt-6 grid gap-4 lg:grid-cols-2">
          {directories.map((directory) => {
            const Icon = directory.icon;
            return (
              <li key={directory.url}>
                <article className="flex h-full flex-col rounded-lg border border-line bg-surface p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <span style={hueStyle(directory.hue)} className="cat-tile grid size-11 shrink-0 place-items-center rounded-lg">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xl font-bold leading-tight">{directory.name}</h3>
                      <p className="mt-1 break-all font-mono text-xs text-muted">{directory.url.replace("https://", "").replace(/\/$/, "")}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-muted">{directory.description}</p>
                  <dl className="mt-5 grid gap-3 border-t border-line pt-4 text-sm sm:grid-cols-[6rem_minmax(0,1fr)]">
                    <dt className="flex items-center gap-2 font-semibold text-muted"><SearchIcon className="size-4" />Discover</dt>
                    <dd>{directory.discover}</dd>
                    <dt className="flex items-center gap-2 self-start font-semibold text-muted"><BadgeCheckIcon className="size-4" />Signals</dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {directory.signals.map((signal) => <span key={signal} className="rounded-md bg-subtle px-2 py-1 text-xs font-semibold">{signal}</span>)}
                    </dd>
                    <dt className="flex items-center gap-2 self-start font-semibold text-muted"><ShieldIcon className="size-4" />Review</dt>
                    <dd className="leading-relaxed text-muted">
                      {directory.review}{" "}
                      {directory.reviewUrl && <a className={link} href={directory.reviewUrl}>Source</a>}
                    </dd>
                  </dl>
                  <a className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-4 font-semibold text-accent-fg hover:underline" href={directory.url}>
                    Visit {directory.name}<ExternalIcon className="size-4" />
                  </a>
                </article>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 max-w-2xl text-muted">
          The{" "}
          <a className={link} href="https://agentskills.io/">
            Agent Skills standard
          </a>{" "}
          defines the format. Directories only index skills built on it.
        </p>
        <p className="mt-3 text-sm text-muted">Features and review practices change. SkillsMP could not be checked directly.</p>
      </section>

      <section aria-labelledby="checks-title" className="wrap pt-20">
        <h2 id="checks-title" className="display title-section">
          Three <em className="title-accent">checks</em>
        </h2>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {checks.map((check) => {
            const Icon = check.icon;
            return (
              <div key={check.title} className="bg-surface p-7">
                <dt className="flex items-center gap-3 text-xl font-bold"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-soft-fg"><Icon className="size-5" /></span>{check.title}</dt>
                <dd className="mt-4 text-muted">{check.text}</dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section aria-labelledby="faq-title" className="wrap pt-20">
        <h2 id="faq-title" className="display title-section">
          Common <em className="title-accent">questions</em>
        </h2>
        <dl className="mt-10 divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <div key={faq.question} className="grid gap-3 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10">
              <dt className="text-lg font-bold">{faq.question}</dt>
              <dd className="text-muted">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="wrap pt-20 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[1.25rem] bg-band p-8 text-on-band">
          <div>
            <h2 className="display title-section">Looking at this catalog?</h2>
            <p className="mt-2 max-w-136 text-on-band-muted">
              Each entry shows its source, its editorial tier and where its numbers come from. Read how we curate before you trust a figure.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className={`${bandButton} border-on-band bg-on-band text-band hover:opacity-90`} href="/curation/">
              How we curate
            </Link>
            <a className={`${bandButton} border-white/50 hover:border-white hover:bg-white/15`} href={ADD_SKILL_URL}>
              Contribute
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
