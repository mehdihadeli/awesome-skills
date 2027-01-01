import Link from "next/link";
import { CategoryIcon } from "@/components/CategoryIcon";
import { DirectoryCard } from "@/components/DirectoryCard";
import { HeaderSearch } from "@/components/HeaderSearch";
import { ArrowIcon } from "@/components/Icons";
import { SkillCard } from "@/components/SkillCard";
import { SkillTabs } from "@/components/SkillTabs";
import { getCategories, getCollections, getMeta, toLite } from "@/lib/catalog";
import { getDirectoryCategories, getDirectoryItems, toDirectoryLite } from "@/lib/directories";
import { DIRECTORY_INFO } from "@/lib/directory-config";
import { compact, plural } from "@/lib/format";
import { highlightInline } from "@/lib/highlight";
import { ADD_SKILL_URL, NEW_SKILL_ISSUE_URL } from "@/lib/site";
import type { Category, DirectoryKind } from "@/lib/types";
import { btnQuiet, hueMap, hueStyle, nameMap } from "@/lib/ui";

const grid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";
const directoryKinds: DirectoryKind[] = ["agents", "mcp", "tools", "learning"];
const kindLabel = (kind: DirectoryKind) => (kind === "tools" ? "Tools" : DIRECTORY_INFO[kind].title);
const installCommand = "npx skills add owner/repo@skill-name";
const bandButton =
  "inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[0.8rem] border px-[1.15rem] font-semibold transition-colors";

const icons = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </>
  ),
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />,
};

const steps = [
  {
    title: "Discover",
    icon: icons.search,
    text: "Browse the catalogue by category, or search by name, tag or language.",
    chip: "Filter by category",
  },
  {
    title: "Install",
    icon: icons.terminal,
    text: "Copy the install command from a skill page, or drop its SKILL.md file into your agent's skills folder.",
    chip: "npx skills add owner/repo",
    code: true,
  },
  {
    title: "Supercharge",
    icon: icons.spark,
    text: "Your agent gains the new capability as soon as the skill is installed.",
    chip: "Works with any agent",
  },
];

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse gap-1 border-l border-line-strong/50 pl-4">
      <dt className="eyebrow text-muted">{label}</dt>
      <dd className="display nums text-3xl">{value}</dd>
    </div>
  );
}

