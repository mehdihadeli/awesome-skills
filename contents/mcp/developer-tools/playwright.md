---
name: Playwright
vendor: Microsoft
repo: microsoft/playwright-mcp
category: developer-tools
summary: "Lets an agent drive a real browser through structured accessibility snapshots, so no screenshots or vision model are needed. Good for navigating pages, filling forms and checking page state during testing."
tags: [browser, automation, testing]
added: 2026-12-16
tier: cornerstone
trust: official
transports: [stdio, http]
auth: none
language: TypeScript
docs: https://github.com/microsoft/playwright-mcp
setup:
  requires: Node.js 20 or newer.
  docs: https://github.com/microsoft/playwright-mcp
  methods:
    - id: npx
      label: npx
      kind: package
      note: Standard command for any MCP client. Add flags such as --headless or --isolated to the arguments.
      steps:
        - run: npx @playwright/mcp@latest
    - id: standalone
      label: Standalone HTTP
      kind: mcp
      note: For headed browsers on a machine with no display, or when the client cannot start a process.
      steps:
        - run: npx @playwright/mcp@latest --port 8931
          note: Then point the client at http://localhost:8931/mcp.
server:
  name: playwright
  command: npx
  args: ["@playwright/mcp@latest"]
  url: http://localhost:8931/mcp
  httpStart: npx @playwright/mcp@latest --port 8931
tools:
  - name: browser_navigate
    description: Opens a URL in the current tab.
  - name: browser_snapshot
    description: Returns an accessibility snapshot of the page, which is the main way the agent reads it.
  - name: browser_click
    description: Clicks an element chosen from the latest snapshot.
  - name: browser_type
    description: Types text into an editable element.
  - name: browser_take_screenshot
    description: Saves a screenshot of the page or a single element.
  - name: browser_close
    description: Closes the page.
---

Playwright MCP drives a browser from structured data. The agent reads the page as an accessibility tree and acts on elements by reference, which keeps results deterministic and avoids a vision model.

It suits exploratory automation, self-healing tests and tasks that need a logged-in session. For plain coding agents the project also offers a CLI with skills, which spends fewer tokens on tool schemas.
