import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { CONTENTS_DIR, TIERS, validateSetup } from "./skills.mjs";

// MCP servers, tools, agents and learning resources each live in contents/<kind>/<category>/<slug>.md; their categories are in contents/directories.json.
export const KINDS = ["mcp", "tools", "agents", "learning"];

export const TRUST = ["official", "verified", "community"];
export const TRANSPORTS = ["stdio", "http", "sse"];
export const AUTH = ["none", "api-key", "oauth", "token"];
export const DEPLOYMENTS = ["self-hosted", "hosted", "hybrid"];

const SLUG = /^[a-z0-9][a-z0-9-]*$/;
const REPO = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const REPO_PATH = /^[A-Za-z0-9_.\/-]+$/;

// Learning resources have no repo field; a GitHub docs link names the repository that hosts the course.
const GITHUB_REPO_URL = /^https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)(?:[/?#]|$)/;

// The GitHub repository whose stars, owner and avatar an entry shows, if it has one.
export function directoryRepo(kind, data) {
  if (data.repo) return data.repo;
  if (kind !== "learning") return undefined;
  return GITHUB_REPO_URL.exec(String(data.docs ?? ""))?.[1];
}

export function loadDirectoryCategories() {
  return JSON.parse(readFileSync(path.join(CONTENTS_DIR, "directories.json"), "utf8"));
}

function toDateString(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return typeof value === "string" ? value : "";
}

// Files live at <kind>/<category>/<slug>.md. Top-level files are still returned so validation can report them.
function listMarkdown(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith("_"))
    .flatMap((entry) => {
      if (entry.isDirectory()) {
        const groupDir = path.join(dir, entry.name);
        return readdirSync(groupDir)
          .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
          .sort()
          .map((name) => ({ rel: `${entry.name}/${name}`, abs: path.join(groupDir, name) }));
      }
      return entry.name.endsWith(".md") ? [{ rel: entry.name, abs: path.join(dir, entry.name) }] : [];
    })
    .sort((a, b) => a.rel.localeCompare(b.rel));
}

export function loadDirectoryFiles(kind) {
  const dir = path.join(CONTENTS_DIR, kind);
  if (!existsSync(dir)) return [];
  return listMarkdown(dir).map(({ rel, abs }) => {
    const { data, content } = matter(readFileSync(abs, "utf8"));
    const slug = path.basename(rel, ".md");
    return { slug, file: `${kind}/${rel}`, data: { ...data, added: toDateString(data.added) }, body: content.trim() };
  });
}

const isText = (value, max, min = 1) => typeof value === "string" && value.trim().length >= min && value.length <= max;
const isUrl = (value) => /^https:\/\//.test(String(value));

const isStringMap = (value) => typeof value === "object" && value !== null && !Array.isArray(value) && Object.entries(value).every(([key, text]) => key.length > 0 && key.length <= 60 && isText(text, 200));

function validateServer(server, fail) {
  if (typeof server !== "object" || server === null || Array.isArray(server)) return fail("`server` must be a mapping");
  if (typeof server.name !== "string" || !SLUG.test(server.name)) fail("`server.name` must be lowercase letters, numbers and hyphens");
  const local = server.command !== undefined;
  const remote = server.url !== undefined;
  if (!local && !remote) return fail("`server` needs a `command` or `url`");
  if (local) {
    if (!isText(server.command, 80)) fail("`server.command` must be text up to 80 characters");
    if (server.args !== undefined && (!Array.isArray(server.args) || !server.args.every((arg) => isText(arg, 200)))) fail("`server.args` must be a list of text");
    if (server.env !== undefined && !isStringMap(server.env)) fail("`server.env` must map names to placeholder text");
  } else if (server.args !== undefined || server.env !== undefined) {
    fail("`server.args` and `server.env` only apply with `command`");
  }
  if (remote) {
    if (!isUrl(server.url) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/.test(String(server.url))) fail("`server.url` must be an https URL or a local http URL");
    if (server.headers !== undefined && !isStringMap(server.headers)) fail("`server.headers` must map names to placeholder text");
    if (server.httpStart !== undefined && !isText(server.httpStart, 500)) fail("`server.httpStart` must be text up to 500 characters");
    if (server.httpNote !== undefined && (!server.httpStart || !isText(server.httpNote, 500))) fail("`server.httpNote` needs `httpStart` and must be text up to 500 characters");
  } else if (server.headers !== undefined || server.httpStart !== undefined || server.httpNote !== undefined) {
    fail("`server.headers`, `server.httpStart` and `server.httpNote` only apply with `url`");
  }
}

export function validateDirectory(kind, entries, categories) {
  const errors = [];
  const categoryIds = new Set(categories.map((category) => category.id));
  const today = new Date().toISOString().slice(0, 10);

  for (const { slug, file, data, body } of entries) {
    const fail = (message) => errors.push(`${file}: ${message}`);

    if (!SLUG.test(slug)) fail("file name must be lowercase letters, numbers and hyphens");
    if (!isText(data.name, 80)) fail("`name` is required, up to 80 characters");
    if (!categoryIds.has(data.category)) fail(`\`category\` must be one of: ${[...categoryIds].join(", ")}`);
    else if (file.split("/").length !== 3 || file.split("/")[1] !== data.category) fail(`file must live in ${kind}/${data.category}/`);
    if (!isText(data.summary, 180, 20)) fail("`summary` must be 20 to 180 characters");
    if (!TIERS.includes(data.tier)) fail(`\`tier\` must be one of: ${TIERS.join(", ")}`);
    if (data.tags !== undefined) {
      const tags = data.tags;
      if (!Array.isArray(tags) || tags.length > 6 || !tags.every((tag) => typeof tag === "string" && SLUG.test(tag))) {
        fail("`tags` must be a list of up to 6 lowercase-hyphenated words");
      }
    }
    if (!DATE.test(data.added) || Number.isNaN(Date.parse(data.added))) fail("`added` must be a date like 2026-12-14");
    else if (data.added > today) fail("`added` can't be in the future");
    if (data.repo !== undefined && (typeof data.repo !== "string" || !REPO.test(data.repo))) fail("`repo` must look like owner/name");
    if (data.path !== undefined && (!REPO_PATH.test(String(data.path)) || String(data.path).split("/").includes(".."))) {
      fail("`path` must be a relative folder inside the repository");
    }
    if (data.homepage !== undefined && !isUrl(data.homepage)) fail("`homepage` must be an https URL");
    if (data.docs !== undefined && !isUrl(data.docs)) fail("`docs` must be an https URL");
    if (body.length < 60) fail("write the body below the front matter (at least 60 characters)");

    if (!isText(data.vendor, 60)) fail("`vendor` is required, up to 60 characters");
    if (data.docs === undefined) fail("`docs` is required");
    if (data.language !== undefined && !isText(data.language, 40)) fail("`language` must be text up to 40 characters");

    if (kind === "mcp") {
      if (!TRUST.includes(data.trust)) fail(`\`trust\` must be one of: ${TRUST.join(", ")}`);
      if (!Array.isArray(data.transports) || data.transports.length < 1 || !data.transports.every((item) => TRANSPORTS.includes(item))) {
        fail(`\`transports\` must list at least one of: ${TRANSPORTS.join(", ")}`);
      }
      if (!AUTH.includes(data.auth)) fail(`\`auth\` must be one of: ${AUTH.join(", ")}`);
      if (data.endpoint !== undefined && !isUrl(data.endpoint)) fail("`endpoint` must be an https URL");
      if (data.setup === undefined) fail("`setup` is required");
      else validateSetup(data.setup, fail);
      if (data.server === undefined) fail("`server` is required");
      else validateServer(data.server, fail);
      const tools = data.tools;
      if (!Array.isArray(tools) || tools.length < 1 || tools.length > 40) fail("`tools` must list 1 to 40 tools");
      else {
        const names = new Set();
        tools.forEach((tool, index) => {
          if (typeof tool !== "object" || tool === null || !isText(tool.name, 80) || !isText(tool.description, 240)) {
            fail(`\`tools[${index}]\` needs a \`name\` (up to 80) and a \`description\` (up to 240 characters)`);
          } else if (names.has(tool.name)) fail(`\`tools[${index}].name\` is used twice`);
          else names.add(tool.name);
        });
      }
    }

    if (kind === "tools") {
      if (!DEPLOYMENTS.includes(data.deployment)) fail(`\`deployment\` must be one of: ${DEPLOYMENTS.join(", ")}`);
      if (!Array.isArray(data.languages) || data.languages.length < 1 || !data.languages.every((item) => isText(item, 30))) {
        fail("`languages` must list at least one language");
      }
      if (!isText(data.pricing, 60)) fail("`pricing` is required, up to 60 characters");
      if (data.license !== undefined && !isText(data.license, 40)) fail("`license` must be text up to 40 characters");
      if (!isText(data.why, 200, 20)) fail("`why` must be 20 to 200 characters");
    }

    if (kind === "agents") {
      if (data.repo === undefined) fail("`repo` is required: an agent entry links the GitHub repository that implements it");
    }
  }

  return errors;
}
