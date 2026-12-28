import { getCategories, getSkills, toLite } from "@/lib/catalog";
import { getDirectoryCategories, getDirectoryItems, toDirectoryLite } from "@/lib/directories";
import type { DirectoryKind } from "@/lib/types";
import { hueMap, nameMap } from "@/lib/ui";

export const dynamic = "force-static";

// Shipped once to the browser; the home page search and the browse page both use it.
export function GET() {
  return Response.json({
    skills: getSkills().map(toLite),
    categoryNames: nameMap(getCategories()),
    categoryHues: hueMap(getCategories()),
    directories: Object.fromEntries((["mcp", "tools", "agents", "learning"] as DirectoryKind[]).map((kind) => [kind, {
      items: getDirectoryItems(kind).map(toDirectoryLite),
      categoryNames: nameMap(getDirectoryCategories(kind)),
      categoryHues: hueMap(getDirectoryCategories(kind)),
    }])),
  });
}
