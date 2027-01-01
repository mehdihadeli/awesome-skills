# awesome-skills

A searchable, curated catalog of agent skills, agents, MCP servers and tools for coding agents. Every entry is a Markdown file in this repository, and the catalog is published as a static site:

**Website:** [mehdihadeli.github.io/awesome-skills](https://mehdihadeli.github.io/awesome-skills/)

## What is in the catalog

| Kind | Folder | What it is | Count |
| --- | --- | --- | --- |
| Skills | `contents/skills/<category>/` | `SKILL.md` bundles that teach a coding agent a workflow, language or tool | 119 in 18 categories |
| Agents | `contents/agents/<category>/` | Ready-to-use agent prompts | 6 |
| MCP servers | `contents/mcp/<category>/` | Model Context Protocol servers with install and tool details | 16 |
| Tools | `contents/tools/<category>/` | CLIs, SDKs and apps that help build or run agents | 41 |

Counts are from the last validator run and change as entries are added.

Skill categories include workflows, quality and review, languages and frameworks, .NET, web and backend, cloud and DevOps, security, design, documents, mobile, data and AI, and research. The full list lives in [contents/categories.json](contents/categories.json).

## The website

The site is a Next.js app in [website/](website/) that exports to static HTML, so it runs on GitHub Pages without a server. It reads the Markdown in `contents/` and offers these pages:

- **Skills**, **Agents**, **MCP**, **Tools**: browse each kind, with search and filters.
- **Trending**: repositories ranked by stars gained per day, from the daily star history, including AI repositories discovered by GitHub topic searches that are not in the catalogue yet.
- **Categories**: one page per category.
- **Authors** and **Skill directories**: the people and collections behind the entries.
- **Curation**: how entries are proposed, checked and removed.
- **Search**: a search palette over a generated search index.

Each entry page shows the summary, install steps where they apply, its tier (`cornerstone`, `reliable` or `emerging`), and the source repository. Stars and trending data come from GitHub and are refreshed on a schedule.

## How it works

```mermaid
flowchart LR
    A[contents/*.md] --> B[validate.mjs]
    A --> C[sync.mjs]
    C --> D[data/*.json]
    B --> E[next build]
    D --> E
    E --> F[website/out]
    F --> G[GitHub Pages]
```

1. **Content.** Each entry is one Markdown file with YAML front matter (facts the site shows) and a body (a short explanation).
2. **Sync.** `npm run sync` in `website/` refreshes star counts, repo facts and daily star history from the GitHub API. It needs a `GITHUB_TOKEN` or a logged-in `gh` CLI to avoid rate limits.
3. **Validate.** `npm run validate` checks every front matter field against the rules for its kind. A pre-commit hook runs the same check.
4. **Build.** `npm run build` exports the static site to `website/out`.
5. **Publish.** The [pages workflow](.github/workflows/pages.yml) runs on pushes to `main` that touch `website/` or `contents/`, and once a day. It syncs, validates, builds, and deploys.

## Running locally

Requirements: Node.js 22 or later.

```bash
cd website
npm ci
npm run dev        # http://localhost:3000
```

Other scripts:

| Command | Purpose |
| --- | --- |
| `npm run validate` | Check all entries against the front matter rules |
| `npm run sync` | Refresh GitHub stars and repo data |
| `npm run build` | Build the static site into `out/` |
| `npm run typecheck` | Run TypeScript without emitting files |

The site's base path is set from `NEXT_PUBLIC_BASE_PATH`. The deploy workflow sets it to `/<repo-name>` for GitHub project pages, so local runs use the root path.

## Adding an entry

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide. In short:

1. Fork the repository and copy the closest existing file in the matching folder.
2. Fill in the front matter and write a short body.
3. Run `npm run validate` from `website/`. It must pass.
4. Open a pull request that says what the resource does and why it belongs.

Only link to official or public sources, and never include secrets or API keys.

## Repository layout

```
contents/          Markdown catalog: skills, agents, mcp, tools
  categories.json  Skill category ids, names and blurbs
  directories.json Category ids for the other kinds
website/           Next.js static site and build scripts
  app/             Pages (routes)
  components/      UI components
  lib/             Catalog loading, search, formatting and types
  scripts/         validate, sync and directory helpers
  data/            Generated GitHub stats, discovery candidates and skill bundle data
mockups/           HTML design explorations, not part of the build
.github/workflows/ GitHub Pages deployment
```

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Mehdi Hadeli.

Each listed skill, agent, MCP server and tool belongs to its own project. Check that project's license before reuse.
