import type { MetadataRoute } from "next";
import { getCategories, getSkills } from "@/lib/catalog";
import { getDirectoryItems } from "@/lib/directories";
import { DIRECTORY_INFO } from "@/lib/directory-config";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/skills/", "/trending/", "/repositories/", "/mcp/", "/tools/", "/agents/", "/learning/", "/categories/", "/curation/", "/authors/", "/skill-directories/"].map((path) => ({ url: `${SITE_URL}${path}` }));
  const categories = getCategories().map((category) => ({ url: `${SITE_URL}/categories/${category.id}/` }));
  const skills = getSkills().map((skill) => ({ url: `${SITE_URL}/skills/${skill.slug}/`, lastModified: skill.added }));
  const directories = (Object.keys(DIRECTORY_INFO) as (keyof typeof DIRECTORY_INFO)[]).flatMap((kind) =>
    getDirectoryItems(kind).map((item) => ({ url: `${SITE_URL}${DIRECTORY_INFO[kind].href}${item.slug}/`, lastModified: item.added })),
  );
  return [...pages, ...categories, ...skills, ...directories];
}
