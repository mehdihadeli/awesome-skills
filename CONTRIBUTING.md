# Contributing

Thanks for helping. This catalog lists four kinds of resources, and you can add any of them:

| Kind | Folder | Example |
| --- | --- | --- |
| Skill | `contents/skills/<category>/` | A `SKILL.md` bundle for coding agents |
| Agent | `contents/agents/<category>/` | A ready-to-use agent prompt |
| MCP server | `contents/mcp/<category>/` | A Model Context Protocol server |
| Tool | `contents/tools/<category>/` | A CLI, SDK or app that helps build or run agents |

Each entry is one Markdown file. The front matter holds the facts the site shows, and the body explains the entry.

## Steps

1. Fork the repository and create a branch, for example `add-my-tool`.
2. Copy the closest existing file in the matching folder as a template.
3. Fill in the front matter (see below) and write a short body.
4. Run the validator: `node website/scripts/validate.mjs`. It must pass.
5. Open a pull request. Describe what the resource does and why it belongs in the catalog.

## Front matter

Required for every kind:

- `name`: display name, up to 80 characters.
- `category`: one id from `contents/categories.json` (skills) or `contents/directories.json` (other kinds). The file must sit in the folder with that name, for example `contents/tools/memory/mem0.md`.
- `summary`: one sentence describing what it does.
- `tags`: short list of keywords.
- `added`: date in `YYYY-MM-DD` format.
- `tier`: `cornerstone`, `reliable` or `emerging`. New entries usually start at `emerging`.

Kind-specific fields are checked by the validator. Copy an existing file to see them, for example:

- Skills: `repo`, `skillPath`, `setup` (install methods).
- Agents: `emoji`, `author`, `opening`, `questions`.
- MCP servers and tools: `vendor`, `repo`, `docs`, `pricing` or `setup`.

## Quality bar

- Link only to official or public sources. Do not add private or paid-only links without saying so.
- Describe what the resource does in plain words. Avoid marketing claims you cannot verify.
- Keep install steps accurate and current. Do not include secrets or API keys.
- One resource per pull request is easiest to review.

## Not sure where it goes?

Open an issue using the "Suggest a resource" link on the site, and a maintainer will help place it.
