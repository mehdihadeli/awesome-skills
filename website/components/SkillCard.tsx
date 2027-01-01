import Link from "next/link";
import { compact, shortDate } from "@/lib/format";
import { githubProfileUrl } from "@/lib/owner-links.mjs";
import type { SkillLite } from "@/lib/types";
import { skillSource } from "@/lib/sources";
import { hueStyle, tagChip } from "@/lib/ui";
import { CategoryIcon } from "./CategoryIcon";
import { StarIcon, TagGlyph } from "./Icons";
import { Rating } from "./Rating";
import { SourceBadge } from "./SourceBadge";

type Props = {
  skill: SkillLite;
  hue: number;
  categoryName: string;
  rank?: number;
  showDelta?: boolean;
  // A small label shown in the corner, such as "New" or "Featured".
  badge?: string;
  showDate?: boolean;
};

export function SkillCard({ skill, hue, categoryName, rank, showDelta, badge, showDate }: Props) {
  const gained = showDelta && skill.weeklyStars !== null && skill.weeklyStars > 0 ? skill.weeklyStars : null;

  return (
    <article
      style={hueStyle(hue)}
      className="group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-5 text-ink transition duration-200 hover:border-accent-fg/60 hover:shadow-lift has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-fg motion-safe:hover:-translate-y-0.5"
    >
      <div className="flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={skill.avatar}
          alt=""
          width={28}
          height={28}
          loading="lazy"
          className="size-7 rounded-full bg-subtle outline -outline-offset-1 outline-black/10 dark:outline-white/10"
        />
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          <p className="truncate text-sm text-muted">
            <a
              href={githubProfileUrl(skill.owner)}
              rel="noreferrer"
              title={`${skill.owner} on GitHub`}
              className="relative z-10 block truncate rounded-sm transition hover:text-accent-fg focus-visible:ring-2 focus-visible:ring-accent-fg/40 focus-visible:outline-none"
            >
              {skill.owner}
            </a>
          </p>
          <SourceBadge status={skillSource(skill.repo)} iconOnly />
        </div>
        <Rating tier={skill.tier} className="size-3.5" />
        {rank !== undefined && (
          <span className="nums inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-accent-soft px-2 text-xs font-bold text-accent-soft-fg">
            <span className="sr-only">Rank </span>
            {rank}
          </span>
        )}
        {badge && (
          <span className="inline-flex h-7 items-center rounded-full bg-accent-soft px-2.5 text-xs font-semibold text-accent-soft-fg">{badge}</span>
        )}
      </div>

      <div className="flex-1 pb-5">
        <h3 className="mt-4 text-xl leading-tight font-bold tracking-tight [font-stretch:92%]">
          <Link href={`/skills/${skill.slug}/`} className="line-clamp-2 outline-none after:absolute after:inset-0 after:content-['']">
            {skill.name}
          </Link>
        </h3>
        {skill.collection && (
          <p className="mt-2.5">
            <span
              style={hueStyle(45)}
              title={`Part of the collection: ${skill.collection.name}`}
              className="cat-tile inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
            >
              <CategoryIcon id="collections" className="size-3.5 shrink-0" />
              <span className="shrink-0">Collection</span>
              <span className="truncate font-medium opacity-80">· {skill.collection.name}</span>
            </span>
          </p>
        )}
        <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{skill.summary}</p>

        {skill.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tags">
            {skill.tags.slice(0, 3).map((tag, index) => (
              <li key={tag} style={hueStyle(skill.tagHues[index])} className={`${tagChip} inline-flex items-center gap-1.5 pe-3`}>
                <TagGlyph name={tag} className="size-3" />
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
        <p className="nums flex flex-wrap items-center gap-1.5 font-semibold">
          <StarIcon className="size-4 text-accent-fg" />
          {compact(skill.stars)}
          <span className="sr-only"> stars</span>
          {gained !== null && <span className="ms-1 text-xs font-medium text-accent-fg">+{compact(gained)} this week</span>}
          {showDate && (
            <time dateTime={skill.added} className="ms-1 text-xs font-medium text-muted">
              Added {shortDate(skill.added)}
            </time>
          )}
        </p>
        <p className="flex min-w-0 items-center gap-1.5 text-muted">
          <span className="cat-dot size-2 shrink-0 rounded-full" aria-hidden="true" />
          <span className="truncate">{categoryName}</span>
        </p>
      </div>
    </article>
  );
}
