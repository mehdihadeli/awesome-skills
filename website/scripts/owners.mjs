// Records whether each repository owner is a GitHub user or an organization in data/owners.json.
// Owners come from every "owner" field in data/*.json. Only owners missing from the file are fetched.
// Run on its own with: node scripts/owners.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { DATA_DIR } from "./skills.mjs";

const API = "https://api.github.com";
const FILE = "owners.json";
const CONCURRENCY = 6;

// GitHub reports "User", "Organization" or "Bot". Only the first two are shown on the site.
const TYPES = { User: "user", Organization: "organization" };

function resolveToken() {
  const fromEnv = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (fromEnv) return fromEnv;
  try {
    return execFileSync("gh", ["auth", "token"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
}

function collectOwners(value, found) {
  if (Array.isArray(value)) {
    for (const item of value) collectOwners(item, found);
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      if (key === "owner" && typeof child === "string" && child.trim()) found.add(child.trim());
      else collectOwners(child, found);
    }
  }
  return found;
}

function readOwnerFile() {
  const full = path.join(DATA_DIR, FILE);
  return existsSync(full) ? JSON.parse(readFileSync(full, "utf8")) : {};
}

// Returns a list of failure messages. Owners GitHub cannot resolve (deleted accounts) are left out.
export async function refreshOwnerTypes(headers) {
  const known = readOwnerFile();
  const found = new Set();
  for (const file of readdirSync(DATA_DIR)) {
    if (!file.endsWith(".json") || file === FILE) continue;
    collectOwners(JSON.parse(readFileSync(path.join(DATA_DIR, file), "utf8")), found);
  }

  const missing = [...found].filter((login) => !(login.toLowerCase() in known));
  const failures = [];
  const next = { ...known };
  const queue = [...missing];

  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
      while (queue.length > 0) {
        const login = queue.shift();
        try {
          const response = await fetch(`${API}/users/${encodeURIComponent(login)}`, { headers });
          if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
          const body = await response.json();
          const type = TYPES[body.type];
          if (type) next[login.toLowerCase()] = type;
        } catch (error) {
          failures.push(`owner ${login}: ${error.message}`);
        }
      }
    }),
  );

  const sorted = Object.fromEntries(Object.entries(next).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(path.join(DATA_DIR, FILE), `${JSON.stringify(sorted, null, 2)}\n`);
  return failures;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const token = resolveToken();
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "awesome-skills-sync",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const failures = await refreshOwnerTypes(headers);
  console.log(`owners.json updated${failures.length ? `, ${failures.length} failed` : ""}`);
  for (const failure of failures) console.warn(failure);
}