export default async function HomePage() {
  const installHtml = await highlightInline(installCommand, "bash");
  const stepInstallHtml = await highlightInline(steps[1].chip, "bash");
  const categories = getCategories();
  const hues = hueMap(categories);
  const names = nameMap(categories);
  const meta = getMeta();
  const { featured, trending, newThisWeek, latest, popular } = getCollections();

  const categoryGrid = (items: Category[], kind?: DirectoryKind) => (
    <nav aria-label={`${kind ? DIRECTORY_INFO[kind].title : "Skill"} categories`}>
      <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border-t border-l border-line sm:grid-cols-4">
        {items.map((category) => (
          <li key={category.id} className="border-r border-b border-line bg-surface">
            <Link
              href={kind ? `${DIRECTORY_INFO[kind].href}?category=${encodeURIComponent(category.id)}` : `/categories/${category.id}/`}
              style={hueStyle(category.hue)}
              className="group flex h-full items-center gap-3.5 p-5 transition-colors hover:bg-accent-soft"
            >
              <span className="cat-tile grid size-11 shrink-0 place-items-center rounded-xl">
                <CategoryIcon id={category.id} className="size-5" />
              </span>
              <span className="min-w-0">
                <b className="block leading-tight font-bold group-hover:text-accent-fg">{category.name}</b>
                <small className="nums mt-0.5 block text-sm text-muted">{plural(category.count, kind ? DIRECTORY_INFO[kind].singular : "skill")}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );

  const categoryTabs = [
    { id: "skills", label: "Skills", content: categoryGrid(categories) },
    ...directoryKinds.map((kind) => ({ id: kind, label: kindLabel(kind), content: categoryGrid(getDirectoryCategories(kind), kind) })),
  ];

  const card = (skill: ReturnType<typeof toLite>, extra: Partial<Parameters<typeof SkillCard>[0]> = {}) => (
    <li key={skill.slug}>
      <SkillCard skill={skill} hue={hues[skill.category]} categoryName={names[skill.category]} {...extra} />
    </li>
  );

  const tabs = [
    {
      id: "trending",
      label: "Trending",
      content: (
        <>
          {meta.trendingBasis !== "stars" && (
            <p className="mb-4 text-sm text-muted">
              Stars per week need a week of history. Until then this ranks active repositories with large audiences.
            </p>
          )}
          <ol className={grid}>
            {trending
              .slice(0, 6)
              .map((skill, index) => card(toLite(skill), { rank: index + 1, showDelta: meta.trendingBasis === "stars" }))}
          </ol>
        </>
      ),
    },
    {
      id: "new",
      label: "New this week",
      count: newThisWeek.length,
      content:
        newThisWeek.length > 0 ? (
          <ul className={grid}>{newThisWeek.slice(0, 6).map((skill) => card(toLite(skill), { badge: "New", showDate: true }))}</ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-line-strong p-8 text-center">
            <p className="text-lg font-bold">Nothing new yet this week.</p>
            <p className="mx-auto mt-1 max-w-md text-muted">Know a skill that belongs here? Send it in and it will show up on this list.</p>
            <a className={`${btnQuiet} mt-5`} href={NEW_SKILL_ISSUE_URL}>
              Suggest a resource
            </a>
          </div>
        ),
    },
    {
      id: "featured",
      label: "Featured",
      content: <ul className={grid}>{featured.slice(0, 6).map((skill) => card(toLite(skill), { badge: "Featured" }))}</ul>,
    },
    {
      id: "latest",
      label: "Latest",
      content: <ul className={grid}>{latest.slice(0, 6).map((skill) => card(toLite(skill), { showDate: true }))}</ul>,
    },
    {
      id: "popular",
      label: "Most starred",
      content: <ol className={grid}>{popular.slice(0, 6).map((skill, index) => card(toLite(skill), { rank: index + 1 }))}</ol>,
    },
  ].filter((tab) => tab.id !== "featured" || featured.length > 0);

  const browseLink = (href: string, label: string) => (
    <Link href={href} className="mt-6 inline-flex min-h-10 items-center font-semibold text-accent-fg underline decoration-accent-fg/30 decoration-2 underline-offset-4 hover:decoration-accent-fg">
      Browse all {label}
    </Link>
  );
  const catalogueTabs = [
    { id: "skills", label: "Skills", content: <><SkillTabs tabs={tabs} label="Skill views" panelClass="pt-6" variant="underline" />{browseLink("/skills/", "skills")}</> },
    ...directoryKinds.map((kind) => {
      const items = getDirectoryItems(kind);
      const directoryCategories = getDirectoryCategories(kind);
      const directoryHues = hueMap(directoryCategories);
      const directoryNames = nameMap(directoryCategories);
      const latestItems = [...items].sort((first, second) => second.added.localeCompare(first.added) || first.name.localeCompare(second.name));
      const nameItems = [...items].sort((first, second) => first.name.localeCompare(second.name));
      const starredItems = items.filter((item) => item.stars !== null);
      const cards = (entries: typeof items) => (
        <ul className={grid}>
          {entries.slice(0, 6).map((item) => (
            <li key={item.slug}><DirectoryCard item={toDirectoryLite(item)} hue={directoryHues[item.category]} categoryName={directoryNames[item.category]} /></li>
          ))}
        </ul>
      );
      const views = [
        { id: "latest", label: "Latest", content: cards(latestItems) },
        ...(starredItems.length > 0 ? [{ id: "popular", label: "Most starred", content: cards(starredItems) }] : []),
        { id: "name", label: "Name", content: cards(nameItems) },
      ];
      return { id: kind, label: kindLabel(kind), content: <><SkillTabs tabs={views} label={`${kindLabel(kind)} views`} panelClass="pt-6" variant="underline" />{browseLink(DIRECTORY_INFO[kind].href, kindLabel(kind).toLowerCase())}</> };
    }),
  ];

  return (
    <>
      <section aria-labelledby="hero-title" className="border-b border-line [background:radial-gradient(60rem_24rem_at_85%_-10%,color-mix(in_oklch,var(--accent)_14%,transparent),transparent_70%)]">
        <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow flex items-center gap-2.5 text-accent-fg">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent-fg" />
              Curated agent catalogue
            </p>
            <h1 id="hero-title" className="display title-page mt-5">
              Find what your agent is <em className="title-accent">missing</em>
            </h1>
            <p className="mt-6 max-w-120 text-lg text-muted">
              Discover skills, agents, MCP servers and tools for the way you work.
            </p>
            <dl className="mt-9 grid max-w-md grid-cols-3 gap-6">
              <Stat value={String(meta.total)} label={meta.total === 1 ? "skill" : "skills"} />
              <Stat value={compact(meta.totalStars)} label="skill stars" />
              <Stat value={String(categories.length)} label="skill categories" />
            </dl>
            <p className="mt-8 inline-flex max-w-full items-center gap-2.5 rounded-xl bg-[#282a36] px-4 py-2.5 font-mono text-sm text-[#f8f8f2]">
              <span aria-hidden="true" className="text-[#8be9fd]">$</span>
              <code className="home-install-chip min-w-0 wrap-break-word" dangerouslySetInnerHTML={{ __html: installHtml }} />
            </p>
          </div>
          <HeaderSearch
            variant="home"
            initialSkills={trending.slice(0, 5).map(toLite)}
            initialHues={hues}
            initialDirectories={directoryKinds.flatMap((kind) => getDirectoryItems(kind).slice(0, 1).map(toDirectoryLite))}
            initialDirectoryHues={Object.fromEntries(directoryKinds.map((kind) => [kind, hueMap(getDirectoryCategories(kind))]))}
          />
        </div>
      </section>

      <section aria-labelledby="categories-title" className="wrap pt-20">
        <h2 id="categories-title" className="display title-section">
          Browse by <em className="title-accent">category</em>
        </h2>
        <p className="mt-2 text-muted">Find resources for the work in front of you.</p>
        <div className="mt-5">
          <SkillTabs tabs={categoryTabs} label="Category resource type" panelClass="pt-5" variant="underline" />
        </div>
      </section>

      <section aria-labelledby="hub-title" className="wrap pt-20">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <h2 id="hub-title" className="display title-section">
              Explore the <em className="title-accent">catalogue</em>
            </h2>
            <p className="mt-1 text-muted">Find a useful starting point for your next task.</p>
          </div>
          <Link
            href="/trending/"
            className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-accent-fg underline decoration-accent-fg/30 decoration-2 underline-offset-4 hover:decoration-accent-fg"
          >
            Trending repositories
            <ArrowIcon className="size-4" />
          </Link>
        </div>
        <div className="mt-5">
          <SkillTabs tabs={catalogueTabs} label="Catalogue resource type" panelClass="pt-6" variant="underline" />
        </div>
      </section>

      <section aria-labelledby="how-title" className="wrap pt-20 pb-6">
        <div className="text-center">
          <h2 id="how-title" className="display title-section">
            How it <em className="title-accent">works</em>
          </h2>
          <p className="mt-3 text-muted">From discovery to install in under a minute</p>
        </div>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col items-center gap-3 bg-surface p-8 text-center">
              <span className="grid size-14 place-items-center rounded-xl border border-line-strong/40">
                <svg
                  viewBox="0 0 24 24"
                  className="size-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable={false}
                >
                  {step.icon}
                </svg>
              </span>
              <span className="eyebrow nums text-accent-fg">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-xl font-bold tracking-tight">{step.title}</h3>
              <p className="max-w-72 text-muted">{step.text}</p>
              {step.code ? (
                <code
                  className="home-install-chip mt-auto max-w-full rounded-lg bg-[#282a36] px-3 py-1.5 font-mono text-sm wrap-break-word text-[#f8f8f2]"
                  dangerouslySetInnerHTML={{ __html: stepInstallHtml }}
                />
              ) : (
                <code className="mt-auto max-w-full rounded-lg bg-accent-soft px-3 py-1.5 font-mono text-sm wrap-break-word text-accent-soft-fg">
                  {step.chip}
                </code>
              )}
            </li>
          ))}
        </ol>
      </section>

      <div className="wrap pt-20 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[1.25rem] bg-band p-8 text-on-band">
          <div>
            <h2 className="display title-section">Missing something?</h2>
            <p className="mt-2 max-w-136 text-on-band-muted">
              Skills, agents, MCP servers and tools are each one Markdown file. Open a pull request with yours, or suggest one and we will add it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className={`${bandButton} border-on-band bg-on-band text-band hover:opacity-90`} href={ADD_SKILL_URL}>
              Read the contribution guide
            </a>
            <a className={`${bandButton} border-white/50 hover:border-white hover:bg-white/15`} href={NEW_SKILL_ISSUE_URL}>
              Suggest a resource
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
