import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

// ROOT is the website/ folder; authored content lives in the repository-root contents/.
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const CONTENTS_DIR = path.resolve(ROOT, "..", "contents");
export const SKILLS_DIR = path.join(CONTENTS_DIR, "skills");
export const DATA_DIR = path.join(ROOT, "data");

export function loadCategories() {
  return JSON.parse(readFileSync(path.join(CONTENTS_DIR, "categories.json"), "utf8"));
}

// YAML parses an unquoted 2026-12-10 as a Date; keep it as a plain date string.
function toDateString(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return typeof value === "string" ? value : "";
}

// Skills live at skills/<category>/<slug>.md, one file per skill.
export function loadSkillFiles() {
  const entries = [];
  for (const folder of readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => entry.name)
    .sort()) {
    for (const file of readdirSync(path.join(SKILLS_DIR, folder))
      .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
      .sort()) {
      const { data, content } = matter(readFileSync(path.join(SKILLS_DIR, folder, file), "utf8"));
      entries.push({
        slug: file.slice(0, -3),
        file: `skills/${folder}/${file}`,
        data: { ...data, added: toDateString(data.added) },
        body: content.trim(),
      });
    }
  }
  return entries;
}

export const SETUP_KINDS = ["skills-cli", "plugin", "package", "mcp", "app", "ci", "manual"];

// Editorial tiers, best first. Wording and criteria live in lib/tiers.ts.
export const TIERS = ["cornerstone", "reliable", "emerging"];

const SLUG = /^[a-z0-9][a-z0-9-]*$/;
const REPO = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SKILL_PATH = /^[A-Za-z0-9_.\/-]+\.md$/;
const SKILL_BUNDLE = /^[A-Za-z0-9_.\/-]+$/;

// setup: how to get the skill running, summarized from its own docs. See validateSetup for the shape.
export function validateSetup(setup, fail) {
  const isText = (value, max) => typeof value === "string" && value.trim().length > 0 && value.length <= max;
  if (typeof setup !== "object" || setup === null || Array.isArray(setup)) return fail("`setup` must be a mapping");

  if (setup.requires !== undefined && !isText(setup.requires, 500)) fail("`setup.requires` must be text up to 500 characters");
  if (setup.docs !== undefined && !/^https:\/\//.test(String(setup.docs))) fail("`setup.docs` must be an https URL");

  const methods = setup.methods;
  if (!Array.isArray(methods) || methods.length < 1 || methods.length > 5) return fail("`setup.methods` must list 1 to 5 methods");

  const ids = new Set();
  methods.forEach((method, index) => {
    const at = `setup.methods[${index}]`;
    if (typeof method !== "object" || method === null) return fail(`\`${at}\` must be a mapping`);
    if (typeof method.id !== "string" || !SLUG.test(method.id)) fail(`\`${at}.id\` must be lowercase letters, numbers and hyphens`);
    else if (ids.has(method.id)) fail(`\`${at}.id\` is used twice`);
    else ids.add(method.id);
    if (!isText(method.label, 32)) fail(`\`${at}.label\` must be text up to 32 characters`);
    if (!SETUP_KINDS.includes(method.kind)) fail(`\`${at}.kind\` must be one of: ${SETUP_KINDS.join(", ")}`);
    if (method.note !== undefined && !isText(method.note, 280)) fail(`\`${at}.note\` must be text up to 280 characters`);

    if (!Array.isArray(method.steps) || method.steps.length < 1 || method.steps.length > 6) {
      return fail(`\`${at}.steps\` must list 1 to 6 steps`);
    }
    method.steps.forEach((step, position) => {
      const where = `${at}.steps[${position}]`;
      if (typeof step !== "object" || step === null) return fail(`\`${where}\` must be a mapping`);
      if (!isText(step.run, 800)) fail(`\`${where}.run\` must be text up to 800 characters`);
      if (step.note !== undefined && !isText(step.note, 200)) fail(`\`${where}.note\` must be text up to 200 characters`);
    });
  });
}

export function validateSkills(entries, categories) {
  const errors = [];
  const categoryIds = new Set(categories.map((category) => category.id));
  const repos = new Map();
  const today = new Date().toISOString().slice(0, 10);

  for (const { slug, file, data, body } of entries) {
    const fail = (message) => errors.push(`${file}: ${message}`);

    if (!SLUG.test(slug)) fail("file name must be lowercase letters, numbers and hyphens");
    if (typeof data.name !== "string" || !data.name.trim()) fail("`name` is required");

    if (typeof data.repo !== "string" || !REPO.test(data.repo)) {
      fail("`repo` must look like owner/name");
    } else {
      const key = `${data.repo.toLowerCase()}#${String(data.skillPath ?? "").toLowerCase()}`;
      if (repos.has(key)) fail(`\`repo\` and \`skillPath\` are already listed in ${repos.get(key)}`);
      repos.set(key, file);
    }

    if (!categoryIds.has(data.category)) {
      fail(`\`category\` must be one of: ${[...categoryIds].join(", ")}`);
    } else if (file.split("/")[1] !== data.category) {
      fail(`file must live in skills/${data.category}/`);
    }

    if (typeof data.summary !== "string" || data.summary.length < 20 || data.summary.length > 180) {
      fail("`summary` must be 20 to 180 characters");
    }

    if (data.tags !== undefined) {
      const tags = data.tags;
      if (!Array.isArray(tags) || tags.length > 6 || !tags.every((tag) => typeof tag === "string" && SLUG.test(tag))) {
        fail("`tags` must be a list of up to 6 lowercase-hyphenated words");
      }
    }

    if (!DATE.test(data.added) || Number.isNaN(Date.parse(data.added))) {
      fail("`added` must be a date like 2026-12-14");
    } else if (data.added > today) {
      fail("`added` can't be in the future");
    }

    if (!TIERS.includes(data.tier)) fail(`\`tier\` must be one of: ${TIERS.join(", ")}`);
    if (data.install !== undefined && typeof data.install !== "string") fail("`install` must be a string");
    if (data.homepage !== undefined && !/^https:\/\//.test(String(data.homepage))) fail("`homepage` must be an https URL");
    if (data.setup !== undefined) validateSetup(data.setup, fail);
    if (data.skillPath !== undefined) {
      const skillPath = String(data.skillPath);
      if (!SKILL_PATH.test(skillPath) || skillPath.split("/").includes("..")) {
        fail("`skillPath` must be a relative path to a .md file inside the repository, such as skills/name/SKILL.md");
      }
    }
    if (data.skillBundle !== undefined) {
      const bundle = String(data.skillBundle);
      if (!SKILL_BUNDLE.test(bundle) || bundle.split("/").includes("..")) {
        fail("`skillBundle` must be a relative folder inside the repository, such as skills");
      }
      if (data.skillPath !== undefined) fail("use either `skillPath` or `skillBundle`, not both");
    }
    if (body.length < 60) fail("write a short overview below the front matter (what it does, when to use it)");
  }

  return errors;
}
