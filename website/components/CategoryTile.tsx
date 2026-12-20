import Link from "next/link";
import { CategoryIcon } from "@/components/CategoryIcon";
import { plural } from "@/lib/format";
import type { Category } from "@/lib/types";
import { hueStyle } from "@/lib/ui";

export function CategoryTile({ category, showBlurb, href = `/categories/${category.id}/`, singular = "skill" }: { category: Category; showBlurb?: boolean; href?: string; singular?: string }) {
  return (
    <Link
      href={href}
      style={hueStyle(category.hue)}
      className="group flex h-full flex-col gap-1.5 rounded-2xl border border-line bg-surface p-5 transition duration-200 hover:border-accent-fg/60 hover:shadow-lift"
    >
      <span className="flex items-center gap-3">
        <span className="cat-tile grid size-10 shrink-0 place-items-center rounded-xl">
          <CategoryIcon id={category.id} className="size-5" />
        </span>
        <span className="text-lg font-bold tracking-tight group-hover:text-accent-fg">{category.name}</span>
      </span>
      {showBlurb && <span className="text-[0.9375rem] text-muted">{category.blurb}</span>}
      <span className="nums mt-auto pt-2 text-sm text-muted">{plural(category.count, singular)}</span>
    </Link>
  );
}
