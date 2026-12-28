import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/CopyButton";
import { DirectoryCard } from "@/components/DirectoryCard";
import { ForkIcon, GitHubIcon, StarIcon, TagGlyph } from "@/components/Icons";
import { HighlightedCode } from "@/components/HighlightedCode";
import { HighlightedInstallPanel } from "@/components/HighlightedInstallPanel";
import type { InstallMethod } from "@/components/InstallPanel";
import { Markdown } from "@/components/Markdown";
import { McpDetail } from "@/components/McpDetail";
import { Rating } from "@/components/Rating";
import { SourceBadge } from "@/components/SourceBadge";
import { AUTH_LABEL, DEPLOYMENT_LABEL, DIRECTORY_INFO, TRANSPORT_LABEL, TRUST_LABEL, TRUST_NOTE } from "@/lib/directory-config";
import { getDirectoryCategories, getDirectoryItem, getRelatedItems, toDirectoryLite } from "@/lib/directories";
import { ago, compact, full, longDate } from "@/lib/format";
import { clientMethods } from "@/lib/mcp-clients";
import { TIER_INFO } from "@/lib/tiers";
import type { DirectoryKind } from "@/lib/types";
import { btnPrimary, btnQuiet, hueMap, hueStyle, nameMap, tagLink } from "@/lib/ui";

type Fact = { term: string; value: string; href?: string };

