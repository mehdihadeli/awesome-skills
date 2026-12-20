import type { BundleSkill } from "@/lib/types";

// Grid of the individual SKILL.md files that an upstream bundle ships.
export function SkillBundle({ skills }: { skills: BundleSkill[] }) {
  return (
    <section aria-label="Skill bundle">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-base font-bold">Skill bundle — {skills.length} sub-skills</h2>
        <span className="text-xs uppercase tracking-wider text-muted">Upstream is a skill bundle</span>
      </div>
      <p className="mb-5 max-w-3xl text-sm text-muted">
        This repository ships several skills together. Each one has its own SKILL.md, listed below. Open one to read its full instructions on GitHub.
      </p>
      <ul className="grid overflow-hidden rounded-2xl border border-line sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <li key={skill.path} className="min-w-0 border-b border-r border-line">
            <a
              href={skill.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full min-w-0 flex-col gap-2 p-5 transition-colors hover:bg-line/20"
            >
              <span className="truncate font-semibold">{skill.name}</span>
              {skill.description && <span className="line-clamp-3 text-sm text-muted">{skill.description}</span>}
              <span className="mt-auto truncate pt-2 font-mono text-[11px] uppercase tracking-wide text-muted">
                {skill.path.split("/").slice(0, -1).join("/").toUpperCase()}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
