---
name: GitHub
vendor: GitHub
repo: github/github-mcp-server
category: developer-tools
summary: "GitHub's official MCP server for repositories, issues, pull requests, Actions runs and code security alerts. It is available as a hosted endpoint or run locally."
tags: [github, repositories, pull-requests, ci]
added: 2026-12-16
tier: cornerstone
trust: official
transports: [stdio, http]
auth: oauth
language: Go
endpoint: https://api.githubcopilot.com/mcp/
docs: https://github.com/github/github-mcp-server
setup:
  requires: A GitHub account. A personal access token is needed for hosts without OAuth. Docker only for the local server.
  docs: https://github.com/github/github-mcp-server
  methods:
    - id: docker
      label: Docker
      kind: mcp
      note: Runs the server in a container with your token. GitHub Enterprise Server uses this route.
      steps:
        - run: docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server
server:
  name: github
  command: docker
  args: ["run", "-i", "--rm", "-e", "GITHUB_PERSONAL_ACCESS_TOKEN", "ghcr.io/github/github-mcp-server"]
  env:
    GITHUB_PERSONAL_ACCESS_TOKEN: YOUR_GITHUB_PAT
  url: https://api.githubcopilot.com/mcp/
  headers:
    Authorization: Bearer YOUR_GITHUB_PAT
tools:
  - name: get_file_contents
    description: Reads a file or lists a directory in a repository.
  - name: search_issues
    description: Searches issues and pull requests with GitHub's search qualifiers.
  - name: issue_read
    description: Reads an issue, its comments or its sub-issues.
  - name: add_issue_comment
    description: Posts a comment on an issue or pull request.
  - name: create_pull_request
    description: Opens a pull request from a branch.
  - name: actions_list
    description: Lists GitHub Actions workflows and runs.
  - name: get_job_logs
    description: Fetches the logs of a workflow job, including failed jobs.
---

The GitHub MCP server connects an agent to the platform: it can browse code, triage issues, open and review pull requests, and read why a workflow failed. Tools are grouped into toolsets, and the defaults cover context, repositories, issues, pull requests and users.

Enable only the toolsets you need, or start with `--read-only`, so the model sees fewer tools and cannot change anything. Lockdown mode filters content from authors without push access, which reduces the risk of prompt injection from public issues.