export function DirectoryDetail({ kind, slug }: { kind: DirectoryKind; slug: string }) {
  const item = getDirectoryItem(kind, slug);
  if (!item) notFound();

  const info = DIRECTORY_INFO[kind];
  const categories = getDirectoryCategories(kind);
  const category = categories.find((entry) => entry.id === item.category);
  const names = nameMap(categories);
  const hues = hueMap(categories);
  const related = getRelatedItems(item).map(toDirectoryLite);

  const methods: InstallMethod[] = [
    ...(item.server ? clientMethods(item.server) : []),
    ...(item.setup?.methods.map(({ id, label, note, steps }) => ({ id, label, note, steps })) ?? []),
  ];
  const stats: { label: string; value: string }[] = [];
  if (item.stars !== null) stats.push({ label: "GitHub stars", value: full(item.stars) });
  if (item.forks !== null) stats.push({ label: "Forks", value: full(item.forks) });
  if (kind === "mcp") stats.push({ label: "Tools", value: String(item.tools.length) });
  if (item.language) stats.push({ label: "Language", value: item.language });
  if (kind === "tools" && item.pricing) stats.push({ label: "Pricing", value: item.pricing });

  const facts: Fact[] = [
    { term: kind === "agents" ? "Author" : kind === "learning" ? "Provider" : "Vendor", value: item.byline },
    { term: "Category", value: category?.name ?? item.category, href: `${info.href}?category=${item.category}` },
    ...(kind === "mcp" && item.trust ? [{ term: "Publisher", value: TRUST_LABEL[item.trust] }] : []),
    ...(kind === "mcp" && item.auth ? [{ term: "Sign-in", value: AUTH_LABEL[item.auth] }] : []),
    ...(kind === "mcp" && item.transports.length ? [{ term: "Transport", value: item.transports.map((entry) => TRANSPORT_LABEL[entry]).join(", ") }] : []),
    ...(kind === "mcp" && item.endpoint ? [{ term: "Endpoint", value: item.endpoint, href: item.endpoint }] : []),
    ...(kind === "tools" && item.deployment ? [{ term: "Deployment", value: DEPLOYMENT_LABEL[item.deployment] }] : []),
    ...(kind === "tools" && item.languages.length ? [{ term: "Languages", value: item.languages.join(", ") }] : []),
    ...(item.license ? [{ term: "License", value: item.license }] : []),
    ...(item.pushedAt ? [{ term: "Last push", value: longDate(item.pushedAt) }] : []),
    ...(item.contributors !== null ? [{ term: "Contributors", value: full(item.contributors) }] : []),
    { term: "Listed", value: longDate(item.added) },
    ...(item.repo && item.url ? [{ term: "Repository", value: item.repo, href: item.url }] : []),
  ];

  const overview = (
    <>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
        <div className="min-w-0">
          {item.archived && (
            <p className="mb-8 rounded-xl border border-line-strong bg-subtle p-4 text-sm">
              This repository is archived on GitHub. It is read-only and no longer maintained.
            </p>
          )}
          {item.why && (
            <p className="mb-8 rounded-xl bg-accent-soft p-4 text-accent-soft-fg">
              <span className="font-bold">Why it is listed. </span>
              {item.why}
            </p>
          )}
          <section aria-labelledby="about">
            <h2 id="about" className="display title-section mb-4"><em className="title-accent">About</em></h2>
            <Markdown source={item.body} />
          </section>
        </div>
        <aside aria-label="Details" className="grid content-start gap-5 lg:self-start">
          {stats.length > 0 && (
            <section aria-labelledby="quick-stats" className="rounded-2xl border border-line bg-surface p-5">
              <h2 id="quick-stats" className="text-xs font-bold uppercase tracking-wide text-muted">Quick stats</h2>
              <dl className="mt-4 grid gap-3.5 text-sm">
                {stats.map(({ label, value }, index) => (
                  <div key={label} className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-2.5 text-muted">
                      {index === 0 && label === "GitHub stars" && <StarIcon className="size-4" />}
                      {label === "Forks" && <ForkIcon className="size-4" />}
                      {label}
                    </dt>
                    <dd className="nums min-w-0 text-end font-medium wrap-break-word">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {kind === "agents" && item.questions.length > 0 && (
            <section aria-labelledby="starters">
              <h2 id="starters" className="mb-3 text-sm font-bold">
                Starter questions
              </h2>
              <ul className="grid gap-2">
                {item.questions.map((question) => (
                  <li key={question} className="rounded-xl border border-line bg-surface px-4 py-3 text-sm">
                    {question}
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section aria-labelledby="facts" className="rounded-2xl border border-line bg-surface p-5">
            <h2 id="facts" className="text-xs font-bold uppercase tracking-wide text-muted">
              Details
            </h2>
            <dl className="mt-4 divide-y divide-line">
              {facts.map(({ term, value, href }) => (
                <div className="flex items-baseline justify-between gap-4 py-2.5 text-sm" key={term}>
                  <dt className="shrink-0 text-muted">{term}</dt>
                  <dd className="nums min-w-0 break-all text-end font-medium">
                    {href ? (
                      <a href={href} className="underline-offset-4 hover:text-accent-fg hover:underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {kind === "mcp" && item.trust && <p className="mt-3 text-sm text-muted">{TRUST_NOTE[item.trust]}</p>}
          </section>
        </aside>
      </div>
    </>
  );

  return (
    <div className="detail-page">
      <div className="border-b border-line bg-subtle">
        <div className="wrap py-8 sm:py-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
            <Link href={info.href} className="hover:text-accent-fg">
              {info.title}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={`${info.href}?category=${item.category}`} style={hueStyle(category?.hue)} className="inline-flex items-center gap-1.5 hover:text-accent-fg">
              <span className="cat-dot size-2 rounded-full" aria-hidden="true" />
              {category?.name}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-medium text-ink">
              {item.name}
            </span>
          </nav>

          <div className="mt-5 max-w-4xl">
            <p className="flex flex-wrap items-center gap-2.5 text-sm">
              {item.emoji ? (
                <span style={hueStyle(category?.hue)} className="cat-tile inline-flex size-9 items-center justify-center rounded-xl text-xl" aria-hidden="true">
                  {item.emoji}
                </span>
              ) : item.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="size-7 rounded-full outline -outline-offset-1 outline-black/10 dark:outline-white/10" src={item.avatar} alt="" width={28} height={28} />
              ) : null}
              <span className="font-semibold">{item.byline}</span>
              <SourceBadge status={item.sourceStatus} iconOnly />
              <Link
                href="/curation/#tiers"
                style={hueStyle(TIER_INFO[item.tier].hue)}
                title={TIER_INFO[item.tier].tagline}
                className="cat-tile inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold hover:brightness-95"
              >
                <span className="cat-dot size-1.5 rounded-full" aria-hidden="true" />
                <span className="sr-only">Editorial tier: </span>
                {TIER_INFO[item.tier].label}
              </Link>
              <Rating tier={item.tier} />
              {item.isNew && <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent-soft-fg">New</span>}
            </p>
            <h1 className="display title-page mt-4">{item.name}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">{item.summary}</p>
            {(item.pushedAt || item.contributors !== null) && (
              <p className="nums mt-4 flex flex-wrap items-center gap-x-2 text-sm text-muted">
                {item.pushedAt && <span title={`Last push to the repository: ${longDate(item.pushedAt)}`}>Updated {ago(item.pushedAt)}</span>}
                {item.pushedAt && item.contributors !== null && <span aria-hidden="true">·</span>}
                {item.contributors !== null && <span>{full(item.contributors)} contributors</span>}
                {item.stars !== null && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{compact(item.stars)} stars</span>
                  </>
                )}
              </p>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              {item.url && (
                <a className={btnPrimary} href={item.url}>
                  <GitHubIcon className="size-4" />
                  View on GitHub
                </a>
              )}
              {item.docs && (
                <a className={item.url ? btnQuiet : btnPrimary} href={item.docs}>
                  {kind === "learning" ? "Start learning" : "Documentation"}
                </a>
              )}
              {item.homepage && (
                <a className={btnQuiet} href={item.homepage}>
                  Homepage
                </a>
              )}
              {kind === "agents" && <CopyButton text={item.body} />}
            </div>
            {kind !== "mcp" && item.tags.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
                {item.tags.map((tag, index) => (
                  <li key={tag}>
                    <Link className={`${tagLink} gap-2 pe-4`} style={hueStyle(item.tagHues[index])} href={`${info.href}?tag=${encodeURIComponent(tag)}`}>
                      <TagGlyph name={tag} className="size-3.5" />
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {kind !== "agents" && methods.length > 0 && (
            <section aria-labelledby="configuration" className="mt-8 max-w-4xl scroll-mt-24">
              <h2 id="configuration" className="mb-3 text-xl font-semibold">Quick install</h2>
              <HighlightedInstallPanel key={item.slug} methods={methods} requires={item.setup?.requires} docs={item.setup?.docs} />
            </section>
          )}
          {kind === "agents" && item.opening && (
            <div className="mt-10 max-w-3xl rounded-2xl border border-line bg-surface p-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">Opening message</p>
              <p>{item.opening}</p>
            </div>
          )}
        </div>
      </div>

      <div className="wrap py-12 sm:py-16">
        {kind === "mcp" ? (
          <McpDetail item={item} methods={methods} category={category} listHref={info.href} />
        ) : (
          <div className="space-y-14">
            <nav aria-label="On this page">
              <ul className="flex flex-wrap gap-2">
                {[
                  ...(methods.length > 0 && kind !== "agents" ? [{ id: "configuration", label: "Quick install" }] : []),
                  { id: "about", label: "About" },
                  ...(kind === "agents" ? [{ id: "instructions", label: "Instructions" }] : []),
                ].map(({ id, label }) => (
                  <li key={id}>
                    <a href={`#${id}`} className="inline-flex min-h-9 items-center rounded-full border border-line px-3.5 text-sm font-medium text-muted transition-colors hover:border-line-strong hover:bg-subtle hover:text-ink">{label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            {overview}
            {kind === "agents" && (
              <section id="instructions" aria-labelledby="instructions-title" className="scroll-mt-24">
                <h2 id="instructions-title" className="display title-section mb-4"><em className="title-accent">Instructions</em></h2>
                <p className="mb-4 text-muted">Paste this into a custom agent, a system prompt or your project's instructions file.</p>
                <HighlightedCode source={item.body} language="markdown" label={item.name} />
              </section>
            )}
          </div>
        )}
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line bg-subtle">
          <div className="wrap py-12 sm:py-16">
            <h2 id="related-title" className="display title-section">
              Related <em className="title-accent">{info.plural}</em>
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((other) => (
                <li key={other.slug}>
                  <DirectoryCard item={other} hue={hues[other.category]} categoryName={names[other.category]} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
