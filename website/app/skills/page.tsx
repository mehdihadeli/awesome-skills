import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Browser } from "@/components/Browser";
import { getCategories, getSkills, toLite } from "@/lib/catalog";
import { getRepositories } from "@/lib/repositories";
import { getTrendingRepos } from "@/lib/trending";
import { matchesSkillDiscovery } from "@/lib/trending-filter.mjs";

export const metadata: Metadata = {
  title: "Browse skills",
  description: "Search every skill by name, tag or category, or switch to trending, new, featured and most starred.",
};

export default function SkillsPage() {
  const skills = getSkills().map(toLite);
  const categories = getCategories();
  const repositories = getRepositories();
  const discovery = getTrendingRepos().filter(matchesSkillDiscovery);

  return (
    <div className="wrap py-10 sm:py-14">
      <h1 className="display title-page">Browse <em className="title-accent">skills</em></h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">Reusable instructions and workflows that help your agent tackle specific tasks, from code review to design.</p>
      <div className="mt-10">
        <Suspense fallback={<p className="text-muted">Loading skills…</p>}>
          <Browser skills={skills} categories={categories} repositories={repositories} discovery={discovery} />
        </Suspense>
      </div>
      <section aria-labelledby="about-skills" className="mt-16 border-t border-line pt-10">
        <h2 id="about-skills" className="display title-section">About agent <em className="title-accent">skills</em></h2>
        <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-muted">
          <p>A skill packages instructions and supporting files for a particular task. Many use a <code className="font-mono text-sm text-ink">SKILL.md</code> file to describe when the skill applies and what the agent should do.</p>
          <p>Skills provide guidance; <Link href="/mcp/" className="font-semibold text-accent-fg underline underline-offset-4">MCP servers</Link> can connect an agent to external tools and data. Before installing a skill, check its source, instructions and compatibility with your agent.</p>
        </div>
      </section>
    </div>
  );
}
