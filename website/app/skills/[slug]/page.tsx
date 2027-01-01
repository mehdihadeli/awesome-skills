import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ForkIcon, GitHubIcon, StarIcon } from "@/components/Icons";
import { HighlightedInstallPanel } from "@/components/HighlightedInstallPanel";
import type { InstallMethod } from "@/components/InstallPanel";
import { Markdown } from "@/components/Markdown";
import { RankStrip } from "@/components/RankStrip";
import { Rating } from "@/components/Rating";
import { SkillBundle } from "@/components/SkillBundle";
import { SkillCard } from "@/components/SkillCard";
import { SourceBadge } from "@/components/SourceBadge";
import { getCategories, getCollectionFor, getRelated, getSkill, getSkillDocs, getSkills, toLite } from "@/lib/catalog";
import { ago, compact, full, longDate } from "@/lib/format";
import { TIER_INFO } from "@/lib/tiers";
import { skillSource } from "@/lib/sources";
import { btnPrimary, btnQuiet, hueMap, hueStyle, nameMap, tagLink } from "@/lib/ui";

type Params = { slug: string };

export const dynamicParams = false;

export const generateStaticParams = () => getSkills().map((skill) => ({ slug: skill.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const skill = getSkill((await params).slug);
  if (!skill) return {};
  return { title: skill.name, description: skill.summary };
}

export default async function SkillPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const skill = getSkill(slug);
  if (!skill) notFound();
  const docs = await getSkillDocs(skill);

  const categories = getCategories();
  const category = categories.find((item) => item.id === skill.category);
  const names = nameMap(categories);
  const hues = hueMap(categories);
  const related = getRelated(skill).map(toLite);
  const all = getSkills().map(toLite);
  const collection = getCollectionFor(skill);

  const setup = skill.setup?.methods ?? [];
  const methods: InstallMethod[] = [
    ...(skill.setup
      ? []
      : [{ id: "skills-cli", label: "Skills CLI", note: "Needs Node.js. Installs into your agent's skills folder.", steps: [{ run: `npx skills add ${skill.repo}` }] }]),
    ...setup.map(({ id, label, note, steps }) => ({ id, label, note, steps })),
    { id: "manual", label: "Manual", note: "Clone it, or download the archive and unpack it by hand.", steps: [{ run: skill.cloneCommand }, { run: skill.zipUrl }] },
  ];

  const kinds = new Set(skill.setup?.methods.map((method) => method.kind));
  const notice =
    skill.setup && !kinds.has("skills-cli")
      ? kinds.has("plugin")
        ? "The project's docs don't use the Skills CLI. Use the plugin route for your agent."
        : "The project's docs document no Skills CLI or plugin install. Use the steps below."
      : undefined;

  const stats: { label: string; value: string }[] = [
    { label: "GitHub stars", value: full(skill.stars) },
    skill.weeklyStars !== null
      ? { label: "Stars this week", value: `+${compact(skill.weeklyStars)}` }
      : { label: "Rank by stars", value: `#${skill.rank}` },
    { label: "Forks", value: full(skill.forks) },
    { label: "Language", value: skill.language ?? "Not set" },
  ];

  const facts: { term: string; value: string; href?: string }[] = [
    { term: "Category", value: category?.name ?? skill.category, href: `/categories/${skill.category}/` },
    ...(collection ? [{ term: "Collection", value: collection.name, href: `/skills/${collection.slug}/` }] : []),
    { term: "License", value: skill.license ?? "Not set" },
    { term: "Last push", value: skill.pushedAt ? longDate(skill.pushedAt) : "Unknown" },
    ...(skill.contributors !== null ? [{ term: "Contributors", value: full(skill.contributors) }] : []),
    { term: "Listed", value: longDate(skill.added) },
    { term: "Repository", value: skill.repo, href: skill.url },
  ];

  const jumps = [
    { id: "quick-install", label: "Quick install" },
    { id: "about", label: "About" },
    ...(skill.skillBundle ? [{ id: "bundle", label: "Skill bundle" }] : []),
    ...(docs.skillFile ? [{ id: "skill-file", label: "SKILL.md" }] : []),
    ...(docs.readme ? [{ id: "readme", label: "README" }] : []),
  ];

  return (
    <div className="detail-page">
      <div className="border-b border-line bg-subtle">
        <div className="wrap py-8 sm:py-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
            <Link href="/skills/" className="hover:text-accent-fg">
              Skills
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={`/categories/${skill.category}/`} style={hueStyle(category?.hue)} className="inline-flex items-center gap-1.5 hover:text-accent-fg">
              <span className="cat-dot size-2 rounded-full" aria-hidden="true" />
              {category?.name}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-medium text-ink">
              {skill.name}
            </span>
          </nav>

          <div className="mt-5 max-w-4xl">
            <p className="flex flex-wrap items-center gap-2.5 text-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="size-7 rounded-full outline -outline-offset-1 outline-black/10 dark:outline-white/10"
                src={skill.avatar}
                alt=""
                width={28}
                height={28}
              />
              <a className="font-semibold hover:text-accent-fg" href={`https://github.com/${skill.owner}`}>
                {skill.owner}
              </a>
              <SourceBadge status={skillSource(skill.repo)} iconOnly />
              <Link
                href="/curation/#tiers"
                style={hueStyle(TIER_INFO[skill.tier].hue)}
                title={TIER_INFO[skill.tier].tagline}
                className="cat-tile inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold hover:brightness-95"
              >
                <span className="cat-dot size-1.5 rounded-full" aria-hidden="true" />
                <span className="sr-only">Editorial tier: </span>
                {TIER_INFO[skill.tier].label}
              </Link>
              <Rating tier={skill.tier} />
              {skill.isNew && <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent-soft-fg">New</span>}
            </p>
            <h1 className="display title-page mt-4">{skill.name}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">{skill.summary}</p>
            {(skill.pushedAt || skill.contributors !== null) && (
              <p className="nums mt-4 flex flex-wrap items-center gap-x-2 text-sm text-muted">
                {skill.pushedAt && (
                  <span title={`Last push to the repository: ${longDate(skill.pushedAt)}`}>Updated {ago(skill.pushedAt)}</span>
                )}
                {skill.pushedAt && skill.contributors !== null && <span aria-hidden="true">·</span>}
                {skill.contributors !== null && (
                  <span title="Contributors to the whole repository">
                    {full(skill.contributors)} {skill.contributors === 1 ? "contributor" : "contributors"}
                  </span>
                )}
              </p>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              <a className={btnPrimary} href={skill.url}>
                <GitHubIcon className="size-4" />
                View on GitHub
              </a>
              {skill.homepage && (
                <a className={btnQuiet} href={skill.homepage}>
                  Homepage
                </a>
              )}
            </div>
            {skill.tags.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
                {skill.tags.map((tag, index) => (
                  <li key={tag}>
                    <Link className={tagLink} style={hueStyle(skill.tagHues[index])} href={`/skills/?tag=${encodeURIComponent(tag)}`}>
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {collection && (
              <Link
                href={`/skills/${collection.slug}/`}
                style={hueStyle(45)}
                className="group mt-6 flex max-w-2xl items-center gap-3 rounded-2xl border border-accent-fg/40 bg-accent-soft p-4 shadow-lift transition duration-200 hover:border-accent-fg hover:brightness-95"
              >
                <span className="cat-tile grid size-10 shrink-0 place-items-center rounded-xl">
                  <CategoryIcon id="collections" className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold uppercase tracking-wide text-muted">Part of the collection</span>
                  <span className="mt-0.5 block leading-tight font-bold group-hover:text-accent-fg">{collection.name}</span>
                  <span className="mt-1 line-clamp-2 text-sm text-muted">{collection.summary}</span>
                </span>
                <span className="ms-auto inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-fg">
                  View collection
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            )}
          </div>

          <section aria-labelledby="quick-install" className="mt-8 max-w-4xl scroll-mt-24">
            <h2 id="quick-install" className="mb-3 text-xl font-semibold">Quick install</h2>
            <HighlightedInstallPanel key={skill.slug} methods={methods} requires={skill.setup?.requires} docs={skill.setup?.docs} notice={notice} />
          </section>
        </div>
      </div>

      <div className="wrap py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
          <div className="min-w-0 space-y-14">
            <nav aria-label="On this page">
              <ul className="flex flex-wrap gap-2">
                {jumps.map(({ id, label }) => (
                  <li key={id}><a href={`#${id}`} className="inline-flex min-h-9 items-center rounded-full border border-line px-3.5 text-sm font-medium text-muted transition-colors hover:border-line-strong hover:bg-subtle hover:text-ink">{label}</a></li>
                ))}
              </ul>
            </nav>
            {skill.archived && <p className="rounded-xl border border-line-strong bg-subtle p-4 text-sm">This repository is archived on GitHub. It is read-only and no longer maintained.</p>}
            <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
              <h2 id="about-title" className="display title-section mb-4"><em className="title-accent">About</em></h2>
              {skill.body.trim() ? <Markdown source={skill.body} /> : <p className="text-muted">No summary was published for this skill.</p>}
            </section>
          </div>
          <aside aria-label="Details" className="grid content-start gap-5 lg:self-start">
            <section aria-labelledby="quick-stats" className="rounded-2xl border border-line bg-surface p-5">
              <h2 id="quick-stats" className="text-xs font-bold uppercase tracking-wide text-muted">Quick stats</h2>
              <dl className="mt-4 grid gap-3.5 text-sm">
                {stats.map(({ label, value }, index) => (
                  <div key={label} className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-2.5 text-muted">{index === 0 && <StarIcon className="size-4" />}{label === "Forks" && <ForkIcon className="size-4" />}{label}</dt>
                    <dd className="nums min-w-0 text-end font-medium wrap-break-word">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section aria-labelledby="facts" className="rounded-2xl border border-line bg-surface p-5">
              <h2 id="facts" className="text-xs font-bold uppercase tracking-wide text-muted">Details</h2>
              <dl className="mt-4 divide-y divide-line">
                {facts.map(({ term, value, href }) => (
                  <div className="flex items-baseline justify-between gap-4 py-2.5 text-sm" key={term}>
                    <dt className={`shrink-0 ${term === "Collection" ? "font-semibold text-accent-fg" : "text-muted"}`}>{term}</dt>
                    <dd className="nums min-w-0 break-all text-end font-medium">{href ? <Link href={href} className="underline-offset-4 hover:text-accent-fg hover:underline">{value}</Link> : value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section aria-labelledby="rank-title">
              <h2 id="rank-title" className="mb-3 text-sm font-bold">Where it ranks</h2>
              <RankStrip skills={all} slug={skill.slug} />
            </section>
          </aside>
        </div>
        <div className="mt-14 space-y-14">
          {skill.skillBundle && <div id="bundle" className="scroll-mt-24"><SkillBundle skills={skill.skillBundle} /></div>}
          {docs.skillFile && (
            <section id="skill-file" aria-labelledby="skill-file-title" className="scroll-mt-24">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
                <h2 id="skill-file-title" className="display title-section">SKILL.md</h2>
                <a className="text-sm font-medium text-accent-fg underline underline-offset-4" href={`${skill.url}/blob/${skill.defaultBranch}/${skill.skillPath}`}>{skill.skillPath}</a>
              </div>
              <div className="detail-document rounded-2xl border border-line bg-surface p-5 sm:p-8"><Markdown source={docs.skillFile} repo={skill.repo} branch={skill.defaultBranch} basePath={skill.skillBase} /></div>
            </section>
          )}
          {docs.readme && (
            <section id="readme" aria-labelledby="readme-title" className="scroll-mt-24">
              <h2 id="readme-title" className="display title-section mb-4">README</h2>
              <p className="mb-5 text-sm text-muted">Shown as published in <a className="font-medium text-accent-fg underline underline-offset-4" href={skill.url}>{skill.repo}</a>{docs.readmeTruncated ? ", shortened" : ""}.</p>
              <div className="detail-document rounded-2xl border border-line bg-surface p-5 sm:p-8"><Markdown source={docs.readme} repo={skill.repo} branch={skill.defaultBranch} /></div>
            </section>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line bg-subtle">
          <div className="wrap py-12 sm:py-16">
            <h2 id="related-title" className="display title-section">
              Related <em className="title-accent">skills</em>
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <li key={item.slug}>
                  <SkillCard skill={item} hue={hues[item.category]} categoryName={names[item.category]} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
