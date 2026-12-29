"use client";

import { useState } from "react";
import { btnQuiet } from "@/lib/ui";
import type { SkillLite } from "@/lib/types";
import { SkillCard } from "./SkillCard";

type Props = {
  skills: SkillLite[];
  hues: Record<string, number>;
  names: Record<string, string>;
};

// Featured skills load 12 at a time; the rest appear one page per click.
const PAGE = 12;

export function FeaturedSkills({ skills, hues, names }: Props) {
  const [limit, setLimit] = useState(PAGE);
  if (skills.length === 0) return null;
  const shown = skills.slice(0, limit);

  return (
    <section aria-labelledby="featured-skills-title" className="mt-12 border-t border-line pt-10">
      <p className="eyebrow text-accent-fg">Editor's picks</p>
      <h2 id="featured-skills-title" className="display title-section mt-2">
        Featured <em className="title-accent">skills</em>
      </h2>
      <p className="mt-1 text-muted">Editor's picks for the best skills in the catalogue.</p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((skill) => (
          <li key={skill.slug}>
            <SkillCard skill={skill} hue={hues[skill.category]} categoryName={names[skill.category]} badge="Featured" />
          </li>
        ))}
      </ul>
      {skills.length > limit && (
        <div className="mt-8 text-center">
          <button type="button" className={btnQuiet} onClick={() => setLimit(limit + PAGE)}>
            Show more featured skills ({skills.length - limit} left)
          </button>
        </div>
      )}
    </section>
  );
}
