import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryIcon } from "@/components/CategoryIcon";
import { SkillCard } from "@/components/SkillCard";
import { getCategories, getCategory, getSkills, toLite } from "@/lib/catalog";
import { plural } from "@/lib/format";
import { hueStyle, nameMap } from "@/lib/ui";

type Params = { id: string };

export const dynamicParams = false;

export const generateStaticParams = () => getCategories().map((category) => ({ id: category.id }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const category = getCategory((await params).id);
  return category ? { title: category.name, description: category.blurb } : {};
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const category = getCategory((await params).id);
  if (!category) notFound();

  const skills = getSkills()
    .filter((skill) => skill.category === category.id)
    .map(toLite);
  const names = nameMap(getCategories());

  return (
    <>
      <div className="border-b border-line bg-subtle" style={hueStyle(category.hue)}>
        <div className="wrap py-8 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted">
            <Link href="/categories/" className="hover:text-accent-fg">
              Categories
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-medium text-ink">
              {category.name}
            </span>
          </nav>
          <h1 className="display title-page mt-6 flex items-center gap-4">
            <span className="cat-tile grid size-14 shrink-0 place-items-center rounded-2xl">
              <CategoryIcon id={category.id} className="size-7" />
            </span>
            {category.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{category.blurb}</p>
        </div>
      </div>
      <div className="wrap py-12">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="display title-section">{plural(skills.length, "skill")}</h2>
          <Link
            className="inline-flex min-h-10 items-center font-semibold text-accent-fg underline decoration-accent-fg/30 decoration-2 underline-offset-4 hover:decoration-accent-fg"
            href={`/skills/?category=${category.id}`}
          >
            Filter and search in this category
          </Link>
        </div>
        {skills.length > 0 ? (
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, index) => (
              <li key={skill.slug}>
                <SkillCard skill={skill} hue={category.hue} categoryName={names[skill.category]} rank={index + 1} />
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-muted">No skills here yet. Add the first one with a pull request.</p>
        )}
      </div>
    </>
  );
}
