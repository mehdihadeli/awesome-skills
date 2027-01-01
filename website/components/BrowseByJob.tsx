import { plural } from "@/lib/format";
import { JOBS, matchesJob } from "@/lib/jobs";
import type { SkillLite } from "@/lib/types";
import { hueStyle } from "@/lib/ui";
import { JobIcon } from "./JobIcon";

type Props = {
  skills: SkillLite[];
  active: string;
  onPick: (id: string) => void;
};

export function BrowseByJob({ skills, active, onPick }: Props) {
  const shown = JOBS.map((job) => ({
    job,
    count: skills.filter((skill) => matchesJob(skill, job.id)).length,
  })).filter(({ count }) => count > 0);
  if (shown.length === 0) return null;

  return (
    <section aria-labelledby="browse-job-title" className="mt-12 border-t border-line pt-10">
      <p className="eyebrow text-accent-fg">By job</p>
      <h2 id="browse-job-title" className="display title-section mt-2">
        Best skills for each <em className="title-accent">job</em>
      </h2>
      <p className="mt-1 max-w-2xl text-muted">Short lists for one job at a time, matched by what each skill is tagged for. Pick a job to filter the catalogue.</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map(({ job, count }) => {
          const pressed = active === job.id;
          return (
            <li key={job.id}>
              <button
                type="button"
                aria-pressed={pressed}
                onClick={() => onPick(job.id)}
                style={hueStyle(job.hue)}
                title={plural(count, "skill")}
                className="group flex h-full w-full items-center gap-3 rounded-2xl border border-line bg-surface p-3 pe-4 text-start transition duration-200 hover:border-accent-fg/60 hover:shadow-lift motion-safe:hover:-translate-y-0.5 aria-pressed:border-accent-fg aria-pressed:bg-accent-soft"
              >
                <span className="cat-tile grid size-10 shrink-0 place-items-center rounded-xl">
                  <JobIcon name={job.icon} className="size-5" />
                </span>
                <span className="min-w-0 flex-1 leading-tight font-bold group-hover:text-accent-fg group-aria-pressed:text-accent-soft-fg">{job.label}</span>
                <span className="nums text-sm text-muted group-aria-pressed:text-accent-soft-fg">{count}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
