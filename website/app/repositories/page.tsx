import type { Metadata } from "next";
import Link from "next/link";
import { RepositoryTable } from "@/components/RepositoryTable";
import { getMeta } from "@/lib/catalog";
import { longDate } from "@/lib/format";
import { getRepositories } from "@/lib/repositories";
import { NEW_SKILL_ISSUE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Best GitHub repositories for skills, ranked by weighted rank or stars",
  description:
    "The GitHub repositories in the catalogue ranked by weighted rank or GitHub stars, with how many skills each one holds, what it is for and where to install its skills.",
};

const link =
  "font-semibold text-accent-fg underline decoration-accent-fg/30 decoration-2 underline-offset-4 hover:decoration-accent-fg";

const steps = [
  {
    title: "Pick the job first",
    text: "Start with a task you repeat each week, then browse the categories or jobs in the skills catalogue. One repository that fits the job beats ten you never open.",
  },
  {
    title: "Open the catalogue page",
    text: "Every repository links to its main page in the catalogue, where each skill lists its install command, setup steps, the README and the license GitHub reports.",
  },
  {
    title: "Install it for your agent",
    text: "Run the install command or copy the skill folder into your agent's skills directory, then ask for the task as normal. Setup notes explain any extra tools it needs.",
  },
];

const faqs = [
  {
    question: "Where are the official skills on GitHub?",
    answer:
      "Official repositories are published by the team behind the project or service. They are marked with a badge next to the repository name here and on each skill page, and grouped together on the sources and authors page.",
  },
  {
    question: "How do I install a skill from GitHub?",
    answer:
      "Open its catalogue page. The install panel gives the one-line command where the repository supports one, or step-by-step setup. Many repositories install with the skills CLI, such as npx skills@latest add owner/repo, while others are copied into your agent's skills folder. The README on the skill page shows the exact steps.",
  },
  {
    question: "Are these repositories free to use?",
    answer:
      "Most are open source and free to use under the license GitHub reports on each entry. Some skills wrap paid services or need an API key or account before they work, so read the setup notes before installing.",
  },
  {
    question: "Are skills from these repositories safe?",
    answer:
      "Not automatically. A skill is instructions your agent follows, so treat it like code you did not write. Read the instructions and any scripts first, and remember our editorial ratings are judgment, not a security score.",
  },
  {
    question: "How are the repositories ranked?",
    answer:
      "Two ways, switchable above the table. GitHub stars is the raw star count, refreshed once a day. Weighted rank damps stars with a power curve and adjusts for skill depth, how recently the repository was pushed, editorial tier and official source. Stars describe the repository as a whole rather than an individual skill. For momentum instead of size, see trending repositories, ranked by stars gained per day.",
  },
];

export default function RepositoriesPage() {
  const repos = getRepositories();
  const { generatedAt, total } = getMeta();
  const repoCount = repos.length;

  return (
    <div className="wrap py-10 sm:py-14">
      <p className="eyebrow text-accent-fg">Catalogue index</p>
      <h1 className="display title-page mt-3">
        Best GitHub repositories for <em className="title-accent">skills</em>
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        The {repoCount} GitHub repositories behind the catalogue, ranked by weighted rank or raw stars, with how many skills each one holds and
        what it is for. Every repository links to the {total} catalogue entries we track, not just the stars.
      </p>
      {generatedAt && (
        <p className="mt-4 text-sm text-muted">
          Star counts updated <time dateTime={generatedAt}>{longDate(generatedAt)}</time>.
        </p>
      )}
      <div className="mt-10">
        <RepositoryTable repos={repos} />
      </div>

      <section aria-labelledby="how-to-use" className="mt-16 border-t border-line pt-10">
        <h2 id="how-to-use" className="display title-section">
          How to use <em className="title-accent">one</em>
        </h2>
        <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="bg-surface p-6 sm:p-7">
              <span className="nums inline-flex size-8 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent-soft-fg">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold leading-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl leading-relaxed text-muted">
          Want one skill instead of a whole repository?{" "}
          <Link href="/skills/" className={link}>
            Browse the skills catalogue
          </Link>
          . Looking for momentum rather than size? See{" "}
          <Link href="/trending/" className={link}>
            trending GitHub repositories
          </Link>
          . Comparing directories? Read{" "}
          <Link href="/skill-directories/" className={link}>
            how other skill directories work
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="about-repositories" className="mt-16 border-t border-line pt-10">
        <h2 id="about-repositories" className="display title-section">
          How we <em className="title-accent">rank</em> repositories
        </h2>
        <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-muted">
          <p>
            Two orders are available above the table. <strong className="font-semibold text-ink">GitHub stars</strong> is the raw star count on the
            repository&apos;s catalogue entries, refreshed once a day. Stars describe the repository as a whole, not the quality of an individual
            skill, and a large audience can still ship a skill that does not fit your agent.
          </p>
          <p>
            <strong className="font-semibold text-ink">Weighted rank</strong> is our composite ranking. Stars are taken to the power 0.6, so a
            repository with a huge audience no longer dwarfs smaller ones. That figure is multiplied by a skill depth factor (1.15 for 2 to 4
            skills, 1.3 for 5 to 9, 1.45 for 10 or more), a freshness factor (1 when pushed in the last 90 days, 0.9 within 180 days, 0.8 older),
            up to +0.2 for each cornerstone-tier entry (capped at +0.2) and +5% for official sources. Ties fall back to stars, then name.
          </p>
          <p>
            The skills count comes from the repository&apos;s skills folder when it is listed as a bundle, and from its catalogue entries when each
            skill is listed on its own. Where a bundle repository also has individual entries, the row notes how many are in the catalogue. Each
            entry links to its{" "}
            <Link href="/skills/" className={link}>
              skill
            </Link>{" "}
            page with install steps, and the GitHub icon opens the source.
          </p>
          <p>
            Every repository here backs at least one catalogue entry with GitHub star data. Know a repository that belongs here?{" "}
            <a href={NEW_SKILL_ISSUE_URL} className={link}>
              Suggest a resource
            </a>
            . Star counts and skill counts are signals, not endorsements;{" "}
            <Link href="/curation/" className={link}>
              read how we curate
            </Link>{" "}
            before you rely on a figure.
          </p>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="mt-16 border-t border-line pt-10">
        <h2 id="faq-title" className="display title-section">
          Common <em className="title-accent">questions</em>
        </h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <div key={faq.question} className="grid gap-3 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10">
              <dt className="text-lg font-bold">{faq.question}</dt>
              <dd className="text-muted">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
