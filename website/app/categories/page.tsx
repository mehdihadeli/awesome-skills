import type { Metadata } from "next";
import { CategoryTile } from "@/components/CategoryTile";
import { getCategories } from "@/lib/catalog";
import { getDirectoryCategories } from "@/lib/directories";
import { DIRECTORY_INFO } from "@/lib/directory-config";
import type { Category, DirectoryKind } from "@/lib/types";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse categories for skills, agents, MCP servers, tools and AI learning resources.",
};

export default function CategoriesPage() {
  const kinds: DirectoryKind[] = ["agents", "mcp", "tools", "learning"];
  const groups: { id: string; label: string; categories: Category[]; kind?: DirectoryKind }[] = [
    { id: "skills", label: "Skills", categories: getCategories() },
    ...kinds.map((kind) => ({ id: kind, label: kind === "tools" ? "Tools" : DIRECTORY_INFO[kind].title, categories: getDirectoryCategories(kind), kind })),
  ];
  return (
    <div className="wrap py-10 sm:py-14">
      <h1 className="display title-page">Categories</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">Explore skills, agents, MCP servers, tools and learning resources by category.</p>
      {groups.map((group) => (
        <section key={group.id} aria-labelledby={`${group.id}-categories`} className="mt-10">
          <h2 id={`${group.id}-categories`} className="display title-section">{group.label}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.categories.map((category) => (
              <li key={category.id}>
                <CategoryTile
                  category={category}
                  showBlurb
                  href={group.kind ? `${DIRECTORY_INFO[group.kind].href}?category=${encodeURIComponent(category.id)}` : undefined}
                  singular={group.kind ? DIRECTORY_INFO[group.kind].singular : undefined}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
