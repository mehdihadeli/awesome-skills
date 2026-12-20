import { KINDS, loadDirectoryCategories, loadDirectoryFiles, validateDirectory } from "./directories.mjs";
import { loadCategories, loadSkillFiles, validateSkills } from "./skills.mjs";

const categories = loadCategories();
const entries = loadSkillFiles();
const errors = validateSkills(entries, categories);

const directoryCategories = loadDirectoryCategories();
const summary = [];
for (const kind of KINDS) {
  const files = loadDirectoryFiles(kind);
  errors.push(...validateDirectory(kind, files, directoryCategories[kind] ?? []));
  summary.push(`${files.length} ${kind}`);
}

if (errors.length > 0) {
  console.error(errors.map((error) => `  ${error}`).join("\n"));
  console.error(`\n${errors.length} problem${errors.length === 1 ? "" : "s"} found.`);
  process.exit(1);
}

console.log(`${entries.length} skills in ${categories.length} categories are valid.`);
console.log(`${summary.join(", ")} are valid.`);
