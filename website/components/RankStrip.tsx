import type { CSSProperties } from "react";
import { compact } from "@/lib/format";
import type { SkillLite } from "@/lib/types";

const ordinal = (n: number) => {
  const rule = new Intl.PluralRules("en", { type: "ordinal" }).select(n);
  return `${n}${{ one: "st", two: "nd", few: "rd", other: "th", zero: "th", many: "th" }[rule]}`;
};

// The whole catalogue as thin bars ordered by stars, with this skill picked out.
export function RankStrip({ skills, slug }: { skills: SkillLite[]; slug: string }) {
  const top = Math.max(1, ...skills.map((skill) => skill.stars));
  const position = skills.findIndex((skill) => skill.slug === slug) + 1;
  const current = skills[position - 1];

  return (
    <figure className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex h-20 items-end gap-px" aria-hidden="true">
        {skills.map((skill) => (
          <span
            key={skill.slug}
            className={`min-w-0 flex-1 rounded-sm ${skill.slug === slug ? "bg-accent" : "bg-line"}`}
            style={{ height: `${Math.round(22 + 78 * Math.sqrt(skill.stars / top))}%` } as CSSProperties}
          />
        ))}
      </div>
      <figcaption className="mt-4 flex items-baseline gap-2">
        <span className="nums text-3xl font-extrabold tracking-tight text-accent-fg [font-stretch:86%]">{ordinal(position)}</span>
        <span className="text-sm text-muted">
          of {skills.length} by stars
          {current ? `, with ${compact(current.stars)}` : ""}
        </span>
      </figcaption>
    </figure>
  );
}
