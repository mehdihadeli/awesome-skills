---
name: PR Agent
repo: The-PR-Agent/pr-agent
category: quality
summary: "The original open-source pull request reviewer. It describes changes, reviews them and suggests improvements on your PRs."
tags: [pull-requests, review, automation]
added: 2026-11-03
tier: reliable
setup:
  requires: An OpenAI API key and a GitHub token
  docs: https://docs.pr-agent.ai/
  methods:
    - id: github-action
      label: GitHub Action
      kind: ci
      note: Runs on every pull request. Comment /review, /describe or /improve on a PR to trigger a command.
      steps:
        - run: |-
            name: PR Agent
            on:
              pull_request:
                types: [opened, synchronize]
            jobs:
              pr_agent_job:
                runs-on: ubuntu-latest
                permissions:
                  contents: read
                  issues: write
                  pull-requests: write
                steps:
                  - uses: the-pr-agent/pr-agent@main
                    env:
                      OPENAI_KEY: ${{ secrets.OPENAI_KEY }}
                      GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          note: Save as .github/workflows/pr-agent.yml and add an OPENAI_KEY repository secret.
    - id: cli
      label: Local CLI
      kind: package
      note: This is a standalone tool, not an agent skill.
      steps:
        - run: 'pip install "pr-agent[github]"'
        - run: "export OPENAI__KEY=your_openai_key"
        - run: "export GITHUB__USER_TOKEN=your_github_token"
        - run: "pr-agent --pr_url https://github.com/owner/repo/pull/123 review"
---

## What it does

PR Agent runs on your pull requests and writes a description, leaves review comments and proposes code suggestions. It works with the main Git hosts and several model providers.

## When to reach for it

- Reviews are your team's bottleneck and you want a first pass before a human looks.
- You want consistent PR descriptions without writing them by hand.
