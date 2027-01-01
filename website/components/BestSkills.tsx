"use client";

import type { SkillRepository, TrendingRepo } from "@/lib/types";
import { BestSection } from "./BestSection";

type Props = { repositories: SkillRepository[]; discovery: TrendingRepo[] };

// The skills section: "Best skills" and "GitHub discovery" tabs, with growth shown on the repositories tab.
export function BestSkills({ repositories, discovery }: Props) {
  return <BestSection kind="skills" title="skills" repositories={repositories} discovery={discovery} />;
}
