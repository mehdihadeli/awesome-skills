import Link from "next/link";
import type { ReactNode } from "react";
import type { InstallMethod } from "@/components/InstallPanel";
import { Markdown } from "@/components/Markdown";
import { AUTH_LABEL, TRANSPORT_LABEL, TRUST_LABEL, TRUST_NOTE } from "@/lib/directory-config";
import { ago, full, plural } from "@/lib/format";
import { githubProfileUrl, ownerOf } from "@/lib/owner-links.mjs";
import type { DirectoryItem } from "@/lib/types";
import { hueStyle, tagChip } from "@/lib/ui";
import { CheckIcon, CodeIcon, CrossIcon, ExternalIcon, FolderIcon, GitHubIcon, KeyIcon, LicenseIcon, PlugIcon, ShieldIcon, StarIcon, TagGlyph } from "./Icons";
import { SourceBadge } from "./SourceBadge";

type Check = { label: string; mitigates: string; passed: boolean; note?: string; evidence?: string };

const DAY = 86_400_000;

// Only signals that the synced repository data can prove; nothing here is a manual review.
function listingChecks(item: DirectoryItem, hasSetup: boolean): Check[] {
  const repoUrl = item.repo ? `https://github.com/${item.repo}` : null;
  const days = item.pushedAt ? Math.floor((Date.now() - Date.parse(item.pushedAt)) / DAY) : null;
  return [
    {
      label: "Publisher classification recorded",
      mitigates: "Unclear publisher relationship",
      passed: item.trust !== null,
      note: item.trust ? TRUST_LABEL[item.trust] : "No publisher data",
    },
    {
      label: "Actively maintained (push within 90 days)",
      mitigates: "Maintainer abandonment",
      passed: days !== null && days <= 90,
      note: item.pushedAt ? `Last push ${ago(item.pushedAt)}` : "No repository data",
      evidence: repoUrl ? `${repoUrl}/commits` : undefined,
    },
    {
      label: "Shared ownership (2+ contributors)",
      mitigates: "Bus-factor of one",
      passed: (item.contributors ?? 0) >= 2,
      note: item.contributors !== null ? plural(item.contributors, "contributor") : "No repository data",
      evidence: repoUrl ? `${repoUrl}/graphs/contributors` : undefined,
    },
    {
      label: "Open for updates (not archived)",
      mitigates: "Unpatched code",
      passed: item.repo !== null && !item.archived,
      note: item.repo === null ? "No repository linked" : item.archived ? "Archived and read-only" : undefined,
    },
    {
      label: "Clear license terms",
      mitigates: "Legal ambiguity",
      passed: Boolean(item.license),
      note: item.license ?? "No license found",
    },
    {
      label: "Install steps documented",
      mitigates: "Misconfiguration",
      passed: hasSetup,
      note: hasSetup ? undefined : "No install steps listed",
      evidence: item.docs ?? undefined,
    },
  ];
}

const card = "rounded-2xl border border-line bg-surface";
const cardTitle = "text-xs font-bold uppercase tracking-wide text-muted";

function Section({ id, title, children }: { id: string; title: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-24">
      <h2 id={id} className="display title-section mb-4">
        {title}
      </h2>
      {children}
    </section>
  );
}

type Props = {
  item: DirectoryItem;
  methods: InstallMethod[];
  category: { id: string; name: string; hue?: number } | undefined;
  listHref: string;
};

