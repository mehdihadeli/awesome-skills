"use client";

import { useState } from "react";
import { btnQuiet } from "@/lib/ui";
import type { DirectoryLite } from "@/lib/types";
import { DirectoryCard } from "./DirectoryCard";

type Props = {
  plural: string;
  items: DirectoryLite[];
  hues: Record<string, number>;
  names: Record<string, string>;
};

// Featured entries load 12 at a time; the rest appear one page per click.
const PAGE = 12;

export function FeaturedDirectory({ plural, items, hues, names }: Props) {
  const [limit, setLimit] = useState(PAGE);
  if (items.length === 0) return null;
  const shown = items.slice(0, limit);

  return (
    <section aria-labelledby="featured-items-title" className="mt-12 border-t border-line pt-10">
      <p className="eyebrow text-accent-fg">Editor's picks</p>
      <h2 id="featured-items-title" className="display title-section mt-2">
        Featured <em className="title-accent">{plural}</em>
      </h2>
      <p className="mt-1 text-muted">Editor's picks for the best {plural} in the catalogue.</p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((item) => (
          <li key={item.slug}>
            <DirectoryCard item={item} hue={hues[item.category]} categoryName={names[item.category]} badge="Featured" />
          </li>
        ))}
      </ul>
      {items.length > limit && (
        <div className="mt-8 text-center">
          <button type="button" className={btnQuiet} onClick={() => setLimit(limit + PAGE)}>
            Show more featured {plural} ({items.length - limit} left)
          </button>
        </div>
      )}
    </section>
  );
}
