import { plural } from "@/lib/format";
import type { Category } from "@/lib/types";
import { hueStyle, tagChip, type CategoryTag } from "@/lib/ui";
import { CategoryIcon } from "./CategoryIcon";
import { TagGlyph } from "./Icons";

export type { CategoryTag };

type Props = {
  categories: Category[];
  tags: Record<string, CategoryTag[]>;
  singular?: string;
  description: string;
  onPick: (id: string) => void;
};

export function BrowseByCategory({ categories, tags, singular = "skill", description, onPick }: Props) {
  return (
    <section aria-labelledby="browse-category-title" className="mt-12 border-t border-line pt-10">
      <p className="eyebrow text-accent-fg">By category</p>
      <h2 id="browse-category-title" className="display title-section mt-2">
        Browse by <em className="title-accent">category</em>
      </h2>
      <p className="mt-1 text-muted">{description}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => {
          const topTags = tags[category.id] ?? [];
          return (
            <li key={category.id}>
              <button
                type="button"
                onClick={() => onPick(category.id)}
                style={hueStyle(category.hue)}
                className="group flex h-full w-full flex-col items-start gap-2.5 rounded-2xl border border-line bg-surface p-4 text-start transition duration-200 hover:border-accent-fg/60 hover:shadow-lift motion-safe:hover:-translate-y-0.5"
              >
                <span className="flex w-full items-center gap-3">
                  <span className="cat-tile grid size-10 shrink-0 place-items-center rounded-xl">
                    <CategoryIcon id={category.id} className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block leading-tight font-bold group-hover:text-accent-fg">{category.name}</span>
                    <span className="nums mt-0.5 block text-sm text-muted">{plural(category.count, singular)}</span>
                  </span>
                </span>
                <span className="text-[0.9375rem] leading-relaxed text-muted">{category.blurb}</span>
                {topTags.length > 0 && (
                  <span className="mt-auto flex flex-wrap gap-1.5 pt-1.5">
                    {topTags.map((tag) => (
                      <span key={tag.name} style={hueStyle(tag.hue)} className={`${tagChip} inline-flex items-center gap-1.5 pe-3`}>
                        <TagGlyph name={tag.name} className="size-3" />
                        {tag.name}
                      </span>
                    ))}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
