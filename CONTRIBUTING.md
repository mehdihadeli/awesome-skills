# Contributing

Thanks for helping. This catalog lists five kinds of resources, and you can add any of them:

| Kind | Folder | Example |
| --- | --- | --- |
| Skill | `contents/skills/<category>/` | A `SKILL.md` bundle for coding agents |
| Agent | `contents/agents/<category>/` | A ready-to-use agent prompt |
| MCP server | `contents/mcp/<category>/` | A Model Context Protocol server |
| Tool | `contents/tools/<category>/` | A CLI, SDK or app that helps build or run agents |
| Learning resource | `contents/learning/<category>/` | A course or guide about AI |

Each entry is one Markdown file. The front matter holds the facts the site shows, and the body explains the entry.

## Steps

1. Fork the repository and create a branch, for example `add-my-tool`.
2. Copy the closest existing file in the matching folder as a template.
3. Fill in the front matter (see below) and write a short body.
4. Run the validator: `npm --prefix website run validate`. It must pass. The pre-commit hook runs the same check.
5. Preview the site locally if you changed the layout or data: `npm --prefix website run dev`.
6. Open a pull request. Describe what the resource does and why it belongs in the catalog.

## Front matter

Required for every kind:

- `name`: display name, up to 80 characters.
- `category`: one id from `contents/categories.json` (skills) or `contents/directories.json` (other kinds). The file must sit in the folder with that name, for example `contents/tools/memory/mem0.md`.
- `summary`: one sentence describing what it does.
- `tags`: short list of keywords.
- `added`: date in `YYYY-MM-DD` format.
- `tier`: `cornerstone`, `reliable` or `emerging`. New entries usually start at `emerging`.

Kind-specific fields are checked by the validator. Copy an existing file to see them, for example:

- Skills: `repo`, `skillBundle` (optional), and `setup` with `docs` and `methods`. Each method needs `id`, `label`, `kind` (for example `plugin`) and `steps`, where each step has `run` and an optional `note`.
- Agents: `emoji`, `author`, `opening`, `questions`.
- MCP servers: `vendor`, `trust` (`official`, `verified` or `community`), `transports` (`stdio`, `http` or `sse`), `auth`, `setup`, `server` (with `command` or `url`) and `tools`.
- Tools: `vendor`, `deployment` (`self-hosted`, `hosted` or `hybrid`), `languages`, `pricing` and `why`.
- Learning resources: `vendor` (the provider) and `docs` (the resource URL).

Copy a real file that matches your kind, such as `contents/skills/workflows/superpowers.md`, rather than writing the structure from memory.

## Review checklist

Before you open the pull request, confirm:

- [ ] The file is in the folder that matches its `category`.
- [ ] `npm --prefix website run validate` passes.
- [ ] Every link resolves and points to the project's own repository or documentation.
- [ ] Install commands match the project's current README.
- [ ] The body explains the resource in your own words and is at least 60 characters long.
- [ ] No secrets, tokens or personal paths appear anywhere in the file.

## Updating or removing an entry

- To fix facts, edit the file and say in the pull request which source you checked.
- To remove an entry, open a pull request that explains why: the repository is gone, archived with no successor, or the maintainer asked.
- Changing `tier` is an editorial decision. Explain the reason in the pull request.

## Local setup

Requires Node.js 22 or later.

```bash
npm --prefix website ci
npm --prefix website run validate
```

## Quality bar

- Link only to official or public sources. Do not add private or paid-only links without saying so.
- Describe what the resource does in plain words. Avoid marketing claims you cannot verify.
- Keep install steps accurate and current. Do not include secrets or API keys.
- One resource per pull request is easiest to review.

## Not sure where it goes?

Open an issue using the "Suggest a resource" link on the site, and a maintainer will help place it.