export function McpDetail({ item, methods, category, listHref }: Props) {
  const checks = listingChecks(item, methods.length > 0);
  const passed = checks.filter((check) => check.passed).length;
  const owner = ownerOf(item.repo);
  const bylineHref = item.homepage ?? (owner ? githubProfileUrl(owner) : null);

  const stats: { icon: ReactNode; label: string; value: ReactNode }[] = [
    ...(item.trust ? [{ icon: <ShieldIcon className="size-4" />, label: "Trust level", value: <span className="rounded bg-ink px-2 py-0.5 text-xs font-bold text-canvas">{TRUST_LABEL[item.trust]}</span> }] : []),
    ...(item.stars !== null ? [{ icon: <StarIcon className="size-4" />, label: "Stars", value: full(item.stars) }] : []),
    ...(item.transports.length ? [{ icon: <PlugIcon className="size-4" />, label: "Transport", value: item.transports.map((entry) => TRANSPORT_LABEL[entry]).join(", ") }] : []),
    ...(item.auth ? [{ icon: <KeyIcon className="size-4" />, label: "Sign-in", value: AUTH_LABEL[item.auth] }] : []),
    ...(item.language ? [{ icon: <CodeIcon className="size-4" />, label: "Language", value: item.language }] : []),
    ...(item.license ? [{ icon: <LicenseIcon className="size-4" />, label: "License", value: item.license }] : []),
    ...(category ? [{ icon: <FolderIcon className="size-4" />, label: "Category", value: <Link href={`${listHref}?category=${category.id}`} className="hover:text-accent-fg hover:underline">{category.name}</Link> }] : []),
  ];

  const jumps = [
    ...(methods.length > 0 ? [{ id: "configuration", label: "Quick install" }] : []),
    { id: "about", label: "About" },
    ...(item.tools.length > 0 ? [{ id: "tools", label: `Tools (${item.tools.length})` }] : []),
    { id: "audit", label: "Health check" },
  ];

  return (
    <div className="space-y-14">
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
      <div className="min-w-0 space-y-14">
        <nav aria-label="On this page">
          <ul className="flex flex-wrap gap-2">
            {jumps.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-9 items-center rounded-full border border-line px-3.5 text-sm font-medium text-muted transition-colors hover:border-line-strong hover:bg-subtle hover:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {item.archived && (
          <p className="rounded-xl border border-line-strong bg-subtle p-4 text-sm">This repository is archived on GitHub. It is read-only and no longer maintained.</p>
        )}
        <Section id="about" title={<em className="title-accent">About</em>}>
          <Markdown source={item.body} />
        </Section>

      </div>

      <aside
        aria-label="Details"
        className="grid content-start gap-5 lg:self-start"
      >
        <section aria-labelledby="quick-stats" className={`${card} p-5`}>
          <h2 id="quick-stats" className={cardTitle}>
            Quick stats
          </h2>
          <dl className="mt-4 grid gap-3.5 text-sm">
            {stats.map(({ icon, label, value }) => (
              <div key={label} className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-2.5 text-muted">
                  {icon}
                  {label}
                </dt>
                <dd className="nums min-w-0 text-end font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          {item.repo && item.url && (
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-4 text-sm">
              <span className="flex items-center gap-2.5 text-muted">
                <GitHubIcon className="size-4" />
                Source
              </span>
              <a href={item.url} className="nums inline-flex min-w-0 items-center gap-1 font-medium hover:text-accent-fg">
                <span className="truncate">{item.repo}</span>
                <ExternalIcon className="size-3.5 shrink-0" />
              </a>
            </div>
          )}
          {item.trust && <p className="mt-4 text-xs text-muted">{TRUST_NOTE[item.trust]}</p>}
        </section>

        <section aria-labelledby="author" className={`${card} p-5`}>
          <h2 id="author" className={cardTitle}>
            Author
          </h2>
          <div className="mt-4 flex items-center gap-3">
            {item.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.avatar} alt="" width={44} height={44} className="size-11 rounded-lg bg-subtle outline -outline-offset-1 outline-black/10 dark:outline-white/10" />
            ) : (
              <span className="inline-flex size-11 items-center justify-center rounded-lg bg-subtle font-bold" aria-hidden="true">
                {item.byline.slice(0, 1)}
              </span>
            )}
            <div className="min-w-0">
              <p className="flex min-w-0 items-center gap-1.5 font-semibold">
                <span className="truncate">
                  {bylineHref ? (
                    <a href={bylineHref} className="hover:text-accent-fg hover:underline">
                      {item.byline}
                    </a>
                  ) : (
                    item.byline
                  )}
                </span>
                <SourceBadge status={item.sourceStatus} iconOnly />
              </p>
              {item.trust && (
                <p className="text-sm text-muted">
                  {TRUST_LABEL[item.trust]}
                </p>
              )}
            </div>
          </div>
        </section>

        {item.tags.length > 0 && (
          <section aria-labelledby="tags" className={`${card} p-5`}>
            <h2 id="tags" className={cardTitle}>
              Tags
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag, index) => (
                <li key={tag}>
                  <Link
                    href={`${listHref}?tag=${encodeURIComponent(tag)}`}
                    style={hueStyle(item.tagHues[index])}
                    className={`${tagChip} inline-flex min-h-7 items-center gap-1.5 pe-3 hover:brightness-95`}
                  >
                    <TagGlyph name={tag} className="size-3" />
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </aside>
    </div>
      {item.tools.length > 0 && (
        <Section id="tools" title={<><em className="title-accent">Tools</em> ({item.tools.length})</>}>
          <ul className="grid gap-3 md:grid-cols-2">
            {item.tools.map((tool) => (
              <li key={tool.name} className={`${card} min-w-0 p-4 sm:p-5`}>
                <h3 className="break-words font-mono text-base font-bold">{tool.name}</h3>
                <p className="mt-1 text-muted">{tool.description}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <section aria-labelledby="audit">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="audit" className="display title-section">
              Health <em className="title-accent">check</em>
            </h2>
            <p className="mt-1 text-muted">Computed from the repository data. A person has not reviewed the code.</p>
          </div>
          <p className="nums shrink-0 text-end">
            <span className="text-4xl font-extrabold tracking-tight">{passed}</span>
            <span className="text-4xl font-extrabold tracking-tight text-muted">/{checks.length}</span>
            <span className="block text-xs text-muted">checks passed</span>
          </p>
        </div>
        <ul className={`${card} mt-5 divide-y divide-line`}>
          {checks.map((check) => (
            <li key={check.label} className="flex items-start gap-3 px-4 py-3.5 sm:px-5">
              {check.passed ? (
                <CheckIcon className="mt-1 size-4 shrink-0 text-accent-fg" />
              ) : (
                <CrossIcon className="mt-1 size-4 shrink-0 text-muted" />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  {check.label}
                  <span className="sr-only">{check.passed ? ": passed" : ": not passed"}</span>
                </p>
                <p className="text-sm text-muted">Protects against: {check.mitigates}</p>
                {check.note && <p className="text-sm text-muted italic">{check.note}</p>}
              </div>
              {check.evidence && (
                <a href={check.evidence} className="inline-flex shrink-0 items-center gap-1 text-sm hover:text-accent-fg">
                  Source
                  <ExternalIcon className="size-3.5 shrink-0" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
