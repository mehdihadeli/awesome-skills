import Link from "next/link";
import { DIRECTORY_INFO } from "@/lib/directory-config";
import { compact } from "@/lib/format";
import { githubProfileUrl, ownerOf } from "@/lib/owner-links.mjs";
import type { DirectoryLite } from "@/lib/types";
import { hueStyle, tagChip } from "@/lib/ui";
import { OwnerIcon, StarIcon, TagGlyph } from "./Icons";
import { Rating } from "./Rating";
import { SourceBadge } from "./SourceBadge";

type Props = { item: DirectoryLite; hue: number; categoryName: string; badge?: string };

export function DirectoryCard({ item, hue, categoryName, badge }: Props) {
  const owner = ownerOf(item.repo);
  return (
    <article
      style={hueStyle(hue)}
      className="group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-5 text-ink transition duration-200 hover:border-accent-fg/60 hover:shadow-lift has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-fg motion-safe:hover:-translate-y-0.5"
    >
      <div className="flex items-center gap-2.5">
        {item.emoji ? (
          <span className="cat-tile inline-flex size-9 items-center justify-center rounded-xl text-xl" aria-hidden="true">
            {item.emoji}
          </span>
        ) : item.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.avatar}
            alt=""
            width={28}
            height={28}
            loading="lazy"
            className="size-7 rounded-full bg-subtle outline -outline-offset-1 outline-black/10 dark:outline-white/10"
          />
        ) : null}
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          {item.kind === "learning" && item.repo ? <OwnerIcon ownerType={item.ownerType} className="size-3.5 shrink-0 text-muted" /> : null}
          <p className="truncate text-sm text-muted">
            {owner ? (
              <a
                href={githubProfileUrl(owner)}
                rel="noreferrer"
                title={`${owner} on GitHub`}
                className="relative z-10 block truncate rounded-sm transition hover:text-accent-fg focus-visible:ring-2 focus-visible:ring-accent-fg/40 focus-visible:outline-none"
              >
                {item.byline}
              </a>
            ) : (
              item.byline
            )}
          </p>
          <SourceBadge status={item.sourceStatus} iconOnly />
        </div>
        <Rating tier={item.tier} className="size-3.5" />
        {(badge || item.isNew) && (
          <span className="inline-flex h-7 items-center rounded-full bg-accent-soft px-2.5 text-xs font-semibold text-accent-soft-fg">{badge ?? "New"}</span>
        )}
      </div>

      <div className="flex-1 pb-5">
        <h3 className="mt-4 text-xl leading-tight font-bold tracking-tight [font-stretch:92%]">
          <Link href={`${DIRECTORY_INFO[item.kind].href}${item.slug}/`} className="line-clamp-2 outline-none after:absolute after:inset-0 after:content-['']">
            {item.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{item.summary}</p>

        {item.badges.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Facts">
            {item.badges.map((badge) => (
              <li key={badge} className="rounded-md bg-subtle px-2 py-0.5 text-xs font-semibold text-ink">
                {badge}
              </li>
            ))}
          </ul>
        )}
        {item.tags.length > 0 && (
          <ul className={`${item.badges.length > 0 ? "mt-2" : "mt-4"} flex flex-wrap gap-1.5`} aria-label="Tags">
            {item.tags.slice(0, 3).map((tag, index) => (
              <li key={tag} style={hueStyle(item.tagHues[index])} className={`${tagChip} inline-flex items-center gap-1.5 pe-3`}>
                <TagGlyph name={tag} className="size-3" />
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
        {item.stars !== null ? (
          <p className="nums flex items-center gap-1.5 font-semibold">
            <StarIcon className="size-4 text-accent-fg" />
            {compact(item.stars)}
            <span className="sr-only"> stars</span>
          </p>
        ) : (
          <span />
        )}
        <p className="flex min-w-0 items-center gap-1.5 text-muted">
          <span className="cat-dot size-2 shrink-0 rounded-full" aria-hidden="true" />
          <span className="truncate">{categoryName}</span>
        </p>
      </div>
    </article>
  );
}
