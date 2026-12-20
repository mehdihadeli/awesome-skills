const repo = process.env.NEXT_PUBLIC_REPO ?? "mehdihadeli/awesome-skills";
const [owner, name] = repo.split("/");

export const SITE_NAME = "Awesome Skills";
export const REPO = repo;
export const REPO_URL = `https://github.com/${repo}`;
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? `https://${owner}.github.io/${name}`).replace(/\/$/, "");
export const ADD_SKILL_URL = `${REPO_URL}/blob/main/CONTRIBUTING.md`;
export const NEW_SKILL_ISSUE_URL = `${REPO_URL}/issues/new?template=submit-skill.yml`;
